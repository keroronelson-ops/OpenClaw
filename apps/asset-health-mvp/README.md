# Asset Health MVP (WhatsApp → CNAIM-like HI/RUL)

This is an MVP prototype service to support the asset-management study:

- Ingest a WhatsApp-style submission: **asset photo metadata + background text + asset type**
- Compute a **CNAIM-like Health Index (0–100)** and an indicative **Residual Useful Life (RUL) range**
- Return **advice text** suitable to be sent back via WhatsApp

> Note: This MVP is rule-based and explainable. It is intentionally designed to be easy to calibrate later.

## Quick start

```bash
cd apps/asset-health-mvp
npm install
PORT=5055 node src/server.js
```

Health check:

```bash
curl -sS http://127.0.0.1:5055/health
```

## API

### 1) Ingest (WhatsApp-style)

```bash
curl -sS http://127.0.0.1:5055/v1/ingest/whatsapp \
  -H 'Content-Type: application/json' \
  -d '{
    "sender": {"phone": "+85291769652"},
    "asset_type_hint": "pump",
    "text": "Pump P-101 leakage and vibration. Installed 2018, last overhaul 2023.",
    "media": [
      {"mime":"image/jpeg","path":"/path/to/photo1.jpg"}
    ]
  }'
```

Response:

```json
{ "inspection_id": "..." }
```

### 2) Get inspection

```bash
curl -sS http://127.0.0.1:5055/v1/inspections/<id>
```

### 3) Get score (HI/RUL/advice)

```bash
curl -sS http://127.0.0.1:5055/v1/inspections/<id>/score
```

## Data storage

MVP persistence is a simple JSON file:

- `data/inspections.json`

## Next integration step (OpenClaw)

OpenClaw can:
1) receive inbound WhatsApp messages (text + media),
2) call this service `POST /v1/ingest/whatsapp`,
3) read back the score from `GET /v1/inspections/:id/score`,
4) send the advice back with `message.send`.

