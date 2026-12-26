import { useEffect, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import projectsDataZh from "../../../content/projects.json";
import projectsDataEn from "../../../content/projects.en.json";
import CategoryTooltip from "../../components/CategoryTooltip";
import Chip from "../../components/Chip";
import GroupedCarousel from "../../components/GroupedCarousel";
import EmptyState from "../../components/EmptyState";
import MarkdownContent from "../../components/MarkdownContent";
import TableOfContents from "../../components/TableOfContents";
import Trail from "../../components/Trail";
import { useKnowledgeNode, useKnowledgeMap, resolveApplicationEntries } from "../../lib/knowledge";
import { useKnowledgeBodies } from "../../lib/knowledgeBodies";
import TextLink from "../../components/TextLink";
import { KNOWLEDGE_GRAPH_PATH, knowledgeIndexPath } from "../../lib/listReturn";
import { usePublishedArticles } from "../../lib/articles";
import { useLocalized } from "../../lib/localized";
import { useTranslation } from "../../i18n/useTranslation";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { deriveExcerpt, extractHeadings } from "../../lib/markdown";
import { useTrail } from "../../context/TrailContext";
import type { KnowledgeRelationType, Project } from "../../types/content";

const relationOrder: KnowledgeRelationType[] = [
  "prerequisite",
  "applies-to",
  "related",
  "contrasts-with",
];

export default function KnowledgeDetail() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const node = useKnowledgeNode(slug);
  const knowledgeMap = useKnowledgeMap();
  const projects = useLocalized(projectsDataZh, projectsDataEn) as Project[];
  const articles = usePublishedArticles();
  const knowledgeBodies = useKnowledgeBodies();
  const body = node ? knowledgeBodies[node.slug] : undefined;
  const headings = useMemo(() => extractHeadings(body ?? ""), [body]);
  useDocumentTitle(
    node ? `${node.term} · Cheng An Hsi` : `${t.knowledge.notFoundTitle} · Cheng An Hsi`,
    node ? deriveExcerpt(node.definition, 150) : undefined,
  );
  const { trail, pushTrailEntry } = useTrail();
  const isPublished = node?.status === "published";

  useEffect(() => {
    if (isPublished && slug) {
      pushTrailEntry({ type: "knowledge", slug });
    }
  }, [isPublished, slug, pushTrailEntry]);

  const backTo = knowledgeIndexPath();
  const backLabel =
    backTo === KNOWLEDGE_GRAPH_PATH ? t.knowledge.backToGraph : t.knowledge.backToList;

  if (!node || node.status !== "published") {
    return (
      <section>
        <TextLink to={backTo} restoreScroll className="mb-4 inline-block text-sm font-medium">
          {backLabel}
        </TextLink>
        <EmptyState
          title={t.knowledge.notFoundTitle}
          description={t.knowledge.notFoundDesc}
        />
      </section>
    );
  }

  // 獨立的知識節點頁沒有「目前在哪個專案／文章」的情境，被多個專案共用的詞就全部列出，
  // 不挑單一情境（挑單一情境是 Term 彈窗在專案/文章頁內文裡才做的事）
  const applicationEntries = resolveApplicationEntries(node);

  // 但輪播先停在「剛剛從哪裡點進來」的那一則：軌跡上前一站若是這個詞引用的專案／文章，
  // 就先顯示它的說明；從別的知識點、列表或直接開網址進來則維持第一則。
  // 這頁自己的那一站是在 effect 裡才 push 進軌跡，第一次 render 時軌跡最後一站還是上一頁，
  // push 之後（或從軌跡跳回這站時）最後一站則是這頁自己，兩種情況都要能取到上一頁
  const lastTrailEntry = trail[trail.length - 1];
  const cameFrom =
    lastTrailEntry?.type === "knowledge" && lastTrailEntry.slug === node.slug
      ? trail[trail.length - 2]
      : lastTrailEntry;
  const initialApplicationIndex =
    cameFrom && cameFrom.type !== "knowledge"
      ? Math.max(
          0,
          applicationEntries.findIndex(
            (entry) => entry.slug === cameFrom.slug && entry.kind === cameFrom.type,
          ),
        )
      : 0;

  const relatedProjects = (node.relatedProjects ?? [])
    .map((projectSlug) => projects.find((p) => p.slug === projectSlug))
    .filter((p): p is Project => Boolean(p));

  const relatedArticles = (node.relatedArticles ?? [])
    .map((articleSlug) => articles.find((a) => a.slug === articleSlug))
    .filter((a): a is (typeof articles)[number] => Boolean(a));

  const relatedNodesByType = relationOrder
    .map((type) => ({
      type,
      nodes: (node.relatedNodes ?? [])
        .filter((rel) => rel.type === type && knowledgeMap[rel.slug]?.status === "published")
        .map((rel) => ({ slug: rel.slug, term: knowledgeMap[rel.slug].term })),
    }))
    .filter((group) => group.nodes.length > 0);

  const timeline = [
    ...relatedProjects.map((p) => ({
      date: p.date,
      label: p.name,
      to: `/projects/${p.slug}#${node.slug}`,
    })),
    ...relatedArticles.map((a) => ({
      date: a.date,
      label: a.title,
      to: `/articles/${a.slug}#${node.slug}`,
    })),
  ].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <>
      <TableOfContents
        title={t.knowledge.tableOfContents}
        sections={headings}
        backLink={{ to: backTo, label: backLabel }}
      />
      <section>
        <Trail />

        <div className="mt-4 flex items-start justify-between gap-2">
          <h1 className="text-2xl font-bold">{node.term}</h1>
          <CategoryTooltip category={node.category}>
            <Chip className="shrink-0">{node.category}</Chip>
          </CategoryTooltip>
        </div>

        <MarkdownContent className="mt-4">{node.definition}</MarkdownContent>

        {applicationEntries.length > 0 && (
          <div className="mt-4">
            <GroupedCarousel
              // 換到另一個知識點時元件不會卸載，用 key 重新掛載，起始那則才會依新的來源重算
              key={node.slug}
              initialGroup={initialApplicationIndex}
              items={applicationEntries}
              groupSize={1}
              autoRotate={false}
              itemKey={(item) => `${item.kind}-${item.slug ?? "all"}`}
              gotoAriaLabel={(group) => t.knowledge.gotoApplication(group)}
              renderItem={(item) => {
                const sourceName = item.slug
                  ? item.kind === "article"
                    ? articles.find((a) => a.slug === item.slug)?.title
                    : projects.find((p) => p.slug === item.slug)?.name
                  : undefined;
                return (
                  <div className="rounded-md border border-[var(--color-border)] p-4">
                    <p className="text-sm font-medium text-[var(--color-text)]">
                      {item.kind === "article" ? t.term.inThisArticle : t.term.inThisProject}
                      {sourceName}
                    </p>
                    <MarkdownContent className="mt-1">{item.text}</MarkdownContent>
                  </div>
                );
              }}
            />
          </div>
        )}

        {body && <MarkdownContent className="mt-6">{body}</MarkdownContent>}

        {relatedProjects.length > 0 && (
          <div className="mt-6">
            <h2 className="text-lg font-semibold">{t.knowledge.relatedProjects}</h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {relatedProjects.map((p) => (
                <Link key={p.slug} to={`/projects/${p.slug}#${node.slug}`}>
                  <Chip clickable>{p.name}</Chip>
                </Link>
              ))}
            </div>
          </div>
        )}

        {relatedArticles.length > 0 && (
          <div className="mt-6">
            <h2 className="text-lg font-semibold">{t.knowledge.relatedArticles}</h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {relatedArticles.map((a) => (
                <Link key={a.slug} to={`/articles/${a.slug}#${node.slug}`}>
                  <Chip clickable>{a.title}</Chip>
                </Link>
              ))}
            </div>
          </div>
        )}

        {relatedNodesByType.length > 0 && (
          <div className="mt-6">
            <h2 className="text-lg font-semibold">{t.knowledge.relatedNodes}</h2>
            <div className="mt-2 flex flex-col gap-3">
              {relatedNodesByType.map((group) => (
                <div key={group.type}>
                  <p className="text-sm font-medium text-[var(--color-text-muted)]">
                    {t.knowledge.relationType[group.type]}
                  </p>
                  <div className="mt-1 flex flex-wrap gap-2">
                    {group.nodes.map((n) => (
                      <Link key={n.slug} to={`/knowledge/${n.slug}`}>
                        <Chip clickable>{n.term}</Chip>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {timeline.length > 0 && (
          <div className="mt-6">
            <h2 className="text-lg font-semibold">{t.knowledge.timeline}</h2>
            <ul className="mt-2 flex flex-col gap-1 text-sm">
              {timeline.map((entry) => (
                <li key={entry.to}>
                  <TextLink to={entry.to}>
                    {entry.date} · {entry.label}
                  </TextLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </>
  );
}
