import { useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import CahLogo from "./CahLogo";
import LanguageToggle from "./LanguageToggle";
import { useTranslation } from "../i18n/useTranslation";

export default function NavBar() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const navRef = useRef<HTMLElement>(null);

  // NavBar 用 flex-wrap，實際高度會隨語言、視窗寬度換行而變（手機甚至會
  // 疊到 3 行）。曝露成 CSS 變數，讓需要「扣掉 NavBar 淨空」的頁面（例如
  // 畫廊展場的滿版房間）能用 calc() 動態算，不用自己猜一個容易過時的數字。
  useEffect(() => {
    const el = navRef.current;
    if (!el) return;
    const setHeight = () => {
      document.documentElement.style.setProperty(
        "--nav-h",
        `${el.offsetHeight}px`,
      );
    };
    setHeight();
    const observer = new ResizeObserver(setHeight);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const links = [
    { to: "/about", label: t.nav.about },
    { to: "/experience", label: t.nav.experience },
    { to: "/projects", label: t.nav.projects },
    { to: "/articles", label: t.nav.articles },
    // 畫廊、夢想、元件預覽是從 Playground 進去的，但網址不在 /playground 底下，要另外列出來才會標成目前所在
    { to: "/playground", label: t.nav.playground, alsoActiveOn: ["/gallery", "/dreams", "/dev/components"] },
  ];

  const isUnder = (path: string) => pathname === path || pathname.startsWith(`${path}/`);

  return (
    <nav
      ref={navRef}
      // 固定 view-transition-name：換頁淡入淡出時導覽列留在原地，只有內容在轉場（見 index.css）
      style={{ viewTransitionName: "site-nav" }}
      // ThemeToggle 的圓形展開要找到這一層，換算導覽列快照內的圓心座標
      data-site-nav
      className="sticky top-0 z-50 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3"
    >
      {/* 名字改在首頁標題由 logo 展開，這裡只留 logo 當回首頁的連結 */}
      <NavLink to="/" end viewTransition aria-label="Cheng An Hsi" className="inline-flex items-center">
        {/* data-nav-logo：開場動畫（SiteIntro）飛過來的落點，動畫期間由 index.css 先隱藏、但保留位置 */}
        <CahLogo data-nav-logo className="h-[22px] w-auto shrink-0 text-[var(--color-primary)]" />
      </NavLink>
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          viewTransition
          className={({ isActive }) =>
            // 白天模式下粗體深色跟一般灰字差異太小，另外加主色底線
            isActive || (link.alsoActiveOn?.some(isUnder) ?? false)
              ? "font-semibold text-[var(--color-text)] underline decoration-[var(--color-primary)] decoration-2 underline-offset-8"
              : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
          }
        >
          {link.label}
        </NavLink>
      ))}
      <NavLink
        to="/about#resume"
        viewTransition
        className="rounded-md border border-[var(--color-border)] px-2.5 py-1 text-sm font-medium text-[var(--color-text-muted)] hover:border-[var(--color-text-muted)] hover:text-[var(--color-text)]"
      >
        {t.nav.cv}
      </NavLink>
      <div className="ml-auto flex items-center gap-4">
        <LanguageToggle />
        <ThemeToggle />
      </div>
    </nav>
  );
}
