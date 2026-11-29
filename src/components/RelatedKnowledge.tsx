import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import Chip from "./Chip";
import type { KnowledgeNodeWithSlug } from "../lib/knowledge";

// 底部還有內容沒捲到時才淡出；用 mask 而不是疊一層底色漸層，
// 不用跟著淺色／深色主題換顏色，也不會蓋住 chip 的點擊區
const FADE_MASK = "linear-gradient(to bottom, black calc(100% - 1.5rem), transparent)";
const fadeStyle: CSSProperties = { maskImage: FADE_MASK, WebkitMaskImage: FADE_MASK };

interface RelatedKnowledgeProps {
  title: string;
  nodes: KnowledgeNodeWithSlug[];
}

// 文章／專案詳情頁共用的「相關知識」區塊：知識點一多會把內文擠到很下面，
// 限制高度約三排，其餘捲動查看
export default function RelatedKnowledge({ title, nodes }: RelatedKnowledgeProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollDown, setCanScrollDown] = useState(false);

  const update = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    // 留 1px 容差，避免縮放造成的小數誤差讓捲到底後漸層還留著
    setCanScrollDown(el.scrollHeight - el.scrollTop - el.clientHeight > 1);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [update, nodes]);

  if (nodes.length === 0) return null;

  return (
    <div className="mt-6">
      <h2 className="text-lg font-semibold">{title}</h2>
      {/* 外加 1 單位內距，避免 chip 的 focus 外框被 overflow 裁掉 */}
      <div
        ref={scrollRef}
        onScroll={update}
        style={canScrollDown ? fadeStyle : undefined}
        className="-mx-1 mt-1 flex max-h-32 flex-wrap gap-2 overflow-y-auto p-1"
      >
        {nodes.map((node) => (
          <Link key={node.slug} to={`/knowledge/${node.slug}`}>
            <Chip clickable>{node.term}</Chip>
          </Link>
        ))}
      </div>
    </div>
  );
}
