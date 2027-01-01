---
type: paper
title: 2026 文獻筆記《簡報動畫圖片：從淺嵌入到深嵌入的領域特定語言》DSL 一定要在 Shallow 與 Deep 之間二選一嗎？
date: 2026-12-29
written: 2026-11-28 ~ 2026-12-29
categories: [論文, DSL]
excerpt: 作者以 Rhombus 的 Pict DSL 製作簡報動畫，從 Shallow Embedding 出發，逐步加入 Time Box、Identity、Dependencies 與 Rebuild，最後走向兼具宿主語言彈性與結構可替換性的 Hybrid Embedding。
---

**原文連結**：[Animated Pictures for Slide Presentations: From the Shallows to the Depths of a Domain-Specific Language (Functional Pearl)](https://dl.acm.org/doi/pdf/10.1145/3828692)（Oliver Flatt、Robert Bruce Findler、Matthew Flatt，ICFP 2026）

**作者的展示程式（論文 artifact）**：[oflatt/pict-demo](https://github.com/oflatt/pict-demo)

## 簡介

這篇論文想設計一種領域特定語言 DSL，用於建立及組合投影片中的圖片動畫，讓使用者能以程式化的方式控制簡報動畫。

作者關注的不只是如何產生動畫，而是：

- 如何用程式描述圖片與動畫？
- 如何讓圖片及動畫能夠自然地組合？
- 如何操作圖片內部的程式結構？
- 哪些功能應該由 DSL 提供，哪些應該交給宿主語言？

整篇論文的主線可以濃縮成：

1. **Shallow Embedding**：保留宿主語言的函式彈性，但難以事後操作內部結構。
2. **Deep Embedding**：能保留結構，但完整採用 Deep Embedding，需要在 DSL 中重新表達宿主語言的功能，成本過高。
3. **Hybrid Embedding**：保留函式，同時增加必要的結構資訊。
4. **Identity + Children + Dependencies + Rebuild**：支援圖片搜尋、替換與重建。
5. **動畫組合與 Magic Move**：展示這套抽象能支援的應用。

## 背景知識

### DSL、宿主語言與嵌入

- 領域特定語言（Domain-Specific Language, DSL）：專門解決某個問題領域的語言或抽象模型。本文的 Pict 是專注在「投影片繪圖與動畫」的 DSL。
- 宿主語言（Host Language）：用來承載、實作嵌入式 DSL 的通用語言，本文是 Rhombus。
- 嵌入（Embedding）：不從頭打造獨立的編譯器或直譯器（像 CSS、D3 那樣），而是把 DSL 的語法和功能「嵌入」既有的宿主語言，直接沿用宿主語言的變數、函式、控制流程、巨集系統與型別檢查。

嵌入又分成 Shallow 與 Deep 兩種。以下以 JavaScript 假設一種簡化的表示方式說明兩者的差異，並非論文中的 Rhombus 實作。

### Shallow Embedding（淺嵌入）

直接使用宿主語言的語法結構作為 DSL 操作，透過宿主語言的函式表示及組合操作，呼叫時直接產生對應的語意結果。

- 直接使用宿主語言的值，函式對外是黑盒子。
- 能用上宿主語言完整的表達能力（例如數學運算、巨集）。
- 容易組合，也容易新增操作。
- Pict 中的例子：ellipse、beside、wiggle。

```
const move = (scene) => {
  // 回傳移動後的場景
};

const fadeIn = (scene) => {
  // 回傳淡入後的場景
};

const animation = (scene) => fadeIn(move(scene));
```

### Deep Embedding（深嵌入）

將 DSL 操作表示成資料結構（例如 ADT），再交由 Interpreter 解讀。宿主語言的值只代表 DSL 的語法結構，只能透過操作 AST 間接影響最終結果。由於操作本身被保留下來，因此可以進一步分析、修改或最佳化。

- 容易檢視程式本身（introspection）。
- 容易新增不同的解讀方式（interpretation）。
- 程式建好之後還能遍歷 AST，做分析、最佳化或程式轉換。
- Pict 中的例子：replace、magic_move。

```
const animation = [
  { type: "move" },
  { type: "fadeIn" }
];
```

```
const animation = [
  ...moveAnimation,
  ...fadeInAnimation
];
```

這些資料本身沒有意義，要由 Interpreter 解讀後才會產生效果：

```
function interpret(animation, scene) {
  return animation.reduce((result, operation) => {
    if (operation.type === "move") {
      return move(result);
    }
    if (operation.type === "fadeIn") {
      return fadeIn(result);
    }
    return result;
  }, scene);
}
```

### 兩者差異

|      | Shallow                                       | Deep                                                    |
| ---- | --------------------------------------------- | ------------------------------------------------------- |
| 擴充 | 用既有函式組合出新操作，不必改 DSL 的表示方式 | 新增 Interpreter 對同一份程式做不同解讀，不必改資料結構 |
| 流程 | 函式 → 函式組合 → 執行效果                    | 資料 → 資料組合 → Interpreter 解讀                      |
| 本質 | 操作本身就是程式的實際行為                    | 操作先表示成資料，再由 Interpreter 賦予意義             |

## 研究問題

### 用 Shallow 建立動畫

利用函式建立及組合圖片，並透過 rhombusblock 將程式碼語法呈現成圖片。
例如：讓 `1 + 2` 的程式碼圖片逐漸轉換成執行結果 `3`。

接著定義 make_overlay，讓程式碼圖片或執行結果圖片都能透過相同的函式組合成圖片。

再透過 make_morph 控制兩張圖片的透明度，使程式碼圖片逐漸淡出，執行結果圖片逐漸顯現。

### Shallow 的限制

動畫實例：把橢圓和旋轉過的三角形並排，並逐步執行

1. ellipse(...) ＋ triangle(...).rotate(...)：兩個部分都顯示程式碼。
2. 橢圓程式碼 → 橢圓圖片：三角形仍然維持程式碼。
3. 三角形程式碼 → 三角形圖片：橢圓已經是圖片，接著替換三角形。
4. 橢圓圖片 ＋ 三角形圖片：兩個部分都完成運算。

**問題**：把動畫表示成宿主語言中的參數化函式，無法很好地與原本的圖片組合操作搭配。

#### 問題 A：動畫時間必須自己計算

make_morph(n, from, to) 的 n 是 0 到 1 的動畫進度。

但整個動畫有多個階段：

- 前半段：橢圓轉換。
- 後半段：三角形轉換。

如果整個動畫的時間是 0 到 1，就必須自行計算每個子動畫在什麼時間開始、什麼時間結束，以及該如何轉換成 make_morph 所需要的局部進度。

- Global time：整個動畫的時間。
- Local time：某個子動畫自己的時間。

#### 問題 B：必須從內往外寫動畫

例如原本的結構是：beside(ellipse, rotate(triangle))

但要替換三角形，就得先處理最裡面的 triangle，再包上 rotate，最後才放進 beside。

每次想修改某個子運算式，都必須重新包裝它的外層結構，過於繁瑣。

#### 改善方式：加入 animate

- 原本是普通函式 `fun(n) → Pict`：輸入時間，產生當下的圖片。
- 用 animate 包裝成 `animate(fun(n) → Pict)`：把依時間產生圖片的函式變成動畫圖片。
- 動畫圖片可以繼續使用圖片操作，例如 `beside(ellipse_anim, another_pict)`。

animate 將依照時間產生圖片的函式包裝成動畫圖片（Animated Pict），使動畫能繼續使用原本圖片 DSL 的操作，例如 beside、overlay，不必另外建立一套動畫專用的組合操作。

這讓時間參數化的圖片函式能重新融入 Pict 的組合抽象，而後續的動畫組合機制再負責處理不同動畫階段的時間關係。

### 為了結構操作，需要 Deep Embedding 的能力

問題 B 需要的是：在已建立的圖片中，直接替換某個子運算式，並保留外層結構。作者以 `replace` 說明這個需求：

```
def step1 = fish_code.replace(ellipse_code, ellipse_val)
```

從 replace 做延伸：把原先靜態轉成動畫

```
fish_code.replace(
  ellipse_code,
  wiggle(ellipse_code)
)
```

replace 不只是修改圖片的繪製結果，而是替換 Pict 結構中的子圖片，並重新建立依賴它的父圖片。

例如，替換 rotate(triangle) 中的 triangle 時，重新建立父圖片後，仍能保留 rotate 的操作。這代表 Pict 必須保留足夠的內部結構資訊，而這正是 Deep Embedding 擅長的地方。

但 Shallow 的 Pict 主要儲存繪圖函式，而非結構樹，因此無法直接遍歷及修改已建立的 Pict，難以實現 replace。

### 為什麼不直接使用 Deep Embedding？

雖然 Deep Embedding 可以透過 AST 遍歷及替換子運算式，但 Pict DSL 允許使用一般 Rhombus 函式，若採用完整 Deep Embedding，就需要將 Rhombus 的各種語言功能納入 DSL，成本過高。

## 研究方法：Hybrid Embedding

### 核心設計

本文並未完全採用 Shallow 或 Deep Embedding，而是結合兩者的特性：

- Shallow：保留宿主語言的函式與組合能力，讓開發者能使用一般 Rhombus 語法建立圖片及動畫。
- Deep：額外保存 Pict 的結構資訊，使系統能夠尋找、替換及重建內部的子圖片。

因此，Pict 不只保留負責繪圖的函式，也加入 Identity、Children、Dependencies 和 Rebuild 等資訊。

這種設計讓 Pict 在保留宿主語言彈性的同時，也能支援對圖片結構的操作。接下來的問題是：**為了同時保留函式彈性與結構操作能力，Pict 到底增加了哪些資訊？**

### Pict 的底層實作

#### Pict 與 Bounding Box

```
class Pict(width :: Real,
    height :: Real,
    draw :: (Surface, Real, Real)-> Void,
    ....) // additional fields elided, for now
```

| 欄位   | 意義                           |
| ------ | ------------------------------ |
| width  | 圖片寬度                       |
| height | 圖片高度                       |
| draw   | 負責將圖片畫到指定畫布上的函式 |

這是作者用來解釋設計的簡化定義，實際使用者透過 rectangle、beside 等函式建立 Pict。

以 beside(left, right) 為例，它會建立一張新的 Pict：

- width：左右圖片的寬度相加。
- height：取兩張圖片中較大的高度。
- draw：組合兩張圖片的繪製函式，讓右邊圖片接在左邊圖片之後。

Bounding Box（邊界框）是圖片在排版時使用的參考範圍，與實際繪製內容分開，不一定等於實際繪製的範圍。即使繪製內容超出 Bounding Box，也不一定會影響圖片的排列與間距。

#### Animation 與 Time

為了讓 Pict 支援動畫，需要在原本的圖片表示中加入時間概念。

時間表示：

- Epoch：動畫的時間單位，表示目前位於第幾個階段。
- Extent：每個 epoch 中轉場動畫持續的秒數。
- Duration：Pict 跨越的 epoch 數量，屬於 Pict 本身的屬性。

例如，假設有一個動畫 Pict：

- Duration = 3：動畫跨越 3 個 epoch。
- Extent = 0.5 秒：每個 epoch 的轉場時間為 0.5 秒。
- Epoch = 1：目前位於 epoch 1。

其中，Epoch 是目前播放到哪裡，Extent 和 Duration 則是動畫本身的時間設定。

Duration 定義了 Time Box，概念類似 Bounding Box，這是作者設計動畫抽象時很重要的類比：

| 概念         | 用途                 |
| ------------ | -------------------- |
| Bounding Box | 空間組合時的參考範圍 |
| Time Box     | 時間組合時的參考範圍 |

Duration 不代表 Pict 絕對不能在範圍外繪製，而是提供動畫組合時使用的參考範圍。

使用 Time 表示動畫中的某個時間點：

```
class Time(epoch :: Int, n :: Real.in(0, 1))
```

- Epoch：目前位於第幾個時間單位。
- n：目前在該 epoch 的進度，介於 0 到 1。

例如：Time(0, 0.5)，表示 epoch 0 進行一半。

由於動畫中的圖片大小及繪製內容可能隨時間改變，因此將：

- width、height 改為 width_at、height_at，根據時間取得圖片尺寸。
- draw 改為 draw_at，根據時間取得繪圖函式。

```
class Pict(
    width_at :: Time -> Real,
    height_at :: Time -> Real,
    draw_at :: Time -> (Surface, Real, Real) -> Void,
    duration,
    extent,
    ...
)
```

另外，width 和 height 屬性仍保留，預設回傳 Time(0, 0) 時的圖片尺寸。

```
property width: width_at(Time(0, 0))
property height: height_at(Time(0, 0))
```

靜態圖片與動畫：

- 靜態圖片：尺寸不隨時間改變，Duration 為 1，Extent 為 0。
- animate：建立單一 epoch 的動畫，可指定轉場時間。
- switch：組合多個動畫，形成跨越多個 epoch 的動畫。

動畫組合操作讓動畫能依序播放、延續或轉換：

- switch（時間序列組合）：把多個動畫接在一起，前一個結束後下一個才開始。就像 beside 在空間上排列圖片，switch 在時間上排列動畫。
- sustain（動畫延續）：取得動畫結束時的 Snapshot 並延續到新增的 epoch，讓最後的畫面在進入下一個 epoch 前保持可見，也使較短的動畫能配合較長的動畫。
- morph（圖片轉換）：讓一張圖片逐漸變成另一張，產生視覺上的轉場，而不是直接切換。

當多個動畫組合在一起時，可能具有不同的 Duration 和 Extent，concurrent 會將多個 Pict 的時間規格標準化，使它們具有相同的 Duration 和 Extent。

#### Identity 與 Children

為了支援 replace，Pict 需要能夠識別及定位內部的子圖片。

- Identity：識別 Pict 的建構身分（Construction Identity），即使圖片結構或外觀相同，也能區分不同物件。
- Children：記錄 Pict 的子圖片及其 Transformation（位置、縮放、旋轉等），使原本隱含在繪圖函式中的子圖片位置資訊變得明確。
- Launder：保留圖片的大小與繪製內容，但產生新的 Identity，並隱藏其 Children 結構。

#### Children 與 Dependencies

兩者不一定相同：

- Children：記錄某個時間點可以透過 Finding 找到的子圖片及其位置，可能隨時間改變。
- Dependencies：記錄建立 Pict 時依賴、可供替換及重建的圖片，必須事先宣告。

Children 用於尋找圖片，Dependencies 用於替換及重建圖片。

Dependencies 需要預先確定，是因為 Replacement 可能改變動畫的 Duration。[^1]

#### Rebuilding Picts

Finding 只能找到子圖片及其位置，無法修改父圖片原本的繪圖函式。
當子圖片被替換時，可能影響父圖片的尺寸、位置等資訊，因此需要重新建立父圖片。

Pict 新增兩項機制：

- Dependencies：記錄建立 Pict 時依賴的子圖片。
- Rebuild：接收替換後的子圖片，重新執行建構邏輯，產生新的 Pict。

例如 beside 的 Rebuild 會重新呼叫 beside，重新計算子圖片的位置與整體尺寸。

自訂函式也能透過 Rebuildable 支援替換：宣告 Dependencies，並將需要依照替換後圖片重新計算的操作放進 Rebuild 函式。animate 同樣支援宣告 Dependencies，使動畫能在依賴的 Pict 被替換後重新建立。

#### Replacing Picts

replace 不是直接修改最後畫出來的結果，而是利用結構資訊重建受影響的 Pict：

1. 找到目標：用 Identity 找到要替換的 Pict，再透過 Dependencies 追出受影響的 Pict。
2. 替換子圖片：用新的 Pict 取代原本的 Pict。
3. 重建父層：沿著依賴關係，用 Rebuild 重新執行建構過程。
4. 產生新的 Pict：保留原本的組合方式，只更新被替換的內容。

Pict.replace(from, to) 遞迴遍歷 Dependencies，將依賴 from 的圖片替換為 to，並沿著依賴路徑重新建立父圖片。

- 若 Pict 不依賴 from，則不需重建。
- 重建後保留原本的 Rebuild 函式與 Identity，使 find_rebuilt 能透過比較 Identity 找到替換後的最新版本圖片。

這讓逐步執行的動畫能在前面的替換已改變圖片結構時，仍找到下一個需要處理的子運算式。

## 實際應用

### 自動化評估過程

為了避免每個程式範例都需要手動建立程式碼圖片、執行結果圖片及動畫步驟，作者利用 Rhombus 的 Macro 機制設計 eval_steps。

eval_steps 可以自動取得：

- 整體運算式的程式碼圖片。
- 每個執行步驟的子運算式圖片與執行結果圖片。

以畫一條魚為例：

```
def [fish_code :: Pict, fish_steps :: List.of(List.of(Pict))]:
  eval_steps:
    overlay(ellipse(~width: 50,
                    ~height: 25,
                    ~fill: "lightblue"),
            ~dx: 30, ~dy: 0,
            triangle(~size: 25,
                     ~fill: "lightblue")
              .rotate(1/2 * math.pi))
```

eval_steps 依照 AST 由內往外記錄每一步的 [from, to]：

1. `ellipse(...)` 的程式碼圖片 → 藍色橢圓
2. `triangle(...)` 的程式碼圖片 → 藍色三角形
3. `[藍色三角形].rotate(...)` 的程式碼圖片 → 旋轉後的三角形
4. 整個 `overlay(...)` 的程式碼圖片 → 組好的魚

最後再把這些步驟交給動畫流程，逐步播放。

**設計觀念**：
不是所有功能都需要納入 DSL。像自動記錄評估步驟的功能，就可以利用宿主語言的 Macro 實現，不必擴充 Pict DSL。

### Magic Move

Keynote 的 Magic Move:

1. 複製一張投影片。
2. 修改第二張投影片中的物件，例如移動、縮放、改變顏色，或新增、刪除物件。
3. 使用 Magic Move，讓系統自動產生兩張投影片之間的動畫。

實作概念：

1. 比較起始與結束圖片，找出兩者相互對應的子圖片。
2. 共同的圖片：計算位置及大小的變化，產生移動與縮放動畫。
3. 只存在其中一張圖片的物件：透過 morph 淡入或淡出。

想實現類似效果，在 Pict 之間定義一種 Equivalence Relation（等價關係），用來判斷兩個 Pict 是否相互對應。magic_move 的做法是：

1. 掃描起始（from）與結束（to）圖片中的所有子節點。
2. 依照建構時分配的 Identity，配對兩邊相同的物件。
3. 取得這些物件在兩張圖片中的 2D 仿射變換矩陣（位置與大小）。
4. 把 from 的物件變成往 to 狀態移動、縮放的動畫；把 to 的物件變成從 from 的位置與大小出發的動畫。
5. 兩者組合成 morph：重疊的軌跡形成平滑的移動與縮放，同時 from 的物件淡出、to 的物件淡入。

**設計意義**：
不需要手動計算每個物件的動畫，只要提供起始與結束圖片，就能透過 magic_move 自動產生動畫，也能將不同部分的投影片實作組合起來。

### 範例

以下取自作者的展示程式，圖為執行結果的截圖。

#### hilite：用 rebuildable 自訂可替換的操作

```
fun hilite(p :: Pict) :: Pict:
  rebuildable(
    ~deps: [p],
    fun (~deps: [p :: Pict]):
      rectangle(~around: p.pad(3), ~fill: "yellow", ~refocus: p)
  )
```

hilite 在圖片後面加上黃色底框。因為宣告了 `~deps: [p]`，裡面的 p 被替換後，底框會跟著重建：

```
def short_text = text("short").scale(3)
def long_text = text("a much longer string").scale(3)
def hi_short = hilite(short_text)
def hi_long = hi_short.replace(short_text, long_text)
```

<figure>
  <img src="/images/articles/animated-picts-hybrid-dsl/hilite-after-replace.png" alt="上方是黃色底框包住的 short，下方是把文字替換成 a much longer string 後，黃色底框跟著變寬的結果" style="display: block; margin: 0 auto; max-width: 100%;" />
  <figcaption style="text-align: center;">圖一：hi_short（上）與替換文字後的 hi_long（下），底框依新的文字重建</figcaption>
</figure>

#### wiggle：動畫版的組合操作

```
fun wiggle(p :: Pict) :: Pict:
  animate(
    fun (n):
      let q = p.rotate(1/10 * math.sin(n * 2 * math.pi))
      overlay(p.ghost(), q.launder()).refocus(p),
  )
```

用 animate 把「依時間旋轉」包成動畫圖片。p.ghost() 佔住原本的位置，讓搖動時不影響排版。

#### replace 保留版面

```
def cir_sq_tri = beside(~sep: 5, cir, sq, tri)
def cir_hi_sq_tri = cir_sq_tri.replace(sq, hilite(sq))
```

只把中間的正方形換成加上底框的版本，圓形和三角形的位置都沒變。

<figure>
  <img src="/images/articles/animated-picts-hybrid-dsl/replace-preserves-layout.png" alt="上下兩排都是並排的藍色圓形、綠色正方形、粉紅色三角形，下排的正方形多了黃色底框，三個圖形的位置與上排相同" style="display: block; margin: 0 auto; max-width: 100%;" />
  <figcaption style="text-align: center;">圖二：cir_sq_tri（上）與替換正方形後的 cir_hi_sq_tri（下）</figcaption>
</figure>

#### magic_move ＋ hilite

把魚群（schools）重新排成領頭魚在前（leaders），magic_move 會讓每條魚從原本位置游到新位置。外面再包上 hilite 也照樣能運作，展示了不同操作可以自由組合。

#### Small-Step 與 Big-Step Evaluation

把 eval_steps 記錄的步驟依序套上 wiggle 再 morph：先讓下一個要計算的子運算式搖一下，再變成結果。每次替換後用 find_rebuilt 找到最新版本的子運算式，逐步把整段程式碼變成一條魚。

## 討論

### Hybrid DSLs in Practice

Shallow 與 Deep Embedding 並非二選一，而是設計光譜：

- Shallow：容易擴充新的 Operations。
- Deep：容易擴充新的 Interpretations。
- Hybrid：結合兩者，兼顧宿主語言的彈性與 DSL 結構的可分析性。

Pict 透過結構資訊、宿主語言函式及 Dependencies，讓新操作能保留結構並參與 Rebuild。

此設計觀點也出現在 Machine Learning、Data Processing 與 Web Framework 等領域，例如 PyTorch、Spark、React。

### 為什麼不是保留越多資訊越好？

保留越多結構資訊，能支援越多檢視與操作，但 DSL 的設計與維護成本也越高：

- 實作複雜度：要定義和維護更多結構與操作規則。
- 維護成本：宿主語言或圖片操作改變時，對應的結構資訊也要跟著更新。
- 抽象限制：要求所有操作都符合 DSL 的結構表示，可能限制宿主語言的彈性。

所以本文的做法是：保留原本以函式為主的抽象，繼續用宿主語言組合圖片；只記錄搜尋、替換與重建需要的結構資訊；不試圖把整個宿主語言表示成完整的 DSL。

### 討論與個人觀察

- Dependencies 需要由 DSL 開發者正確宣告，可能增加自訂操作的維護成本。
- 本文以 Rhombus / Racket 為實作環境，這種 Hybrid 設計是否容易移植到其他宿主語言，仍值得探討。
- 可以進一步評估這套 DSL 對動畫開發效率、易用性及使用者理解的實際影響，以及與既有動畫工具相比的優勢。

## 結論與未來方向

### Conclusion

本文實作了一套支援動畫、Pict Identity 與 Replacement 的圖片抽象。

作者從最初偏向 Shallow Embedding 的設計，轉向同時結合 Host Language Constructs 與 Enriched Picture Abstraction 的 Hybrid 設計。

- Shallow：保留宿主語言的函式抽象與組合彈性。
- Deep：保留圖片結構，支援檢查、替換及重建。

本文認為 Shallow 與 Deep 並非二選一，而是設計光譜上的不同位置。

### Future Work

作者提出：探討如何量化 Embedded DSL 的表達能力，以及其與 Shallow / Deep Embedding 的關係。

## 閱讀心得

1. **對 Shallow / Deep Embedding 的理解**：
   原本將 Shallow 與 Deep 視為兩種不同的 DSL 設計方式，但這篇論文讓我看到兩者不一定需要二選一。可以保留宿主語言的函式彈性，同時透過額外的結構資訊，支援程式分析、替換與重建。

2. **抽象設計與功能需求的關係**：
   Pict 最初只需要提供圖片的尺寸及繪製函式，但當需求增加到尋找及替換內部圖片時，就必須加入 Identity、Children、Dependencies 和 Rebuild。這讓我理解到，抽象的設計方式會影響未來能夠支援的操作，而增加抽象能力也會帶來額外的維護成本。

3. **延伸思考**：
   這種 Hybrid DSL 的設計也可以應用在其他系統：

   | 應用領域     | 相關的設計概念                                    |
   | ------------ | ------------------------------------------------- |
   | UI Framework | 保留元件結構，支援局部更新與轉換                  |
   | 資料視覺化   | 保留圖表元素之間的關係，支援局部修改與動畫        |
   | 教育軟體     | 保留學習內容與步驟的結構，支援逐步呈現            |
   | 簡報編輯器   | 為物件指定 Identity，讓它能被辨識、替換並自動轉場 |

   例如資料結構與演算法的視覺化平台，不該只顯示最後結果，而要呈現資料結構每一步怎麼變化。如果要設計更有彈性的動畫系統，可以考慮是否保留視覺元素與底層資料之間的結構關係，讓每個元件都能單獨操作。

4. **光譜評量工具**：
   作者在未來方向提到要量化 Embedded DSL 的表達能力。既然 Shallow 與 Deep 是一條光譜，之後或許可以做成評量工具，衡量一個 DSL 落在光譜上的哪個位置，幫助設計者判斷該保留多少結構資訊。

5. **實用性存疑**：
   老實說，我覺得這有點脫褲子放屁。要花大量時間寫程式，只為了做出一個動畫，但現有的簡報軟體都已經支援基礎的動畫模板。而且文中使用的 Rhombus 太少人用，網路上的資料少，連 AI 都生成不出正確的程式碼。

[^1]: Snapshot 的替換有兩種邊界：在 Snapshot 前替換原動畫的依賴，或限制替換在 Snapshot 本身、不追溯原動畫的建構過程。snapshot 的 rebuild_prompt 可控制此行為，預設為 #true，即限制在 Snapshot 邊界內替換。
