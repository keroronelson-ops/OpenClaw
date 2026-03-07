
## File Sending (WhatsApp / Local)

**Problem:**
- `message` tool does not natively support `file_path` for local uploads (only URLs).
- External file hosts (catbox, 0x0.st) are blocked by the network/ISP.

**Solution:**
Use the **OpenClaw CLI** via `exec` to send local files. The CLI bypasses the tool's URL requirement.

**Command:**
```bash
openclaw message send --channel whatsapp --target <E.164_NUMBER> --message "<CAPTION>" --media <LOCAL_PATH>
```

**Critical Requirement:**
- The `<LOCAL_PATH>` **MUST** be inside the OpenClaw Workspace (`/Users/nelsonklng/.openclaw/workspace/`) or allowed state directories.
- Move files to workspace *before* sending.

**Example:**
```bash
mv /tmp/report.pdf /Users/nelsonklng/.openclaw/workspace/report.pdf
openclaw message send --channel whatsapp --target +85291769652 --message "Here is the report" --media /Users/nelsonklng/.openclaw/workspace/report.pdf
```

## WhatsApp Voice Note (iPhone default) — Cantonese, friendly, no profanity

**Known-good pipeline (works on iPhone WhatsApp):**
1) Generate Cantonese audio locally with macOS `say`.
2) Convert to **OGG/Opus** with `ffmpeg`.
3) Send via OpenClaw CLI using `openclaw message send --media`.

```bash
# 1) TTS (Cantonese)
say -v Sinji "腦細你好呀！今日辛苦晒。食咗飯未？有咩要我幫手，隨時同我講啦。" \
  -o ~/.openclaw/workspace/greeting.aiff

# 2) Convert to OGG/Opus (WhatsApp-friendly)
ffmpeg -y -i ~/.openclaw/workspace/greeting.aiff \
  -c:a libopus -b:a 16k -vbr on \
  ~/.openclaw/workspace/greeting.ogg

# 3) Send (local media must be under an allowed dir, e.g. ~/.openclaw/workspace)
openclaw message send --channel whatsapp --target +85291769652 \
  --message "廣東話問候語音（輕鬆、無粗口）" \
  --media ~/.openclaw/workspace/greeting.ogg
```

**Notes:**
- Avoid English pinyin speech; it sounds unnatural.
- True male Cantonese `say` voice may not be available; if needed, either:
  - configure a proper male Cantonese TTS (e.g. Google Cloud TTS), or
  - use pitch-shift as a fallback.

## Web browsing / web access tools

- `browser`：OpenClaw 內置瀏覽器控制（可開頁、點擊、輸入、截圖/快照）。
  - 可用 profile：
    - `profile="openclaw"`（隔離瀏覽器）
    - `profile="chrome"`（接管你現有 Chrome tab；要你先喺個 tab 撳 Browser Relay「attach」）
- `web_fetch`：直接抓取網頁 HTML 再抽取成文字/markdown（快，但對 Cloudflare/JS-heavy 網站常常會失敗）。
- `web_search` / `ollama_web_search`：搜尋網頁（攞標題/摘要/連結），唔等於真係開到頁面。
- Peekaboo（UI automation）：可以操作/截圖你部 Mac 上面真·Chrome/Safari 嘅畫面，間接「瀏覽」網站；但遇到 CAPTCHA/登入/Cloudflare 一樣可能卡住，而且要有 Screen Recording/Accessibility 權限。

常見開唔到原因（例如馬會 HKJC）：Cloudflare/WAF、地區/年齡限制、需要 JS、需要登入／CAPTCHA。

## Microsoft Word automation (macOS)

### Open Word
```bash
open -a "Microsoft Word" || open -a "Word"
```

### Create a new document, type text, and save to Desktop (editable .docx)
**Most reliable method:** AppleScript (doesn't depend on UI coordinates).

```bash
FILE="$HOME/Desktop/OpenClaw_Test.docx"
TEXT=$'Hello Nelson!\n\nThis document was created automatically by OpenClaw.\n\nRegards,\nOpenClaw'

/usr/bin/osascript <<OSA
set outPath to POSIX file "${FILE}"
set theText to "${TEXT}"

tell application "Microsoft Word"
	activate
	set newDoc to make new document
	set content of text object of newDoc to theText
	save as newDoc file name outPath
end tell
OSA

ls -la "$FILE"
```

### Permissions / Troubleshooting
- If AppleScript prompts for permission, allow **Terminal/OpenClaw** to control **Microsoft Word**.
- If using UI automation (Peekaboo) instead, ensure:
  - Privacy & Security → **Screen Recording** = Granted
  - Privacy & Security → **Accessibility** = Granted
