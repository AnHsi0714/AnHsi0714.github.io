import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope, faPalette } from "@fortawesome/free-solid-svg-icons";
import projectsDataZh from "../../content/projects.json";
import projectsDataEn from "../../content/projects.en.json";
import Card from "../components/Card";
import { CAH_GLYPHS } from "../components/CahLogo";
import Chip from "../components/Chip";
import Button from "../components/Button";
import Reveal from "../components/Reveal";
import RotatingWord from "../components/RotatingWord";
import FeaturedProjectsCarousel from "../components/FeaturedProjectsCarousel";
import FeaturedArticlesCarousel from "../components/FeaturedArticlesCarousel";
import type { Project } from "../types/content";
import { useLocalized } from "../lib/localized";
import { usePublishedArticles } from "../lib/articles";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useTranslation } from "../i18n/useTranslation";
import styles from "./Home.module.scss";

const researchInterestTags = [
  { label: "Human-Computer Interaction", slug: "human-computer-interaction" },
  { label: "Learning Technology", slug: "learning-technology" },
  { label: "Information Visualization", slug: "information-visualization" },
  { label: "Interactive Systems", slug: "interactive-systems" },
];

// 跟 Home.module.scss 的 .glyph 高度一致：logo 字母高 16 單位對到 0.7em 的大寫字高
const GLYPH_CAP_EM = 0.7;
// 比 logo 的線寬（2.4）細一些：標題是細體字，用 logo 的粗細會太搶
const GLYPH_STROKE_WIDTH = 1.7;

// logo 拆出來的單一字母，高度對齊字體的大寫字高、底部坐在基線上
function CahGlyph({ x0, x1, d }: (typeof CAH_GLYPHS)[number]) {
  return (
    <svg
      className={styles.glyph}
      style={{ width: `${((x1 - x0) / 16) * GLYPH_CAP_EM}em` }}
      viewBox={`${x0} 8 ${x1 - x0} 16`}
      fill="none"
      stroke="currentColor"
      strokeWidth={GLYPH_STROKE_WIDTH}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={d} />
    </svg>
  );
}


// 英文名從 CAH logo 展開：首字母一直是 logo 的字形，收合時三個貼在一起就是 logo，
// 再各自往右長出剩下的字母（C→Cheng、A→An、H→Hsi）。空格放在字尾裡一起收合。
// 字尾用偽元素顯示，畫面上的字形和字尾都不進文字內容，完整名字另外放一份給螢幕閱讀器和抓取用
function UnfoldingName({ name }: { name: string }) {
  const tails = name.split(" ").map((word, index, words) =>
    index < words.length - 1 ? `${word.slice(1)} ` : word.slice(1),
  );
  const letters = (animated: boolean) =>
    CAH_GLYPHS.map((glyph, index) => (
      <span key={glyph.d} className={styles.word}>
        <CahGlyph {...glyph} />
        <span className={animated ? styles.tail : undefined}>
          <span className={styles.tailText} data-text={tails[index]} />
        </span>
      </span>
    ));
  return (
    <span className={styles.unfold}>
      <span className="sr-only">{name}</span>
      {/* 看不見的展開後版本，先撐出最終寬度，換行位置從一開始就定好 */}
      <span className={styles.ghost} aria-hidden="true">
        {letters(false)}
      </span>
      <span className={styles.layer} aria-hidden="true">
        {letters(true)}
      </span>
    </span>
  );
}

export default function Home() {
  const { t, language } = useTranslation();
  useDocumentTitle("Cheng An Hsi", t.home.bio);
  const projects = useLocalized(projectsDataZh, projectsDataEn) as Project[];
  const featuredProjects = projects.filter((project) => project.featured);
  const articles = usePublishedArticles();
  const featuredArticles = articles.filter((article) => article.featured);

  const socialLinks = [
    {
      href: "https://github.com/stars/AnHsi0714/lists/projects-i-participated-in",
      icon: faGithub,
      label: "GitHub",
    },
    {
      href: "https://openprocessing.org/@u455151",
      icon: faPalette,
      label: "OpenProcessing",
    },
    {
      href: `mailto:${t.home.email}`,
      icon: faEnvelope,
      label: t.home.email,
    },
  ];

  const quickLinks = [
    {
      to: "/experience",
      label: t.home.quickLinkExperience,
      desc: t.home.quickLinkExperienceDesc,
    },
    {
      to: "/articles",
      label: t.home.quickLinkArticles,
      desc: t.home.quickLinkArticlesDesc,
    },
    {
      to: "/gallery",
      label: t.home.quickLinkGallery,
      desc: t.home.quickLinkGalleryDesc,
    },
    {
      to: "/projects",
      label: t.home.quickLinkProjects,
      desc: t.home.quickLinkProjectsDesc,
    },
    {
      to: "/playground/mini-works",
      label: t.home.quickLinkMiniWorks,
      desc: t.home.quickLinkMiniWorksDesc,
    },
  ];

  return (
    <div className="flex flex-col gap-16">
      <Reveal as="section" className="pt-4 sm:pt-8 lg:pt-12">
        <h1 className="text-4xl font-light leading-tight text-[var(--color-text)] sm:text-5xl md:text-6xl lg:text-7xl">
          {/* 各自 inline-block：空間不夠時只會在中文與英文之間換行，不會把英文名拆成兩行 */}
          {language === "zh" ? (
            <>
              <span className="inline-block">{t.home.titleZh}</span>{" "}
              <UnfoldingName name={t.home.titleEn} />
            </>
          ) : (
            <>
              <UnfoldingName name={t.home.titleZh} />{" "}
              <span className="inline-block">{t.home.titleEn}</span>
            </>
          )}
        </h1>
        <p className="mt-3 text-pretty text-lg font-bold text-[var(--color-primary)]">
          {t.home.tagline}
        </p>
        <p className="mt-5 text-pretty text-sm leading-relaxed text-[var(--color-text-muted)]">
          {t.home.bioRotating.before}
          <RotatingWord
            words={t.home.bioRotating.words}
            after={t.home.bioRotating.after}
          />
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {researchInterestTags.map((tag) => (
            <Link
              key={tag.label}
              to={
                tag.slug ? `/knowledge/${tag.slug}` : "/knowledge?category=RES"
              }
            >
              <Chip clickable size="md">
                {tag.label}
              </Chip>
            </Link>
          ))}
        </div>
        <div className="mt-8 flex gap-3">
          <Link to="/about">
            <Button type="button">{t.home.aboutMe}</Button>
          </Link>
          <Link to="/projects">
            <Button type="button" variant="secondary">
              {t.home.viewProjects}
            </Button>
          </Link>
        </div>
      </Reveal>

      {featuredProjects.length > 0 && (
        <section>
          <h2 className="font-semibold text-[var(--color-primary)]">
            {t.home.featuredProjects}
          </h2>
          <div className="mt-4">
            <FeaturedProjectsCarousel projects={featuredProjects} />
          </div>
        </section>
      )}

      {featuredArticles.length > 0 && (
        <section>
          <h2 className="font-semibold text-[var(--color-primary)]">
            {t.home.featuredArticles}
          </h2>
          <div className="mt-4">
            <FeaturedArticlesCarousel articles={featuredArticles} />
          </div>
        </section>
      )}

      <section>
        <h2 className="font-semibold text-[var(--color-primary)]">
          {t.home.explore}
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {quickLinks.map((link, index) => (
            <Reveal
              key={link.to}
              delay={index * 80}
              className={`h-full ${index === quickLinks.length - 1 && quickLinks.length % 2 === 1 ? "sm:col-span-2" : ""}`}
            >
              <Link to={link.to} className="block h-full">
                <Card hoverable className="h-full">
                  <h3 className="font-semibold">{link.label}</h3>
                  <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                    {link.desc}
                  </p>
                </Card>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal
        as="section"
        className="flex flex-wrap justify-center gap-x-8 gap-y-3 border-t border-[var(--color-border)] pt-8 text-sm"
      >
        {socialLinks.map(({ href, icon, label }) => (
          <a
            key={href}
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
            className="inline-flex items-center gap-2 text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-primary)]"
          >
            <FontAwesomeIcon
              icon={icon}
              className="text-base"
              aria-hidden="true"
            />
            {label}
          </a>
        ))}
      </Reveal>
    </div>
  );
}
