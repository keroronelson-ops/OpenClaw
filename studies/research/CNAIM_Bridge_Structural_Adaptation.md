# Adapting CNAIM for Bridges and Structural Assets

## A Framework for Extending Asset Health Methodology to Civil Infrastructure

**Created:** February 26, 2026  
**Author:** Keroro Research Assistant

---

## 1. Why CNAIM Cannot Be Directly Applied to Bridges

### 1.1 Fundamental Differences

| Aspect | Power Network Assets | Bridges/Structures |
|--------|---------------------|-------------------|
| **Failure Mode** | Electrical/mechanical | Structural/material degradation |
| **Degradation Driver** | Loading, temperature, pollution | Traffic load, environment, fatigue |
| **Inspection Method** | Condition monitoring, DGA, thermal | Visual inspection, NDT, structural sensors |
| **Failure Consequence** | Service interruption, safety | Collapse risk, fatalities, traffic disruption |
| **Asset Lifespan** | 20-60 years | 75-120+ years |
| **Replacement Strategy** | Component replacement | Rehabilitation, strengthening, replacement |

### 1.2 Key Missing Elements in CNAIM for Bridges

```
CNAIM for Power Assets
├── Health Index Formula✅
├── Probability of Failure✅
├── Consequence of Failure✅
├── Environmental Factors ✅
└── Utilisation Factors ✅

Missing for Bridges:
├── Structural Degradation Models ❌
├── Fatigue Assessment ❌
├── Load Rating Calculations ❌
├── Corrosion/Deterioration Rates❌
├── Seismic/Vibration Factors ❌
├── Traffic Load Factors❌
└── Structural Redundancy Factors ❌
```

---

## 2. Established Bridge Asset Management Models

### 2.1 International Standards and Methods

| Model/Standard | Origin | Key Features |
|----------------|--------|--------------|
| **AASHTO BrM** | USA | Bridge Management System, condition ratings, deterioration models |
| **Pontis/BrM** | AASHTO | Element-level inspection, Markov deterioration, optimization |
| **NBI (National Bridge Inventory)** | USA/FHWA | Standardized condition ratings (0-9 scale) |
| **BD21/BD79** | UK | Bridge assessment, load capacity, inspection |
| **CS 450** | UK | Indicators for bridge condition |
| **SPEED** | Japan | Bridge deterioration prediction system |
| **DGR (Derecho de Gestión de carreteras)** | Spain | Road asset management framework |

### 2.2 Bridge Condition Rating Systems

#### NBI Condition Ratings (0-9 Scale)

| Rating | Condition | Description |
|--------|-----------|-------------|
| 9 | Excellent | No problems |
| 8 | Very Good | No problems noted |
| 7 | Good | Some minor problems |
| 6 | Satisfactory | Structural elements show minor deterioration |
| 5 | Fair | All primary structural elements are sound but minor defects |
| 4 | Poor | Advanced section loss, deterioration, spalling or scour |
| 3 | Serious | Loss of section, deterioration, spalling or scour seriously affected |
| 2 | Critical | Advanced deterioration, not functioning as designed |
| 1 | Imminent Failure | Major deterioration in critical structural components |
| 0 | Failed | Out of service, beyond corrective action |

#### UK Bridge Condition Indicators (CS 450)

| Element | Condition State | Description |
|---------|----------------|-------------|
| Deck | 0-5 | As new to severe |
| Beams/Girders | 0-5 | As new to severe |
| Bearings | 0-5 | As new to severe |
| Abutments | 0-5 | As new to severe |
| Piers | 0-5 | As new to severe |
| Expansion Joints | 0-5 | As new to severe |

### 2.3 Bridge Deterioration Models

#### Markov Chain Model (Pontis/BrM)

```
Transition Probability Matrix:
     S1S2   S3   S4   S5
S1 [0.95 0.05 0.00 0.00 0.00]
S2 [0.00 0.90 0.08 0.02 0.00]
S3 [0.00 0.00 0.85 0.12 0.03]
S4 [0.00 0.00 0.00 0.80 0.20]
S5 [0.00 0.00 0.00 0.00 1.00]

Where S1 = Good, S5 = Severe
```

#### Deterministic Deterioration Models

```
Concrete Bridge Deck Deterioration:
Condition(t) = C₀ - α × t^β

Where:
C₀ = Initial condition
α = Deterioration rate coefficient
β = Deterioration rate exponent
t = Age in years

Typical values for concrete decks:
α = 0.15-0.25
β = 0.5-0.8
```

---

## 3. Proposed Hybrid Framework: CNAIM + Structural Models

### 3.1 Conceptual Framework

```
┌─────────────────────────────────────────────────────────────────┐
│                    INTEGRATED ASSET MANAGEMENT                   │
├─────────────────────────────────────────────────────────────────┤
│┌─────────────────┐┌─────────────────┐┌─────────────────┐│
││CNAIM Methodology││ Structural Models││ Risk Framework ││
│││││││
││ • Health Index││ • Condition Rating││ • Safety Risk││
││ • Probability││ • Deterioration││ • Traffic Impact││
││ • Consequence││ • Load Capacity││ • Economic Loss││
││ • Prioritisation ││• Structural Redundancy ││ • Public Safety││
│└────────┬────────┘└────────┬────────┘└────────┬────────┘│
│         ││         ││         ││
│         └────────────────┼────────────────┘│
│                          ▼│
│┌─────────────────────────────────────────────────────────────┐│
││           UNIFIED BRIDGE HEALTH INDEX (UBHI)               ││
│├─────────────────────────────────────────────────────────────┤│
││                                                            ││
││  UBHI = f(Condition, LoadRating, Deterioration,Risk)       ││
││                                                            ││
│└─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

### 3.2 Unified Bridge Health Index (UBHI) Formula

#### Inspired by CNAIM Structure

```python
# Bridge Health Index (inspired by CNAIM)
def bridge_health_index(
    # From CNAIM methodology
    age_factor: float,condition_factor: float,
    environment_factor: float,utilisation_factor: float,
    
    # Bridge-specific factors
    load_rating_factor: float,      # Load capacity vs design load
    structural_redundancy: float,   # Redundancy in structural system
    fatigue_factor: float,          # Fatigue damage accumulation
    scour_factor: float,            # Foundation scour condition
    seismic_factor: float,          # Seismic vulnerability
    
    # Weights
    weights: dict
) -> float:
    """
    Calculate Bridge Health Index (scale 0-100)
    Higher = Better condition
    """
    
    # CNAIM-inspired base health
    base_health = (
        weights['age'] * age_factor +
        weights['condition'] * condition_factor +
        weights['environment'] * environment_factor +
        weights['utilisation'] * utilisation_factor
    )
    
    # Bridge-specific adjustments
    bridge_adjustment = (
        weights['load_rating'] * load_rating_factor +
        weights['redundancy'] * structural_redundancy +
        weights['fatigue'] * fatigue_factor +
        weights['scour'] * scour_factor +
        weights['seismic'] * seismic_factor
    )
    
    return base_health * 0.6 + bridge_adjustment * 0.4
```

### 3.3 Factor Definitions for Bridges

#### Age Factor

```python
def age_factor(years: int, design_life: int = 100) -> float:
    """
    Bridge age degradation factor
    Inspired by CNAIM but adapted for bridges
    
    Returns: 0-1 (1 = new, 0 = end of life)
    """
    age_ratio = years / design_life
    
    # Non-linear degradation (bridges degrade faster in later years)
    if age_ratio < 0.3:
        return 1.0 - (age_ratio * 0.1)  # Minimal degradation
    elif age_ratio < 0.6:
        return 0.97 - (age_ratio - 0.3) * 0.3
    elif age_ratio < 0.8:
        return 0.88 - (age_ratio - 0.6) * 0.5
    else:
        return 0.78 - (age_ratio - 0.8) * 0.9
```

#### Condition Factor (Based on NBI/CS 450)

```python
def condition_factor(nbi_rating: int) -> float:
    """
    Convert NBI condition rating (0-9) to factor (0-1)
    """
    mapping = {
        9: 1.0,   # Excellent
        8: 0.95,  # Very Good
        7: 0.90,  # Good
        6: 0.80,  # Satisfactory
        5: 0.65,  # Fair
        4: 0.45,  # Poor
        3: 0.25,  # Serious
        2: 0.10,  # Critical
        1: 0.02,  # Imminent Failure
        0: 0.0    # Failed
    }
    return mapping.get(nbi_rating, 0.5)
```

#### Environment Factor

```python
def environment_factor(
    climate_zone: str,
    marine_exposure: bool,
    deicing_salt: bool,
    pollution_level: str,
    freeze_thaw_cycles: int
) -> float:
    """
    Environmental exposure factor for bridges
    Adapted from CNAIM environment factor
    """
    base = 1.0
    
    # Climate zone adjustment
    climate_factors = {
        'temperate': 0.0,
        'tropical': -0.05,
        'arid': -0.03,
        'coastal': -0.10,
        'mountain': -0.08
    }
    base += climate_factors.get(climate_zone, 0)
    
    # Marine exposure (chloride attack)
    if marine_exposure:
        base -= 0.15
    
    # De-icing salt exposure
    if deicing_salt:
        base -= 0.12
    
    # Pollution
    pollution_factors = {'low': 0, 'medium': -0.05, 'high': -0.10}
    base += pollution_factors.get(pollution_level, 0)
    
    # Freeze-thaw cycles
    if freeze_thaw_cycles > 50:
        base -= 0.08
    elif freeze_thaw_cycles > 20:
        base -= 0.04
    
    return max(0.4, min(1.0, base))
```

#### Utilisation Factor (Traffic Load)

```python
def utilisation_factor(
    adt: int,              # Average Daily Traffic
    design_adt: int,       # Design ADT
    truck_percentage: float,
    overload_events: int,
    fatigue_damage: float
) -> float:
    """
    Traffic utilisation factor for bridges
    Replaces CNAIM electrical loading factor
    """
    # Traffic volume ratio
    volume_ratio = adt / design_adt if design_adt > 0 else 0.5
    
    # Heavy vehicle impact
    heavy_impact = 1.0 - (truck_percentage / 100 * 0.3)
    
    # Overload events
    overload_impact = 1.0 - min(overload_events * 0.01, 0.2)
    
    # Fatigue damage accumulation
    fatigue_impact = 1.0 - min(fatigue_damage, 0.3)
    
    return max(0.3, min(1.0, 
        heavy_impact * overload_impact * fatigue_impact
    ))
```

#### Load Rating Factor (Bridge-Specific)

```python
def load_rating_factor(
    operating_rating: float,# Operating load rating (tons)
    legal_load: float,      # Legal load limit
    design_load: float,# Design load capacity
    posting_status: str     # Posted, not posted, closed
) -> float:
    """
    Load rating factor - UNIQUE TO BRIDGES
    Not in CNAIM, but critical for bridges
    """
    if posting_status == 'closed':
        return 0.0
    elif posting_status == 'posted':
        return operating_rating / legal_load * 0.7
    else:
        return min(1.0, operating_rating / design_load)
```

#### Fatigue Factor

```python
def fatigue_factor(
    stress_cycles: int,
    design_cycles: int,
    detail_category: str,# A, B, C, D, E, E'
    detected_cracks: bool
) -> float:
    """
    Fatigue damage factor
    Critical for steel bridges, not in CNAIM
    """
    # Fatigue life ratio
    cycle_ratio = stress_cycles / design_cycles if design_cycles > 0 else 0
    
    # Detail category factors (AASHTO)
    category_factors = {
        'A': 1.0, 'B': 0.95, 'C': 0.85, 
        'D': 0.70, 'E': 0.55, "E'": 0.40
    }
    detail_factor = category_factors.get(detail_category, 0.7)
    
    # Crack detection penalty
    crack_penalty = 0.3 if detected_cracks else 0
    
    return max(0.1, detail_factor - cycle_ratio * 0.5 - crack_penalty)
```

---

## 4. Bridge Probability of Failure (PoF)

### 4.1 Adapted from CNAIM Structure

```python
def bridge_probability_of_failure(
    health_index: float,
    age: int,
    deterioration_rate: float,
    load_rating: float,
    criticality: str
) -> float:
    """
    Probability of Failure for bridges
    Adapted from CNAIM PoF formula
    """
    import math
    
    # Base PoF from health index
    if health_index < 0.3:
        base_pof = 0.5
    elif health_index < 0.5:
        base_pof = 0.2
    elif health_index < 0.7:
        base_pof = 0.05
    else:
        base_pof = 0.01
    
    # Age adjustment
    age_factor = 1 + (age / 100) * 0.5
    
    # Deterioration rate adjustment
    det_factor = 1 + deterioration_rate
    
    # Load rating adjustment
    load_factor = 1 / max(load_rating, 0.5)
    
    # Criticality adjustment
    crit_factors = {'low': 0.8, 'medium': 1.0, 'high': 1.3, 'critical': 1.5}
    crit_factor = crit_factors.get(criticality, 1.0)
    
    # Combined PoF
    pof = base_pof * age_factor * det_factor * load_factor * crit_factor
    
    return min(1.0, max(0.0001, pof))
```

---

## 5. Bridge Consequence of Failure (CoF)

### 5.1 CNAIM-Inspired Framework

```python
def bridge_consequence_of_failure(
    # Safety consequences
    estimated_casualties: int,
    evacuation_required: bool,
    
    # Economic consequences
    replacement_cost: float,
    traffic_delay_cost: float,
    detour_distance: float,
    adt: int,
    
    # Social consequences
    emergency_route: bool,
    tourist_route: bool,
    
    # Environmental consequences
    water_crossing: bool,
    hazardous_materials: bool
) -> dict:
    """
    Calculate Bridge CoF
    Adapted from CNAIM but bridge-specific
    """
    
    # Safety CoF (1-5 scale, like CNAIM)
    safety_cof = min(5, 1 + estimated_casualties * 0.5)
    
    # Economic CoF (monetary, then scaled)
    daily_delay_cost = adt * 15  # $15/hour average delay cost
    total_delay_cost = daily_delay_cost * detour_distance * 0.1  # Simplified
    economic_cof = (replacement_cost + total_delay_cost) / 1_000_000  # In millions
    economic_scaled = min(5, economic_cof / 10)  # Scale to 1-5
    
    # Network CoF
    detour_factor = min(5, 1 + detour_distance / 20)
    network_cof = detour_factor
    
    # Environmental CoF
    env_base = 1
    if water_crossing:
        env_base += 1
    if hazardous_materials:
        env_base += 2
    environmental_cof = min(5, env_base)
    
    # Total CoF (weighted)
    total_cof = (
        safety_cof * 0.35 +
        economic_scaled * 0.25 +
        network_cof * 0.20 +
        environmental_cof * 0.20
    )
    
    return {
        'safety': safety_cof,
        'economic': economic_scaled,
        'network': network_cof,
        'environmental': environmental_cof,
        'total': total_cof
    }
```

---

## 6. Risk-Based Prioritisation

### 6.1 Risk Matrix (Adapted from CNAIM)

```
              PROBABILITY OF FAILURE
         Low(1)  Med(2)  High(3)  V.High(4)  Crit(5)
        ┌────────┬────────┬────────┬─────────┬────────┐
  C(1)  │   1    │   2    │   3│    4    │   5│
  o  │   LOW   │  LOW   │  MED   │  MED│   MED  │
  n LOW    │        │        │        │         │        │
  s ├────────┼────────┼────────┼─────────┼────────┤
  e MED(2)  │   2    │   4    │   6    │    8    │   10   │
  q│  LOW   │  MED   │  MED   │  HIGH  │  HIGH  │
  u ├────────┼────────┼────────┼─────────┼────────┤
  e HIGH(3) │   3    │   6    │   9    │   12    │   15   │
  n│  MED   │  MED   │  HIGH  │  HIGH  │  CRIT  │
  c ├────────┼────────┼────────┼─────────┼────────┤
  e V.HI(4)│   4    │   8    │   12   │   16    │   20   │
  │  MED   │  HIGH  │  HIGH  │  CRIT  │  CRIT  │
  CRIT(5)  ├────────┼────────┼────────┼─────────┼────────┤
  │   5    │   10   │   15   │   20    │   25   │
  │  MED   │  HIGH  │  CRIT  │  CRIT  │  CRIT  │
        └────────┴────────┴────────┴─────────┴────────┘
```

### 6.2 Investment Prioritisation

```python
def prioritise_bridges(bridges: list) -> list:
    """
    Prioritise bridge investments
    Using CNAIM-inspired risk-based approach
    """
    
    def calculate_risk_score(bridge):
        pof = bridge['probability_of_failure']
        cof = bridge['consequence_of_failure']
        
        # Risk = PoF × CoF (CNAIM approach)
        risk = pof * cof
        
        # Urgency factor (based on condition trends)
        if bridge['deterioration_rate'] > 0.1:
            urgency = 1.3
        elif bridge['deterioration_rate'] > 0.05:
            urgency = 1.1
        else:
            urgency = 1.0
        
        # Value for money (benefit/cost)
        cost = bridge['intervention_cost']
        benefit = risk * 1_000_000  # Monetised risk reduction
        vfm = benefit / cost if cost > 0 else 0
        
        return {
            'risk_score': risk * urgency,
            'vfm_score': vfm,
            'combined_score': risk * urgency * min(vfm, 10)
        }
    
    # Score all bridges
    for bridge in bridges:
        scores = calculate_risk_score(bridge)
        bridge.update(scores)
    
    # Sort by combined score (highest first)
    return sorted(bridges, key=lambda x: x['combined_score'], reverse=True)
```

---

## 7. Integration with Existing Bridge Management Systems

### 7.1 Data Flow Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                    DATA SOURCES                              │
├──────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐│
│  │ Inspection│  │ Traffic│  │ Structural│
│  │ Records│  │ Data│  │ Sensors│
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘│
│         │                │││
│         └────────────────┼────────────────┘│
│                          ▼│
│  ┌─────────────────────────────────────────────────────┐│
│  │              INTEGRATION LAYER                      ││
│  │  • NBI Format Converter                             ││
│  │  • Sensor Data Processor│
│  │  • Traffic Analysis Module│
│  └─────────────────────────┬───────────────────────────┘│
│                            │                            │
│                            ▼│
│  ┌─────────────────────────────────────────────────────┐│
│  │           BRIDGE HEALTH CALCULATION ENGINE          ││
│  │                                                     ││
│  │  ┌───────────────┐  ┌───────────────────────┐│
│  │  │ CNAIM-inspired│  │ Bridge-Specific       ││
│  │  │ Health Index│  │ Factors                ││
│  │  │ • Age         │  │ • Load Rating│
│  │  │ • Condition   │  │ • Fatigue             │▐
│  │  │ • Environment │  │ • Scour               ││
│  │  │ • Utilisation │  │ • Seismic             ││
│  │  └───────────────┘  └───────────────────────┘│
│  │                                                     │
│  │  ┌───────────────────────────────────────────────┐ ││
│  │  │         Risk-Based Decision Support           │ ││
│  │  │  • PoF Calculation│ ││
│  │  │  • CoF Calculation     │ ││
│  │  │  • Investment Optimisation                    │ ││
│  │  └───────────────────────────────────────────────┘ ││
│  └─────────────────────────────────────────────────────┘│
└──────────────────────────────────────────────────────────────┘
```

### 7.2 Compatibility Matrix

| System | Health Index | Deterioration | Risk | Integration |
|--------|-------------|---------------|------|-------------|
| **Pontis/BrM** | Element-level | Markov | Partial | API Export |
| **NBI** | Condition Rating | Implicit | No | Direct |
| **CS 450 (UK)** | Condition Indicator | Manual | No | Manual |
| **Proposed UBHI** | Unified Index | Multi-model | Yes | Full |

---

## 8. Implementation Roadmap

### 8.1 Phase 1: Data Foundation (Months 1-3)

```
□ Compile bridge inventory
□ Standardise condition data (NBI format)
□ Collect traffic data
□ Gather environmental data
□ Establish data quality protocols
```

### 8.2 Phase 2: Model Development (Months 4-6)

```
□ Calibrate deterioration models
□ Develop Health Index formula
□ Validate PoF calculations
□ Test CoF framework
□ Benchmark against historical data
```

### 8.3 Phase 3: Integration (Months 7-9)

```
□ Integrate with existing BMS
□ Develop risk dashboards
□ Create prioritisation reports
□ Train engineering staff
□ Document procedures
```

### 8.4 Phase 4: Optimisation (Months 10-12)

```
□ Refine model parameters
□ Add machine learning predictions
□ Develop budget optimisation algorithms
□ Implement continuous improvement cycle
```

---

## 9. Conclusions and Recommendations

### 9.1 Key Takeaways

| Aspect | Recommendation |
|--------|----------------|
| **CNAIM for Bridges** | Cannot be directly applied, methodology must be adapted |
| **Health Index** | Create Unified Bridge Health Index (UBHI) |
| **Deterioration** | Use Markov chains + deterministic models |
| **Risk Framework** | Adopt CNAIM's PoF × CoF approach |
| **Data Requirements** | Higher than CNAIM (structural data, traffic, sensors) |

### 9.2 Recommended Standards Combination

```
Bridge Asset Management Framework
├── ISO 55000 - Overall Asset Management Framework
├── CNAIM - Health Index Methodology (adapted)
├── AASHTO BrM/Pontis - Deterioration Models
├── NBI/CS 450 - Condition Rating Standards
├── EN 1990/1991 - Structural Reliability
└── AASHTO LRFR - Load Rating Standards
```

### 9.3 Benefits of Hybrid Approach

1. **Consistency** with ISO 55000 asset management framework
2. **Standardisation** of condition assessment (NBI)
3. **Proven methodology** from CNAIM (PoF, CoF, prioritisation)
4. **Bridge-specific accuracy** from structural models
5. **Risk-based decision making** for investment prioritisation

---

## 10. References

### 10.1 Standards and Guidelines

1. AASHTO (2019). Manual for Bridge Evaluation, 3rd Edition
2. AASHTO (2020). Bridge Management System (BrM) User Manual
3. FHWA (2022). National Bridge Inspection Standards
4. UK DfT (2020). CS 450: Inspection of Highway Structures
5. ISO 55000:2024 - Asset Management
6. EN 1990:2002 - Basis of Structural Design

### 10.2 Research Papers

1. Thompson, P.D. et al. (2012). "Pontis Bridge Management System"
2. Sobanjo, J.O. (2011). "State Transition Models for Bridge Deterioration"
3. Washer, G. et al. (2014). "Guidelines for Improving NBI Element Level Data"

### 10.3 Software Tools

1. AASHTO BrM - Bridge Management Software
2. TMS (Transbridge Management System)
3. Capbridg - UK Bridge Management System

---

*End of CNAIM Adaptation Guide for Bridges and Structural Assets*