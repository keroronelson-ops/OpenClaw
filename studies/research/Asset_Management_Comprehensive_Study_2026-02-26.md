# Asset Management Comprehensive Study

## Multiple Modelling Approaches & Civil Infrastructure Applications

**Prepared by:** Keroro Research Assistant  
**Date:** February 26, 2026  
**Version:** 2.0

---

# Part 1: Overview of Asset Management Modelling Methods

## 1.1 International Standards Framework

### ISO 55000 Series

| Standard | Description | Application |
|----------|-------------|-------------|
| ISO 55000 | Overview, vocabulary, principles | Foundation document |
| ISO 55001 | Requirements for asset management systems | Certification framework |
| ISO 55002 | Guidelines for implementation | Practical guidance |

### Key Principles

1. **Value-Driven**: Assets exist to provide value to the organization
2. **Lifecycle Approach**: Consider all stages from acquisition to disposal
3. **Risk-Based**: Balance cost, risk, and performance
4. **Continuous Improvement**: Ongoing optimization of asset management

---

## 1.2 Major Modelling Methodologies

### Methodology Comparison

| Methodology | Origin | Primary Application | Key Features |
|-------------|--------|---------------------|--------------|
| **CNAIM** | UK Ofgem | Power networks | Health & Criticality indices |
| **PAS 55** | BSI | All assets | Management system framework |
| **IAM Framework** | Institute of Asset Management | Cross-industry | Comprehensive approach |
| **RCM** | Aviation/Military | Mechanical systems | Reliability-centred |
| **RBI** | Oil & Gas | Pressure equipment | Risk-based inspection |
| **NCHRP** | US DOT | Bridges/Highways | Transportation specific |

---

# Part 2: Detailed Methodology Analysis

## 2.1 CNAIM (Common Network Asset Indices Methodology)

### Core Components

- **Health Index (HI)**: Measures asset condition (0-10 scale)
- **Criticality Index (CI)**: Measures asset importance
- **Intervention Planning**: Optimal maintenance/replacement timing

### Health Index Formula

```
HI = B0 + B1×f(Age) + B2×f(Condition) + B3×f(Environment) + B4×f(Utilisation)
```

### Parameters

| Parameter | Description | Typical Range |
|-----------|-------------|---------------|
| B0 | Base health score | 1-2 |
| B1 | Age degradation coefficient | 0.02-0.05 |
| B2 | Condition assessment coefficient | 0.3-0.5 |
| B3 | Environmental factors coefficient | 0.1-0.3 |
| B4 | Utilisation impact coefficient | 0.1-0.2 |

---

## 2.2 Reliability-Centred Maintenance (RCM)

### Overview

RCM is a systematic approach to determine maintenance requirements based on failure modes and consequences.

### RCM Process

1. **Define System Boundaries**
2. **Identify Functions**
3. **Identify Functional Failures**
4. **Identify Failure Modes**
5. **Analyze Failure Effects**
6. **Classify Failure Consequences**
7. **Select Maintenance Tasks**

### Application Matrix

| Asset Type | RCM Approach | Task Type |
|------------|--------------|-----------|
| Rotating equipment | Condition-based | Predictive |
| Static equipment | Time-based | Preventive |
| Safety systems | Failure-finding | Corrective |

---

## 2.3 Risk-Based Inspection (RBI)

### Overview

RBI prioritizes inspection activities based on risk assessment (Probability × Consequence).

### Risk Calculation

```
Risk = Probability of Failure (PoF) × Consequence of Failure (CoF)
```

### RBI Categories

| Category | Risk Level | Inspection Frequency |
|----------|------------|---------------------|
| High | > 10^-3/year | Continuous/Online |
| Medium | 10^-4 to 10^-3/year | Annual |
| Low | < 10^-4/year | 3-5 years |

### Application to Bridges

| Element | PoF Factors | CoF Factors |
|---------|-------------|-------------|
| Deck | Material degradation | Traffic volume |
| Girders | Fatigue accumulation | Load rating |
| Bearings | Wear, corrosion | Redundancy |
| Piers | Scour, settlement | Height, waterway |

---

## 2.4 NCHRP Asset Management Framework

### Overview

The National Cooperative Highway Research Program (NCHRP) provides frameworks specifically for transportation infrastructure.

### Key Components

1. **Pavement Management System (PMS)**
2. **Bridge Management System (BMS)**
3. **Maintenance Management System (MMS)**

### NCHRP 20-07 Framework

| Level | Description | Example |
|-------|-------------|---------|
| Strategic | Long-term goals | 20-year network plan |
| Tactical | Medium-term planning | 5-year work program |
| Operational | Day-to-day activities | Annual maintenance schedule |

---

# Part 3: Adapting Power Asset Methods for Civil Infrastructure

## 3.1 Key Differences: Power vs. Civil Assets

| Aspect | Power Assets | Civil/Bridge Assets |
|--------|-------------|---------------------|
| **Design Life** | 40-60 years | 75-100 years |
| **Failure Mode** | Sudden or gradual | Progressive degradation |
| **Inspection** | Continuous monitoring | Periodic inspection |
| **Criticality** | Customer impact | Safety/public impact |
| **Redundancy** | Network resilience | Structural redundancy |

## 3.2 Modified Health Index for Bridges

### Proposed Formula

```
Bridge_HI = B0 + B1×f(Age) + B2×f(Condition) + B3×f(Traffic) + B4×f(Environment) + B5×f(Structural)
```

### Bridge-Specific Parameters

| Parameter | Description | Data Source |
|-----------|-------------|-------------|
| B0 | Base condition | Design standards |
| B1 | Age factor | Year built, design life |
| B2 | Condition rating | Inspection reports |
| B3 | Traffic loading | AADT, truck percentage |
| B4 | Environment | Exposure class, climate |
| B5 | Structural deficiency | Load rating, fatigue |

---

## 3.3 Bridge Element Condition Rating

### NBI Rating Scale (US Standard)

| Rating | Condition | HI Equivalent |
|--------|-----------|---------------|
| 9 | Excellent | 0-1 |
| 7-8 | Good | 1-3 |
| 5-6 | Fair | 3-5 |
| 3-4 | Poor | 5-7 |
| 0-2 | Critical | 7-10 |

### Element-Level Assessment

| Element | Inspection Method | Condition Indicators |
|---------|------------------|---------------------|
| **Deck** | Visual, NDT | Cracking, delamination, spalling |
| **Superstructure** | Visual, instrumentation | Deflection, fatigue cracks |
| **Substructure** | Visual, underwater | Scour, settlement, deterioration |
| **Bearings** | Visual | Wear, corrosion, misalignment |
| **Joints** | Visual | Leakage, damage, noise |

---

## 3.4 Criticality Assessment for Bridges

### Modified Criticality Index

```
Bridge_CI = w1×Safety + w2×Economic + w3×Social + w4×Strategic
```

### Factor Definitions

| Factor | Weight | Indicators |
|--------|--------|------------|
| **Safety** | 0.35 | Detour length, ADT, accident history |
| **Economic** | 0.30 | Freight value, detour cost, repair cost |
| **Social** | 0.20 | Community access, emergency routes |
| **Strategic** | 0.15 | Network importance, alternatives |

---

# Part 4: Implementation Framework

## 4.1 Data Requirements

### Power Assets (CNAIM)

| Data Category | Parameters |
|--------------|------------|
| Asset Register | Type, rating, location, installation date |
| Condition | Test results, inspection findings |
| Environment | Pollution, climate, loading |
| Utilisation | Loading history, duty cycle |

### Bridge Assets (Proposed Adaptation)

| Data Category | Parameters |
|--------------|------------|
| Asset Register | Bridge ID, type, location, year built |
| Geometry | Span, width, clearance, materials |
| Condition | NBI ratings, element conditions |
| Traffic | AADT, truck % detour route |
| Environment | Exposure, climate zone, waterway |
| Structural | Load rating, fatigue, redundancy |

## 4.2 Intervention Matrix

### Power Assets

| HI Range | Condition | Intervention |
|----------|-----------|--------------|
| 0-3 | Good | Normal maintenance |
| 3-5 | Fair | Increased monitoring |
| 5-7 | Poor | Refurbishment |
| 7-10 | Critical | Replacement |

### Bridge Assets (Proposed)

| HI Range | NBI Equivalent | Intervention |
|----------|---------------|--------------|
| 0-3 | 7-9 | Routine maintenance |
| 3-5 | 5-6 | Preventive maintenance |
| 5-7 | 3-4 | Rehabilitation |
| 7-10 |0-2 | Replacement/Restriction |

---

## 4.3 Implementation Steps

### Phase 1: Foundation

1. Establish asset register
2. Define condition standards
3. Train inspection staff
4. Collect baseline data

### Phase 2: Assessment

1. Conduct condition surveys
2. Calculate health indices
3. Determine criticality scores
4. Develop risk matrices

### Phase 3: Decision Making

1. Prioritize interventions
2. Optimize work programs
3. Allocate resources
4. Monitor outcomes

---

# Part 5: Case Studies

## 5.1 Power Network Application

### Example: 11kV Transformer

| Parameter | Value | Contribution to HI |
|-----------|-------|-------------------|
| Age | 35 years | +1.2 |
| Condition | Fair | +1.5 |
| Environment | Urban | +0.3 |
| Utilisation | 75% | +0.5 |
| **Total HI** | **3.5** | **Fair condition** |

### Recommended Action

- Increase monitoring frequency
- Plan for replacement in 5-10 years

## 5.2 Bridge Application (Hypothetical)

### Example: Highway Overpass

| Parameter | Value | Contribution to HI |
|-----------|-------|-------------------|
| Age | 40 years | +1.0 |
| Condition Rating | 6 (Fair) | +2.5 |
| Traffic Loading | High | +1.0 |
| Environment | Moderate | +0.3 |
| Structural | Adequate | +0.2 |
| **Total HI** | **5.0** | **Fair condition** |

### Recommended Action

- Deck rehabilitation within 3 years
- Bearing replacement in 5 years
- Load rating re-assessment

---

# Part 6: Technology Integration

## 6.1 R Package CNAIM

### Installation

```r
install.packages("CNAIM")
library(CNAIM)
```

### Key Functions

| Function | Purpose |
|----------|---------|
| `current_health()` | Calculate health index |
| `cof_*()` | Consequence of failure |
| `duty_factor_*()` | Utilisation factors |
| `environmental_cof_*()` | Environmental factors |

### Example Usage

```r
# Transformer health assessment
result <- current_health(
  asset_type = "Transformer_11kV",
  age = 35,
  condition = "Normal"
)
```

## 6.2 Bridge Management Software

| Software | Application | Features |
|----------|-------------|----------|
| **AASHTOWare BrM** | US bridges | NBI compliant |
| **BRASS** | Bridge rating | Structural analysis |
| **Pontis** | Element-level | Optimization |
| **RABIT** | Research tool | Deterioration modeling |

## 6.3 Data Integration

### APIs and Standards

| Standard | Purpose |
|----------|---------|
| **BrM XML** | Bridge data exchange |
| **ISO 19115** | Geospatial metadata |
| **OGC Standards** | GIS integration |
| **REST APIs** | Real-time data |

---

# Part 7: Conclusions and Recommendations

## 7.1 Key Findings

1. **Methodology Adaptation**: Power asset methods can be adapted for civil infrastructure with appropriate modifications
2. **Data Quality**: Condition data reliability is critical for all methodologies
3. **Stakeholder Engagement**: Multiple perspectives improve decision quality
4. **Technology Support**: Software tools enable consistent application

## 7.2 Recommendations for Implementation

### Short-term (0-1 year)

1. Establish baseline data collection
2. Pilot health index calculation
3. Validate against existing assessments
4. Train personnel on methodology

### Medium-term (1-3 years)

1. Integrate with existing management systems
2. Develop organization-specific parameters
3. Automate routine calculations
4. Establish performance indicators

### Long-term (3-5 years)

1. Implement predictive analytics
2. Develop digital twin capabilities
3. Enable real-time monitoring integration
4. Achieve ISO 55000 certification

## 7.3 Future Developments

- **Machine Learning**: Automated condition prediction
- **IoT Integration**: Real-time structural health monitoring
- **Climate Adaptation**: Resilience-based factors
- **Digital Twins**: Virtual asset representation

---

# Appendices

## Appendix A: Glossary

| Term | Definition |
|------|------------|
| HI | Health Index |
| CI | Criticality Index |
| CNAIM | Common Network Asset Indices Methodology |
| NBI | National Bridge Inventory (US) |
| RCM | Reliability-Centred Maintenance |
| RBI | Risk-Based Inspection |

## Appendix B: Data Collection Templates

### Bridge Inspection Form

| Field | Type | Values |
|-------|------|--------|
| Bridge ID | Text | Unique identifier |
| Inspection Date | Date | YYYY-MM-DD |
| Element | Select | Deck/Super/Sub/Bearing |
| Condition Rating | Number | 0-9 |
| Defects | Multi-select | Crack/Spall/Corrosion/etc. |
| Notes | Text | Free form |

## Appendix C: References

1. ISO 55000:2014 Asset Management Standards
2. CNAIM v2.1 Methodology Document (Ofgem, 2021)
3. NCHRP Report 20-07: Asset Management Framework
4. AASHTO Manual for Bridge Evaluation
5. FHWA Bridge Inspector's Reference Manual

---

*Report generated by Keroro Research Assistant*  
*Document Version: 2.0*  
*Last Updated: February 26, 2026*