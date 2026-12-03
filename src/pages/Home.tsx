import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faCopy, faEnvelope, faPalette } from "@fortawesome/free-solid-svg-icons";
import projectsDataZh from "../../content/projects.json";
import projectsDataEn from "../../content/projects.en.json";
import Card from "../components/Card";
import Chip from "../components/Chip";
import Button from "../components/Button";
import TextLink from "../components/TextLink";
import Tooltip from "../components/Tooltip";
import Reveal from "../components/Reveal";
import FeaturedProjectsCarousel from "../components/FeaturedProjectsCarousel";
import FeaturedArticlesCarousel from "../components/FeaturedArticlesCarousel";
import type { Project } from "../types/content";
import { useLocalized } from "../lib/localized";
import { usePublishedArticles } from "../lib/articles";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useTranslation } from "../i18n/useTranslation";
import { useToast } from "../context/ToastContext";

const researchInterestTags = [
  { label: "Human-Computer Interaction", slug: "human-computer-interaction" },
  { label: "Social Computing", slug: "social-computing" },
  { label: "Information Visualization", slug: "information-visualization" },
  { label: "Interactive Systems", slug: "interactive-systems" },
];

export default function Home() {
  const { t } = useTranslation();
  useDocumentTitle("Cheng An Hsi", t.home.bio);
  const projects = useLocalized(projectsDataZh, projectsDataEn) as Project[];
  const featuredProjects = projects.filter((project) => project.featured);
  const articles = usePublishedArticles();
  const featuredArticles = articles.filter((article) => article.featured);
  const { showToast } = useToast();

  // mailto 在沒設定郵件軟體的電腦上點了沒反應，旁邊多給一顆直接複製的按鈕
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(t.home.email);
      showToast(t.home.emailCopied, "success");
    } catch {
      showToast(t.home.copyFailed, "error");
    }
  };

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
          <span className="inline-block">{t.home.titleZh}</span>{" "}
          <span className="inline-block">{t.home.titleEn}</span>
        </h1>
        <TextLink to="/about#research-interests" className="mt-3 block text-lg">
          {t.home.tagline}
        </TextLink>
        <p className="mt-5 max-w-3xl text-pretty text-sm leading-relaxed text-[var(--color-text-muted)]">
          {t.home.bio}
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {researchInterestTags.map((tag) => (
            <Link
              key={tag.label}
              to={tag.slug ? `/knowledge/${tag.slug}` : "/knowledge?category=RES"}
            >
              <Chip clickable size="md">{tag.label}</Chip>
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
        {socialLinks.map(({ href, icon, label }) => {
          const isMailto = href.startsWith("mailto:");
          return (
            <span key={href} className="inline-flex items-center gap-2">
              <a
                href={href}
                target={isMailto ? undefined : "_blank"}
                rel={isMailto ? undefined : "noreferrer"}
                className="inline-flex items-center gap-2 text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-primary)]"
              >
                <FontAwesomeIcon
                  icon={icon}
                  className="text-base"
                  aria-hidden="true"
                />
                {label}
              </a>
              {isMailto && (
                <Tooltip content={t.home.copyEmail} underline={false} focusable={false}>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label={t.home.copyEmail}
                    className="inline-flex cursor-pointer items-center text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-primary)] pointer-coarse:min-h-11 pointer-coarse:min-w-11 pointer-coarse:justify-center"
                  >
                    <FontAwesomeIcon icon={faCopy} aria-hidden="true" />
                  </button>
                </Tooltip>
              )}
            </span>
          );
        })}
      </Reveal>
    </div>
  );
}
