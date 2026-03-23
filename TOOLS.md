# TOOLS.md - Local Notes

Skills define _how_ tools work. This file is for _your_ specifics — the stuff that's unique to your setup.

## What Goes Here

Things like:

- Camera names and locations
- SSH hosts and aliases
- Preferred voices for TTS
- Speaker/room names
- Device nicknames
- Anything environment-specific

## Examples

```markdown
### Cameras

- living-room → Main area, 180° wide angle
- front-door → Entrance, motion-triggered

### SSH

- home-server → 192.168.1.100, user: admin

### TTS

- Preferred voice: "Nova" (warm, slightly British)
- Default speaker: Kitchen HomePod
```

## Why Separate?

Skills are shared. Your setup is yours. Keeping them apart means you can update skills without losing your notes, and share skills without leaking your infrastructure.

---

Add whatever helps you do your job. This is your cheat sheet.


<!-- Self-Improve: 降低 Tool Call 重試率 -->
## Tool Call Best Practices (降低重試率)

### 常用工具注意事項
- **exec:** Command 要啱啱好，避免多餘既 whitespace 或 special characters
- **read:** Path 要用 absolute 或正確既 relative path
- **message:** WhatsApp message 要用 plaintext，避免 markdown symbols
- **browser:** 用 ref 而非 position，consistent targeting

### Error Handling
- Tool fail 左？先睇 error message 搞清楚原因
- 避免重複犯同樣既 mistake
- 有疑問先用 read 睇下文先

### Tool Call Pattern (降低重試率)
- **先用 read/探索**：未知既野唔好亂 call，先 read 相關 file/directory structure
- **一次過準備所需資訊**：需要的參數预先准备好，先 call 工具
- **避免連續 retry**：fail 一次就停，同一樣既 command 唔好重複 call 超過 2 次
- **睇清楚 error 再行動**：error message 入面已經講明原因，唔好假設
- **Path 格式**：
  - Absolute path 最穩陣：`~/.openclaw/xxx` 或 `/Users/xxx`
  - 相對 path 要 bases on workspace：`~/.openclaw/workspace/xxx`
  - **重要**：用 tilde (`~`) 開始既 path 喺 exec 中唔 work，要用 `$HOME` 或 absolute path
- **Command 格式**：
  - exec command 避免 special characters (`|`, `&&`, `$` 等)
  - 用 simple command chain
  - 有疑問用 `which`/`type` check command 是否存在
  - **避免 JSON inline**：exec 唔好直接 output JSON，用 `jq` 或寫去 temp file
- **JSON/Config 格式**：
  - 改 config 前必定 backup (`cp file file_$(date +%d%m%Y_%H%M)`)
  - 用 `grep` 搵 specific key/value 替代成個 file read
  - **JSON validation**：edit 前用 `jq` validate 個 format 啱唔啱

### Input Validation (新增)
- **檢查參數**：call tool 前 verify 所有 required params 存在
- **Type check**：確保 string/number/boolean 類型啱
- **Boundary check**：number ranges, array limits (e.g. max 10 PDFs)
- **File existence**：read/edit 前檢查 file 存在 (`test -f`)

### Error Recovery Pattern
1. **First fail** → 讀 error message，分類錯誤 (path/format/permission/network)
2. **Second fail** → 停低，用 read 探索環境，唔好假設
3. **Third fail** → 問用戶或 spawn sub-agent 做 diagnosis
