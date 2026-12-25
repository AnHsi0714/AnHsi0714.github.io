# 互動式搜尋系統 Interactive Search

## 專案簡介

資訊檢索（Information Retrieval）課程的期末專案，屬於「延伸程式作業」的團隊系統專案。前兩次作業已經從 WARC 網頁集（35,011 篇）建出<span data-term="inverted-index">倒排索引</span>，並做出支援布林、片語、萬用字元查詢與 <span data-term="tf-idf">TF-IDF</span>／<span data-term="bm25">BM25</span> 排序的搜尋系統。這個搜尋系統搜得到結果，但還不夠好用：

| HW2 的問題                                      | 我們的做法         |
| ----------------------------------------------- | ------------------ |
| 只比對字面：查 footwear，找不到只寫 shoe 的文件 | 語意檢索、混合排序 |
| 使用者無法告訴系統哪些結果才對                  | 相關回饋、查詢擴展 |
| 不同意思混在一起：mercury 是汽車品牌還是汞？    | 結果分群、散佈圖   |
| 不知道哪種排序比較好                            | 人工標註、評估指標 |

四人分工，各自負責一個模組：

| 模組                         | 內容                                         |
| ---------------------------- | -------------------------------------------- |
| 語意檢索與系統整合（我負責） | 語意排序、混合排序、網頁整合                 |
| 相關回饋與查詢擴展           | Rocchio、虛擬相關回饋、擴展詞建議            |
| 結果分群與視覺化             | k-means 與階層式分群、群組標籤、2D 散佈圖    |
| 評估與語言模型               | 查詢設計、相關性標註、評估指標、語言模型檢索 |

## 系統架構

<figure>
  <img src="/images/projects/ir-search-system/architecture.png" width="2820" height="1160" alt="系統架構圖：WARC 35,011 篇分別建成倒排索引與語意向量，進入排序區塊的 TF-IDF／BM25 與語意排序，兩者合併為混合排序後產生搜尋結果；搜尋結果送往結果分群與 2D 散佈圖，使用者的讚／倒讚與相關詞送往相關回饋與查詢擴展，再改寫查詢回到排序；排序結果另外送往評估與語言模型" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">文件同時建成倒排索引與語意向量；搜尋結果可以分群，使用者的回饋會改寫查詢再搜一次</figcaption>
</figure>

- **語言**：Python（sentence-transformers、numpy、scipy、nltk）
- **網頁介面**：Python 標準函式庫 `http.server`
- **前處理**：小寫化、去停用詞、Porter stemming

## 語意檢索與混合排序

### 為什麼需要語意檢索

<span data-term="tf-idf">TF-IDF</span>、<span data-term="bm25">BM25</span> 比的是「字」：查詢的字要出現在文件裡才有分數。查 footwear 時，只寫 shoe、boot 的文件分數是 0，找不到。語意檢索比的是「意思」：把文字<span data-term="sentence-embedding">轉成向量</span>，意思相近的文字向量也相近，再用 <span data-term="cosine-similarity">cosine 相似度</span>排序。

<div style="display: flex; flex-wrap: wrap; gap: 1rem; justify-content: center; align-items: flex-start;">
  <figure style="flex: 1 1 320px; min-width: 0; margin: 0;">
    <img src="/images/projects/ir-search-system/footwear-bm25.png" width="1100" height="880" alt="以 BM25 搜尋 footwear 的前幾筆結果：Footwear、Ariat International、Yahoo! Asia Directory > Fashion and Beauty > Footwear、SOF Sole Nubuck & Suede Care Kit 等，每筆摘要都有 footwear 這個字被標亮" style="display: block; width: 100%; height: auto;" />
    <figcaption style="text-align: center;">BM25：只找得到含 footwear 這個字的文件</figcaption>
  </figure>
  <figure style="flex: 1 1 320px; min-width: 0; margin: 0;">
    <img src="/images/projects/ir-search-system/footwear-semantic.png" width="1100" height="880" alt="以語意搜尋 footwear 的前幾筆結果：Yahoo! Asia Directory Footwear、Wigwam 襪子、BOGS 冬靴、Garmont 戶外休閒鞋、Vasque 登山靴與越野跑鞋，相關詞建議為 campmor、shoe、midsole、vasque、outsole" style="display: block; width: 100%; height: auto;" />
    <figcaption style="text-align: center;">語意：登山靴、越野跑鞋也找得到</figcaption>
  </figure>
</div>

footwear 這個查詢裡，語意檢索前 10 名有 7 篇是 BM25 完全找不到的（文件裡沒有 footwear 這個字），兩邊的前 10 名只重複 1 篇。

### 作法

- **模型**：`all-MiniLM-L6-v2`，小型模型，CPU 就能跑。
- **離線（只做一次）**：模型最多讀 256 個 token，所以每份文件只取標題加內文前 200 字，<span data-term="sentence-embedding">編碼成正規化向量</span>，連同文件 ID 對照表存檔。35,011 篇約需 13 分鐘。
- **線上（每次搜尋）**：查詢轉成向量，與所有文件向量算 <span data-term="cosine-similarity">cosine 相似度</span>，取分數最高的幾篇，再用對照表換回文件 ID。

### 混合排序

<span data-term="bm25">BM25</span> 擅長精確比對字詞，語意檢索能處理同義詞和換句話說，所以把兩者混合：

- 分數 = α × BM25 + (1−α) × 語意（α = 1 是純 BM25，α = 0 是純語意）。
- BM25 與語意各取前 100 名合成候選集（最多 200 篇），分數各自正規化到 0～1：(這篇的分數 − 第 100 名的分數) ÷ (第 1 名的分數 − 第 100 名的分數)；在另一邊排不進前 100 名的算 0。
- 用人工標註比較 α = 0～1 的檢索成績，α = 0.7 時 <span data-term="ndcg">nDCG@10</span> 最高（0.766）。

<span data-term="hybrid-search">混合排序</span>不是每個查詢都變好，而是平均比較好。例如查詢 mind's organ（指大腦），因為 α = 0.7 偏重 BM25，前 3 名仍是 BM25 那邊剛好含有 mind's 但與大腦無關的文件，語意找到的大腦相關文件排在後面。

## 相關回饋與查詢擴展

### Rocchio 相關回饋

使用者對結果按 👍／👎 後重新搜尋，系統修改查詢向量：q' = α·q + β·平均(相關) − γ·平均(不相關)，參數 α = 1.0、β = 0.75、γ = 0.15。文件向量先做長度正規化再平均，權重 ≤ 0 的詞移除；標記會跨輪累積，每次都從原查詢重新計算。

<figure>
  <img src="/images/projects/ir-search-system/feedback-after.png" width="1100" height="880" alt="查詢 mercury 回饋後的結果：上方提示勾了 2 篇讚、2 篇倒讚，以 tfidf cosine 重新排序，加入權重最高的詞為 newmoa、imerc、vermont、hampshir 等；結果前幾名變成 EPA NE: Federal Facilities - Mercury、NEWMOA 東北廢棄物管理協會與新英格蘭 EPA 的頁面" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">查詢 mercury，對汙染相關文件按 👍、汽車文件按 👎 後，汽車頁面全部退出前幾名，結果集中在汞汙染</figcaption>
</figure>

限制：<span data-term="rocchio">Rocchio</span> 用的是 <span data-term="tf-idf">TF-IDF</span> 詞向量，回饋後一律用 TF-IDF 重排，不能直接套用在語意排序上。

### 虛擬相關回饋與擴展詞建議

|              | 虛擬相關回饋（PRF）                                                    | 擴展詞建議                                                                         |
| ------------ | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| **做法**     | 第一輪用 TF-IDF 搜尋，假設前 3 篇相關，用 Rocchio 自動改寫查詢再搜一次 | 依前 10 篇的 TF-IDF 權重找出 5 個相關詞，是 WordNet 同義詞就加分，點一下就加入查詢 |
| **防止偏題** | 排除太常見的詞，最多保留 50 個詞                                       | 至少出現在 2 篇才列入                                                              |

<figure>
  <img src="/images/projects/ir-search-system/expand-terms.png" width="1100" height="330" alt="查詢 jaguar 的搜尋介面，命中 109 篇，相關詞建議（取自前 10 篇）為 porsche、cadillac、kia、rover、mazda" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">查詢 jaguar：相關詞建議都是汽車品牌，點一下就能把查詢往汽車的意思收斂</figcaption>
</figure>

## 結果分群與視覺化

對搜尋結果的前 100 篇分群，可選 <span data-term="k-means">k-means</span> 或<span data-term="agglomerative-clustering">階層式</span>：

1. 從相關回饋模組依文件 ID 取回 <span data-term="tf-idf">TF-IDF</span> 向量並做長度正規化。預設以整頁內容分群，也可以只取查詢詞前後各 15 個詞。
2. 計算群數 k = 2～6 的 <span data-term="silhouette-score">silhouette 分數</span>，取最高者作為自動選取的群數。
3. 每群取群中心權重最高的 3 個詞當標籤，候選詞只含英文字母與數字（非純數字）。
4. 在網頁上以 <span data-term="pca">PCA</span> 投影的 2D 散佈圖呈現，點一個點可以打開該篇文件。

下圖是同一個查詢 mercury 分別用兩種方法分群的結果，汽車、行星、汙染等不同意思各自成群。實作上，階層式使用 scipy 的 `linkage` 與 `fcluster`，k-means 則用 numpy 自行撰寫。每群至少要有前 N 篇的 5%；若最佳 silhouette 分數低於 0.05，或找不到可以分群的 k，就當作沒有明顯分群，不硬把結果分開。

<div style="display: flex; flex-wrap: wrap; gap: 1rem; justify-content: center; align-items: flex-start;">
  <figure style="flex: 1 1 320px; min-width: 0; margin: 0;">
    <img src="/images/projects/ir-search-system/search-cluster.png" width="1100" height="800" alt="搜尋 mercury 的網頁介面：上方是查詢框與排序方式、顯示筆數、分群方式、分群依據、群數的下拉選單，下方是相關詞建議 epa、mgmt、performace、vermont、facility，左側結果分群列出 k-means 分出的 6 群，例如 tires automobile vacuum 24 篇、mercury earth weather 23 篇，右側是各群文件的 2D 散佈圖" style="display: block; width: 100%; height: auto;" />
    <figcaption style="text-align: center;">k-means：自動分出 6 群，silhouette 0.46</figcaption>
  </figure>
  <figure style="flex: 1 1 320px; min-width: 0; margin: 0;">
    <img src="/images/projects/ir-search-system/cluster-hier.png" width="1100" height="800" alt="查詢 mercury 以階層式（average linkage）分群：前 100 篇分成 3 群，mazda gmc chrysler 54 篇、epa enforcement tribal 23 篇、mercury research weather 23 篇，silhouette 0.29，右側是對應的 2D 散佈圖" style="display: block; width: 100%; height: auto;" />
    <figcaption style="text-align: center;">階層式：自動分出 3 群，silhouette 0.29</figcaption>
  </figure>
</div>

比較兩種方法在 k = 2～4 下的表現：k-means 的 silhouette 分數較高、群大小較平均（最大群占比較低）；階層式則在隨機拿掉 20% 文件後重新分群的穩定度（ARI）略高。

## 評估與實驗結果

### 評估設定

- **查詢**：25 個自然語言查詢，多義詞 5 個（java、jaguar、apple、mercury、python）、同義詞 8 個、一般主題 12 個。
- **候選集（pooling）**：各方法取前 20 名合併，共 1,582 筆相關性判斷。
- **標註**：相關性分 0／1／2 三級；導覽列、錯誤頁、登入頁一律 0，並全面交叉檢查標註一致性。
- **指標**：P@10、MAP、<span data-term="ndcg">nDCG@10</span>。另外自己實作語言模型檢索（query likelihood + Dirichlet smoothing）作為比較基準。

### 結果總表

| 方法                | P@10     | MAP      | nDCG@10  |
| ------------------- | -------- | -------- | -------- |
| TF-IDF              | 0.58     | 0.38     | 0.40     |
| tfidf-raw           | 0.74     | 0.51     | 0.64     |
| BM25                | 0.81     | 0.58     | 0.69     |
| 語言模型            | 0.80     | 0.55     | 0.67     |
| 虛擬相關回饋（PRF） | 0.53     | 0.35     | 0.41     |
| 純語意              | 0.71     | 0.43     | 0.62     |
| **混合（α = 0.7）** | **0.87** | **0.69** | **0.77** |

四個基本方法中 <span data-term="bm25">BM25</span> 最高；<span data-term="hybrid-search">混合排序</span>三項指標全部最高，<span data-term="ndcg">nDCG@10</span> 比純 BM25（0.694）高 0.072，比純語意（0.623）高 0.143。

依查詢類型看，混合排序在三類的 nDCG@10 都最高：

| 查詢類型          | BM25 | 純語意 | 混合（α = 0.7） |
| ----------------- | ---- | ------ | --------------- |
| 多義詞（5 題）    | 0.77 | 0.73   | **0.83**        |
| 同義詞（8 題）    | 0.72 | 0.55   | **0.78**        |
| 一般主題（12 題） | 0.64 | 0.63   | **0.73**        |

> 注意：α 的選擇與評估用的是同一份標註，數字偏樂觀；沒被標註的文件會被當成不相關，<span data-term="pseudo-relevance-feedback">PRF</span> 前 10 名有 13% 沒標註；多義詞只有 5 個查詢，差距僅供參考。

## 結論與限制

- **相關回饋與查詢擴展**：使用者能透過 👍／👎 與相關詞建議，針對多義詞逐步修正查詢。
- **語意檢索與混合排序**：以模型為文件編碼並與 <span data-term="bm25">BM25</span> 混合，能找回字面不同但意思相近的文件。
- **結果分群與視覺化**：自動選群並提供 <span data-term="k-means">k-means</span> 與<span data-term="agglomerative-clustering">階層式分群</span>，讓使用者從散佈圖點選主題群瀏覽結果。
- **評估**：建立涵蓋多義詞、同義詞與一般主題的 pooling 標註集，以多項指標比較各種方法。

限制：

1. 評估依賴主觀判斷的人工標註，結論的可信度有限。
2. 分群效果受資料影響，有些查詢的結果分不出群，或分得不夠好。
3. 語意模型有輸入長度限制，長文件只取開頭，後段內容會被截斷。
