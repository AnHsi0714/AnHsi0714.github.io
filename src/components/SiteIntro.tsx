import { useCallback, useEffect, useRef, useState } from "react";
import { CAH_STROKES, CAH_STROKE_WIDTH, CAH_VIEWBOX } from "./CahLogo";
import styles from "./SiteIntro.module.scss";

// 要不要播是 index.html 的 inline script 在 React 載入前決定的（標上 html[data-intro="pending"]），
// 這裡只照那個標記走；key 名稱要跟那段 script 一致
const PLAYED_KEY = "intro-played";
// 跟 SiteIntro.module.scss 的時間對應：最後一筆 1.85s 畫完，停 0.25s 再飛到 NavBar
const DRAW_MS = 2100;
const FLY_MS = 700;

type Phase = "off" | "draw" | "fly";

function markPlayed() {
  try {
    sessionStorage.setItem(PLAYED_KEY, "1");
  } catch (error) {
    // 無痕模式等情況存不了，只是下次換頁不會重播的保證沒了，不影響這次動畫收尾
    console.error("SiteIntro: 無法記錄開場動畫已播放", error);
  }
  delete document.documentElement.dataset.intro;
}

export default function SiteIntro() {
  const [phase, setPhase] = useState<Phase>(() =>
    document.documentElement.dataset.intro === "pending" ? "draw" : "off",
  );
  const [flyTransform, setFlyTransform] = useState<string>();
  const markRef = useRef<SVGSVGElement>(null);

  const finish = useCallback(() => {
    markPlayed();
    setPhase("off");
  }, []);

  // 畫完後把中間的大 logo 縮放、平移到 NavBar 那顆 logo 的位置（兩邊 viewBox 相同，線寬也會剛好對上）
  useEffect(() => {
    if (phase !== "draw") return;
    const timer = window.setTimeout(() => {
      const mark = markRef.current;
      const target = document.querySelector("[data-nav-logo]");
      if (mark && target) {
        const from = mark.getBoundingClientRect();
        const to = target.getBoundingClientRect();
        const dx = to.left + to.width / 2 - (from.left + from.width / 2);
        const dy = to.top + to.height / 2 - (from.top + from.height / 2);
        setFlyTransform(`translate(${dx}px, ${dy}px) scale(${to.width / from.width})`);
      }
      // 換成 "flying"：index.css 拿掉蓋住頁面的底色，但 NavBar 的 logo 要等這顆飛到才出現
      document.documentElement.dataset.intro = "flying";
      setPhase("fly");
    }, DRAW_MS);
    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== "fly") return;
    const timer = window.setTimeout(finish, FLY_MS);
    return () => window.clearTimeout(timer);
  }, [phase, finish]);

  // 按任意鍵直接跳過（點一下跳過由遮罩的 onPointerDown 處理）
  useEffect(() => {
    if (phase === "off") return;
    window.addEventListener("keydown", finish);
    return () => window.removeEventListener("keydown", finish);
  }, [phase, finish]);

  if (phase === "off") return null;

  return (
    <div
      className={`${styles.overlay} ${phase === "fly" ? styles.overlayFlying : ""}`}
      aria-hidden="true"
      onPointerDown={finish}
    >
      <div className={`${styles.backdrop} ${phase === "fly" ? styles.backdropFading : ""}`} />
      <svg
        ref={markRef}
        className={styles.mark}
        style={flyTransform ? { transform: flyTransform } : undefined}
        viewBox={CAH_VIEWBOX}
        fill="none"
        stroke="currentColor"
        strokeWidth={CAH_STROKE_WIDTH}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path className={`${styles.stroke} ${styles.ca}`} pathLength={1} d={CAH_STROKES.ca} />
        <path className={`${styles.stroke} ${styles.bar}`} pathLength={1} d={CAH_STROKES.bar} />
        {CAH_STROKES.stem.map((d) => (
          <path key={d} className={`${styles.stroke} ${styles.stem}`} pathLength={1} d={d} />
        ))}
      </svg>
    </div>
  );
}
