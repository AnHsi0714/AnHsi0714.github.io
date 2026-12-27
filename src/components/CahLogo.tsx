import type { ComponentPropsWithoutRef } from "react";

// 座標用 32×32 的格子，viewBox 只框住字母本身（含線寬一半的圓頭）。favicon 用同一組路徑，但整組往左移 2.05 置中、再縮小到 0.78 倍放進邊框裡，改這裡的形狀要一起改 public/favicon.svg
export const CAH_VIEWBOX = "3.8 6.7 28.6 18.6";
// 1.8 在 NavBar 的 22px 小圖上太細，看不清楚
export const CAH_STROKE_WIDTH = 2.4;

// C 的下端不收筆，順著它收尾的切線（約偏右 29.4°）直接長成 A 的左腳，往同一個方向繼續彎到頂點，
// 看起來是同一筆；所以 A 的左腳沒有落到底線。A 的右腳往右斜約 10.6°，兼當 H 的左柱。
// 開場動畫（SiteIntro）照這個順序畫：C 接 A 是第一筆，橫線是第二筆，H 的右柱從橫線往上下長出來。
// C 和 A 必須留在同一段子路徑，不能用 M 提筆：虛線描繪會在每段子路徑重新起算，有 M 的話會同時開始畫
export const CAH_STROKES = {
  ca: "M12.79 10.34 A4.5 8 0 1 0 12.79 21.66 C15.24 17.31 18.7 11.71 20.2 8 L23.2 24",
  bar: "M15.47 17 H31",
  stem: ["M31 17 V8", "M31 17 V24"],
} as const;

// 首頁英文名展開時用的單一字母，線條風格跟 logo 一樣，但當一般文字用，所以改成正體：
// C 的弧比 logo 飽滿；A 兩腳左右對稱（各偏 18°）、都落到底線；H 的兩柱垂直。
// C 和 A 是疊在一起，不是一筆接下去：A 的左腳剛好穿過 C 的終點 (14.1, 21.66)，
// 腳底比 A 自己的範圍再往左一點，收合時伸進 C 的範圍裡。
// 每個字母有自己的 viewBox 範圍（x0～x1），超出範圍的筆畫（A 的左腳底、圓頭線端）靠 overflow 畫出來
export const CAH_GLYPHS = [
  { x0: 4.2, x1: 14.1, d: "M14.1 10.34 A5.8 8 0 1 0 14.1 21.66" },
  { x0: 14.1, x1: 24.54, d: "M13.34 24 L18.54 8 L23.74 24 M15.62 17 H21.46" },
  { x0: 24.54, x1: 37.54, d: "M26.74 8 V24 M26.74 17 H35.74 M35.74 8 V24" },
] as const;

const STATIC_PATH = [CAH_STROKES.ca, CAH_STROKES.bar, "M31 8 V24"].join(" ");

export default function CahLogo(props: ComponentPropsWithoutRef<"svg">) {
  return (
    <svg
      viewBox={CAH_VIEWBOX}
      fill="none"
      stroke="currentColor"
      strokeWidth={CAH_STROKE_WIDTH}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d={STATIC_PATH} />
    </svg>
  );
}
