# Asset Management Modelling Study

## Including CNAIM Methodology & Applications

**Created:** February 26, 2026  
**Author:** Keroro Research Assistant

---

## 1. Executive Summary

Asset management modelling is a systematic approach to optimizing the lifecycle value of physical assets. This study examines frameworks, methodologies, and best practices for infrastructure asset management.

Key Topics:
- ISO 55000 standards framework
- CNAIM methodology for power network assets
- Adaptation for bridges and structural assets
- Railway infrastructure applications

---

## 2. International Standards

### ISO 55000 Series

| Standard | Description |
|----------|-------------|
| ISO 55000 | Overview, vocabulary, principles |
| ISO 55001 | Requirements for asset management systems |
| ISO 55002 | Guidelines for implementation |

### Key Principles

1. **Value** - Asset management should create value
2. **Alignment** - Align with organizational objectives
3. **Leadership** - Senior management commitment
4. **Assurance** - Provide confidence
5. **Integration** - Integrate all asset activities

---

## 3. CNAIM Methodology

### What is CNAIM?

CNAIM (Common Network Asset Indices Methodology) is a standardized asset health assessment methodology developed by the UK energy regulator Ofgem.

**Purpose:**
- Standardizing asset assessment across DNOs
- RIIO-ED2 price control framework
- Objective asset condition reporting

### Voltage Level Coverage

| Level | Range | Support | Rating |
|-------|-------|---------|--------|
| LV | <1kV | Complete | Excellent |
| HV | 1-20kV | Complete | Excellent |
| EHV | 20-66kV | Complete | Good |
| 132kV | 132kV | Complete | Good |
| 400kV | 400kV | Complete | Acceptable |

### Core Functions

- Health Index Calculation
- Probability of Failure (PoF)
- Consequence of Failure (CoF)
- Expected Life Assessment
- Environmental Factors

---

## 4. Health Index Formula

```
Health Index = B0 + B1*f(Age) + B2*f(Condition) + B3*f(Environment) + B4*f(Utilisation)
```

### R Package Functions (205 total)

| Function | Purpose |
|----------|---------|
| current_health() | Calculate health score |
| expected_life() | Calculate expected lifespan |
| cof() | Calculate consequence of failure |
| beta_1(), beta_2() | Model parameters |

---

## 5. Adapting CNAIM for Bridges

### Why Direct Application is Not Suitable

| Aspect | Power Assets | Bridges |
|--------|-------------|---------|
| Failure Mode | Electrical/mechanical | Structural degradation |
| Degradation Driver | Loading, temperature | Traffic, fatigue, corrosion |
| Lifespan | 20-60 years | 75-120+ years |
| Inspection | Condition monitoring | Visual, NDT, sensors |

### Unified Bridge Health Index (UBHI)

```
UBHI = f(
  Age Factor,
  Condition Factor,
  Environment Factor,
  Utilisation Factor,
  Load Rating Factor,
  Structural Redundancy,
  Fatigue Factor,
  Scour Factor,
  Seismic Factor
)
```

### Bridge-Specific Factors

- **Load Rating**: Operating rating vs design load
- **Fatigue**: Stress cycles and crack detection
- **Scour**: Foundation erosion assessment
- **Seismic**: Earthquake vulnerability

---

## 6. Risk Framework

### Risk Formula

```
Risk = Probability of Failure x Consequence of Failure
```

### Consequence Weights

| Category | Weight |
|----------|--------|
| Safety | 35% |
| Economic | 25% |
| Network | 20% |
| Environmental | 20% |

---

## 7. Conclusions

### CNAIM Strengths

- Standardized methodology for power networks
- Comprehensive voltage level coverage
- Open source R package (205 functions)
- Regulatory acceptance (Ofgem)

### CNAIM Limitations

- Power network specific
- UK environment parameters
- High data requirements
- No ML/AI integration

### Recommendations

| Asset Type | Recommendation |
|------------|----------------|
| Power networks | Use CNAIM directly |
| Railway electrification | Reference power asset functions |
| Bridges/structures | Adapt UBHI framework |
| Other industries | Build domain-specific models |

---

## 8. References

1. ISO 55000:2024 - Asset Management Overview
2. Ofgem (2021) - CNAIM v2.1 Methodology
3. AASHTO BrM - Bridge Management System
4. EN 50126 - Railway RAMS
5. UIC Guidelines - Railway Asset Management

---

*End of Study Document*
