import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import projectsDataZh from "../../../content/projects.json";
import projectsDataEn from "../../../content/projects.en.json";
import ProjectCard from "../../components/ProjectCard";
import Button from "../../components/Button";
import Chip from "../../components/Chip";
import Input from "../../components/Input";
import EmptyState from "../../components/EmptyState";
import Reveal from "../../components/Reveal";
import TextLink from "../../components/TextLink";
import RotatingWord from "../../components/RotatingWord";
import type { Project, ProjectStatus, ProjectTag } from "../../types/content";
import { useLocalized } from "../../lib/localized";
import { useTranslation } from "../../i18n/useTranslation";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

const allStatuses: ProjectStatus[] = ["todo", "in-progress", "done"];

type SortOrder = "newest" | "oldest";
type FeaturedFilter = "all" | "featured" | "not-featured";

export default function Projects() {
  const { t } = useTranslation();
  useDocumentTitle(`${t.projects.title} · Cheng An Hsi`, t.projects.subtitle);
  const projects = useLocalized(projectsDataZh, projectsDataEn) as Project[];
  const allTags = (
    Array.from(new Set(projects.flatMap((p) => p.tags ?? []))) as ProjectTag[]
  ).sort();

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);
  // 篩選條件放在網址參數而不是元件 state：點進專案再返回（瀏覽器上一頁或「回列表」連結）時，
  // 列表重新掛載後能從網址還原，不會被重置成預設值。用 replace 更新，避免每次調整都多一筆瀏覽紀錄。
  // 多選的標籤／狀態以逗號串接存成一個參數。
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

  const titleQuery = searchParams.get("q") ?? "";
  const tagsParam = searchParams.get("tags") ?? "";
  const selectedTags = useMemo(
    () => (tagsParam ? (tagsParam.split(",") as ProjectTag[]) : []),
    [tagsParam],
  );
  const statusParam = searchParams.get("status") ?? "";
  const selectedStatuses = useMemo(
    () =>
      statusParam
        ? (statusParam.split(",").filter((s) =>
            allStatuses.includes(s as ProjectStatus),
          ) as ProjectStatus[])
        : [],
    [statusParam],
  );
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

  const toggleTag = (tag: ProjectTag) => {
    const next = selectedTags.includes(tag)
      ? selectedTags.filter((t) => t !== tag)
      : [...selectedTags, tag];
    updateParam("tags", next.join(","), "");
  };

  const toggleStatus = (status: ProjectStatus) => {
    const next = selectedStatuses.includes(status)
      ? selectedStatuses.filter((s) => s !== status)
      : [...selectedStatuses, status];
    updateParam("status", next.join(","), "");
  };

  const activeFilterCount =
    (titleQuery ? 1 : 0) +
    (selectedTags.length > 0 ? 1 : 0) +
    (selectedStatuses.length > 0 ? 1 : 0) +
    (dateFrom ? 1 : 0) +
    (dateTo ? 1 : 0) +
    (featuredFilter !== "all" ? 1 : 0);

  const filteredProjects = useMemo(() => {
    return projects
      .filter((project) => {
        if (
          titleQuery &&
          !project.name.toLowerCase().includes(titleQuery.trim().toLowerCase())
        ) {
          return false;
        }
        if (
          selectedTags.length > 0 &&
          !selectedTags.every((tag) => project.tags?.includes(tag))
        ) {
          return false;
        }
        if (
          selectedStatuses.length > 0 &&
          !selectedStatuses.includes(project.status)
        ) {
          return false;
        }
        if (dateFrom && project.date < dateFrom) return false;
        if (dateTo && project.date > dateTo) return false;
        if (featuredFilter === "featured" && !project.featured) return false;
        if (featuredFilter === "not-featured" && project.featured) return false;
        return true;
      })
      .sort((a, b) =>
        sortOrder === "newest"
          ? b.date.localeCompare(a.date)
          : a.date.localeCompare(b.date),
      );
  }, [
    projects,
    titleQuery,
    selectedTags,
    selectedStatuses,
    dateFrom,
    dateTo,
    sortOrder,
    featuredFilter,
  ]);

  const featuredProjects = useMemo(
    () => filteredProjects.filter((project) => project.featured),
    [filteredProjects],
  );

  return (
    <section>
      <Reveal>
        <h1 className="text-2xl font-bold">{t.projects.title}</h1>
        <p className="mt-2 text-[var(--color-text-muted)]">
          {t.projects.subtitleRotating.before}
          <RotatingWord
            words={t.projects.subtitleRotating.words}
            after={t.projects.subtitleRotating.after}
          />
        </p>
        <TextLink to="/knowledge" className="mt-1 block text-sm">
          {t.knowledge.entryPointHint}
        </TextLink>
      </Reveal>

      <div className="mt-6 flex flex-wrap gap-2">
        <Chip
          clickable
          selected={selectedTags.length === 0}
          onClick={() => updateParam("tags", "", "")}
        >
          {t.common.filterAll}
        </Chip>
        {allTags.map((tag) => (
          <Chip
            key={tag}
            clickable
            selected={selectedTags.includes(tag)}
            onClick={() => toggleTag(tag)}
          >
            {tag}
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
          {t.common.filterSort}{activeFilterCount > 0 ? `（${activeFilterCount}）` : ""}
        </Button>

        {isFilterOpen && (
          <div className="absolute left-0 top-full z-20 mt-2 w-[min(36rem,90vw)] rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-4 shadow-lg">
            <div className="flex flex-wrap items-end gap-4">
              <Input
                label={t.common.searchTitle}
                placeholder={t.common.keywordPlaceholder}
                value={titleQuery}
                onChange={(event) => updateParam("q", event.target.value, "")}
                className="w-40"
              />
              <Input
                label={t.common.startMonth}
                type="month"
                value={dateFrom}
                onChange={(event) => updateParam("from", event.target.value, "")}
              />
              <Input
                label={t.common.endMonth}
                type="month"
                value={dateTo}
                onChange={(event) => updateParam("to", event.target.value, "")}
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {allStatuses.map((status) => (
                <Chip
                  key={status}
                  clickable
                  selected={selectedStatuses.includes(status)}
                  onClick={() => toggleStatus(status)}
                >
                  {t.projects.status[status]}
                </Chip>
              ))}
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

      {filteredProjects.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title={t.projects.noMatch}
            description={t.projects.tryAdjustFilter}
          />
        </div>
      ) : (
        <>
          {featuredProjects.length > 0 && featuredFilter !== "featured" && (
            <div className="mt-8">
              <p className="font-semibold text-[var(--color-primary)]">
                {t.projects.featuredSectionTitle}
              </p>
              <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {featuredProjects.map((project, index) => (
                  <Reveal key={project.slug} delay={Math.min(index, 5) * 60} className="h-full">
                    <ProjectCard project={project} t={t} />
                  </Reveal>
                ))}
              </div>
            </div>
          )}
          <div className="mt-8">
            <p className="font-semibold text-[var(--color-primary)]">
              {t.projects.allSectionTitle}
            </p>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {filteredProjects.map((project, index) => (
                <Reveal key={project.slug} delay={Math.min(index, 5) * 60} className="h-full">
                  <ProjectCard project={project} t={t} />
                </Reveal>
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
