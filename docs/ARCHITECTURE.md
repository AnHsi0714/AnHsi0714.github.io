# 個人網站架構

> 最後更新：2026-12-26。原始規劃寫於 2026-06-20，以 Supabase 為核心；之後內容全部改成 repo 裡的檔案，Supabase 只剩已停用的朋友創作功能（§8）。

---

## 0. 核心原則

| 問題             | 決定                                                                                                             |
| ---------------- | ---------------------------------------------------------------------------------------------------------------- |
| 後端／登入       | 不做。整站是靜態網站，所有內容都是 repo 裡的 Markdown／JSON，改完 push 就部署                                     |
| 雙語             | 中文為主、英文對照；內容與介面文字是兩套各自獨立的機制（§4）                                                     |
| SEO              | SPA 加上 build 時 prerender，每個路由都有獨立的 HTML 與 meta，另外產生 sitemap                                  |
| 訪客統計／追蹤   | 不做，不導入任何分析工具                                                                                         |
| 朋友創作（Supabase） | 已停用，程式碼保留，不主動維護或擴充（§8）                                                                   |

---

## 1. 使用技術

| 分類       | 選擇                                                         | 用途                                                             |
| ---------- | ------------------------------------------------------------ | ---------------------------------------------------------------- |
| 前端框架   | React 19 + Vite + TypeScript                                 | 純前端打包，部署到 GitHub Pages                                  |
| 路由       | React Router v7（`createBrowserRouter`，頁面 lazy 載入）     | user page 部署在根網域，不需要 basename                          |
| 樣式       | Tailwind CSS v4 + SCSS modules                               | 版面用 utility class；元件外觀與色彩 token 用 SCSS（§9）          |
| Markdown   | react-markdown + remark-gfm + rehype-raw                     | 文章、專案、知識點內文；rehype-raw 讓內文能嵌 HTML（知識點連結、圖說） |
| 3D         | three + React Three Fiber + drei                             | 知識圖譜、朋友創作的 3D 怪獸、`/dev` 雕刻工具                     |
| 生成藝術   | p5.js（instance mode）、matter-js                            | 畫廊作品；matter-js 只有「金屬碰撞」一件用到                      |
| 圖示       | Font Awesome                                                 |                                                                  |
| Prerender  | Playwright（devDependency）+ tsx                             | build 後逐一渲染路由存成 HTML（§2）                               |
| 圖片處理   | sharp（devDependency）                                       | `scripts/optimize-gallery-images.mjs` 產生畫廊縮圖               |
| 已停用     | Supabase、TanStack Query                                     | 只有 `/friends` 用到（§8）                                        |

---

## 2. 系統架構

```
content/（Markdown、JSON）
   │  import / import.meta.glob，build 時打包進 bundle
   ▼
vite build ──► dist/（SPA）
   │
   ▼
scripts/prerender.ts
   - 用 vite preview 起伺服器，Playwright 逐一打開每個路由，把渲染後的 HTML 存成 dist/<route>/index.html
   - 路由清單：固定頁面 + 專案、文章（排除 draft）、知識點、畫廊作品、Playground 小作品
   - 寫出 sitemap.xml；把 SPA shell 複製成 404.html，沒有預先產生的路徑交給前端路由處理
   ▼
GitHub Actions ──► GitHub Pages
```

- 沒有執行期的資料請求：內容全部在 build 時打包，頁面切換不需要等 API。
- `npm run build` = `tsc --noEmit` + `vite build` + prerender，是唯一的驗證步驟（repo 沒有測試框架）。

---

## 3. 路由與頁面

| 路由                                   | 頁面                                                         |
| -------------------------------------- | ------------------------------------------------------------ |
| `/`                                    | 首頁（打字機輪播文字、精選專案與文章）                       |
| `/about`                               | 關於、研究興趣、履歷                                         |
| `/experience`                          | 經歷時間軸                                                   |
| `/projects`、`/projects/:slug`         | 專案列表（搜尋、標籤、狀態、精選、日期篩選與排序）與專案頁 |
| `/articles`、`/articles/:slug`         | 文章列表（搜尋、section、評分、精選、日期篩選與排序）與文章頁 |
| `/knowledge`、`/knowledge/:slug`       | 知識點列表與知識點頁（§5）                                   |
| `/knowledge/graph`                     | 3D 知識圖譜（§5）                                            |
| `/playground`                          | Playground 入口：畫廊、夢想清單、元件預覽、小作品            |
| `/gallery`、`/gallery/:slug`           | 生成藝術展牆與單件作品（§7）                                 |
| `/dreams`                              | 夢想清單                                                     |
| `/playground/mini-works/:slug`         | 小作品（名片、天氣盒、品牌指南）                             |
| `/friends`、`/friends/create`          | 朋友創作牆與編輯器（已停用，§8）                             |
| `/dev/*`                               | 開發工具：元件預覽、怪獸雕刻與展示                           |

NavBar 只放主要區塊（關於、經歷、專案、文章、Playground、履歷）；畫廊、夢想從 Playground 進入。

---

## 4. 內容資料與雙語

所有內容都在 `content/`，跟程式碼一起 commit。

| 內容       | 檔案                                                                                     | 說明 |
| ---------- | ---------------------------------------------------------------------------------------- | ---- |
| 文章       | `content/articles/<zh\|en>/<type>/<slug>.md`                                             | frontmatter：`type`（book／essay／paper／tech／journal）、標題、`date`、`written`（撰寫期間，選填）、`excerpt`、`categories`、`section`、`status`（draft 不公開）；book、essay 才有 `author`／`rating`。範本在 `docs/templates/` |
| 專案       | `projects.json` + `content/projects/<zh\|en>/<slug>.md`                                  | JSON 是卡片資料（狀態 todo／in-progress／done、標籤、期間、合作者、截圖等）；長文選填 |
| 知識點     | `knowledge.json` + `content/knowledge/<zh\|en>/<slug>.md`                                | 見 §5 |
| 畫廊       | `artworks.json`、`artwork-relations.json`                                                | 見 §7 |
| 經歷       | `experience.json`                                                                        | |
| 夢想、名片 | `dreams.json`、`namecard.json`                                                           | |
| 圖片       | `public/images/<區塊>/`                                                                  | 文章、專案、知識點、經歷、畫廊各自一個資料夾 |

**雙語有兩種內容機制：**

- **JSON**：`foo.json`（中文）與 `foo.en.json`（英文）成對，結構相同。陣列依 **index** 對應，`knowledge.json` 依 key 對應；改一邊要同步改另一邊，目前沒有自動檢查。例外：`artwork-relations.json` 跟語言無關，只有一份。
- **Markdown**：依語言分資料夾（`zh/`、`en/`），同一個 slug 各一個檔案。

元件用 `useLocalized(zh, en)` 依目前語言挑內容。介面文字（按鈕、標籤、篩選文字）是另一套：`src/i18n/strings.ts` 一個中英對照物件，用 `useTranslation()` 取用。兩套都讀 `LanguageContext`，但彼此無關。

---

## 5. 知識點系統

知識點是串起專案與文章的詞彙表，目前約 180 個節點。

**資料（`knowledge.json`，以 slug 為 key）：**

- `term`：英文在前、全形括號中文在後，例如 `Normalization（正規化）`；英文版只有英文。
- `definition`：Markdown，可分段。列表卡片、文章內彈出說明、meta description 會轉成純文字。
- `application`：這個詞在專案或文章裡怎麼用。被多個專案引用且說法不同時，改成 `{ [專案或文章 slug]: 說明 }`。
- `category`：一個主分類（ALGO、BIZ、DA、DB、EVAL、FLT、HCI、NLP、PSY、RES、WEB），決定圖譜分群與顏色。
- `subcategory`：只用在大分類（BIZ：management／risk／marketing／economy；WEB：http／backend／frontend／rxjs）。
- `alsoIn`：同時屬於的其他分類。列表篩選會納入，卡片以虛線框標示；圖譜不看這欄。
- `relatedProjects`、`relatedArticles`、`relatedNodes`（關係類型：prerequisite／related／applies-to／contrasts-with）。
- `status`：draft 不出現在任何公開頁面。

**內文**：`content/knowledge/<zh|en>/<slug>.md`（選填），接在定義下方顯示，標題會進目錄。適合放例子與示意圖（例如 DB 正規化的 SVG 圖在 `public/images/knowledge/<slug>/`）。

**在文章與專案裡引用**：長文中用 `<span data-term="slug">名詞</span>` 標記。`MarkdownContent.tsx` 把它換成 `Term.tsx`，點擊後彈出定義與「在此專案／文章中」的應用說明；查不到 slug 就原樣輸出。專案頁和文章頁底部的「相關知識點」由 `relatedProjects`／`relatedArticles` 反查而來。

**知識點頁**：應用說明有多則時以輪播顯示，先停在剛才所在的專案或文章（取瀏覽軌跡的前一站）。返回連結回到最後看的知識索引頁（列表或圖譜）。

**知識圖譜（`KnowledgeGraph.tsx`）**：

- 每個分類一開始收合成一顆 hub，點擊展開成各知識點；邊依關係類型上色，先備知識畫箭頭。
- 3D 力導向布局同步跑固定次數迭代：節點互斥、邊當彈簧、節點被拉向分類錨點（分佈在球面上）。有子領域的節點改拉向分類錨點旁的子領域錨點，拉力也較強，聚成小叢。
- 展開的分類、節點位置、相機位置存在 module scope，從知識點返回時還原，重新整理才重置。
- 全螢幕是蓋滿視窗的 fixed 疊層，瀏覽器支援時再把 `<html>` 切成全螢幕。不對圖譜元素本身全螢幕，因為分類 Tooltip 是 portal 到 body。

---

## 6. 列表、導覽與狀態記憶

- **篩選存在網址參數**：文章、專案、知識點、畫廊的篩選與搜尋都在 query string，可以分享，上一頁也能還原。更新時用 `setSearchParams(..., { replace: true, flushSync: true })`：React Router v7 預設把導覽包在 startTransition 裡，搜尋框會在組字中被改回舊值，打斷注音輸入。
- **回列表**：`lib/listReturn.ts` 在 module scope 記住各列表最後的 query，「回列表」連結帶回去；捲動位置由 `App.tsx` 依 pathname + search 記憶與還原。
- **瀏覽軌跡**：`TrailContext` 把看過的文章、知識點、專案存在 sessionStorage，頁面上方顯示最後幾站，跳回時還原捲動位置。
- **錨點**：帶中文 hash 的網址先解碼再找元素；lazy 頁面還沒渲染時用 MutationObserver 等待，3 秒後放棄。

---

## 7. 藝術畫廊

作品從 OpenProcessing 搬過來，改寫成 p5.js instance mode（`src/pages/gallery/sketches/`），多個 sketch 才不會互相覆蓋全域的 `setup`／`draw`。

- **展牆（`GalleryGrid.tsx`）**：橫向展場房間。每件作品掛一張隨機挑選的靜態截圖（呼應生成式作品每次執行都不同），滾輪轉成橫向捲動、scroll-snap 置中、聚光燈點亮中央那件。列表不掛任何即時 canvas。原本規劃的 hover 影片預覽沒有做，靜態截圖加燈光氛圍已足夠。
- **作品頁（`GalleryDetail.tsx`）**：進入才動態 `import()` 對應的 sketch 並掛載，離開時 `remove()`，全站任何時刻最多一個活著的 p5 canvas。背景是深色展場加聚光燈（`radial-gradient`），日間用 `#2e2e35`、夜間用 `#0a0a0d`，避免淺色 NavBar 直接撞上純黑。
- **`SketchEntry`**（`sketches/index.ts`，以 artwork 的 slug 為 key）：`factory`、`aspect`（畫布寬高比，作品頁依此限制尺寸）、`interactions`（click-regenerate／drag-draw／keyboard-game／button-game／drag-physics，作品頁的操作提示與展牆篩選都由此而來）、`saveKey`。
- **作品脈絡圖（`/gallery?lineage=<slug>`，`GalleryLineage.tsx`）**：關係記在 `artwork-relations.json`，每筆 `{ from, to, type }`，`type` 是 `fork`（直接改程式碼）或 `concept`（想法延伸）。`lib/artworkRelations.ts` 把有關係的作品分成家族，每件挑一條關係當主幹（fork 優先）排成由上往下的樹；slug 打錯或指向自己的關係會被略過並 `console.error`。作品頁另外列出衍生自、衍生作品、概念相關。
- **展牆篩選**（`q`、`tags`、`from`、`to`、`sort`）與 `lineage` 都在網址參數；開脈絡圖、按「回展牆」只增減 `lineage`，篩選不受影響。
- 全版背景用負 margin 抵銷 `main` 的 padding，`min-height` 扣掉 NavBar 以 `ResizeObserver` 量出的 `--nav-h`（NavBar 會換行，高度不固定）。

---

## 8. 朋友創作（已停用）

`/friends` 是唯一用到後端的功能：朋友用邀請碼（不建帳號，只收暱稱）建立 2D 像素畫或 3D 怪獸塗色作品，存進 Supabase。目前不再使用，程式碼刻意保留，不刪除、不換後端、不擴充。

- 相關檔案：`src/pages/friends/`、`src/lib/friends.ts`、`src/lib/supabaseClient.ts`、`src/types/friends.ts`、`supabase/migrations/`（0001 建表與 RPC、0002 作畫前檢查與二次編輯、0003 作品敘述）。
- 資料：`invite_codes` 完全不開放給 anon；`friend_creations` 只開放讀取 `is_visible = true` 的列。寫入只能透過 `security definer` 的 RPC `redeem_invite_and_create`，以 `for update` 鎖住邀請碼列，避免同一碼被同時兌換兩次。兌換過的碼就是該作品的編輯憑證（`update_creation_with_code`）。
- `data` 是稀疏座標陣列：2D 存 `{ grid, pixels: [{ x, y, color }] }`，3D 存 `{ colors: [{ region, x, y, z, color }] }`。3D 怪獸形狀是共用資產（`lib/creatureBody.ts`），朋友只能塗色。縮圖不另外存，直接從 `data` 重繪；3D 卡片進可視範圍才掛即時場景。
- 已知問題：`VoxelRegion` 的值是 camelCase，但已存進 jsonb，要改需要資料遷移。
- 如果要重新啟用：Supabase 呼叫回傳 `{ data, error }` 不會丟例外，一定要檢查 `error`；`VITE_SUPABASE_ANON_KEY` 本來就是公開的，權限靠 RLS 控制。

---

## 9. 樣式與元件

- 色彩 token 在 `src/styles/theme.css`（CSS 變數，含 `.dark` 夜間版）與 `src/styles/tokens.scss`（給 SCSS 用的別名）。深色模式在 `<html>` 加 `.dark`，選擇存在 localStorage。
- 共用元件在 `src/components/`（Chip、Card、Tooltip、Modal、Reveal、TableOfContents、Trail、Term 等）。
- 對比度用 `.claude/skills/design-audit` 依 WCAG 計算檢查，不用目測。

---

## 10. 目錄結構

```
/
├── content/                  # 所有內容（§4）
│   ├── articles/<zh|en>/<type>/<slug>.md
│   ├── projects/<zh|en>/<slug>.md
│   ├── knowledge/<zh|en>/<slug>.md
│   ├── *.json / *.en.json     # projects、knowledge、artworks、experience、dreams、namecard
│   └── artwork-relations.json # 只有一份
├── public/
│   ├── images/<區塊>/
│   ├── videos/、other/、resume.pdf
│   └── robots.txt
├── scripts/
│   ├── prerender.ts           # build 後產生各路由 HTML 與 sitemap
│   └── optimize-gallery-images.mjs
├── src/
│   ├── router.tsx、App.tsx、main.tsx
│   ├── pages/                 # 依區塊分資料夾：about、articles、projects、knowledge、gallery、playground、dreams、experience、friends、dev
│   ├── components/
│   ├── lib/                   # 內容載入（articles、projects、knowledge、knowledgeBodies、markdown）、listReturn、localized、artworkRelations 等
│   ├── context/               # Language、Trail、Toast
│   ├── hooks/
│   ├── i18n/                  # 介面文字
│   ├── styles/
│   └── types/
├── docs/
│   ├── ARCHITECTURE.md
│   ├── templates/             # 文章、專案範本
│   └── progress/<YYYY-MM>/<週一日期>.md
├── supabase/migrations/       # 停用中（§8）
└── .github/workflows/deploy.yml
```

---

## 11. 部署

1. push 到 `main` 時，GitHub Actions（`.github/workflows/deploy.yml`）執行 `npm ci`、安裝 Playwright 的 Chromium、`npm run build`，把 `dist/` 上傳並部署到 GitHub Pages。
2. 環境變數 `VITE_SUPABASE_URL`、`VITE_SUPABASE_ANON_KEY` 存在 repo secrets，build 時注入（只有停用中的 `/friends` 用到）。
3. `*.github.io` user page 直接用根網域，路由不需要 basename。
4. 第一次設定：repo 的 Settings → Pages 把 Source 設成「GitHub Actions」；Settings → Secrets and variables → Actions 新增上面兩個 secrets。
5. 本機要跑 `/friends` 的話，把 `.env.example` 複製成 `.env.local` 填入同樣兩個值；第一次 build 前要先 `npx playwright install chromium`。

---

## 12. 決定不做

- 登入、後台、管理介面。
- 訪客流量統計、第三方追蹤。
- 畫廊列表的 hover 影片預覽。
- 測試框架：規模不值得多一個依賴，以 `npm run build` 驗證；若要自動檢查中英 JSON 對齊，適合寫成 `scripts/` 下的小腳本。
