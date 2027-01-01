# 個人網站

## 技術架構

- **前端**：React、TypeScript、Vite、React Router、Tailwind CSS
- **內容**：Markdown 與 JSON 檔案，放在 repo 裡用 git 管理，中英雙語
- **互動與視覺化**：p5.js、matter-js、React Three Fiber
- **部署**：GitHub Actions 自動 build、預先渲染每個頁面，部署到 GitHub Pages

## 各區塊功能

### 首頁 `/`

內容包含個人介紹、研究興趣標籤、精選專案、精選文章，以及各區塊的導覽卡片。

<figure>
  <img src="/images/projects/personal-website/home.png" width="1440" height="900" alt="首頁畫面，包含姓名、定位標語、研究興趣標籤與精選專案卡片" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">首頁：個人介紹、研究興趣標籤與精選專案</figcaption>
</figure>

### 關於 `/about`

內容包含粒子動畫頁首、專業技能、學歷、研究興趣、研究與專題成果、競賽與經歷精選、休閒興趣和履歷下載。

<figure>
  <img src="/images/projects/personal-website/about.png" width="1440" height="900" alt="關於頁捲到底的畫面，左側粒子大頭照下方排出 About Me，右側是經歷精選、休閒興趣與下載履歷按鈕" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">關於：捲到底時粒子排出 About Me</figcaption>
</figure>

### 經歷 `/experience`

內容包含主要與次要經歷的垂直時間軸，每筆有時間、類型標籤和重點，有配圖的經歷可以點開看照片。

<figure>
  <img src="/images/projects/personal-website/experience.png" width="1440" height="900" alt="經歷頁畫面，垂直時間軸列出主要與次要經歷條目" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">經歷：垂直時間軸</figcaption>
</figure>

### 文章 `/articles`

內容包含依學術、技術、讀書心得、雜記分區的文章列表，可以用關鍵字、評分、日期篩選和排序；文章頁有撰寫期間、簡介、目錄和上下篇連結。

<figure>
  <img src="/images/projects/personal-website/articles.png" width="1440" height="900" alt="文章列表頁畫面，含分類與篩選 chip" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">文章列表：區塊與篩選</figcaption>
</figure>

### 專案 `/projects`

內容包含專案列表和各專案的詳細頁，列表可以用關鍵字、標籤、狀態、日期篩選。

<figure>
  <img src="/images/projects/personal-website/projects.png" width="1440" height="900" alt="專案列表頁畫面，含標籤與狀態篩選" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">專案列表：標籤與狀態篩選</figcaption>
</figure>

### 知識點

內容包含文章與專案中可點開的專有名詞卡片、每個知識點的詳細頁（定義、各專案中的用法、相關知識點），以及可以篩選的知識點列表。

<figure>
  <img src="/images/projects/personal-website/knowledge-term.png" width="1440" height="900" alt="知識點詳細頁畫面，含通用定義、在此專案中的說明，以及該詞條的長文內容" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">知識點詳細頁：通用定義、各專案中的用法與長文</figcaption>
</figure>

### 瀏覽軌跡

在文章、專案、知識點之間點下去時，頁面上方會顯示走過的路徑，點前一站可以跳回當時看到的位置。

<figure>
  <img src="/images/projects/personal-website/trail.png" width="1440" height="900" alt="知識點 TF-IDF 頁面，標題上方的瀏覽軌跡顯示「互動式搜尋系統 › BM25 › TF-IDF」" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">瀏覽軌跡：從專案經過 BM25 點到 TF-IDF</figcaption>
</figure>

### 知識關聯圖 `/knowledge/graph`

內容包含知識點之間關聯的 3D 力導向圖，可以展開分類、旋轉和縮放。

<figure>
  <img src="/images/projects/personal-website/knowledge-graph.png" width="1440" height="900" alt="知識關聯圖畫面，展開一個分類後顯示個別詞條與連線" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">知識關聯圖：展開分類後的 3D 力導向佈局</figcaption>
</figure>

### 藝術畫廊 `/gallery`

內容包含 p5.js 生成藝術與互動作品的作品牆，可以用標題、日期和互動類型篩選，點進作品頁可以直接操作。

<figure>
  <img src="/images/projects/personal-website/gallery.png" width="1440" height="900" alt="藝術畫廊列表頁畫面，多件生成藝術作品縮圖排成作品牆" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">藝術畫廊：作品牆</figcaption>
</figure>

### Playground `/playground`

內容包含藝術畫廊、夢想、組件預覽和小作品的入口。

<figure>
  <img src="/images/projects/personal-website/playground.png" width="1440" height="900" alt="Playground 頁畫面，連到藝術畫廊、夢想、組件預覽、小作品四張卡片" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">Playground：入口卡片</figcaption>
</figure>

### 夢想 `/dreams`

內容包含想做的事和進度。

<figure>
  <img src="/images/projects/personal-website/dreams.png" width="1440" height="900" alt="夢想頁畫面，想做的事的靜態清單" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">夢想：想做的事清單</figcaption>
</figure>

### 小作品 `/playground/mini-works`

內容包含課堂作業、練習等小型互動作品。

<figure>
  <img src="/images/projects/personal-website/mini-works.png" width="1440" height="900" alt="小作品列表頁畫面" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">小作品：清單頁</figcaption>
</figure>

### 全站體驗

- **深色模式**：切換時以圓形展開新的配色。
- **無障礙**：跳到主要內容連結、鍵盤焦點外框，並配合系統的減少動態效果設定。
- **SEO 與分享**：每頁有自己的標題和 Open Graph 資訊，另有 404 頁。
- **隱私**：沒有登入系統，不做流量統計和第三方追蹤。
