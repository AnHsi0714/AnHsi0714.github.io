import { useParams } from "react-router-dom";
import EmptyState from "../../components/EmptyState";
import TableOfContents from "../../components/TableOfContents";
import TextLink from "../../components/TextLink";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { useTranslation } from "../../i18n/useTranslation";
import { miniWorkBySlug } from "./miniWorksRegistry";

export default function MiniWorkDetail() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const work = miniWorkBySlug(slug);
  useDocumentTitle(
    work ? `${work.label(t)} · Cheng An Hsi` : `${t.playground.miniWorks.notFoundTitle} · Cheng An Hsi`,
    work ? work.desc(t) : undefined,
  );

  if (!work) {
    return (
      <section>
        <TextLink
          to="/playground/mini-works"
          restoreScroll
          className="mb-4 inline-block text-sm font-medium"
        >
          {t.playground.miniWorks.backToList}
        </TextLink>
        <EmptyState
          title={t.playground.miniWorks.notFoundTitle}
          description={t.playground.miniWorks.notFoundDesc}
        />
      </section>
    );
  }

  // 回列表統一用左上角的箭頭鈕（同文章頁的回列表鈕），各小作品頁不用自己放
  const Page = work.Component;
  return (
    <>
      <TableOfContents
        title=""
        sections={[]}
        backLink={{ to: "/playground/mini-works", label: t.playground.miniWorks.backToList }}
        tint={work.tint}
      />
      <Page />
    </>
  );
}
