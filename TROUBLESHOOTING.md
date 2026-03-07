# Troubleshooting List (Active)

_Last updated: 2026-03-07 (Asia/Hong_Kong)_

## Pending / To-Do

1. **Deep security check (host + OpenClaw)**
   - Run read-only checks (OS/network exposure, listening ports, firewall state, backups), then:
     - `openclaw security audit --deep`
     - `openclaw update status`
   - Output: summary + remediation plan (no changes without explicit approval).

2. **Open Dashboard from another computer (home network / remote)**
   - Goal: access the OpenClaw Dashboard UI from a different computer.
   - Need to determine: same LAN vs remote, and whether to use LAN bind, reverse proxy, or tailnet (recommended).

3. **Assign OpenClaw version research (1/2/3) to K66**
   - Status: **In progress** (K66 node paired + connected; research running).

4. **Send Email (gog)**
   - Issue: `gog gmail send` hangs and gets killed (SIGTERM).
   - Action: Re-authenticate `gog` or debug network/OAuth.
   - User Request: Trouble shooting加多個send email.

5. **Agent reply becomes “mechanical / 傻吓傻吓” after tool hang**
   - Symptom: reply tone drifts to too formal/mechanical when a tool command hangs/gets killed.
   - Action: tighten response template + confirm delivery status explicitly (avoid sounding vague).

6. **Gateway / Web browsing permissions (Peekaboo + Chrome Relay)**
   - Goal: 「長期有效」控制/截圖真·瀏覽器。
   - macOS: Privacy & Security → Accessibility + Screen Recording
     - Grant to `openclaw-node` / `openclaw-gateway` / `node` (Gateway mode; NOT Terminal).
     - After changes: restart gateway.
   - Chrome Relay: cannot fully “永久自動 attach” all tabs (security design)
     - Workaround: keep a pinned attached tab + Chrome “Continue where you left off”.

## Done (cleared from active list)

- Google OAuth for `gog`
- WhatsApp local file sending via CLI (`openclaw message send --media`)
- WhatsApp voice sending via OGG/Opus pipeline
- ffmpeg installed
- allowlist updated
- external upload hosts blocked (workaround in place)
