import CategoryTooltip from "../../components/CategoryTooltip";
import Chip, { type ChipSize } from "../../components/Chip";
import type { KnowledgeNode } from "../../types/content";

interface KnowledgeCategoryChipsProps {
  node: Pick<KnowledgeNode, "category" | "subcategory" | "alsoIn">;
  size?: ChipSize;
  className?: string;
}

// 主分類實線，alsoIn 的分類用虛線框，看得出哪個才是節點本身的歸屬
export default function KnowledgeCategoryChips({ node, size, className }: KnowledgeCategoryChipsProps) {
  return (
    <div className={`flex flex-wrap justify-end gap-1 ${className ?? ""}`}>
      <CategoryTooltip category={node.category} subcategory={node.subcategory}>
        <Chip size={size}>{node.category}</Chip>
      </CategoryTooltip>
      {node.alsoIn?.map((cat) => (
        <CategoryTooltip key={cat} category={cat}>
          <Chip size={size} style={{ borderStyle: "dashed" }}>
            {cat}
          </Chip>
        </CategoryTooltip>
      ))}
    </div>
  );
}
