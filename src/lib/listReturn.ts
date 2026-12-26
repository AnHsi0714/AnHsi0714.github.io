// 列表頁路徑 → 最後一次離開時的網址參數（篩選、搜尋條件）。
// 「回列表」連結（TextLink restoreScroll、TableOfContents 的 backLink）只寫死 "/articles" 這種路徑，
// 直接導過去會丟掉列表的篩選；改用 listReturnPath() 補回離開時的參數，
// 捲動位置的還原（App.tsx 以 pathname+search 為鍵）也會因此對得上。
// 放在 module scope：App 只掛載一次，需要跨路由切換存活；重新整理就重置，和捲動記錄一致。
const LIST_PATHS = new Set(["/articles", "/projects", "/knowledge", "/gallery"]);
const lastSearchByListPath = new Map<string, string>();

// 知識點有列表和圖譜兩個入口，知識點頁的返回連結要回到最後看的那一個，
// 否則從圖譜點進來、按返回卻被帶到列表
export const KNOWLEDGE_GRAPH_PATH = "/knowledge/graph";
let lastKnowledgeIndex = "/knowledge";

export function rememberListSearch(pathname: string, search: string) {
  if (LIST_PATHS.has(pathname)) lastSearchByListPath.set(pathname, search);
  if (pathname === "/knowledge" || pathname === KNOWLEDGE_GRAPH_PATH) lastKnowledgeIndex = pathname;
}

export function knowledgeIndexPath() {
  return lastKnowledgeIndex;
}

export function listReturnPath(to: string) {
  return LIST_PATHS.has(to) ? to + (lastSearchByListPath.get(to) ?? "") : to;
}
