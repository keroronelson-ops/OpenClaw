// OpenClaw auto-reply bridge (MVP)
// Polls recent WhatsApp messages from OpenClaw gateway and auto-replies
// by calling local Asset Health MVP scoring service.
//
// Requirements:
// - OpenClaw gateway is running and `openclaw` CLI available in PATH.
// - Asset Health MVP running on http://127.0.0.1:5055
//
// Notes:
// - This is intentionally simple (polling). A webhook/event-based integration can replace it later.

const { execFileSync } = require('child_process');
const fetch = require('node-fetch');

const ASSET_HEALTH_BASE = process.env.ASSET_HEALTH_BASE || 'http://127.0.0.1:5055';
const TARGET_ALLOW = (process.env.ALLOW_FROM || '').split(',').map(s => s.trim()).filter(Boolean);
const STATE_FILE = process.env.STATE_FILE || '/Users/nelsonklng/.openclaw/workspace/apps/asset-health-mvp/data/last_whatsapp_msg.json';

function runOpenclaw(args) {
  // openclaw CLI prints JSON for message poll in our environment.
  const out = execFileSync('openclaw', args, { encoding: 'utf8' });
  return out;
}

function loadState() {
  try {
    return JSON.parse(require('fs').readFileSync(STATE_FILE, 'utf8'));
  } catch {
    return { lastMessageId: null };
  }
}

function saveState(s) {
  require('fs').writeFileSync(STATE_FILE, JSON.stringify(s, null, 2));
}

function normalizePhone(p) {
  if (!p) return p;
  return p.replace(/\s+/g, '');
}

async function ingestAndScore({ phone, text, media }) {
  const ingestResp = await fetch(`${ASSET_HEALTH_BASE}/v1/ingest/whatsapp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sender: { phone }, asset_type_hint: null, text: text || '', media: media || [] })
  });
  const ingest = await ingestResp.json();
  const id = ingest.inspection_id;
  const scoreResp = await fetch(`${ASSET_HEALTH_BASE}/v1/inspections/${id}/score`);
  return await scoreResp.json();
}

async function main() {
  const state = loadState();

  // Poll recent messages.
  // We rely on `openclaw message poll --channel whatsapp --limit 20`.
  let raw;
  try {
    raw = runOpenclaw(['message', 'poll', '--channel', 'whatsapp', '--limit', '20']);
  } catch (e) {
    console.error('Failed to poll messages via openclaw CLI:', e.message);
    process.exit(1);
  }

  let messages;
  try {
    messages = JSON.parse(raw);
  } catch {
    // If CLI prints a human summary, try to find JSON blob.
    console.error('Could not parse message poll output as JSON. Output head:', raw.slice(0, 200));
    process.exit(2);
  }

  // messages is expected to be an array of message objects.
  // We'll process newest-to-oldest but stop once we hit lastMessageId.
  const list = Array.isArray(messages) ? messages : (messages.messages || []);

  for (const msg of list) {
    const mid = msg.id || msg.messageId || msg.message_id;
    if (!mid) continue;
    if (state.lastMessageId && mid === state.lastMessageId) break;

    const from = normalizePhone(msg.from || msg.author || msg.sender || msg.targetAuthor || msg.phone || msg.fromNumber);
    const body = msg.text || msg.body || msg.message || '';

    // Skip our own messages
    if (msg.fromMe === true) continue;

    if (TARGET_ALLOW.length && from && !TARGET_ALLOW.includes(from)) {
      continue;
    }

    // Only auto-reply if message contains keyword trigger to avoid spamming.
    // Trigger: starts with "asset:" or contains "asset" + a photo.
    const hasTrigger = /^asset\s*:/i.test(body) || /\basset\b/i.test(body);
    if (!hasTrigger) continue;

    // media (best-effort)
    const media = [];
    if (Array.isArray(msg.media)) {
      for (const m of msg.media) {
        media.push({ mime: m.mimeType || m.mime || 'application/octet-stream', path: m.path || m.filePath || m.url || '' });
      }
    }

    const scored = await ingestAndScore({ phone: from || 'unknown', text: body, media });
    const reply = scored.advice || `Health Index: ${scored.health_index}`;

    // Reply
    try {
      runOpenclaw(['message', 'send', '--channel', 'whatsapp', '--target', from, '--message', reply]);
      console.log('Replied to', from, 'mid', mid);
    } catch (e) {
      console.error('Failed to send reply:', e.message);
    }

    state.lastMessageId = mid;
    saveState(state);
  }
}

main().catch(err => {
  console.error(err);
  process.exit(99);
});
