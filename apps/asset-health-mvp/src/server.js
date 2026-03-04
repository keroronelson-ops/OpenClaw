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
  if (!fs.existsSync(INSPECTIONS_FILE)) {
    fs.writeFileSync(INSPECTIONS_FILE, JSON.stringify({ inspections: {} }, null, 2));
  }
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

// -----------------------------------------------------------------------------
// More realistic (but still calibratable) asset modelling
//
// Goal:
// - Keep MVP explainable.
// - Move from pure keyword penalties -> model families by asset domain:
//   * E&M / rotating + electrical: Weibull survival (age-driven) + condition modifiers
//   * Railway systems (signalling/OHL/telecom): repairable availability proxy (MTBF/MTTR)
//   * Civil & structures: Markov condition states (deterioration) + time-to-threshold
//
// Important:
// - Parameters below are placeholders. They must be calibrated with real data.
// -----------------------------------------------------------------------------

const ASSET_FAMILY = {
  EM: 'E&M',
  RAIL: 'RailwaySystem',
  CIVIL: 'CivilStructure',
  UNKNOWN: 'Unknown',
};

// Nominal lives / baseline MTBF/MTTR by asset type (placeholder values)
const ASSET_BASE = {
  // E&M
  pump: { family: ASSET_FAMILY.EM, nominalLifeYears: 15, weibull: { beta: 2.5, etaYears: 18 }, mttrHours: 8 },
  transformer: { family: ASSET_FAMILY.EM, nominalLifeYears: 40, weibull: { beta: 3.0, etaYears: 45 }, mttrHours: 48 },
  switchgear: { family: ASSET_FAMILY.EM, nominalLifeYears: 30, weibull: { beta: 2.8, etaYears: 35 }, mttrHours: 24 },
  cable: { family: ASSET_FAMILY.EM, nominalLifeYears: 35, weibull: { beta: 2.2, etaYears: 40 }, mttrHours: 36 },
  escalator: { family: ASSET_FAMILY.EM, nominalLifeYears: 20, weibull: { beta: 2.4, etaYears: 22 }, mttrHours: 12 },
  lift: { family: ASSET_FAMILY.EM, nominalLifeYears: 25, weibull: { beta: 2.4, etaYears: 28 }, mttrHours: 10 },
  hvac: { family: ASSET_FAMILY.EM, nominalLifeYears: 18, weibull: { beta: 2.3, etaYears: 20 }, mttrHours: 6 },

  // Railway systems
  signalling: { family: ASSET_FAMILY.RAIL, mtbfHours: 2000, mttrHours: 4, nominalLifeYears: 25 },
  point_machine: { family: ASSET_FAMILY.RAIL, mtbfHours: 1500, mttrHours: 6, nominalLifeYears: 20 },
  axle_counter: { family: ASSET_FAMILY.RAIL, mtbfHours: 5000, mttrHours: 2, nominalLifeYears: 20 },
  track_circuit: { family: ASSET_FAMILY.RAIL, mtbfHours: 2500, mttrHours: 3, nominalLifeYears: 20 },
  telecom: { family: ASSET_FAMILY.RAIL, mtbfHours: 8000, mttrHours: 2, nominalLifeYears: 15 },
  ohl: { family: ASSET_FAMILY.RAIL, mtbfHours: 6000, mttrHours: 8, nominalLifeYears: 25 },
  traction_power: { family: ASSET_FAMILY.RAIL, mtbfHours: 4000, mttrHours: 10, nominalLifeYears: 30 },
  track: { family: ASSET_FAMILY.RAIL, mtbfHours: 12000, mttrHours: 10, nominalLifeYears: 25 },

  // Civil/structures
  bridge: { family: ASSET_FAMILY.CIVIL, nominalLifeYears: 100, markov: { pStayBase: 0.92 }, mttrHours: 240 },
  tunnel: { family: ASSET_FAMILY.CIVIL, nominalLifeYears: 120, markov: { pStayBase: 0.94 }, mttrHours: 240 },
  retaining_wall: { family: ASSET_FAMILY.CIVIL, nominalLifeYears: 80, markov: { pStayBase: 0.93 }, mttrHours: 168 },
  drainage: { family: ASSET_FAMILY.CIVIL, nominalLifeYears: 50, markov: { pStayBase: 0.90 }, mttrHours: 72 },
  earthwork: { family: ASSET_FAMILY.CIVIL, nominalLifeYears: 60, markov: { pStayBase: 0.91 }, mttrHours: 120 },

  default: { family: ASSET_FAMILY.UNKNOWN, nominalLifeYears: 25, weibull: { beta: 2.3, etaYears: 28 }, mttrHours: 24 },
};

// Symptom severities -> condition modifiers (0..1)
const SYMPTOMS = [
  { re: /leak|leakage|oil leak|water leak/i, s: 0.7, label: 'Leakage' },
  { re: /vibration|vibrating|abnormal vibration/i, s: 0.6, label: 'Abnormal vibration' },
  { re: /noise|abnormal noise/i, s: 0.4, label: 'Abnormal noise' },
  { re: /corrosion|rust|oxidation/i, s: 0.4, label: 'Corrosion/rust' },
  { re: /overheat|overheating|hot|thermal/i, s: 0.7, label: 'Overheating' },
  { re: /crack|cracking/i, s: 0.6, label: 'Cracking' },
  { re: /spall|spalling/i, s: 0.5, label: 'Spalling' },
  { re: /settlement|subsidence|tilt/i, s: 0.6, label: 'Settlement/tilt' },
  { re: /scour/i, s: 0.7, label: 'Scour' },
  { re: /urgent|immediate|shutdown|tripped|failure|outage/i, s: 1.0, label: 'Failure/urgent indicators' },
];

const ENV_EXPOSURE = [
  { re: /coastal|salt|marine|seawater/i, k: 0.25, label: 'Coastal/salt exposure' },
  { re: /tunnel|underground|subway/i, k: 0.10, label: 'Underground exposure' },
  { re: /wet|water ingress|flood|drainage/i, k: 0.20, label: 'Water exposure' },
  { re: /heavy traffic|high tonnage|overload/i, k: 0.15, label: 'High utilisation/loading' },
  { re: /dust|pollution|industrial/i, k: 0.10, label: 'Pollution/dust exposure' },
];

function clamp(x, lo, hi) {
  return Math.max(lo, Math.min(hi, x));
}

function findFirstYear(text) {
  const nowYear = new Date().getFullYear();
  const m = text.match(/\b(19\d{2}|20\d{2})\b/);
  if (!m) return null;
  const y = parseInt(m[1], 10);
  if (y < 1900 || y > nowYear) return null;
  return y;
}

function inferAssetTypeHint(text) {
  const t = text.toLowerCase();
  // Very light heuristic. Prefer explicit asset_type_hint from payload.
  if (/(point machine|switch machine)/.test(t)) return 'point_machine';
  if (/(axle counter)/.test(t)) return 'axle_counter';
  if (/(track circuit)/.test(t)) return 'track_circuit';
  if (/(signalling|signal)/.test(t)) return 'signalling';
  if (/(ohl|ole|overhead line|catenary|contact wire)/.test(t)) return 'ohl';
  if (/(traction power|substation|rectifier)/.test(t)) return 'traction_power';
  if (/(escalator)/.test(t)) return 'escalator';
  if (/(lift|elevator)/.test(t)) return 'lift';
  if (/(hvac|chiller|air[- ]?con|aircon)/.test(t)) return 'hvac';
  if (/(transformer)/.test(t)) return 'transformer';
  if (/(switchgear)/.test(t)) return 'switchgear';
  if (/(cable)/.test(t)) return 'cable';
  if (/(pump)/.test(t)) return 'pump';
  if (/(bridge|viaduct)/.test(t)) return 'bridge';
  if (/(tunnel)/.test(t)) return 'tunnel';
  if (/(retaining wall)/.test(t)) return 'retaining_wall';
  if (/(earthwork|slope|embankment|cutting)/.test(t)) return 'earthwork';
  if (/(drainage|culvert|channel|sump)/.test(t)) return 'drainage';
  if (/(track|rail)/.test(t)) return 'track';
  if (/(telecom|fibre|radio|transmission)/.test(t)) return 'telecom';
  return null;
}

function computeEvidenceConfidence({ text, mediaCount }) {
  // Evidence completeness (not statistical confidence)
  let confidence = 0.35;
  if (mediaCount >= 1) confidence += 0.20;
  if (mediaCount >= 3) confidence += 0.10;
  if (/\b(19\d{2}|20\d{2})\b/.test(text)) confidence += 0.10; // year present
  if (/\b[A-Z]{1,3}-?\d{2,5}\b/.test(text)) confidence += 0.10; // tag-like token
  if (/\b(inspect|inspection|rating|grade|condition)\b/i.test(text)) confidence += 0.05;
  return clamp(confidence, 0.10, 0.95);
}

function extractSymptomSeverity(text) {
  const found = [];
  let s = 0;
  for (const item of SYMPTOMS) {
    if (item.re.test(text)) {
      found.push(item.label);
      s = Math.max(s, item.s);
    }
  }
  return { severity: clamp(s, 0, 1), found };
}

function extractExposureFactor(text) {
  let k = 0;
  const found = [];
  for (const e of ENV_EXPOSURE) {
    if (e.re.test(text)) {
      found.push(e.label);
      k += e.k;
    }
  }
  return { k: clamp(k, 0, 0.60), found };
}

function weibullSurvival(tYears, beta, etaYears) {
  // S(t)=exp(-(t/eta)^beta)
  if (tYears <= 0) return 1.0;
  return Math.exp(-Math.pow(tYears / etaYears, beta));
}

function weibullConditionalPoF(tYears, horizonYears, beta, etaYears) {
  // PoF within horizon given survived to t: 1 - S(t+h)/S(t)
  const S_t = weibullSurvival(tYears, beta, etaYears);
  const S_th = weibullSurvival(tYears + horizonYears, beta, etaYears);
  if (S_t <= 0) return 1.0;
  return clamp(1 - (S_th / S_t), 0, 1);
}

function exponentialPoF(lambdaPerHour, horizonHours) {
  // PoF over horizon: 1-exp(-lambda*t)
  return clamp(1 - Math.exp(-lambdaPerHour * horizonHours), 0, 1);
}

function markovForecastYearsToState5({ startState, pStay, maxYears = 200 }) {
  // Simple expected-time forecast using geometric approximation:
  // Each year, with probability (1-pStay) you worsen by 1 state.
  // Expected years per state advance ~ 1/(1-pStay)
  const steps = Math.max(0, 5 - startState);
  const expectedYearsPerStep = 1 / Math.max(1e-6, (1 - pStay));
  return Math.min(maxYears, steps * expectedYearsPerStep);
}

function inferConditionState(text) {
  // Try to infer a condition state for civil assets from keywords.
  // State: 1 (good) .. 5 (severe)
  // You can also accept explicit patterns like "CS=3" or "state 4".
  const explicit = text.match(/\b(state|cs|condition state)\s*[:=]?\s*([1-5])\b/i);
  if (explicit) return parseInt(explicit[2], 10);

  // heuristic severity -> state
  if (/failed|collapse|closed|imminent/i.test(text)) return 5;
  if (/critical|severe|major spall|major crack|major leakage/i.test(text)) return 4;
  if (/moderate|fair|spall|crack|leakage/i.test(text)) return 3;
  if (/minor|good/i.test(text)) return 2;
  return 2; // default slightly conservative
}

function deriveCriticality({ pof1y, confidence, symptomSeverity }) {
  // Priority band based on PoF + symptom signal. Confidence reduces assertiveness.
  const p = clamp(pof1y + 0.2 * symptomSeverity, 0, 1);
  const adj = p * (0.7 + 0.3 * confidence);
  if (adj >= 0.30) return 'high';
  if (adj >= 0.10) return 'medium';
  return 'low';
}

function scoreInspection(insp) {
  const text = (insp.text || '').toString();
  const mediaCount = Array.isArray(insp.media) ? insp.media.length : 0;

  let assetType = (insp.asset_type_hint || insp.asset_type || '').toString().trim().toLowerCase();
  if (!assetType) assetType = inferAssetTypeHint(text) || 'default';

  const base = ASSET_BASE[assetType] || ASSET_BASE.default;

  const installYear = findFirstYear(text);
  const nowYear = new Date().getFullYear();
  const ageYears = installYear ? Math.max(0, nowYear - installYear) : null;

  const confidence = computeEvidenceConfidence({ text, mediaCount });
  const { severity: symptomSeverity, found: symptomFound } = extractSymptomSeverity(text);
  const { k: exposureK, found: exposureFound } = extractExposureFactor(text);

  const factors = [];
  if (installYear) factors.push({ type: 'input', reason: `Install year detected: ${installYear}` });
  if (symptomFound.length) factors.push({ type: 'condition', reason: `Symptoms: ${symptomFound.join(', ')}` });
  if (exposureFound.length) factors.push({ type: 'environment', reason: `Exposure: ${exposureFound.join(', ')}` });

  const horizon1y = 1;
  const horizon5y = 5;

  let family = base.family || ASSET_FAMILY.UNKNOWN;
  let health_index = 80;
  let pof_1y = 0.05;
  let pof_5y = 0.20;
  let availability = null;
  let condition_state = null;

  // --- family-specific model ---

  if (family === ASSET_FAMILY.EM) {
    // Weibull survival, then modify PoF using condition/exposure multipliers.
    const beta = base.weibull?.beta || ASSET_BASE.default.weibull.beta;
    const eta = base.weibull?.etaYears || ASSET_BASE.default.weibull.etaYears;

    const t = ageYears !== null ? ageYears : Math.min(eta * 0.4, 10); // default assumption

    let p1 = weibullConditionalPoF(t, horizon1y, beta, eta);
    let p5 = weibullConditionalPoF(t, horizon5y, beta, eta);

    // Condition/exposure multipliers (bounded)
    const mCond = 1 + 0.9 * symptomSeverity; // up to 1.9
    const mEnv = 1 + exposureK; // up to 1.6
    p1 = clamp(p1 * mCond * mEnv, 0, 1);
    p5 = clamp(p5 * mCond * mEnv, 0, 1);

    pof_1y = p1;
    pof_5y = p5;

    // Health index proxy: combine age wear-out + condition indicators.
    const ageFrac = ageYears !== null ? clamp(ageYears / (base.nominalLifeYears || 25), 0, 2) : 0.6;
    const agePenalty = 35 * clamp(ageFrac, 0, 1);
    const condPenalty = 45 * symptomSeverity;
    const envPenalty = 20 * exposureK;
    health_index = clamp(Math.round(100 - agePenalty - condPenalty - envPenalty), 0, 100);

    factors.push({ type: 'model', reason: `E&M model: Weibull(beta=${beta}, eta=${eta}y) + condition/exposure multipliers` });
  } else if (family === ASSET_FAMILY.RAIL) {
    // Repairable system proxy: MTBF/MTTR -> availability, and exponential PoF on horizon.
    // Use a baseline lambda = 1/MTBF and then increase lambda by condition/exposure.
    const mtbf = base.mtbfHours || 4000;
    const mttr = base.mttrHours || 6;

    let lambda = 1 / Math.max(1, mtbf); // per hour
    // increase failure intensity with symptoms & exposure
    lambda *= (1 + 1.2 * symptomSeverity) * (1 + exposureK);

    const p1 = exponentialPoF(lambda, 365 * 24);
    const p5 = exponentialPoF(lambda, 5 * 365 * 24);
    pof_1y = p1;
    pof_5y = p5;

    // Availability
    availability = clamp(mtbf / (mtbf + mttr), 0, 1);

    // HI proxy: degrade with PoF and with availability deficit
    const availPenalty = (1 - availability) * 120; // scale
    const pofPenalty = pof_1y * 120;
    const envPenalty = exposureK * 20;
    health_index = clamp(Math.round(100 - availPenalty - pofPenalty - envPenalty), 0, 100);

    factors.push({ type: 'model', reason: `Railway system model: exponential(λ=1/MTBF) with MTBF=${mtbf}h, MTTR=${mttr}h` });
  } else if (family === ASSET_FAMILY.CIVIL) {
    // Civil: Markov condition states deterioration.
    condition_state = inferConditionState(text);

    // Adjust deterioration speed (pStay) by exposure & symptoms
    const pStayBase = base.markov?.pStayBase ?? 0.92;
    let pStay = pStayBase - 0.10 * symptomSeverity - 0.08 * exposureK;
    pStay = clamp(pStay, 0.70, 0.98);

    // Forecast expected years to reach state 5
    const yearsToState5 = markovForecastYearsToState5({ startState: condition_state, pStay });

    // Convert to RUL-like PoF: assume "failure" threshold at state 5 within horizon.
    // Simple mapping (not rigorous): PoF1y increases when close to state 5.
    const proximity = clamp(1 - yearsToState5 / 20, 0, 1); // if <20y to severe, grows
    pof_1y = clamp(0.03 + 0.35 * proximity, 0, 1);
    pof_5y = clamp(0.08 + 0.60 * proximity, 0, 1);

    // HI mapping by condition state
    // State 1 best, state 5 worst.
    const stateBaseHI = { 1: 95, 2: 85, 3: 65, 4: 40, 5: 15 };
    health_index = stateBaseHI[condition_state] ?? 75;
    // apply modifiers
    health_index = clamp(Math.round(health_index - 25 * symptomSeverity - 15 * exposureK), 0, 100);

    factors.push({ type: 'model', reason: `Civil/structure model: Markov states (pStay=${pStay.toFixed(2)}), start state=${condition_state}` });
    factors.push({ type: 'forecast', reason: `Expected time to reach state 5 ≈ ${yearsToState5.toFixed(1)} years (placeholder)` });
  } else {
    // fallback
    const beta = ASSET_BASE.default.weibull.beta;
    const eta = ASSET_BASE.default.weibull.etaYears;
    const t = ageYears !== null ? ageYears : 10;
    pof_1y = weibullConditionalPoF(t, horizon1y, beta, eta);
    pof_5y = weibullConditionalPoF(t, horizon5y, beta, eta);
    health_index = clamp(Math.round(85 - 50 * symptomSeverity - 20 * exposureK), 0, 100);
    factors.push({ type: 'model', reason: 'Fallback: Weibull + simple modifiers' });
  }

  // RUL band: map from HI and/or PoF.
  const nominalLifeYears = base.nominalLifeYears || 25;
  const ageComponentYears = ageYears !== null ? ageYears : nominalLifeYears * 0.4;

  // Conservative mid RUL: remaining nominal life scaled by HI and reduced by PoF.
  const remainingNominalYears = Math.max(0, nominalLifeYears - ageComponentYears);
  let rulMidYears = remainingNominalYears * Math.pow(health_index / 100, 0.9) * (1 - 0.6 * pof_1y);
  rulMidYears = clamp(rulMidYears, 0, nominalLifeYears);

  const rul_days_mid = Math.round(rulMidYears * 365);
  const rul_days_low = Math.max(0, Math.round(rul_days_mid * 0.6));
  const rul_days_high = Math.max(0, Math.round(rul_days_mid * 1.4));

  const criticality = deriveCriticality({ pof1y: pof_1y, confidence, symptomSeverity });

  const advice = buildAdvice({
    assetType,
    family,
    health_index,
    pof_1y,
    pof_5y,
    availability,
    condition_state,
    rul_days_low,
    rul_days_mid,
    rul_days_high,
    criticality,
    confidence,
    symptomFound,
    exposureFound,
  });

  return {
    asset_type: assetType,
    asset_family: family,

    // Core outputs (backward compatible)
    health_index,
    rul_days_low,
    rul_days_mid,
    rul_days_high,
    criticality,
    confidence,
    factors,

    // New modelling outputs
    pof_1y,
    pof_5y,
    availability,
    condition_state,

    model_version: 'mvp-hybrid-0.2',
    advice,
  };
}

function buildAdvice({
  assetType,
  family,
  health_index,
  pof_1y,
  pof_5y,
  availability,
  condition_state,
  rul_days_low,
  rul_days_mid,
  rul_days_high,
  criticality,
  confidence,
  symptomFound,
  exposureFound,
}) {
  // Keep advice English to avoid mismatching recipient language preferences.
  // (OpenClaw can localize later per recipient.)

  const lines = [];
  lines.push(`Asset type: ${assetType || 'unknown'}`);
  lines.push(`Model family: ${family}`);
  if (condition_state !== null && condition_state !== undefined) {
    lines.push(`Condition state (1=good..5=severe): ${condition_state}`);
  }
  lines.push(`Health Index (HI): ${health_index}/100 (priority: ${criticality})`);
  lines.push(`PoF (next 1y): ${(pof_1y * 100).toFixed(1)}%`);
  lines.push(`PoF (next 5y): ${(pof_5y * 100).toFixed(1)}%`);
  if (availability !== null && availability !== undefined) {
    lines.push(`Availability proxy: ${(availability * 100).toFixed(2)}%`);
  }
  lines.push(`RUL (indicative): ${rul_days_low}–${rul_days_high} days (mid ${rul_days_mid} days)`);

  if (symptomFound?.length) lines.push(`Detected symptoms: ${symptomFound.join(', ')}`);
  if (exposureFound?.length) lines.push(`Exposure modifiers: ${exposureFound.join(', ')}`);

  lines.push(`Evidence confidence (completeness): ${(confidence * 100).toFixed(0)}%`);

  // Action guidance
  if (criticality === 'high') {
    lines.push('Recommended action: Inspect within 24–72 hours. Prepare immediate mitigation and resources.');
  } else if (criticality === 'medium') {
    lines.push('Recommended action: Inspect within 7 days. Plan a maintenance/renewal window and monitor trend.');
  } else {
    lines.push('Recommended action: Routine monitoring and scheduled inspection.');
  }

  lines.push('Note: MVP parameters are placeholders; calibrate with asset history + inspection data for real deployment.');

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
