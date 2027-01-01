import type { ChipCategory } from "../components/Chip";

export type DreamStatus = "not-started" | "in-progress" | "achieved";

export interface Dream {
  title: string;
  desc: string;
  // 選填：沒有數字進度、但想直接標狀態時用（例如已經在做的遊戲）；不寫就依 progress 判斷
  status?: DreamStatus;
  progress?: {
    current: number;
    target: number;
    unit?: string;
  };
}

export type ProjectStatus = "todo" | "in-progress" | "done";

export type ProjectTag =
  | "NLP"
  | "AI"
  | "GAME"
  | "WEB"
  | "VIZ"
  | "EDU"
  | "DATA";

export interface Project {
  slug: string;
  name: string;
  desc: string;
  date: string;
  status: ProjectStatus;
  tags: ProjectTag[];
  teamSize?: number;
  period?: string;
  advisor?: string;
  screenshotUrl?: string;
  // 縮圖裁切錨點（百分比，0~100）。w/h 對應 object-position 的 x/y，預設置中 (50, 50)
  screenshotPosition?: { w: number; h: number };
  githubUrl?: string;
  // 站長手動置頂／精選，會排在列表最前面並顯示圖釘圖示
  featured?: boolean;
}

export interface ExperienceTag {
  label: string;
  category: ChipCategory;
}

export interface ExperienceImage {
  src: string;
  caption: string;
}

export interface ExperienceEntry {
  period: string;
  title: string;
  subtitle?: string;
  tags: ExperienceTag[];
  highlights: string[];
  // 有配圖的經歷，時間軸上的圓點才會顯示可點擊的動畫效果
  images?: ExperienceImage[];
}

export interface SecondaryExperienceEntry {
  period: string;
  title: string;
  result: string;
  tags: ExperienceTag[];
}

export interface Artwork {
  slug: string;
  title: string;
  date: string;
  // public/gallery/ 下的截圖；展場載入時隨機挑一張，呼應生成式作品每次執行都不一樣
  images: string[];
  openProcessingUrl: string;
  // 作品介紹；有寫的作品，展牆名牌會變成可點擊、展開「美術館說明牌」彈窗
  description?: string;
}

// fork：直接拿另一件的程式碼改出來；concept：想法上的延伸，程式各自獨立。
export type ArtworkRelationType = "fork" | "concept";

// content/artwork-relations.json 的一筆：from 是來源（較早的那件），to 是延伸出來的那件。
// 關係跟語言無關，所以只有一份檔案，不像 artworks.json 分中英兩份。
export interface ArtworkRelation {
  from: string;
  to: string;
  type: ArtworkRelationType;
}

export type KnowledgeStatus = "draft" | "published";

export type KnowledgeRelationType =
  | "prerequisite"
  | "related"
  | "applies-to"
  | "contrasts-with";

export interface KnowledgeRelatedNode {
  slug: string;
  type: KnowledgeRelationType;
}

export interface KnowledgeNode {
  term: string;
  definition: string;
  // 這個詞彙在專案裡實際如何被應用，非通用字典解釋；沒有對應專案的純知識點可留空。
  // 被多個專案／文章共用時，改用 { [slug]: 該情境下的說明 }，讓顯示時能依目前情境只挑一句，
  // 而不是把不同專案的用法黏成一段話
  application?: string | Record<string, string>;
  // 分類代碼沿用 ProjectTag 的簡短風格（ALGO/NLP/DB/WEB/EVAL...），不強制列舉，允許之後自由擴充
  category: string;
  // 主分類底下的子領域，只在節點多到需要再分一層的分類（BIZ、WEB）才填；
  // 名稱登記在 strings.ts 的 subcategoryNames，列表選了該主分類時才出現子領域篩選
  subcategory?: string;
  // 同時屬於的其他主分類：列表篩選那些分類時也會出現，卡片上以次要樣式標示；
  // 圖譜只依 category 分群上色，不看這欄，避免同一個節點出現在兩群
  alsoIn?: string[];
  status: KnowledgeStatus;
  relatedProjects?: string[];
  relatedArticles?: string[];
  relatedNodes?: KnowledgeRelatedNode[];
}

export interface NameCardContent {
  name: string;
  nameEnglish: string;
  job: string;
  about: string;
  caption: string;
}

export type ArticleType = "book" | "essay" | "paper" | "tech" | "journal";

// 文章列表的大分類；預設由 type 推導（見 lib/articles.ts 的 defaultSectionForType），
// 只有 type 對不上單一大分類時才需要在 frontmatter 明確寫 section 覆蓋（例如 journal 底下的生活雜記）
export type ArticleSection = "academic" | "technical" | "reading" | "notes";

// draft 文章不會出現在 /articles 列表、「下一篇文章」或知識點反查，但仍可透過直接網址預覽
export type ArticleStatus = "draft" | "published";

export interface Article {
  slug: string;
  type: ArticleType;
  section: ArticleSection;
  title: string;
  date: string;
  excerpt: string;
  body: string;
  categories: string[];
  coverUrl?: string;
  // 僅 type: 'book' / 'essay' 會用到
  author?: string;
  rating?: number;
  // 站長手動置頂／精選，會排在列表最前面並顯示圖釘圖示
  featured?: boolean;
  status: ArticleStatus;
  // 預估閱讀分鐘數：預設由 body 依類型估算，frontmatter 寫 readingMinutes 可手動覆寫
  readingMinutes: number;
  // 手動指定「下一篇文章」的 slug，蓋過預設的依日期排序取下一篇；
  // 沒填或指向的文章不存在／未上架時，一律 fallback 回預設排序邏輯
  nextSlug?: string;
  // 撰寫期間（frontmatter 的 written，例如 "2026-11-28 ~ 2026-12-05" 或單一日期）；
  // 有寫時詳情頁標題下方改顯示它、取代發布日期，列表排序與篩選仍用 date
  written?: string;
}
