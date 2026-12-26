import type { ReactNode } from "react";
import { useTranslation } from "../i18n/useTranslation";
import Tooltip from "./Tooltip";

interface CategoryTooltipProps {
  category: string;
  /** 有子領域時接在全名後面，例如「管理與行銷 · 行銷」 */
  subcategory?: string;
  children: ReactNode;
}

// 知識點分類是縮寫（FLT、EVAL…），hover 時顯示全名；沒登記全名的分類就不包 Tooltip
export default function CategoryTooltip({ category, subcategory, children }: CategoryTooltipProps) {
  const { t } = useTranslation();
  const name = t.knowledge.categoryNames[category];
  if (!name) return <>{children}</>;
  const subName = subcategory ? t.knowledge.subcategoryNames[subcategory] : undefined;
  return (
    <Tooltip content={subName ? `${name} · ${subName}` : name} underline={false}>
      {children}
    </Tooltip>
  );
}
