# CNAIM 模型研究分析

## Common Network Asset Indices Methodology

**Created:** 2026-02-26  
**Author:** Keroro Research Assistant  
**Version:** v2.1 (Ofgem, 2021)

---

## 1. 什麼是 CNAIM？

CNAIM (Common Network Asset Indices Methodology) 是英國能源監管機構 Ofgem制定嘅配電網資產健康評估標準化方法，用於：

- 統一所有 DNOs (Distribution Network Operators) 嘅資產評估方法
- RIIO-ED2 定價框架嘅資產投資規劃
- 客觀、可驗證嘅資產狀況報告

---

## 2. CNAIM 對 LV/HV/EHV/132kV/400kV 設備嘅適用性

### 2.1 電壓等級覆蓋

| 電壓等級 | 電壓範圍 | CNAIM支援 | 評價 |
|---------|---------|-----------|------|
| **LV** | <1kV | ✅ 完全支援 | 低壓開關設備、電桿、電纜 |
| **HV** | 1-20kV | ✅ 完全支援 | 6.6kV/11kV/20kV 設備 |
| **EHV** | 20-66kV | ✅ 完全支援 | 33kV/66kV 設備 |
| **132kV** | 132kV | ✅ 完全支援 | 輸電級設備 |
| **400kV** | 400kV | ✅ 完全支援 | 最高電壓等級 |

### 2.2 設備類別覆蓋

**CNAIM 支援嘅資產類型：**

| 設備類型 | LV | HV | EHV | 132kV | 400kV |
|---------|----|----|-----|-------|-------|
| 架空線 (OHL) | ✅ | ✅ | ✅ | ✅ | ✅ |
| 地下電纜 (UGC) | ✅ | ✅ | ✅ | ✅ | ✅ |
| 開關設備 | ✅ | ✅ | ✅ | ✅ | ✅ |
| 變壓器 | ✅ | ✅ | ✅ | ✅ | ✅ |
| 電桿/塔架 | ✅ | ✅ | ✅ | ✅ | ✅ |
| 配電箱 | ✅ | - | - | - | - |
| 繼電器 | - | ✅ | ✅ | ✅ | ✅ |

### 2.3 結論

**CNAIM 對電力網設備非常全面！** ✅

所有主要電壓等級同設備類型都有詳細嘅：
- 健康指數 (Health Index) 計算模型
- 失效概率 (Probability of Failure) 公式
- 失效後果 (Consequence of Failure) 評估
- 環境因子 (Environmental Factors) 調整

---

## 3. CNAIM 能否應用於其他資產？

### 3.1 適用性分析

| 資產類型 | 可行性 | 挑戰 | 改編難度 |
|---------|--------|------|---------|
| **鐵路基礎設施** | ⚠️ 需改編 | 缺乏軌道、信號系統模型 | 高 |
| **供水管網** | ⚠️ 需改編 | 管道腐蝕模型不同 | 中 |
| **燃氣管網** | ⚠️ 需改編 | 風險權重需調整 | 中 |
| **道路橋樑** | ❌ 不適合 | 結構退化模型完全不同 | 極高 |
| **建築物** | ❌ 不適合 | 負載模式不同 | 極高 |
| **電信網絡** | ⚠️ 部分適用 | 光纜、機房設備可參考 | 中 |

### 3.2 改編 CNAIM 用於其他資產嘅步驟

如果要將 CNAIM 應用於鐵路或其他資產，需要：

#### Step 1: 重新定義資產類別

**鐵路資產類別例子：**
```
Rail Asset Hierarchy
├── Track 軌道
│   ├── Rails 鋼軌
│   ├── Sleepers 軌枕
│   ├── Ballast 道砟
│   └── Fastenings 扣件
├── Structures 結構
│   ├── Bridges 橋樑
│   ├── Tunnels 隧道
│   └── Viaducts 高架
├── Signalling 信號系統
│   ├── Signals 信號燈
│   ├── Interlockings 聯鎖
│   └── ATP/ATO系統
├── Electrification 電氣化
│   ├── Catenary 接觸網
│   ├── Substations 變電所
│   └── Power Supply供電
└── Stations 車站
    ├── Platform站台
    ├── Structures 結構
    └── Systems 系統
```

#### Step 2: 調整 Health Index 公式參數

CNAIM 嘅Health Index 公式：
```
Health Index = β₀ + β₁×f(Age) + β₂×f(Condition) + β₃×f(Environment) + β₄×f(Utilisation)
```

**鐵路資產需要調整嘅因子：**

| 因子 | 電力網 | 鐵路 |
|------|--------|------|
| **Age** | 安裝年份 | 安裝年份 + 軸重變化 |
| **Condition** | 視察評分 | 軌檢車數據 + 目視檢查 |
| **Environment** | 鹽霧、污染 | 氣候 + 振動 + 軸重 |
| **Utilisation** | 負載率 | 列車班次 + 載客量 |

#### Step 3: 建立失效概率模型

**CNAIM PoF 模型結構：**
```
P(failure) = f(Health Index, Criticality, Time)
```

**鐵路資產需要：**
- 軌道幾何變化模型
- 疲勞累積模型
- 磨損預測模型

#### Step 4: 重新校準 Criticality 權重

| 後果類別 | 電力網權重 | 鐵路建議權重 |
|---------|-----------|-------------|
| **安全** |高|極高|
| **服務中斷** | 高 | 高 |
| **財務損失** | 中 | 中 |
| **環境影響** | 中 | 低-中 |
| **聲譽** | 低 | 高 |

---

## 4. CNAIM 嘅局限性

### 4.1 領域限制

| 限制 | 描述 |
|------|------|
| **專為電力網設計** | 模型參數基於 DNO 數據，唔適用其他行業 |
| **英國環境** | 環境因子基於英國氣候，其他地區需調整 |
| **資產類別限制** | 缺乏新路技術設備模型（如储能、智能電網設備）|

### 4.2 方法論限制

| 限制 | 描述 | 影響 |
|------|------|------|
| **參數估計** | 好多參數係經驗法則，唔係統計推導 | 主觀性 |
| **數據質量依賴** | 需要詳細資產登記數據 | 數據不足時準確度下降 |
| **靜態模型** | 未能捕捉動態資產行為 | 時變特性 |
| **缺乏機器學習** | 未整合 ML/AI 方法 | 預測精度有限 |

### 4.3 實施挑戰

| 挑戰 | 描述 |
|------|------|
| **數據要求高** | 需要完整資產登記、狀態數據、環境數據 |
| **培訓需求** | 需要專業培訓才能正確應用 |
| **IT 系統整合** | 需要與現有 AMIS 系統整合 |
| **更新週期** | 模型參數更新較慢（每5年一次） |

### 4.4 與其他標準嘅比較

| 標準 | 優點 | 缺點 |
|------|------|------|
| **CNAIM** | 英國 DNO標準化、詳細公式 |僅適用電力網 |
| **ISO 55000** | 通用框架、國際認可 | 缺乏具體計算方法 |
| **PAS 55** | ISO 55000前身、實用性強 | 已被ISO取代|
| **EN 50126** | 鐵路專用RAMS | 缺乏資產健康指數 |

---

## 5. 建議：鐵路資產管理框架

### 5.1 混合方法建議

結合 CNAIM 方法論與 ISO 55000 框架：

```
┌─────────────────────────────────────────────────────────┐
│ISO 55000 Asset Management Framework                    │
├─────────────────────────────────────────────────────────┤
│                        ││
│    ┌──────────────────┼──────────────────┐              │
│    ▼▼                ▼              │
│  Policy          Strategy         Plans          │
│    ││                │              │
│    └──────────────────┼──────────────────┘              │
│                       ▼                               │
│┌─────────────────────────────────────────┐          │
││ CNAIM-Inspired Asset Health Model│          │
│├─────────────────────────────────────────┤          │
││ • Asset Categories (鐵路專用)              │          │
││ • Health Index Formula (調整後)           │          │
││• Probability of Failure│          │
││ • Criticality Assessment                  │          │
││ • Investment Prioritisation               │          │
│└─────────────────────────────────────────┘          │
│                       │                               │
│    ┌──────────────────┼──────────────────┐              │
│    ▼                ▼                ▼              │
│  Enablers         Lifecycle         Risk          │
│    │                │                │              │
│    └──────────────────┴──────────────────┘              │
└─────────────────────────────────────────────────────────┘
```

### 5.2 鐵路資產健康指數框架

```
Rail Asset Health Index (RAHI) = f(
  Age Factor,           # 年齡因子
  Condition Factor,     # 狀態因子（軌檢數據）
  Environment Factor,# 環境因子（氣候+振動）
  Utilisation Factor,   # 使用因子（列車班次）
  Maintenance Factor    # 維護因子
)
```

### 5.3 參考標準組合

| 標準| 用途 |
|------|------|
| **ISO 55000** | 總體框架 |
| **CNAIM** | 健康指數計算方法參考 |
| **EN 50126** | RAMS 要求 |
| **UIC指南** | 鐵路專業知識 |

---

## 6. CNAIM R Package 使用指南

### 6.1 安裝狀態

| 項目 | 狀態 |
|------|------|
| **R Version** | 4.5.2 |
| **CNAIM Package** | ✅ v2.1.4 已安裝 |
| **PDF 文檔** | ✅ studies/research/ |

### 6.2 主要函數

```r
library(CNAIM)

# 計算資產健康指數
current_health(
  asset_type = "Transformer 11kV",
  age = 25,
  condition = "Good",
  ...
)

# 計算失效後果
cof(
  asset_type = "Transformer 11kV",
  ...
)

# 計算預期壽命
expected_life(
  asset_type = "Transformer 11kV",
  ...
)

# DGA 測試修正因子
dga_test_modifier(
  test_results = ...
)
```

### 6.3 可用數據集

| 數據集 | 描述 |
|--------|------|
| `transformer_11kv_faults` | 11kV 變壓器故障數據 |

---

## 7. 參考資料

### 7.1 官方文檔

1. Ofgem (2021). DNO Common Network Asset Indices Methodology v2.1
2. CNAIM Package Documentation: https://www.cnaim.io/
3. GitHub: https://github.com/Utiligize/CNAIM

### 7.2 相關標準

1. ISO 55000:2024 - Asset Management Overview
2. ISO 55001 - Asset Management Requirements
3. ISO 55002 - Asset Management Guidelines
4. PAS 55:2008 - Asset Management Specification
5. EN 50126 - Railway RAMS

### 7.3 本地文件

- **CNAIM PDF:** `studies/research/CNAIM_v2.1_DNO_Common_Network_Asset_Indices_Methodology.pdf`
- **Asset Management Study:** `studies/research/Asset_Management_Modelling_Study.md`

---

## 8. 結論

### CNAIM 優點

✅ 電力網資產評估非常全面
✅ 標準化方法，可比較不同 DNOs
✅ 有R Package 實現，易於使用
✅ 英國監管機構認可

### CNAIM 限制

⚠️ 專為電力網設計，唔直接適用其他行業
⚠️ 參數基於英國環境
⚠️ 需要大量數據支撐
⚠️ 缺乏機器學習整合

### 應用建議

1. **電力網資產管理** → 直接使用 CNAIM
2. **鐵路資產管理** → 參考 CNAIM 方法論，結合 ISO 55000 + EN 50126
3. **其他資產類型** → 改編 CNAIM 框架，調整參數

---

*End of CNAIM Analysis Study*