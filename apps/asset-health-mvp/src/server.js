const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

const DATA_DIR = path.join(__dirname, '..', 'data');
const INSPECTIONS_FILE = path.join(DATA_DIR, 'inspections.json');

function ensureStore() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(INSPECTIONS_FILE)) fs.writeFileSync(INSPECTIONS_FILE, JSON.stringify({ inspections: {} }, null, 2));
}

function loadStore() {
  ensureStore();
  return JSON.parse(fs.readFileSync(INSPECTIONS_FILE, 'utf-8'));
}

function saveStore(store) {
  fs.writeFileSync(INSPECTIONS_FILE, JSON.stringify(store, null, 2));
}

function newId() {
  // good enough for MVP
  return 'insp_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 10);
}

// --- CNAIM-like scoring (rule-based placeholder) ---

const NOMINAL_LIFE_YEARS = {
  pump: 15,
  transformer: 40,
  cable: 35,
  switchgear: 30,
  bridge: 100,
  tunnel: 120,
  track: 25,
  default: 25,
};

const KEYWORD_PENALTIES = [
  { re: /leak|leakage|oil leak|water leak/i, w: 35, factor: 'Leakage reported' },
  { re: /vibration|vibrating|abnormal vibration/i, w: 25, factor: 'Abnormal vibration' },
  { re: /noise|abnormal noise/i, w: 15, factor: 'Abnormal noise' },
  { re: /corrosion|rust/i, w: 15, factor: 'Corrosion/rust' },
  { re: /overheat|overheating|hot/i, w: 30, factor: 'Overheating' },
  { re: /crack|cracking/i, w: 25, factor: 'Cracking' },
  { re: /spall|spalling/i, w: 20, factor: 'Spalling' },
  { re: /urgent|immediate|shutdown|tripped|failure/i, w: 40, factor: 'High urgency / failure symptoms' },
];

function scoreInspection(insp) {
  const text = (insp.text || '').toString();
  const assetType = (insp.asset_type_hint || insp.asset_type || 'default').toLowerCase();

  let hi = 100;
  const factors = [];

  for (const k of KEYWORD_PENALTIES) {
    if (k.re.test(text)) {
      hi -= k.w;
      factors.push({ type: 'penalty', weight: k.w, reason: k.factor });
    }
  }

  // Evidence completeness (very simple)
  const mediaCount = Array.isArray(insp.media) ? insp.media.length : 0;
  let confidence = 0.4;
  if (mediaCount >= 1) confidence += 0.2;
  if (mediaCount >= 3) confidence += 0.1;
  if (/\b(19\d{2}|20\d{2})\b/.test(text)) confidence += 0.1; // year present
  if (/\b[A-Z]{1,3}-?\d{2,5}\b/.test(text)) confidence += 0.1; // tag-like token
  confidence = Math.max(0.1, Math.min(0.95, confidence));

  hi = Math.max(0, Math.min(100, hi));

  // RUL estimation: (HI% of nominal life) minus age component if install year present
  const nominal = NOMINAL_LIFE_YEARS[assetType] || NOMINAL_LIFE_YEARS.default;

  const nowYear = new Date().getFullYear();
  const yearMatch = text.match(/\b(19\d{2}|20\d{2})\b/);
  let ageYears = null;
  if (yearMatch) {
    const y = parseInt(yearMatch[1], 10);
    if (y >= 1900 && y <= nowYear) ageYears = Math.max(0, nowYear - y);
  }

  let rulMidDays = Math.round((hi / 100) ** 1.2 * nominal * 365);
  if (ageYears !== null) {
    rulMidDays = Math.max(0, rulMidDays - Math.round(ageYears * 0.5 * 365));
    factors.push({ type: 'modifier', reason: `Age considered (${ageYears} years since ${yearMatch[1]})` });
  }

  const rulLowDays = Math.max(0, Math.round(rulMidDays * 0.6));
  const rulHighDays = Math.max(0, Math.round(rulMidDays * 1.4));

  let criticality = 'medium';
  if (hi <= 30) criticality = 'high';
  else if (hi >= 70) criticality = 'low';

  const advice = buildAdvice({ assetType, hi, criticality, rulMidDays, rulLowDays, rulHighDays, text });

  return {
    health_index: hi,
    rul_days_low: rulLowDays,
    rul_days_mid: rulMidDays,
    rul_days_high: rulHighDays,
    criticality,
    confidence,
    factors,
    model_version: 'mvp-rulebased-0.1',
    advice,
  };
}

function buildAdvice({ assetType, hi, criticality, rulMidDays, rulLowDays, rulHighDays, text }) {
  const lines = [];
  lines.push(`Asset type: ${assetType || 'unknown'}`);
  lines.push(`Health Index (CNAIM-like): ${hi}/100 (${criticality} priority)`);
  lines.push(`Residual life (indicative): ${rulLowDays}–${rulHighDays} days (mid ${rulMidDays} days)`);

  // simple action rules
  if (criticality === 'high') {
    lines.push('Recommended action: Arrange inspection within 24–72 hours. Consider immediate mitigation and prepare repair resources.');
  } else if (criticality === 'medium') {
    lines.push('Recommended action: Inspect within 7 days. Plan corrective maintenance window and monitor condition trend.');
  } else {
    lines.push('Recommended action: Routine monitoring and scheduled inspection.');
  }

  // include detected symptom hints
  const symptoms = [];
  if (/leak|leakage/i.test(text)) symptoms.push('leakage');
  if (/vibration|vibrating/i.test(text)) symptoms.push('vibration');
  if (/crack|cracking/i.test(text)) symptoms.push('cracking');
  if (/corrosion|rust/i.test(text)) symptoms.push('corrosion');
  if (/overheat|overheating|hot/i.test(text)) symptoms.push('overheating');
  if (symptoms.length) lines.push(`Detected cues: ${symptoms.join(', ')}`);

  return lines.join('\n');
}

// --- routes ---

app.get('/health', (req, res) => res.json({ ok: true }));

app.post('/v1/ingest/whatsapp', (req, res) => {
  const payload = req.body || {};
  const inspId = newId();

  const inspection = {
    id: inspId,
    created_at: new Date().toISOString(),
    sender: payload.sender || null,
    asset_type_hint: payload.asset_type_hint || null,
    text: payload.text || '',
    media: Array.isArray(payload.media) ? payload.media : [],
    raw_payload: payload,
  };

  const store = loadStore();
  store.inspections[inspId] = inspection;
  saveStore(store);

  res.json({ inspection_id: inspId });
});

app.get('/v1/inspections/:id', (req, res) => {
  const id = req.params.id;
  const store = loadStore();
  const insp = store.inspections[id];
  if (!insp) return res.status(404).json({ error: 'not_found' });
  res.json(insp);
});

app.get('/v1/inspections/:id/score', (req, res) => {
  const id = req.params.id;
  const store = loadStore();
  const insp = store.inspections[id];
  if (!insp) return res.status(404).json({ error: 'not_found' });

  const score = scoreInspection(insp);
  // store last score for audit
  insp.last_score = { ...score, scored_at: new Date().toISOString() };
  store.inspections[id] = insp;
  saveStore(store);

  res.json({ inspection_id: id, ...score });
});

const port = parseInt(process.env.PORT || '5055', 10);
app.listen(port, '127.0.0.1', () => {
  console.log(`asset-health-mvp listening on http://127.0.0.1:${port}`);
});
