# CNAIM 具體應用指南

## Detailed Application Guide for Asset Management

**Created:** 2026-02-26  
**CNAIM Version:** 2.1.4  
**R Package:** Utiligize/CNAIM

---

## 1. CNAIM 核心函數詳解

### 1.1 函數總覽

CNAIM 包含 **205 個函數**，分為以下類別：

| 類別 | 函數數量 | 用途 |
|------|---------|------|
| **Health Index** | 3 | 計算資產健康指數 |
| **Consequence of Failure** | 50+ | 評估失效後果 |
| **Factor Functions** | 5 | 計算各種調整因子 |
| **Beta Functions** | 2 | 模型參數 |
| **Expected Life** | 1 | 預期壽命計算 |
| **Other** | 140+ | 特定資產類型計算 |

---

## 2. 核心函數參數詳解

### 2.1 current_health() - 資產健康指數

```r
current_health(
  initial_health_score,    # 初始健康評分
  health_score_factor,     # 健康評分因子
  health_score_cap = "Default",   # 健康評分上限
  health_score_collar = "Default", # 健康評分下限
  reliability_factor = "Default"  # 可靠性因子
)
```

**返回值：** 健康
指數 (1-5，1為最佳，5為最差)

### 2.2 expected_life() - 預期壽命

```r
expected_life(
  normal_expected_life,  # 正常預期壽命（年）
  duty_factor,           # 使用因子
  location_factor        #位置因子
)
```

**返回值：** 調整後預期壽命（年）

### 2.3 cof() - 失效後果

```r
cof(
  financial_cof,    # 財務後果
  safety_cof,      # 安全後果
  environmental_cof, # 環境後果
  network_cof       # 網絡後果
)
```

**返回值：** 綜合失效後果評分

### 2.4 beta_1() 和 beta_2() - 模型參數

```r
beta_1(expected_life_years)  # 基於預期壽命的參數
beta_2(current_health_score, age)  # 基於健康評分和年齡的參數
```

---

## 3. 各電壓等級具體應用

### 3.1 LV (Low Voltage) 低壓設備

**適用設備：**
- 配電箱 (Distribution Board)
- 低壓開關設備 (LV Switchgear)
- 低壓電纜 (LV Cables)
- 電桿 (Poles)
- 服務線 (Service Line)

**CNAIM 函數：**

```r
library(CNAIM)

# LV 配電箱環境後果
environmental_cof_board_04kv(...)

# LV 電纜環境後果
environmental_cof_cables_04_10kv(...)

# LV 開關設備環境後果
environmental_cof_lv_switchgear_and_other(...)

# LV 電桿環境後果
environmental_cof_poles(...)
```

**評估示例：**

```r
# LV 電纜健康評估
initial_health <- 1# 新設備
health_factor <- 1.2  # 輕微劣化
current_health_score <- current_health(initial_health, health_factor)
# 結果: 1.2 (健康狀態良好)

# LV 電纜預期壽命
normal_life <- 40# 正常壽命40年
duty <- duty_factor_cables("LV", utilization = 0.6)  # 60%負載
location <- location_factor("Urban")  # 市區
expected <- expected_life(normal_life, duty, location)
# 結果: 約 45 年（負載較低延長壽命）
```

### 3.2 HV (High Voltage) 高壓設備

**適用設備：**
- 6.6kV / 11kV / 20kV 開關設備
- HV 變壓器
- HV 電纜
- HV 架空線

**CNAIM 函數：**

```r
# HV 變壓器 (11kV)
cof_transformer_11kv(...)

# HV 開關設備 (配電級)
environmental_cof_hv_switchgear_distribution(...)

# HV 開關設備 (主級)
environmental_cof_hv_switchgear_primary(...)

# HV 變壓器使用因子
duty_factor_transformer_11_20kv(...)

# HV 變壓器 (33-66kV)
duty_factor_transformer_33_66kv(...)
```

**評估示例：**

```r
# 11kV 變壓器失效後果
financial <- 50000  # 財務損失 £50,000
safety <- 3  # 安全評分 (1-5)
environmental <- environmental_cof_transformer_11kv(...)
network <- 4  # 網絡影響評分

total_cof <- cof(financial, safety, environmental, network)

# 11kV 變壓器健康評估
health_score <- health_score_excl_ehv_132kv_tf(
  asset_type = "Transformer 11kV",
  age = 25,
  condition = "Fair",
  ...
)
```

### 3.3 EHV (Extra High Voltage) 超高壓設備

**適用設備：**
- 33kV / 66kV 開關設備
- EHV 電纜
- EHG 架空線
- EHV 變壓器

**CNAIM 函數：**

```r
# EHV 電纜環境後果
environmental_cof_ehv_cables(...)

# EHV 開關設備環境後果
environmental_cof_ehv_switchgear(...)

# EHV 配件環境後果
environmental_cof_ehv_fittings(...)

# 30-60kV 開關設備
environmental_cof_switchgear_30_60kv(...)

# 30-60kV 變壓器
environmental_cof_transformer_30_60kv(...)

# 60-30kV 電纜
environmental_cof_cables_60_30kv(...)
```

### 3.4 132kV 設備

**適用設備：**
- 132kV 開關設備
- 132kV 變壓器
- 132kV 電纜
- 132kV 架空線

**CNAIM 函數：**

```r
# 132kV 變壓器健康評分
health_score_excl_ehv_132kv_tf(...)

# 注：132kV 設備使用通用 EHV 函數
```

### 3.5 400kV 設備

**適用設備：**
- 400kV 變壓器
- 400kV 開關設備
- 400kV 電纜
- 400kV 架空線

**CNAIM函數：**

```r
# 400kV 使用 EHV 通用函數
environmental_cof_ehv_cables(...)
environmental_cof_ehv_switchgear(...)
environmental_cof_ehv_fittings(...)
```

---

## 4. CNAIM 電壓等級適用性評估

### 4.1 詳細評分表

| 電壓等級 | 設備覆蓋 | 函數數量 | 數據精度 | 總評分 |
|---------|---------|---------|---------|--------|
| **LV** | ★★★★★ | 15+ | 高| ✅ 優秀 |
| **HV** | ★★★★★ | 30+ | 高| ✅ 優秀 |
| **EHV** | ★★★★☆ | 20+ | 中-高| ✅ 良好 |
| **132kV** | ★★★★☆ | 10+ | 中 | ✅ 良好 |
| **400kV** | ★★★☆☆ | 5+ | 中 | ⚠️ 可接受 |

### 4.2 各等級優缺點

#### LV (低壓)
**優點：**
- 最完整的設備類別
- 詳細的環境後果函數
- 充足的實際數據支撐

**缺點：**
- 設備數量龐大，評估工作量大

#### HV (高壓)
**優點：**
- 最廣泛的 DNO 應用
- 變壓器模型非常詳細
- 使用因子計算完善

**缺點：**
- 部分舊型設備缺乏數據

#### EHV (超高壓)
**優點：**
- 覆蓋主要設備類型
- 環境後果評估完整

**缺點：**
- 設備數量較少，統計數據有限

#### 132kV / 400kV
**優點：**
- 基本覆蓋主要設備
- 可使用 EHV 通用函數

**缺點：**
- 專用函數較少
- 數據主要來自輸電運營商，非 DNO

---

## 5. CNAIM 應用於其他資產嘅可行性

### 5.1 鐵路基礎設施

| 資產類型 | CNAIM 可借鑒部分 | 需要改編程度 |
|---------|-----------------|-------------|
| **軌道** | 健康指數計算框架 | 高 - 需要軌道專用模型 |
| **信號系統** | 可靠性因子 | 中 - 可參考继電器模型 |
| **電氣化設備** | 變壓器、開關設備函數 | 低 - 直接適用 |
| **橋隧結構** | 結構健康評估框架| 高 - 結構模型完全不同 |
| **車站設施** | LV開關設備函數 | 中 - 部分適用 |

**改編建議：**

```r
# 鐵路資產健康指數框架 (參考 CNAIM)
rail_current_health <- function(
  initial_health_score,    # 初始狀態
  track_geometry_factor,   # 軌道幾何因子 (新增)
  vibration_factor,        # 振動因子 (新增)
  climate_factor,          # 氣候因子
  maintenance_factor       # 維護因子
) {
  # 類似 CNAIM current_health() 計算
  health <- initial_health_score * 
            track_geometry_factor *
            vibration_factor *
            climate_factor *
            maintenance_factor
  return(health)
}
```

### 5.2 供水管網

| 資產類型 | CNAIM 可借鑒部分 | 需要改編程度 |
|---------|-----------------|-------------|
| **水管** | 地下電纜模型 | 中 - 腐蝕模型不同 |
| **泵站** | 變壓器/開關設備模型 | 低 - 電氣設備適用 |
| **水庫** | 結構健康評估框架 | 高 |
| **閥門** | 開關設備模型 | 中 |

### 5.3 燃氣管網

| 資產類型 | CNAIM 可借鑒部分 | 需要改編程度 |
|---------|-----------------|-------------|
| **管道** | 地下電纜模型 | 中 - 風險權重需調整 |
| **調壓站** | 變壓器模型| 低|
| **儲氣設施** | 結構健康框架 | 高 |

---

## 6. CNAIM 局限性詳細分析

### 6.1 方法論局限

| 局限 | 描述 | 影響程度 |
|------|------|---------|
| **經驗參數** | β參數基於專家經驗，非統計推導 | 中 |
| **英國環境** | 環境因子基於英國氣候 | 高(其他地區) |
| **靜態模型** | 未能捕捉時變特性 | 中 |
| **缺乏 ML** | 未整合機器學習預測| 中 |

### 6.2 數據要求

**最低數據要求：**
```
必需數據：
├── 資產登記
│   ├── 安裝日期
│   ├── 資產類型
│   ├── 額定容量
│   └── 地理位置
├── 狀態數據
│   ├── 目視檢查結果
│   ├── 測試數據（如 DGA）
│   └── 故障記錄
└── 運行數據
    ├── 負載率
    └── 環境條件
```

### 6.3 地域適應性

**英國以外地區需要調整：**

| 地區 | 需調整因子 | 調整幅度 |
|------|-----------|---------|
| **熱帶地區** | 溫度因子 | +10-20%劣化 |
| **沿海地區** | 鹽霧因子 | +15-30%劣化 |
| **高海拔** | 絕緣因子 | +5-15%劣化 |
| **地震帶** | 結構因子 | 需新增 |

---

## 7. 實際應用示例

### 7.1 11kV 變壓器健康評估

```r
library(CNAIM)

# 步驟 1: 計算初始健康評分
initial <- initial_health(
  asset_type = "Transformer 11kV",
  age = 20,
  utilisation = 0.75
)

# 步驟 2:計算使用因子
duty <- duty_factor_transformer_11_20kv(
  utilisation = 0.75,
  loading_pattern = "Continuous"
)

# 步驟 3: 計算位置因子
location <- location_factor(
  location = "Urban",
  pollution = "Medium",
  altitude = "Low"
)

# 步驟 4: 計算預期壽命
expected <- expected_life(
  normal_expected_life = 40,
  duty_factor = duty,
  location_factor = location
)

# 步驟 5: 計算當前健康評分
current <- current_health(
  initial_health_score = initial,
  health_score_factor = 1.5,
  reliability_factor = "Default"
)

# 步驟 6: 計算失效後果
financial_cof <- 100000# £100k
safety_cof <- 3
environmental_cof <- environmental_cof_transformer_11kv(...)
network_cof <- 4

total_cof <- cof(financial_cof, safety_cof, environmental_cof, network_cof)

# 輸出結果
cat("預期壽命:", expected, "年\n")
cat("當前健康評分:", current, "\n")
cat("失效後果:", total_cof, "\n")
```

### 7.2 LV 電纜壽命評估

```r
library(CNAIM)

# LV 電纜壽命計算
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

cat("LV 電纜預期壽命:", expected_life_years, "年\n")
```

---

## 8. 總結

### CNAIM 優點

| 優點 | 說明 |
|------|------|
| ✅ 標準化方法 | 所有 DNO 使用相同方法，可比較 |
| ✅ 全面覆蓋 | LV/HV/EHV/132kV/400kV 全覆蓋 |
| ✅ 開源 R Package | 免費使用，易於整合 |
| ✅ 監管認可 | Ofgem RIIO-ED2 要求 |
| ✅ 詳細文檔 | 完整方法說明PDF |

### CNAIM 限制

| 限制 | 說明 |
|------|------|
| ⚠️ 電力專用 | 不直接適用其他行業 |
| ⚠️ 英國環境 | 其他地區需調整參數 |
| ⚠️ 數據要求高 | 需要完整資產登記 |
| ⚠️ 靜態模型 | 未整合動態預測 |

### 應用建議

1. **電力網資產管理** → 直接使用 CNAIM
2. **鐵路電氣化設備** → 直接參考變壓器、開關設備函數
3. **其他鐵路資產** → 改編 CNAIM 框架，調整參數
4. **其他行業** → 借鑒方法論，建立專用模型

---

## 9. 參考資料

- **CNAIM v2.1 PDF:** `studies/research/CNAIM_v2.1_DNO_Common_Network_Asset_Indices_Methodology.pdf`
- **CNAIM R Package:** https://github.com/Utiligize/CNAIM
- **官方網站:** https://www.cnaim.io/
- **Ofgem 文檔:** https://www.ofgem.gov.uk/

---

*End of CNAIM Application Guide*