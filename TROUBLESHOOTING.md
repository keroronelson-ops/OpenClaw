# Troubleshooting List (Active)

_Last updated: 2026-03-07 (Asia/Hong_Kong)_

## Workflow rules (must follow)

- **Preflight (30 seconds)**：開波前先檢查「權限/登入/SSH key/工具是否齊全」，冇就先解決依賴，避免做到一半卡死。
- **Definition of Done (DoD)**：每個任務都要寫明驗收標準（例如：成功 send test email、成功 ssh 入 K66 跑到指定 command、成功開頁 snapshot）。
- **Verify immediately**：做完即刻驗證；驗證 fail → 直接標記 **Blocked** + 寫清楚「需要腦細做嘅一步」（例如 OAuth/OTP/手動批准權限）。
- **Timeout + fail-fast**：所有外部 command / 工具 call 設 timeout；一 hang 立即停、記錄 symptom、轉下一步。
- **Final status required**：每次收尾必須三選一：**Done / Blocked / Next step**，唔再含糊。
- **Use a code/tech-specialist model when needed**：涉及 coding/除錯/系統問題時，優先改用（或加開）更擅長技術嘅模型協助（例如 GPT / Gemini / GLM 之類），避免本模型硬頂導致半完成。

## Pending / To-Do

1. **Deep security check (host + OpenClaw)**
   - Run read-only checks (OS/network exposure, listening ports, firewall state, backups), then:
     - `openclaw security audit --deep`
     - `openclaw update status`
   - Output: summary + remediation plan (no changes without explicit approval).

2. **Open Dashboard from another computer (home network / remote)**
   - Goal: access the OpenClaw Dashboard UI from a different computer.
   - Need to determine: same LAN vs remote, and whether to use LAN bind, reverse proxy, or tailnet (recommended).

4. **Send Email (gog)**
   - Issue: `gog gmail send` hangs and gets killed (SIGTERM).
   - Action: Re-authenticate `gog` or debug network/OAuth.
   - User Request: Trouble shooting加多個send email.

5. **Agent reply becomes “mechanical / 傻吓傻吓” after tool hang**
   - Symptom: reply tone drifts to too formal/mechanical when a tool command hangs/gets killed.
   - Action: tighten response template + confirm delivery status explicitly (avoid sounding vague).

6. **Gateway / Web browsing permissions (Peekaboo + Chrome Relay)**
   - Goal: 「長期有效」控制/截圖真·瀏覽器。
   - Status: **DONE**. Node permissions toggled ON + gateway restarted; Chrome Relay attached and browser tool successfully clicked UI.
   - macOS: Privacy & Security → Accessibility + Screen Recording
     - Grant to `openclaw-node` / `openclaw-gateway` / `node` (Gateway mode; NOT Terminal).
     - After changes: restart gateway.
   - Chrome Relay: cannot fully “永久自動 attach” all tabs (security design)
     - Workaround: keep a pinned attached tab + Chrome “Continue where you left off”.

7. **K66 SSH access: avoid OTP; set key-based auth for OpenClaw**
   - Issue: K66 rejects SSH from Gateway (`Permission denied`), OTP/password is interactive and unsafe to paste in chat.
   - Action: create dedicated SSH key on Mac mini + `ssh-copy-id` to K66 (user performs OTP once), then use `ssh -i <key>` for non-interactive access.
   - Status: **DONE**. Key generated, copied, verified. Remote command (`uptime`, `ollama`) works without OTP.

8. **Test all gog functions (full suite) - DEPRIORITIZED**
   - Dependent on gog stability (currently stuck on email).

## Done (cleared from active list)

- Google OAuth for `gog`
- WhatsApp local file sending via CLI (`openclaw message send --media`)
- WhatsApp voice sending via OGG/Opus pipeline
- ffmpeg installed
- allowlist updated
- external upload hosts blocked (workaround in place)
- OpenClaw version research (completed by Main Agent; current 2026.3.2 is latest stable)
- K66 SSH access (key-based) verified (uptime/ollama run)
- Gateway / Web browsing permissions verified (Chrome Relay attach + click)
