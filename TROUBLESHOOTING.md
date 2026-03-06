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
   - Blocked until K66 is paired as a node (no pending pairing requests currently).

## Done (cleared from active list)

- Google OAuth for `gog`
- WhatsApp local file sending via CLI (`openclaw message send --media`)
- WhatsApp voice sending via OGG/Opus pipeline
- ffmpeg installed
- allowlist updated
- external upload hosts blocked (workaround in place)
