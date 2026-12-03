import type { MouseEvent } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "../hooks/useTheme";

// FontAwesome free-solid 裡唯一的太陽圖示（faSun）在這個尺寸下光芒太密，
// 看起來像齒輪，改用線條版自畫 SVG（圓+8道短射線），跟月亮用同一種畫法保持風格一致。
function SunIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

const REVEAL_DURATION_MS = 500;

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  // 新主題以按鈕為圓心、用圓形 clip-path 擴散蓋滿整頁（circular reveal）。
  // 動畫是 JS（Web Animations）跑的，index.css 的 reduced-motion 規則只管得到 CSS 動畫，
  // 所以 reduced-motion 和不支援 View Transition 的瀏覽器都在這裡直接切換。
  const switchTheme = (event: MouseEvent<HTMLButtonElement>) => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (typeof document.startViewTransition !== "function" || reduceMotion) {
      toggleTheme();
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    // 圓心到最遠的畫面角落，圓才會完整蓋滿
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    // data-view-transition 讓 index.css 關掉預設的交叉淡化，轉場結束後移除，
    // 免得影響之後的換頁轉場（同 LanguageToggle）
    const root = document.documentElement;
    root.dataset.viewTransition = "theme";
    const transition = document.startViewTransition(() => flushSync(toggleTheme));

    transition.ready.then(() => {
      const options = { duration: REVEAL_DURATION_MS, easing: "ease-in-out" };
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { ...options, pseudoElement: "::view-transition-new(root)" },
      );
      // 導覽列有自己的 view-transition-name（site-nav），是獨立的一層快照，
      // 要讓它跟著同一個圓一起擴散，不然導覽列會等動畫結束才突然變色。
      // 它的 clip-path 座標以自己的左上角為原點，所以圓心要扣掉導覽列的位置。
      const nav = document.querySelector<HTMLElement>("[data-site-nav]");
      const navRect = nav?.getBoundingClientRect();
      if (navRect) {
        const nx = x - navRect.left;
        const ny = y - navRect.top;
        root.animate(
          { clipPath: [`circle(0px at ${nx}px ${ny}px)`, `circle(${radius}px at ${nx}px ${ny}px)`] },
          { ...options, pseudoElement: "::view-transition-new(site-nav)" },
        );
      }
    });
    transition.finished.finally(() => {
      delete root.dataset.viewTransition;
    });
  };

  return (
    <button
      type="button"
      onClick={switchTheme}
      aria-label={isDark ? "切換成淺色模式" : "切換成深色模式"}
      className="relative inline-flex h-7 w-14 shrink-0 items-center rounded-full border transition-colors"
      style={{
        borderColor: "var(--color-border)",
        backgroundColor: "var(--color-border)",
      }}
    >
      <span
        aria-hidden="true"
        data-theme-knob
        className="absolute left-0.5 flex h-6 w-6 items-center justify-center rounded-full text-xs leading-none transition-transform duration-300 ease-in-out"
        style={{
          backgroundColor: "var(--color-primary)",
          color: "var(--color-primary-text)",
          transform: isDark ? "translateX(1.75rem)" : "translateX(0)",
        }}
      >
        {isDark ? <MoonIcon /> : <SunIcon />}
      </span>
    </button>
  );
}
