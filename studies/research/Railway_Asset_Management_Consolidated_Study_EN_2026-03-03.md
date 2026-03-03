# Railway Asset Management Consolidated Study (English)

**Scope:** Railway assets (all types, including civil/structural) + modelling methods beyond CNAIM + guidance for building models where CNAIM is not applicable.

**Consolidated from previous studies (Feb 26, 2026):**
- Asset management modelling overview + multiple methodologies (ISO 55000, PAS 55, IAM, RCM, RBI, etc.)
- CNAIM methodology (Ofgem) summary + health/criticality indices
- CNAIM bridge/structural adaptation framework and bridge management models

**Date:** March 3, 2026
**Author:** Keroro Research Assistant

---

## 1. Executive Summary

This consolidated study extends prior work on general asset management and CNAIM by focusing on **railway infrastructure and systems**, including **civil and structural assets** (bridges, tunnels, earthworks, drainage, stations) alongside **rail systems** (track, electrification, signalling, telecoms, rolling stock interfaces, depot assets).

Key outcomes:
1. A **railway asset taxonomy** suitable for ISO 55001-aligned asset registers.
2. A **model catalogue** (deterministic, probabilistic, reliability, risk, and optimization) that can cover most railway asset classes.
3. A practical blueprint for building **new domain models** for asset classes not directly supported by CNAIM.

---

## 2. Standards and Asset Management System (AMS) Foundations

### 2.1 ISO 55000 series (system-level requirements)

ISO 55000/55001/55002 define the management system and governance requirements (value, lifecycle, risk, continual improvement). For railways, this typically maps to:
- Asset management policy and strategy
- Line-of-sight objectives (safety, reliability, capacity, cost, environment)
- Asset register + configuration management
- Risk management and assurance
- Planning and optimization across lifecycle

### 2.2 PAS 55 and IAM Framework

PAS 55 and the IAM framework provide implementation guidance and maturity models that are often used for gap assessment and continuous improvement.

---

## 3. Railway Asset Taxonomy (All Asset Types)

A practical taxonomy (expandable) for a railway asset register.

### 3.1 Civil and Structural Assets

- **Bridges and viaducts**: superstructure, substructure, bearings, joints, parapets, foundations
- **Tunnels and underground structures**: lining, invert, waterproofing, ventilation shafts, portals
- **Earthworks / slopes / retaining structures**: cuttings, embankments, retaining walls, soil nails, rockfall protection
- **Drainage and flood protection**: culverts, channels, pumps, sumps, outfalls
- **Stations (civil fabric)**: building structure, roofs, facades, platforms, canopies
- **Track formation**: subgrade, ballast/sub-ballast, slab track components

### 3.2 Track and Permanent Way

- Rails, sleepers, fasteners
- Ballast, slab track
- Turnouts (switches and crossings)
- Expansion joints and special trackwork

### 3.3 Electrification and Power (Rail-specific)

- OLE/OHL: contact wire, catenary, droppers, masts, portals, insulators, tensioning devices
- Traction power: substations, feeders, return circuit, switchgear

### 3.4 Signalling, Control, and Communications

- Interlockings, track circuits/axle counters
- Signals, point machines
- Control centre assets (SCADA/ATS)
- Telecoms: fibre, radio, transmission equipment

### 3.5 Mechanical, Electrical, and Station Systems (M&E)

- Lifts, escalators
- HVAC, fire detection/suppression
- Platform screen doors (where applicable)
- Lighting, power distribution within stations

### 3.6 Rolling Stock Interfaces (Infrastructure-owned)

- Depot facilities: wash plants, lifting jacks, cranes
- Wheel lathes, inspection pits
- Wayside monitoring (WILD, hotbox detectors)

---

## 4. CNAIM: Where it Helps and Where it Does Not

### 4.1 CNAIM summary (from previous studies)

CNAIM (Ofgem) is a health/criticality index methodology originally for power network assets.

Key components:
- Health Index (HI)
- Criticality Index (CI)
- Risk and intervention planning

Generic form:

```text
HI = B0 + B1×f(Age) + B2×f(Condition) + B3×f(Environment) + B4×f(Utilisation)
```

### 4.2 Direct applicability to railways

**Most applicable** to:
- Traction power assets (transformers, switchgear, cables)
- Some OLE components (with careful re-parameterization)

**Not directly applicable** (requires extension/new models):
- Bridges, tunnels, earthworks, drainage
- Track geometry degradation and rail RCF
- Complex station M&E assets with different failure mechanisms

---

## 5. Catalogue of Modelling Approaches Beyond CNAIM

This section consolidates major modelling families used across asset classes.

### 5.1 Reliability and maintenance models (RCM / FMECA)

**Purpose:** identify failure modes, consequences, and optimal maintenance tasks.

- RCM decision logic (preventive vs predictive vs run-to-failure)
- FMECA (severity × occurrence × detectability)

**Rail usage:** signalling, point machines, escalators/lifts, traction power secondary systems.

### 5.2 Risk-based inspection (RBI)

Risk definition:

```text
Risk = PoF × CoF
```

RBI is suited for assets where inspection planning is the key lever (structures, pressure systems, some civil assets).

### 5.3 Deterioration models (deterministic)

Example:

```text
Condition(t) = C0 - α × t^β
```

Used for concrete deterioration, waterproofing degradation, corrosion progression (with calibrated coefficients).

### 5.4 Markov / state transition models

Widely used in bridge management (Pontis/AASHTO BrM).

- Define discrete condition states $S_1..S_n$
- Calibrate transition probabilities from historical inspection data
- Optimize interventions via dynamic programming

### 5.5 Weibull / survival models

Good for components with time-to-failure behaviour and maintenance history.

- Hazard functions
- Censoring handling (assets not yet failed)

### 5.6 Bayesian networks / probabilistic graphical models

Useful when data are incomplete and expert judgement is required.

- Combine inspection evidence, environment, loading
- Update PoF when new inspection data arrive

### 5.7 Multi-criteria decision analysis (MCDA)

When decisions involve multiple objectives:
- Safety
- Reliability
- Cost
- Capacity
- Reputational/public impact

MCDA can be used to derive composite priority indices.

### 5.8 Optimization and portfolio planning

Typical problems:
- Budget-constrained renewal planning
- Possession/engineering hour constraints
- Intervention bundling and workbank optimization

Methods:
- Integer programming
- Heuristic optimization
n
---

## 6. Civil/Structural Asset Models (Bridges, Tunnels, Earthworks)

This section consolidates the bridge/structural adaptation material and aligns it with railway use.

### 6.1 Established bridge management models (from previous bridge adaptation study)

- AASHTO BrM / Pontis (element-level inspections, Markov deterioration)
- NBI condition rating concepts (0–9)
- UK bridge indicators (e.g., CS 450 style condition states)
- Deterministic deterioration models for decks and components

### 6.2 Why CNAIM cannot be directly applied

Key gaps (structural): fatigue, load rating, corrosion/deterioration rates, seismic/vibration, traffic effects, redundancy.

### 6.3 Unified Bridge Health Index (UBHI) concept

A CNAIM-inspired structure with bridge-specific factors.

Example conceptual form:

```text
UBHI = f(Age, Condition, Environment, Utilisation, LoadRating, Redundancy, Fatigue, Scour, Seismic)
```

---

## 7. How to Build New Models for Non-CNAIM Railway Assets

This is a practical method to create consistent, auditable models across asset classes.

### 7.1 Define the modelling target

- Asset class and boundaries (subsystem breakdown)
- Failure definition (functional failure vs physical failure)
- Outputs required:
  - condition score/health index
  - probability of failure (PoF)
  - consequence of failure (CoF)
  - risk/priority score

### 7.2 Define data inputs (minimum viable)

- Asset register: age, type, configuration, location
- Condition data: inspection ratings, defects, sensor data
- Environment: corrosion category, water exposure, geotech conditions
- Utilisation: traffic tonnage, axle loads, service intensity
- Work history: maintenance, renewals, defects and failures

### 7.3 Choose model form by asset behaviour

- Civil degradation dominated -> deterministic + Markov
- Electro-mechanical dominated -> Weibull/survival + RCM
- Sparse data -> Bayesian network + expert priors

### 7.4 Calibrate and validate

- Back-testing: predict condition vs observed inspections
- Sensitivity analysis: confirm monotonicity and stability
- Governance: document parameters, sources, and change control

### 7.5 Convert to a standard decision framework

Even with different asset models, enforce common decision outputs:

- Health Index (0–10 or 0–100)
- Criticality Index
- PoF and CoF
- Risk = PoF × CoF
- Intervention trigger thresholds

### 7.6 Example: civil asset (tunnel lining) model outline

- Condition states from inspection (cracking, leakage, spalling)
- Deterioration via Markov transition
- CoF dominated by safety + service disruption + repair time
- Output: priority and recommended intervention window

---

## 8. Suggested Consolidated Deliverable Structure (for final report)

1. Railway asset taxonomy
2. Standards and governance (ISO 55001)
3. CNAIM summary and mapping to rail assets
4. Catalogue of modelling approaches
5. Civil/structural models (bridges/tunnels/earthworks)
6. Model-building blueprint for non-CNAIM assets
7. Implementation roadmap + data requirements

---

## 9. Next Steps

To complete the “all available models” requirement, the next iteration should:
- Add a mapping table: asset class -> recommended model family -> data required -> outputs
- Add references to railway-specific standards:
  - EN 50126 / RAMS
  - ISO 31000 risk management
  - ISO 14224 (reliability data collection, if applicable)
- Provide example parameter templates and scoring rubrics for each asset group
