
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
