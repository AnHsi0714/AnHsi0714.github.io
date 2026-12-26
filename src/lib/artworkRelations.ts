import relationsData from "../../content/artwork-relations.json";
import artworksDataZh from "../../content/artworks.json";
import type { Artwork, ArtworkRelation, ArtworkRelationType } from "../types/content";

const isRelationType = (value: unknown): value is ArtworkRelationType =>
  value === "fork" || value === "concept";

// 手寫的關係檔最容易出錯的是 slug 打錯或指向自己：這類資料不畫，但要在 console 留下線索，
// 不然關係圖少一條線很難發現。slug 跟語言無關，拿中文版的作品清單比對就夠了。
const knownSlugs = new Set(artworksDataZh.map((artwork) => artwork.slug));

export const artworkRelations: ArtworkRelation[] = relationsData.filter(
  (relation): relation is ArtworkRelation => {
    const valid =
      isRelationType(relation.type) &&
      relation.from !== relation.to &&
      knownSlugs.has(relation.from) &&
      knownSlugs.has(relation.to);
    if (!valid) {
      console.error("artwork-relations.json: invalid relation, skipped", relation);
    }
    return valid;
  },
);

export const hasRelations = (slug: string) =>
  artworkRelations.some((relation) => relation.from === slug || relation.to === slug);

export interface ArtworkLinks {
  forkedFrom: string[];
  forks: string[];
  concepts: string[];
}

// 作品詳細頁用：這件從哪件 fork 來、被哪些 fork 走，以及概念上相關的作品（不分方向）。
export function linksOf(slug: string): ArtworkLinks {
  const links: ArtworkLinks = { forkedFrom: [], forks: [], concepts: [] };
  for (const { from, to, type } of artworkRelations) {
    if (type === "fork") {
      if (to === slug) links.forkedFrom.push(from);
      if (from === slug) links.forks.push(to);
    } else if (from === slug || to === slug) {
      links.concepts.push(from === slug ? to : from);
    }
  }
  return links;
}

export interface LineageNode {
  artwork: Artwork;
  // 欄位（可以是 .5，父節點置中在子節點之間）與層級，畫面座標由元件換算
  column: number;
  depth: number;
}

export interface LineageEdge extends ArtworkRelation {
  // 樹的主幹：每件作品最多一條，決定它排在誰底下。其餘關係另外以曲線疊上去
  primary: boolean;
}

export interface LineageFamily {
  nodes: LineageNode[];
  edges: LineageEdge[];
  columns: number;
  depths: number;
}

// 把有關係的作品分成一個個家族（連通的一群），每個家族排成由上往下的樹：
// 每件作品挑一條關係當主幹（fork 優先，因為 fork 本來就是樹狀的），
// 主幹以外的關係（例如跨枝的概念延伸）不影響排版，只另外畫線。
// 沒有任何關係的作品不在結果裡。
export function buildLineage(
  artworks: Artwork[],
  relations: ArtworkRelation[] = artworkRelations,
): LineageFamily[] {
  const bySlug = new Map(artworks.map((artwork) => [artwork.slug, artwork]));
  const byDate = (a: string, b: string) =>
    (bySlug.get(a)?.date ?? "").localeCompare(bySlug.get(b)?.date ?? "");

  // 主幹：fork 先挑，同類型照檔案順序，但不能讓主幹繞回自己
  const primaryOf = new Map<string, ArtworkRelation>();
  const wouldCycle = (child: string, parent: string) => {
    for (let at: string | undefined = parent; at; at = primaryOf.get(at)?.from) {
      if (at === child) return true;
    }
    return false;
  };
  const ordered = [
    ...relations.filter((r) => r.type === "fork"),
    ...relations.filter((r) => r.type !== "fork"),
  ];
  for (const relation of ordered) {
    if (!primaryOf.has(relation.to) && !wouldCycle(relation.to, relation.from)) {
      primaryOf.set(relation.to, relation);
    }
  }

  // 連通分量（不分方向）決定誰跟誰同一個家族
  const neighbors = new Map<string, Set<string>>();
  for (const { from, to } of relations) {
    if (!neighbors.has(from)) neighbors.set(from, new Set());
    if (!neighbors.has(to)) neighbors.set(to, new Set());
    neighbors.get(from)?.add(to);
    neighbors.get(to)?.add(from);
  }

  const seen = new Set<string>();
  const families: LineageFamily[] = [];
  for (const start of [...neighbors.keys()].sort(byDate)) {
    if (seen.has(start)) continue;
    const members: string[] = [];
    const stack = [start];
    seen.add(start);
    while (stack.length > 0) {
      const slug = stack.pop();
      if (!slug) break;
      members.push(slug);
      for (const next of neighbors.get(slug) ?? []) {
        if (!seen.has(next)) {
          seen.add(next);
          stack.push(next);
        }
      }
    }

    const children = new Map<string, string[]>();
    for (const slug of members) {
      const parent = primaryOf.get(slug)?.from;
      if (parent) children.set(parent, [...(children.get(parent) ?? []), slug]);
    }
    const roots = members.filter((slug) => !primaryOf.has(slug)).sort(byDate);

    // 葉節點依序佔一欄，父節點置中在第一個與最後一個子節點之間
    const placed = new Map<string, LineageNode>();
    let nextColumn = 0;
    let maxDepth = 0;
    const place = (slug: string, depth: number): number => {
      maxDepth = Math.max(maxDepth, depth);
      const kids = (children.get(slug) ?? []).sort(byDate);
      const column =
        kids.length === 0
          ? nextColumn++
          : (() => {
              const cols = kids.map((kid) => place(kid, depth + 1));
              return (cols[0] + cols[cols.length - 1]) / 2;
            })();
      const artwork = bySlug.get(slug);
      if (artwork) placed.set(slug, { artwork, column, depth });
      return column;
    };
    roots.forEach((root) => place(root, 0));

    const memberSet = new Set(members);
    families.push({
      nodes: [...placed.values()],
      edges: relations
        .filter((r) => memberSet.has(r.from))
        .map((r) => ({ ...r, primary: primaryOf.get(r.to) === r })),
      columns: nextColumn,
      depths: maxDepth + 1,
    });
  }
  return families;
}
