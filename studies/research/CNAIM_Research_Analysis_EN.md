# CNAIM Model Research Analysis

## Common Network Asset Indices Methodology

**Created:** February 26, 2026  
**Author:** Keroro Research Assistant  
**Version:** v2.1 (Ofgem, 2021)

---

## 1. What is CNAIM?

CNAIM (Common Network Asset Indices Methodology) is a standardized asset health assessment methodology developed by the UK energy regulator Ofgem, used for:

- Standardizing asset assessment across all DNOs (Distribution Network Operators)
- Asset investment planning for the RIIO-ED2 price control framework
- Objective, verifiable asset condition reporting

---

## 2. CNAIM Applicability for LV/HV/EHV/132kV/400kV Equipment

### 2.1 Voltage Level Coverage

| Voltage Level | Range | CNAIM Support | Rating |
|---------------|-------|---------------|--------|
| **LV** | <1kV | Complete | Excellent|
| **HV** | 1-20kV | Complete | Excellent |
| **EHV** | 20-66kV | Complete | Good |
| **132kV** | 132kV | Complete | Good |
| **400kV** | 400kV |Complete | Acceptable |

### 2.2 Equipment Category Coverage

| Equipment Type | LV | HV | EHV | 132kV | 400kV |
|----------------|----|----|-----|-------|-------|
| Overhead Lines (OHL) | Yes | Yes | Yes | Yes | Yes |
| Underground Cables (UGC) | Yes | Yes | Yes | Yes | Yes |
| Switchgear | Yes | Yes | Yes | Yes | Yes |
| Transformers | Yes | Yes | Yes | Yes | Yes |
| Poles/Towers | Yes | Yes | Yes | Yes | Yes |
| Distribution Boards | Yes | - | - | - | - |
| Relays | - | Yes | Yes | Yes | Yes |

### 2.3 Conclusion

**CNAIM provides comprehensive coverage for power network equipment!**

All major voltage levels and equipment types include detailed:
- Health Index calculation models
- Probability of Failure formulas
- Consequence of Failure assessment
- Environmental Factor adjustments

---

## 3. Can CNAIM Be Applied to Other Assets?

### 3.1 Applicability Analysis

| Asset Type | Feasibility | Challenges | Adaptation Effort |
|------------|-------------|------------|-------------------|
| **Railway Infrastructure** | Needs Adaptation | Lacks track/signaling models | High |
| **Water Networks** | Needs Adaptation | Different pipe corrosion models | Medium |
| **Gas Networks** | Needs Adaptation | Risk weights need adjustment | Medium |
| **Road Bridges** | Not Suitable | Completely different structural models | Very High |
| **Buildings** | Not Suitable | Different loading patterns | Very High |
| **Telecom Networks** | Partial | Fiber/cabinets can reference | Medium |

### 3.2 Steps to Adapt CNAIM for Other Assets

#### Step 1: Redefine Asset Categories

**Railway Asset Categories Example:**
```
Rail Asset Hierarchy
├── Track
│   ├── Rails
│   ├── Sleepers
│   ├── Ballast
│   └── Fastenings
├── Structures
│   ├── Bridges
│   ├── Tunnels
│   └── Viaducts
├── Signaling
│   ├── Signals
│   ├── Interlockings
│   └── ATP/ATO Systems
├── Electrification
│   ├── Catenary
│   ├── Substations
│   └── Power Supply
└── Stations
    ├── Platforms
    ├── Structures
    └── Systems
```

#### Step 2: Adjust Health Index Formula Parameters

**CNAIM Health Index Formula:**
```
Health Index = β₀ + β₁×f(Age) + β₂×f(Condition) + β₃×f(Environment) + β₄×f(Utilisation)
```

**Factors to Adjust for Railway Assets:**

| Factor | Power Network | Railway |
|--------|---------------|---------|
| **Age** | Installation year | Installation + axle load changes |
| **Condition** | Inspection scores | Track geometry + visual inspection |
| **Environment** | Salt spray, pollution | Climate + vibration + axle load |
| **Utilisation** | Load factor | Train frequency + passenger volume |

#### Step 3: Calibrate Criticality Weights

| Consequence Category | Power Weight | Suggested Rail Weight |
|---------------------|--------------|----------------------|
| **Safety** | High | Very High |
| **Service Interruption** | High | High |
| **Financial Loss** | Medium | Medium |
| **Environmental Impact** | Medium | Low-Medium |
| **Reputation** | Low | High |

---

## 4. Limitations of CNAIM

### 4.1 Domain Limitations

| Limitation | Description |
|------------|-------------|
| **Power Network Specific** | Model parameters based on DNO data, not applicable to other industries |
| **UK Environment** | Environmental factors based on UK climate, other regions need adjustment |
| **Equipment Categories** | Lacks models for new technology (energy storage, smart grid) |

### 4.2 Methodological Limitations

| Limitation | Description | Impact |
|------------|-------------|--------|
| **Parameter Estimation** | Many parameters are heuristic, not statistically derived | Subjective |
| **Data Quality Dependency** | Requires detailed asset register data | Accuracy drops with insufficient data |
| **Static Model** | Cannot capture dynamic asset behavior | Time-varying characteristics |
| **No Machine Learning** | ML/AI methods not integrated | Limited prediction accuracy |

### 4.3 Implementation Challenges

| Challenge | Description |
|-----------|-------------|
| **High Data Requirements** | Needs complete asset register, condition data, environmental data |
| **Training Needs** | Requires professional training for correct application |
| **IT Integration** | Needs integration with existing AMIS systems |
| **Update Cycle** | Model parameters updated slowly (every 5 years) |

### 4.4 Comparison with Other Standards

| Standard | Advantages | Disadvantages |
|----------|------------|---------------|
| **CNAIM** | UK DNO standardization, detailed formulas | Power network only |
| **ISO 55000** | General framework, internationally recognized | Lacks specific calculation methods |
| **PAS 55** | Predecessor to ISO 55000, practical | Superseded by ISO |
| **EN 50126** | Railway-specific RAMS | Lacks health index methodology |

---

## 5. Recommendations: Railway Asset Management Framework

### 5.1 Hybrid Approach Recommendation

Combine CNAIM methodology with ISO 55000 framework:

```
┌─────────────────────────────────────────────────────────┐
│ISO 55000 Asset Management Framework                    │
├─────────────────────────────────────────────────────────┤
│                       │                               │
│    ┌──────────────────┼──────────────────┐              │
│    ▼                ▼                ▼              │
│  Policy          Strategy         Plans          │
│    │                │                │              │
│    └──────────────────┼──────────────────┘              │
│                       ▼                               │
│┌─────────────────────────────────────────┐          │
││ CNAIM-Inspired Asset Health Model│          │
│├─────────────────────────────────────────┤          │
││ • Asset Categories (Railway-specific)||          │
││ • Health Index Formula (Adjusted)||          │
││ • Probability of Failure                │          │
││ • Criticality Assessment                │          │
││ • Investment Prioritisation             │          │
│└─────────────────────────────────────────┘          │
│                       │                               │
│    ┌──────────────────┼──────────────────┐              │
│    ▼                ▼                ▼              │
│  Enablers         Lifecycle         Risk          │
│    │                │                │              │
│    └──────────────────┴──────────────────┘              │
└─────────────────────────────────────────────────────────┘
```

### 5.2 Railway Asset Health Index Framework

```
Rail Asset Health Index (RAHI) = f(
  Age Factor,           # Age-based degradation
  Condition Factor,     # Track geometry data
  Environment Factor,   # Climate + vibration
  Utilisation Factor,   # Train frequency
  Maintenance Factor    # Maintenance history
)
```

### 5.3 Reference Standards Combination

| Standard | Purpose |
|----------|---------|
| **ISO 55000** | Overall framework |
| **CNAIM** | Health index calculation methodology reference |
| **EN 50126** | RAMS requirements |
| **UIC Guidelines** | Railway domain expertise |

---

## 6. CNAIM R Package Usage Guide

### 6.1 Installation Status

| Component | Status |
|-----------|--------|
| **R Version** | 4.5.2 |
| **CNAIM Package** | v2.1.4 Installed |
| **PDF Documentation** | Available in studies/research/ |

### 6.2 Core Functions

```r
library(CNAIM)

# Calculate asset health index
current_health(
  asset_type = "Transformer 11kV",
  age = 25,
  condition = "Good",
  ...
)

# Calculate consequence of failure
cof(
  asset_type = "Transformer 11kV",
  ...
)

# Calculate expected life
expected_life(
  asset_type = "Transformer 11kV",
  ...
)

# DGA test modifier
dga_test_modifier(
  test_results = ...
)
```

### 6.3 Available Functions (205 total)

| Category | Count | Purpose |
|----------|-------|---------|
| **Health Index** | 3 | Calculate asset health scores |
| **Consequence of Failure** | 50+ | Assess failure consequences |
| **Factor Functions** | 5 | Calculate adjustment factors |
| **Beta Functions** | 2 | Model parameters |
| **Expected Life** | 1 | Life expectancy calculation |
| **Others** | 140+ | Specific asset calculations |

---

## 7. Practical Application Examples

### 7.1 11kV Transformer Health Assessment

```r
library(CNAIM)

# Step 1: Calculate initial health score
initial <- initial_health(
  asset_type = "Transformer 11kV",
  age = 20,
  utilisation = 0.75
)

# Step 2: Calculate duty factor
duty <- duty_factor_transformer_11_20kv(
  utilisation = 0.75,
  loading_pattern = "Continuous"
)

# Step 3: Calculate location factor
location <- location_factor(
  location = "Urban",
  pollution = "Medium",
  altitude = "Low"
)

# Step 4: Calculate expected life
expected <- expected_life(
  normal_expected_life = 40,
  duty_factor = duty,
  location_factor = location
)

# Step 5: Calculate current health score
current <- current_health(
  initial_health_score = initial,
  health_score_factor = 1.5,
  reliability_factor = "Default"
)

# Step 6: Calculate consequence of failure
financial_cof <- 100000  # £100k
safety_cof <- 3
environmental_cof <- environmental_cof_transformer_11kv(...)
network_cof <- 4

total_cof <- cof(financial_cof, safety_cof, environmental_cof, network_cof)

# Output results
cat("Expected Life:", expected, "years\n")
cat("Current Health Score:", current, "\n")
cat("Consequence of Failure:", total_cof, "\n")
```

### 7.2 LV Cable Life Assessment

```r
library(CNAIM)

# LV cable life calculation
duty <- duty_factor_cables(
  voltage_level = "LV",
  utilisation = 0.5,
  installation = "Underground"
)

location <- location_factor_sub(
  location = "Urban",
  soil_type = "Clay",
  groundwater = "Low"
)

expected_life_years <- expected_life(
  normal_expected_life = 50,
  duty_factor = duty,
  location_factor = location
)

cat("LV Cable Expected Life:", expected_life_years, "years\n")
```

---

## 8. Conclusions

### CNAIM Advantages

| Advantage | Description |
|-----------|-------------|
|Standardized method | All DNOs use same methodology, comparable |
| Comprehensive coverage | LV/HV/EHV/132kV/400kV all covered |
| Open source R Package | Free to use, easy to integrate |
| Regulatory acceptance | Ofgem RIIO-ED2 requirement |
| Detailed documentation | Complete methodology PDF |

### CNAIM Limitations

| Limitation | Description |
|------------|-------------|
| Power-specific | Not directly applicable to other industries |
| UK environment | Other regions need parameter adjustment |
| High data requirements | Needs complete asset register |
| Static model | No dynamic prediction integration |

### Application Recommendations

1. **Power Network Asset Management** → Use CNAIM directly
2. **Railway Electrification** → Reference transformer/switchgear functions directly
3. **Other Railway Assets** → Adapt CNAIM framework, adjust parameters
4. **Other Industries** → Borrow methodology, build domain-specific models

---

## 9. References

### 9.1 Official Documentation

1. Ofgem (2021). DNO Common Network Asset Indices Methodology v2.1
2. CNAIM Package Documentation: https://www.cnaim.io/
3. GitHub: https://github.com/Utiligize/CNAIM

### 9.2 Related Standards

1. ISO 55000:2024 - Asset Management Overview
2. ISO 55001 - Asset Management Requirements
3. ISO 55002 - Asset Management Guidelines
4. PAS 55:2008 - Asset Management Specification
5. EN 50126 - Railway RAMS

---

*End of CNAIM Research Analysis*