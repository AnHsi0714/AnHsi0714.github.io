import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Card from "../../components/Card";
import CategoryTooltip from "../../components/CategoryTooltip";
import Chip from "../../components/Chip";
import Input from "../../components/Input";
import EmptyState from "../../components/EmptyState";
import Reveal from "../../components/Reveal";
import TextLink from "../../components/TextLink";
import KnowledgeCategoryChips from "./KnowledgeCategoryChips";
import { usePublishedKnowledgeNodes } from "../../lib/knowledge";
import { useTranslation } from "../../i18n/useTranslation";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

export default function Knowledge() {
  const { t } = useTranslation();
  useDocumentTitle(`${t.knowledge.title} · Cheng An Hsi`, t.knowledge.subtitle);
  const nodes = usePublishedKnowledgeNodes();
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get("q") ?? "";
  const category = searchParams.get("category") ?? "";
  const subcategory = searchParams.get("sub") ?? "";

  const allCategories = useMemo(
    () => Array.from(new Set(nodes.map((node) => node.category))).sort(),
    [nodes],
  );

  // 只列出目前主分類底下真的有節點的子領域，順序照 strings.ts 的登記順序
  const subcategories = useMemo(() => {
    if (!category) return [];
    const present = new Set(
      nodes.filter((node) => node.category === category).map((node) => node.subcategory),
    );
    return Object.keys(t.knowledge.subcategoryNames).filter((sub) => present.has(sub));
  }, [nodes, category, t]);

  const filteredNodes = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return nodes
      .filter((node) => {
        if (
          keyword &&
          !node.term.toLowerCase().includes(keyword) &&
          !node.definition.toLowerCase().includes(keyword)
        ) {
          return false;
        }
        if (category && node.category !== category && !node.alsoIn?.includes(category)) {
          return false;
        }
        // alsoIn 帶進來的節點不屬於這個分類的任何子領域，選了子領域就不顯示
        if (subcategory && (node.category !== category || node.subcategory !== subcategory)) {
          return false;
        }
        return true;
      })
      .sort((a, b) => a.term.localeCompare(b.term));
  }, [nodes, query, category, subcategory]);

  function updateParams(next: { q?: string; category?: string; sub?: string }) {
    const params = new URLSearchParams(searchParams);
    if (next.q !== undefined) {
      if (next.q) params.set("q", next.q);
      else params.delete("q");
    }
    if (next.category !== undefined) {
      if (next.category) params.set("category", next.category);
      else params.delete("category");
      // 子領域只在原本的主分類底下有意義，換主分類就清掉
      params.delete("sub");
    }
    if (next.sub !== undefined) {
      if (next.sub) params.set("sub", next.sub);
      else params.delete("sub");
    }
    // 搜尋框的值直接讀網址參數；router 預設把網址更新包在 startTransition 裡延後 render，
    // 輸入框會先被改回舊值，打斷注音等輸入法的組字。flushSync 讓這次更新同步完成。
    setSearchParams(params, { replace: true, flushSync: true });
  }

  return (
    <section>
      <Reveal>
        <h1 className="text-2xl font-bold">{t.knowledge.title}</h1>
        <p className="mt-2 text-[var(--color-text-muted)]">{t.knowledge.subtitle}</p>
        <TextLink to="/knowledge/graph" className="mt-1 block text-sm">
          {t.knowledge.graphViewLabel}
        </TextLink>
      </Reveal>

      <div className="mt-6 flex flex-col gap-4">
        <Input
          label={t.knowledge.searchPlaceholder}
          placeholder={t.knowledge.searchPlaceholder}
          value={query}
          onChange={(event) => updateParams({ q: event.target.value })}
          className="w-full sm:w-72"
        />

        <div className="flex flex-wrap gap-2">
          <Chip
            clickable
            selected={category === ""}
            onClick={() => updateParams({ category: "" })}
          >
            {t.knowledge.allCategories}
          </Chip>
          {allCategories.map((cat) => (
            <CategoryTooltip key={cat} category={cat}>
              <Chip
                clickable
                selected={category === cat}
                onClick={() => updateParams({ category: category === cat ? "" : cat })}
              >
                {cat}
              </Chip>
            </CategoryTooltip>
          ))}
        </div>

        {subcategories.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <Chip
              clickable
              size="sm"
              selected={subcategory === ""}
              onClick={() => updateParams({ sub: "" })}
            >
              {t.knowledge.allSubcategories}
            </Chip>
            {subcategories.map((sub) => (
              <Chip
                key={sub}
                clickable
                size="sm"
                selected={subcategory === sub}
                onClick={() => updateParams({ sub: subcategory === sub ? "" : sub })}
              >
                {t.knowledge.subcategoryNames[sub]}
              </Chip>
            ))}
          </div>
        )}
      </div>

      {filteredNodes.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title={t.knowledge.noMatch}
            description={t.knowledge.tryAdjustFilter}
          />
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {filteredNodes.map((node, index) => (
            <Reveal key={node.slug} delay={Math.min(index, 5) * 60} className="h-full">
              <Link to={`/knowledge/${node.slug}`} className="block h-full">
                <Card hoverable className="h-full">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-semibold">{node.term}</p>
                    <KnowledgeCategoryChips node={node} size="sm" className="shrink-0" />
                  </div>
                  <p className="mt-1 text-sm text-[var(--color-text-muted)] line-clamp-2">
                    {node.definition}
                  </p>
                </Card>
              </Link>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
