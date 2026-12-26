import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock } from "@fortawesome/free-regular-svg-icons";
import Card from "../../components/Card";
import Button from "../../components/Button";
import Input from "../../components/Input";
import EmptyState from "../../components/EmptyState";
import Chip from "../../components/Chip";
import Reveal from "../../components/Reveal";
import TextLink from "../../components/TextLink";
import type { Article, ArticleSection } from "../../types/content";
import { usePublishedArticles } from "../../lib/articles";
import { useTranslation } from "../../i18n/useTranslation";
import type { Strings } from "../../i18n/strings";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

type SortOrder = "newest" | "oldest";
type FeaturedFilter = "all" | "featured" | "not-featured";
type SectionFilter = "all" | ArticleSection;

const SECTION_FILTERS: { key: SectionFilter; label: (t: Strings) => string }[] =
  [
    { key: "all", label: (t) => t.articles.sectionAll },
    { key: "academic", label: (t) => t.articles.sectionAcademic },
    { key: "technical", label: (t) => t.articles.sectionTechnical },
    { key: "reading", label: (t) => t.articles.sectionReading },
    { key: "notes", label: (t) => t.articles.sectionNotes },
  ];

export function Stars({ rating, t }: { rating: number; t: Strings }) {
  return (
    <span aria-label={t.articles.ratingLabel(rating)} className="inline-flex">
      {Array.from({ length: 5 }, (_, i) => {
        const fill = Math.min(1, Math.max(0, rating - i));
        return (
          <span
            key={i}
            className="relative inline-block text-[var(--color-border)]"
          >
            ★
            {fill > 0 && (
              <span
                className="absolute inset-0 overflow-hidden text-amber-500"
                style={{ width: `${fill * 100}%` }}
              >
                ★
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
}

function ArticleRow({ article, t }: { article: Article; t: Strings }) {
  const readingTime = t.articles.readingTime(article.readingMinutes);
  const subtitle = article.author
    ? `${article.author} · ${article.date}`
    : article.date;

  return (
    <Link to={`/articles/${article.slug}`} className="block">
      <Card
        className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-4"
        hoverable
      >
        <div className="min-w-0 flex-1">
          <p className="font-semibold">{article.title}</p>
          <p className="text-sm text-[var(--color-text-muted)]">
            {subtitle} ·{" "}
            <span className="inline-flex items-center gap-1 align-middle">
              <FontAwesomeIcon icon={faClock} aria-hidden="true" />
              <span>
                {readingTime.split(/(\d+)/).map((part, index) =>
                  index % 2 === 1 ? (
                    <strong
                      key={index}
                      className="font-bold text-[var(--color-primary)]"
                    >
                      {part}
                    </strong>
                  ) : (
                    part
                  ),
                )}
              </span>
            </span>
          </p>
          <p className="mt-1 text-sm text-[var(--color-text-muted)] line-clamp-2">
            {article.excerpt}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 sm:shrink-0 sm:flex-col sm:items-end sm:gap-1">
          {article.categories.map((category) => (
            <Chip key={category} size="sm">
              {category}
            </Chip>
          ))}
          {article.rating !== undefined && (
            <Stars rating={article.rating} t={t} />
          )}
        </div>
      </Card>
    </Link>
  );
}

export default function Articles() {
  const { t } = useTranslation();
  useDocumentTitle(`${t.articles.title} · Cheng An Hsi`, t.articles.subtitle);
  const articles = usePublishedArticles();

  // 篩選條件放在網址參數而不是元件 state：點進文章再返回（瀏覽器上一頁或「回列表」連結）時，
  // 列表重新掛載後能從網址還原，不會被重置成預設值。用 replace 更新，避免每次調整都多一筆瀏覽紀錄。
  const [searchParams, setSearchParams] = useSearchParams();
  const updateParam = useCallback(
    (key: string, value: string, defaultValue: string) => {
      setSearchParams(
        (prev) => {
          const params = new URLSearchParams(prev);
          if (value === defaultValue) params.delete(key);
          else params.set(key, value);
          return params;
        },
        // 搜尋框的值直接讀網址參數；router 預設把網址更新包在 startTransition 裡延後 render，
        // 輸入框會先被改回舊值，打斷注音等輸入法的組字。flushSync 讓這次更新同步完成。
        { replace: true, flushSync: true },
      );
    },
    [setSearchParams],
  );

  const sectionParam = searchParams.get("section");
  const selectedSection: SectionFilter =
    SECTION_FILTERS.find(({ key }) => key === sectionParam)?.key ?? "all";
  const sectionArticles = useMemo(
    () =>
      selectedSection === "all"
        ? articles
        : articles.filter((article) => article.section === selectedSection),
    [articles, selectedSection],
  );
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);
  const titleQuery = searchParams.get("q") ?? "";
  const minRating = Number(searchParams.get("rating")) || 0;
  const dateFrom = searchParams.get("from") ?? "";
  const dateTo = searchParams.get("to") ?? "";
  const sortOrder: SortOrder =
    searchParams.get("sort") === "oldest" ? "oldest" : "newest";
  const featuredParam = searchParams.get("featured");
  const featuredFilter: FeaturedFilter =
    featuredParam === "featured" || featuredParam === "not-featured"
      ? featuredParam
      : "all";

  useEffect(() => {
    if (!isFilterOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        filterRef.current &&
        !filterRef.current.contains(event.target as Node)
      ) {
        setIsFilterOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isFilterOpen]);

  const activeFilterCount =
    (titleQuery ? 1 : 0) +
    (minRating > 0 ? 1 : 0) +
    (dateFrom ? 1 : 0) +
    (dateTo ? 1 : 0) +
    (featuredFilter !== "all" ? 1 : 0);

  const filteredArticles = useMemo(() => {
    return sectionArticles
      .filter((article) => {
        if (titleQuery) {
          const query = titleQuery.trim().toLowerCase();
          const matchesTitle = article.title.toLowerCase().includes(query);
          const matchesCategory = article.categories.some((category) =>
            category.toLowerCase().includes(query),
          );
          if (!matchesTitle && !matchesCategory) return false;
        }
        if (minRating > 0 && (article.rating ?? 0) < minRating) return false;
        if (dateFrom && article.date < dateFrom) return false;
        if (dateTo && article.date > dateTo) return false;
        if (featuredFilter === "featured" && !article.featured) return false;
        if (featuredFilter === "not-featured" && article.featured) return false;
        return true;
      })
      .sort((a, b) =>
        sortOrder === "newest"
          ? b.date.localeCompare(a.date)
          : a.date.localeCompare(b.date),
      );
  }, [
    sectionArticles,
    titleQuery,
    minRating,
    dateFrom,
    dateTo,
    sortOrder,
    featuredFilter,
  ]);

  const featuredArticles = useMemo(
    () => filteredArticles.filter((article) => article.featured),
    [filteredArticles],
  );

  return (
    <section>
      <Reveal>
        <h1 className="text-2xl font-bold">{t.articles.title}</h1>
        <p className="mt-2 text-[var(--color-text-muted)]">
          {t.articles.subtitle}
        </p>
        <TextLink to="/knowledge" className="mt-1 block text-sm">
          {t.knowledge.entryPointHint}
        </TextLink>
      </Reveal>

      <div className="mt-6 flex flex-wrap gap-2">
        {SECTION_FILTERS.map(({ key, label }) => (
          <Chip
            key={key}
            clickable
            selected={selectedSection === key}
            onClick={() =>
              updateParam(
                "section",
                selectedSection === key && key !== "all" ? "all" : key,
                "all",
              )
            }
          >
            {label(t)}
          </Chip>
        ))}
      </div>

      <div className="relative mt-4 inline-block" ref={filterRef}>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => setIsFilterOpen((prev) => !prev)}
        >
          {t.common.filterSort}
          {activeFilterCount > 0 ? `（${activeFilterCount}）` : ""}
        </Button>

        {isFilterOpen && (
          <div className="absolute left-0 top-full z-20 mt-2 w-[min(24rem,90vw)] rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-4 shadow-lg">
            <div className="flex flex-wrap items-end gap-4">
              <Input
                label={t.articles.searchLabel}
                placeholder={t.common.keywordPlaceholder}
                value={titleQuery}
                onChange={(event) => updateParam("q", event.target.value, "")}
                className="w-40"
              />

              <label className="flex flex-col gap-1 text-sm font-medium text-[var(--color-text)]">
                {t.articles.minRating}
                <select
                  value={minRating}
                  onChange={(event) => updateParam("rating", event.target.value, "0")}
                  className="rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm font-normal text-[var(--color-text)]"
                >
                  <option
                    value={0}
                    className="bg-[var(--color-bg)] text-[var(--color-text)]"
                  >
                    {t.articles.unlimited}
                  </option>
                  <option
                    value={5}
                    className="bg-[var(--color-bg)] text-[var(--color-text)]"
                  >
                    5★
                  </option>
                  <option
                    value={4}
                    className="bg-[var(--color-bg)] text-[var(--color-text)]"
                  >
                    4★{t.articles.andAbove}
                  </option>
                  <option
                    value={3}
                    className="bg-[var(--color-bg)] text-[var(--color-text)]"
                  >
                    3★{t.articles.andAbove}
                  </option>
                  <option
                    value={2}
                    className="bg-[var(--color-bg)] text-[var(--color-text)]"
                  >
                    2★{t.articles.andAbove}
                  </option>
                  <option
                    value={1}
                    className="bg-[var(--color-bg)] text-[var(--color-text)]"
                  >
                    1★{t.articles.andAbove}
                  </option>
                </select>
              </label>

              <div className="flex items-end gap-4">
                <Input
                  label={t.common.startDate}
                  type="date"
                  value={dateFrom}
                  onChange={(event) => updateParam("from", event.target.value, "")}
                />
                <Input
                  label={t.common.endDate}
                  type="date"
                  value={dateTo}
                  onChange={(event) => updateParam("to", event.target.value, "")}
                />
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-sm font-medium text-[var(--color-text)]">
                {t.common.featuredFilterLabel}
              </span>
              {(
                [
                  ["all", t.common.filterAll],
                  ["featured", t.common.filterFeatured],
                  ["not-featured", t.common.filterNotFeatured],
                ] as [FeaturedFilter, string][]
              ).map(([value, label]) => (
                <Chip
                  key={value}
                  clickable
                  selected={featuredFilter === value}
                  onClick={() =>
                    updateParam(
                      "featured",
                      featuredFilter === value && value !== "all" ? "all" : value,
                      "all",
                    )
                  }
                >
                  {label}
                </Chip>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-2">
              <span className="text-sm font-medium text-[var(--color-text)]">
                {t.common.sort}
              </span>
              <Button
                type="button"
                size="sm"
                variant={sortOrder === "newest" ? "primary" : "secondary"}
                onClick={() => updateParam("sort", "newest", "newest")}
              >
                {t.common.newest}
              </Button>
              <Button
                type="button"
                size="sm"
                variant={sortOrder === "oldest" ? "primary" : "secondary"}
                onClick={() => updateParam("sort", "oldest", "newest")}
              >
                {t.common.oldest}
              </Button>
            </div>
          </div>
        )}
      </div>

      {filteredArticles.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title={t.articles.noMatch}
            description={t.articles.tryAdjustFilter}
          />
        </div>
      ) : (
        <>
          {featuredArticles.length > 0 && featuredFilter !== "featured" && (
            <div className="mt-8">
              <p className="font-semibold text-[var(--color-primary)]">
                {t.articles.featuredSectionTitle}
              </p>
              <ul className="mt-3 flex flex-col gap-3">
                {featuredArticles.map((article, index) => (
                  <li key={article.slug}>
                    <Reveal delay={Math.min(index, 5) * 60}>
                      <ArticleRow article={article} t={t} />
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="mt-8">
            <p className="font-semibold text-[var(--color-primary)]">
              {t.articles.allSectionTitle}
            </p>
            <ul className="mt-3 flex flex-col gap-3">
              {filteredArticles.map((article, index) => (
                <li key={article.slug}>
                  <Reveal delay={Math.min(index, 5) * 60}>
                    <ArticleRow article={article} t={t} />
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </section>
  );
}
