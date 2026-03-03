# Asset Management Modelling Study

## 資產管理建模研究

**Created:** 2026-02-26  
**Author:** Keroro Research Assistant  
**Focus:** Railway Infrastructure Asset Management

---

## 1. Executive Summary 概要

Asset management modelling is a systematic approach to optimizing the lifecycle value of physical assets. 
This study examines frameworks, methodologies, and best practices for railway infrastructure asset management, with particular focus on ISO 55000 standards and practical implementation inmetro/rail systems.

資產管理建模係一種系統性方法，用於優化實物資產嘅生命週期價值。本研究探討鐵路基礎設施資產管理嘅框架、方法同最佳實踐，特別關注ISO 55000標準同埋喺地鐵/鐵路系統嘅實際應用。

---

## 2. International Standards 國際標準

### 2.1 ISO 55000 Series

| Standard | Title | Scope |
|----------|-------|-------|
| **ISO 55000** | Overview, vocabulary, principles | 整體框架、術語、原則 |
| **ISO 55001** | Requirements | 資產管理系統要求 |
| **ISO 55002** | Guidelines | 實施指南 |

### 2.2 Key Principles 核心原則

1. **Value** - 資產管理應為組織創造價值
2. **Alignment** - 與組織目標保持一致
3. **Leadership** - 高層領導承諾
4. **Assurance** - 提供信心保證
5. **Integration** - 整合所有資產活動

### 2.3 PAS 55 ( predecessor前身)

PAS 55:2008 was the British standard that preceded ISO 55000, focusing on:
- Asset management policy政策
- Asset management strategy 策略
- Asset management plans 計劃
- Enablers and controls 使能器同控制

---

## 3. Asset Management Framework 資產管理框架

### 3.1 The Asset Lifecycle Model 資產生命週期模型

```
┌─────────────────────────────────────────────────────────────────┐
│                    ASSET LIFECYCLE                              │
├─────────┬─────────┬─────────┬─────────┬─────────┬─────────────┤
│ACQUISITION│   USE   │MAINTAIN │   MODIFY│  DISPOSE │
│ 資產 acquisition│使用||維護||修改||處置│
├─────────┼─────────┼─────────┼─────────┼─────────┤│ Planning │Operating│Inspection│Renewal  │Decommission│
│ 規劃||運營||檢查||更新||退役│
└─────────┴─────────┴─────────┴─────────┴─────────┘
```

### 3.2 Asset Management System Components 系統組件

| Component | Description | 組件描述 |
|-----------|-------------|----------|
| **Context** | Organization context, stakeholder needs | 組織環境、利益相關者需求 |
| **Leadership** | Policy, roles, responsibilities | 政策、角色、責任 |
| **Planning** | Objectives, strategies, plans | 目標、策略、計劃 |
| **Support** | Competence, awareness, communication | 能力、意識、溝通 |
| **Operation** | Asset management activities | 資產管理活動 |
| **Evaluation** | Monitoring, measurement, analysis | 監測、測量、分析 |
| **Improvement** | Nonconformity, corrective action | 不符合、糾正措施 |

---

## 4. Railway Asset Models 鐵路資產模型

### 4.1 Asset Hierarchy 資產層級

```
Network Level 網絡層級
├── Corridors 走廊
│   ├── Sections 區段
│   │   ├── Track 軌道
│   │   │   ├── Rails鋼軌
│   │   │   ├── Sleepers 軌枕
│   │   │   ├── Ballast 道砟
│   │   │   └── Fastenings 扣件
│   │   ├── Structures 結構
│   │   │   ├── Bridges橋樑
│   │   │   ├── Tunnels 隧道
│   │   │   └── Viaducts 高架
│   │   ├── Signalling 信號系統
│   │   │   ├── Signals 信號燈
│   │   │   ├── Interlockings 聯鎖
│   │   │   └── ATP/ATO
│   │   ├── Electrification 電氣化
│   │   │   ├── Catenary 接觸網
│   │   │   ├── Substations 變電所
│   │   │   └── Power supply 供電
│   │   └── Stations 車站
│   │       ├── Platform 站台
│   │       ├── Structures 結構
│   │       └── Systems 系統
```

### 4.2 Asset Condition States 資產狀態

| State | Condition Index | Description |
|-------|-----------------|-------------|
| **1 - Excellent** | 90-100% | New or near-new condition |
| **2 - Good** | 70-89% | Minor deterioration |
| **3 - Fair** | 50-69% | Moderate deterioration |
| **4 - Poor** | 30-49% | Significant deterioration |
| **5 - Very Poor** | 0-29% | Critical intervention required |

---

## 5. Modelling Methodologies 建模方法

### 5.1 Degradation Models 退化模型

| Model Type | Application | Description |
|------------|-------------|-------------|
| **Linear** | Simple assets | Linear deterioration rate |
| **Exponential** | Complex systems | Accelerating deterioration |
| **Weibull** | Mechanical components | Failure probability distribution |
| **Markov** | Multi-state assets | State transition modelling |

### 5.2 Risk-Based Models 基於風險的模型

```
Risk = Probability of Failure × Consequence of Failure風險 = 失效概率 × 失效後果││Probability of Failure│││││││▼│┌─────────────┐││ Asset Age│││┌─────────────┐│││ Asset Condition│││└─────────────┘│││▼││┌─────────────┐│
││ Likelihood││
└─────────────┘└───────────────────────┘×│││▼││Consequences││││┌─────────────┐│││ Safety│││┌─────────────┐│││ Service│││┌─────────────┐│││ Financial││
└─────────────┘
```

### 5.3 Whole Life Cost Model 全生命週期成本模型

```
Total Life Cycle Cost = CapitalCost + Operating Cost+ Maintenance Cost + Renewal Cost + Risk Cost + Disposal Cost
```

---

## 6. Key Performance Indicators 關鍵績效指標

### 6.1 Asset Health KPIs 資產健康指標

| KPI | Definition | Target |
|-----|------------|--------|
| **Asset Condition Index** | Weighted average condition score | ≥70% |
| **Asset Age Profile** | Distribution of asset ages | Balanced |
| **Backlog Value** | Deferred maintenance value | Decreasing |
| **Criticality Score** | Risk-weighted importance | Prioritized |

### 6.2 Performance KPIs 績效指標

| KPI | Definition | Target |
|-----|------------|--------|
| **Reliability** | MTBF (Mean Time Between Failures) | Increasing |
| **Availability** | Uptime percentage | ≥99.5% for critical assets |
| **Safety** | Incident rate | Zero tolerance |
| **Cost Efficiency** | Cost per passenger km | Decreasing |

---

## 7. Implementation Roadmap 實施路線圖

### Phase 1: Foundation 基礎建設 (Year 1)

- [ ] Asset register development 建立資產登記冊
- [ ] Condition assessment methodology 狀態評估方法
- [ ] Data collection systems 數據收集系統
- [ ] Policy development 政策制定

### Phase 2: Analysis 分析階段 (Year 2)

- [ ] Risk assessment framework 風險評估框架
- [ ] Degradation modelling 退化建模
- [ ] Investment prioritization 投資優先排序
- [ ] Performance monitoring 績效監測

### Phase 3: Optimization 優化階段 (Year 3+)

- [ ] Predictive maintenance 預測性維護
- [ ] Whole life cost optimization 全生命週期成本優化
- [ ] Continuous improvement 持續改進
- [ ] Advanced analytics 高級分析

---

## 8. Tools and Systems 工具與系統

### 8.1 Asset Management Information Systems (AMIS)

| System | Features | Market |
|--------|----------|--------|
| **IBM Maximo** | Enterprise asset management | Global |
| **SAP PM** | Plant maintenance module | Global |
| **Infor EAM** | Cloud-based AMIS | Global |
| **Copperleaf** | Investment planning for rail | Rail-specific |

### 8.2 Decision Support Tools 決策支持工具

- **Asset Risk Registers** - Risk identification and prioritization
- **Investment Planning Models** - Long-term capital planning
- **Optimization Algorithms** - Resource allocation optimization
- **Geographic Information Systems (GIS)** - Spatial asset management

---

## 9. Case Studies 案例研究

### 9.1 Network Rail (UK)

**Approach:** Long-term asset management planning with 5-year control periods
**Key Features:**
- 20,000 miles of track
- 30,000 bridges, tunnels, viaducts
- Copperleaf solution for strategic asset modeling
- Forecast work volumes, outputs, expenditure

### 9.2 MTR Corporation (Hong Kong)

**Approach:** Proactive asset management with predictive maintenance
**Key Features:**
- Integrated asset database
- Condition-based maintenance
- Real-time monitoring systems
- Risk-based inspection scheduling

### 9.3 Etihad Rail (UAE)

**Approach:** New infrastructure with ISO 55000 alignment from inception
**Key Features:**
- Asset register establishment
- Lifecycle cost modelling
- Future expansion planning
- High-speed rail integration

---

## 10. Mathematical Models 數學模型

### 10.1 Asset Deterioration Model 資產退化模型

```
C(t) = C₀ × e^(-λt)

Where:
C(t) = Condition at time t
C₀ = Initial condition
λ= Deterioration rate
t = Time
```

### 10.2 Optimal Intervention Model 最優干預模型

```
Minimize: TC = Σ(Cᵢ + Mᵢ + Rᵢ) × (1+r)⁻ⁱ

Subject to:
- Minimum safety standards
- Service level requirements
- Budget constraints
- Resource availability

Where:
TC = Total cost
C = Capital cost
M = Maintenance cost
R = Risk cost
r = Discount rate
i = Time period
```

### 10.3 Weibull Failure Distribution 威布爾失效分佈

```
f(t) = (β/η) × (t/η)^(β-1) × e^(-(t/η)^β)

Where:
f(t) = Probability density function
β= Shape parameter (failure pattern)
η = Scale parameter (characteristic life)
t= Time
```

---

## 11. References 參考文獻

### International Standards

1. ISO 55000:2024 - Asset management — Overview, principles and terminology
2. ISO 55001 - Asset management — Management systems — Requirements
3. ISO 55002 - Asset management — Management systems — Guidelines
4. PAS 55:2008 - Specification for the optimized management of physical assets

### Railway-Specific Guidelines

5. UIC Railway Application Guide - Practical Implementation of Asset Management through ISO 55001
6. EN 50126 - Railway Applications - Reliability, Availability, Maintainability and Safety (RAMS)
7. Rail Safety and Standards Board (RSSB) - Guidance on Asset Management

### Industry Reports

8. Institute of Asset Management (IAM) - Asset Management Anatomy
9. Network Rail - Periodic Review and Asset Management Strategy
10. Copperleaf - Strategic Asset Investment Planning forRailways

---

## 12. Appendices 附錄

### Appendix A: Glossary 術語表

| Term | Definition |
|------|------------|
| **Asset** | Item, thing or entity that has potential or actual value to an organization |
| **Asset Management** | Coordinated activity of an organization to realize value from assets |
| **Condition Assessment** | Systematic evaluation of asset state |
| **Criticality** | Measure of importance based on consequence of failure |
| **Intervention** | Action taken to maintain, enhance or dispose of an asset |
| **Lifecycle** | Stages of an asset from conception to disposal |
| **RAMS** | Reliability, Availability, Maintainability, Safety |

### Appendix B: Asset Categories 資產類別

| Category | Examples | Life Cycle |
|----------|----------|------------|
| **Civil** | Bridges, tunnels, earthworks | 60-120 years |
| **Track** | Rails, sleepers, ballast | 15-40 years |
| **Signalling** | Signals, interlockings, ATP | 25-40 years |
| **Electrical** | Catenary, substations, cables | 30-50 years |
| **Buildings** | Stations, depots, offices | 40-80 years |

---

*End of Study Document*