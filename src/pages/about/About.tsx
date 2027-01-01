import { useRef } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCode,
  faDumbbell,
  faBook,
  faBaseball,
  faGamepad,
  faBasketball,
  faPaw,
  faLightbulb,
} from "@fortawesome/free-solid-svg-icons";
import Button from "../../components/Button";
import Chip from "../../components/Chip";
import Reveal from "../../components/Reveal";
import NameParticles from "../../components/NameParticles";
import TextLink from "../../components/TextLink";
import { useTranslation } from "../../i18n/useTranslation";
import { useToast } from "../../context/ToastContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { deriveExcerpt } from "../../lib/markdown";

const content = {
  zh: {
    skillGroups: [
      { label: "Programming", items: ["Python", "TypeScript", "C++"] },
      {
        label: "Data & Visualization",
        items: ["D3.js", "Tableau", "R"],
      },
      { label: "Frontend", items: ["React", "Angular", "HTML / SCSS"] },
      { label: "Others", items: ["p5.js"] },
      {
        label: "專業方向",
        items: [
          "互動式資料視覺化",
          "資料分析與探索",
          "前端互動介面開發",
          "程式教學與學習設計",
        ],
      },
    ],
    education: [
      "新北市立樟樹國際實創高級中等學校 JICTS 資訊科",
      "國立臺北科技大學 NTUT 資工系 大四",
    ],
    academicSummary: {
      rank: "Rank: 3/63",
      percentile: "4.8%",
      gpa: "3.98/4.00",
      deansList: "書卷獎 × 5",
    },
    researchInterests: [
      { label: "Human-Computer Interaction", slug: "human-computer-interaction" },
      { label: "Learning Technology", slug: "learning-technology" },
      { label: "Information Visualization", slug: "information-visualization" },
      { label: "Interactive Systems", slug: "interactive-systems" },
      // 還沒有對應的知識點，先不連
      { label: "Programming Education" },
    ],
    researchStatement: [
      "CodePulse 是我和團隊打造的 DSA 視覺化教學平台，我負責前端互動設計與使用者研究。功能做完後，我更想知道：這樣的介面和功能設計，真的能讓使用者學得更好嗎？前後測顯示學習信心顯著提升，測驗成績卻只有正向趨勢、未達顯著，讓我意識到自己對設計有沒有用的判斷，多半還停在直覺。",
      "因此我想投入 Learning Technology 研究，學習更嚴謹的研究方法，把這些直覺變成能被驗證的問題，其中也包括資訊的呈現方式會怎麼影響學習，這也是我關注 Information Visualization 的原因。",
    ],
    achievements: [
      {
        title: "資料結構與演算法視覺化教學平台 CodePulse",
        summary: "前後測使用者研究（n=56）發現學習信心顯著提升（p < 0.001）",
        details: [
          "114 學年度 資工系實務專題",
          "指導教授 陳香君",
          "曾申請國科會大專生研究計畫",
        ],
      },
      {
        title: "兩出局一壘有人該不該跑：中職教練的跑壘決策指南",
        summary: "提出「保留效應」修正傳統 RE24 盲點",
        details: [
          "2026 台灣棒球數據分析競賽　現場戰術分析組（入圍決賽，四人團隊）",
          "自行蒐集 CPBL 四季逐球紀錄並延伸到 KBO、MLB，以打者決策模擬分析盜壘損益兩平門檻",
        ],
      },
    ],
    experienceHighlights: [
      { year: "2022", text: "全國工科技藝競賽 金手獎第七名" },
      { year: "2023 / 05", text: "赴美見學交流（亞特蘭大 & 舊金山）" },
      { year: "2023~2026", text: "母校技藝競賽選手培訓教師" },
      {
        year: "2025 / 07~2026 / 12",
        text: "美商太陽鳥軟體 前端開發組 暑期＋校內實習（Scrum / Sprint Review / 設計文件）",
      },
      { year: "2025 / 12", text: "教育大數據微學程 成果發表 佳作" },
    ],
    interests: [
      { icon: faCode, label: "程式開發" },
      { icon: faLightbulb, label: "程式創作" },
      { icon: faDumbbell, label: "健身運動" },
      { icon: faBook, label: "閱讀書籍" },
      { icon: faBaseball, label: "Fubon" },
      { icon: faBasketball, label: "PLG" },
      { icon: faGamepad, label: "傳說 ONE" },
      { icon: faPaw, label: "狼人殺" },
    ],
  },
  en: {
    skillGroups: [
      { label: "Programming", items: ["Python", "TypeScript", "C++"] },
      {
        label: "Data & Visualization",
        items: ["D3.js", "Tableau", "R"],
      },
      { label: "Frontend", items: ["React", "Angular", "HTML / SCSS"] },
      { label: "Others", items: ["p5.js"] },
      {
        label: "專業方向",
        items: [
          "Interactive Data Visualization",
          "Data Analysis & Exploration",
          "Interactive Frontend Development",
          "Programming Education & Learning Design",
        ],
      },
    ],
    education: [
      "New Taipei Municipal Jhangshu International Creative Technical High School, JICTS Information Technology Program",
      "National Taipei University of Technology (NTUT), Dept. of Computer Science & Information Engineering, Senior (4th year)",
    ],
    academicSummary: {
      rank: "Rank: 3/63",
      percentile: "4.8%",
      gpa: "3.98/4.00",
      deansList: "Dean's List × 5",
    },
    researchInterests: [
      { label: "Human-Computer Interaction", slug: "human-computer-interaction" },
      { label: "Learning Technology", slug: "learning-technology" },
      { label: "Information Visualization", slug: "information-visualization" },
      { label: "Interactive Systems", slug: "interactive-systems" },
      // 還沒有對應的知識點，先不連
      { label: "Programming Education" },
    ],
    researchStatement: [
      "CodePulse is a DSA visualization learning platform I built with my team, where I led the frontend interaction design and the user study. Once the features were done, what I wanted to know was: do these interface and feature designs actually help people learn better? Learners' confidence rose significantly, but test scores only trended positive without reaching significance, which showed me that my sense of whether a design works was mostly intuition.",
      "That's why I want to pursue research in Learning Technology, learning rigorous methods to turn those intuitions into questions that can be tested, including how the way information is presented shapes learning, which is also why I follow Information Visualization.",
    ],
    achievements: [
      {
        title:
          "CodePulse: Data Structures & Algorithms Visualization Teaching Platform",
        summary:
          "Pre/post user study (n=56) found a significant rise in learning confidence (p < 0.001)",
        details: [
          "2025 Academic Year Capstone Project, Dept. of CSIE",
          "Advisor: Annette Chen",
          "Applied to the NSTC Undergraduate Research Program",
        ],
      },
      {
        title:
          "Should You Steal with Two Outs and a Runner on First? A Base-Running Decision Guide for CPBL Coaches",
        summary:
          'Proposed a "retention effect" correcting a blind spot in traditional RE24',
        details: [
          "2026 Taiwan Baseball Data Analysis Competition, On-Field Tactical Analysis Group (finalist, 4-person team)",
          "Collected four seasons of CPBL pitch-by-pitch data, extended to KBO and MLB, and used batter decision simulation to analyze stolen-base break-even thresholds",
        ],
      },
    ],
    experienceHighlights: [
      {
        year: "2022",
        text: "National Skills Competition, 7th Place, Golden Hand Award",
      },
      {
        year: "2023 / 05",
        text: "US Study Exchange (Atlanta & San Francisco)",
      },
      { year: "2023~2026", text: "Skills Competition Coach at Alma Mater" },
      {
        year: "2025 / 07~2026 / 12",
        text: "Sun Bird Software, Frontend Development Team, Summer + On-Campus Intern (Scrum / Sprint Review / Design Docs)",
      },
      {
        year: "2025 / 12",
        text: "Educational Big Data Micro-Program, Honorable Mention",
      },
    ],
    interests: [
      { icon: faCode, label: "Coding" },
      { icon: faLightbulb, label: "Creative Coding" },
      { icon: faDumbbell, label: "Fitness" },
      { icon: faBook, label: "Reading" },
      { icon: faBaseball, label: "Fubon" },
      { icon: faBasketball, label: "PLG" },
      { icon: faGamepad, label: "Legend ONE" },
      { icon: faPaw, label: "Werewolf" },
    ],
  },
};

function AchievementItem({
  title,
  summary,
  details,
}: {
  title: string;
  summary: string;
  details: string[];
}) {
  return (
    <div>
      <p className="text-[var(--color-text)]">{title}</p>
      <p className="mt-0.5">{summary}</p>
      <ul className="mt-1.5 flex flex-col gap-1 text-sm">
        {details.map((detail) => (
          <li key={detail} className="flex gap-2">
            <span
              aria-hidden
              className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-current"
            />
            <span>{detail}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function About() {
  const { showToast } = useToast();
  const { t, language } = useTranslation();
  const data = content[language];
  const headingRef = useRef<HTMLHeadingElement>(null);
  // 右欄內容容器：捲到一定比例時，左欄的照片換成 About Me
  const contentRef = useRef<HTMLDivElement>(null);
  useDocumentTitle(
    `${t.nav.about} · Cheng An Hsi`,
    deriveExcerpt(data.researchStatement.join(" "), 150),
  );

  return (
    <>
      <NameParticles
        lines={["Cheng", "An Hsi"]}
        photoSrc="/images/about/profile.jpg"
        headingRef={headingRef}
        contentRef={contentRef}
      />
      <section className="flex flex-col gap-8 lg:relative lg:left-1/2 lg:grid lg:w-screen lg:-translate-x-1/2 lg:grid-cols-[10%_30%_5%_45%_10%]">
        <h1
          ref={headingRef}
          className="flex flex-wrap items-baseline gap-x-4 lg:block lg:sticky lg:top-1/2 lg:col-start-2 lg:-translate-y-1/2 lg:self-start"
        >
          <span className="block text-5xl font-bold leading-none text-[var(--color-text)] sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl 2xl:text-[10rem]">
            About
          </span>
          <span className="block text-5xl font-bold leading-none text-[var(--color-text)] sm:text-6xl md:text-7xl lg:mt-3 lg:text-8xl xl:text-9xl 2xl:text-[10rem]">
            Me
          </span>
        </h1>

        <div
          ref={contentRef}
          className="divide-y divide-[var(--color-border)] lg:col-start-4"
        >
          <Reveal>
            <div id="research-interests" className="pb-6">
              <h2 className="font-semibold text-[var(--color-primary)]">
                {t.about.researchInterests}
              </h2>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {data.researchInterests.map(({ label, slug }) =>
                  slug ? (
                    <Link key={label} to={`/knowledge/${slug}`}>
                      <Chip clickable>{label}</Chip>
                    </Link>
                  ) : (
                    <Chip key={label}>{label}</Chip>
                  ),
                )}
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="py-6">
              <h2 className="font-semibold text-[var(--color-primary)]">
                {t.about.researchStatement}
              </h2>
              <div className="mt-3 flex flex-col gap-3 text-sm leading-relaxed text-[var(--color-text-muted)]">
                {data.researchStatement.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="py-6">
              <h2 className="font-semibold text-[var(--color-primary)]">
                {t.about.skills}
              </h2>
              <div className="mt-3 flex flex-col gap-4">
                {data.skillGroups.map((group) => (
                  <div key={group.label}>
                    <p className="mb-1.5 text-xs font-medium uppercase tracking-wide text-[var(--color-text-muted)]">
                      {group.label === "專業方向"
                        ? t.about.professionalDirection
                        : group.label}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <Chip key={item}>{item}</Chip>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="py-6">
              <h2 className="font-semibold text-[var(--color-primary)]">
                {t.about.education}
              </h2>
              <div className="mt-2 flex flex-col gap-1">
                <p className="text-sm text-[var(--color-text-muted)]">
                  {data.education[0]}
                </p>
                <p className="text-sm text-[var(--color-text-muted)]">
                  {data.education[1]}
                </p>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-sm tabular-nums text-[var(--color-text-muted)]">
                <span>{data.academicSummary.rank}</span>
                <span>{data.academicSummary.percentile}</span>
                <span>GPA {data.academicSummary.gpa}</span>
                <span>{data.academicSummary.deansList}</span>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="py-6">
              <h2 className="font-semibold text-[var(--color-primary)]">
                {t.about.researchOutcomes}
              </h2>
              <div className="mt-2 flex flex-col gap-4 text-sm text-[var(--color-text-muted)]">
                {data.achievements.map((item) => (
                  <AchievementItem
                    key={item.title}
                    title={item.title}
                    summary={item.summary}
                    details={item.details}
                  />
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="py-6">
              <h2 className="font-semibold text-[var(--color-primary)]">
                {t.about.experience}
              </h2>
              <div className="mt-2 grid grid-cols-[auto_1fr] items-baseline gap-x-3 gap-y-1.5 text-sm text-[var(--color-text-muted)]">
                {data.experienceHighlights.map((item) => (
                  <div key={item.text} className="contents">
                    <span className="whitespace-nowrap text-xs text-[var(--color-text-muted)]">
                      {item.year}
                    </span>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
              <TextLink
                to="/experience"
                className="mt-3 inline-block text-sm font-medium"
              >
                {t.about.viewFullExperience}
              </TextLink>
            </div>
          </Reveal>

          <Reveal>
            <div className="py-6">
              <h2 className="font-semibold text-[var(--color-primary)]">
                {t.about.interests}
              </h2>
              <div className="mt-3 grid grid-cols-4 gap-x-2 gap-y-2 text-sm text-[var(--color-text-muted)]">
                {data.interests.map(({ icon, label }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1.5"
                  >
                    <FontAwesomeIcon icon={icon} aria-hidden="true" />
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div id="resume" className="flex flex-col items-start gap-2 pt-6">
              {/* 瀏覽器的下載提示很不起眼（有的只在角落閃一下），點了給個確認 */}
              <a
                href="/resume.pdf"
                download
                onClick={() =>
                  showToast(t.about.resumeDownloadStarted, "success")
                }
              >
                <Button type="button">{t.about.downloadResume}</Button>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
