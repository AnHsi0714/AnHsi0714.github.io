import type { ComponentType } from "react";
import type { Strings } from "../../i18n/strings";
import NameCardPage from "./miniworks/NameCardPage";
import BrandGuidePage from "./miniworks/BrandGuidePage";
import WeatherBoxPage from "./miniworks/WeatherBoxPage";

export interface MiniWorkDefinition {
  slug: string;
  Component: ComponentType;
  label: (t: Strings) => string;
  desc: (t: Strings) => string;
  // 左上角回列表鈕的線條／箭頭色，取自作品頁 scss 裡的配色，按鈕才會融進作品底色
  tint: string;
}

// 每個小作品的骨架（router 用的頁面元件）跟列表卡文案都集中在這裡，之後
// 加新作品只要在這裡多一筆，不用去改 router.tsx —— 跟 gallery/sketches
// 用 slug 對照表的做法一致。
export const miniWorks: MiniWorkDefinition[] = [
  {
    slug: "namecard",
    Component: NameCardPage,
    label: (t) => t.playground.miniWorks.nameCardLabel,
    desc: (t) => t.playground.miniWorks.nameCardDesc,
    tint: "#ffecdb",
  },
  {
    slug: "brand-guide",
    Component: BrandGuidePage,
    label: (t) => t.playground.miniWorks.brandGuideLabel,
    desc: (t) => t.playground.miniWorks.brandGuideDesc,
    // 頂端 header 是淺青綠（#79b4a9），白線看不清楚，改用作品自己的墨綠
    tint: "#095256",
  },
  {
    slug: "weather-box",
    Component: WeatherBoxPage,
    label: (t) => t.playground.miniWorks.weatherBoxLabel,
    desc: (t) => t.playground.miniWorks.weatherBoxDesc,
    tint: "#f3f3f3",
  },
];

export const miniWorkBySlug = (slug: string | undefined) =>
  miniWorks.find((work) => work.slug === slug);
