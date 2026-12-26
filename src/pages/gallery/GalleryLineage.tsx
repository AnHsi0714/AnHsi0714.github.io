import { useEffect, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import type { Artwork } from "../../types/content";
import { buildLineage, type LineageFamily } from "../../lib/artworkRelations";
import { useTranslation } from "../../i18n/useTranslation";
import { toThumbSrc } from "./thumb";
import styles from "./GalleryLineage.module.scss";

// 節點座標用固定尺寸換算，連線才能精準接在卡片上下緣；
// 卡片尺寸寫在 SCSS 的 --card-w／--card-h，這裡的數字要跟著一致。
const COL_W = 176;
const ROW_H = 200;
const CARD_W = 148;
const CARD_H = 150;

const nodeLeft = (column: number) => column * COL_W + (COL_W - CARD_W) / 2;
const nodeTop = (depth: number) => depth * ROW_H;

function Family({ family, focusSlug }: { family: LineageFamily; focusSlug: string }) {
  const position = new Map(
    family.nodes.map((node) => [
      node.artwork.slug,
      { x: nodeLeft(node.column) + CARD_W / 2, y: nodeTop(node.depth) },
    ]),
  );
  const width = family.columns * COL_W;
  const height = (family.depths - 1) * ROW_H + CARD_H;

  return (
    <div className={styles.family} style={{ width, height }}>
      <svg className={styles.edges} width={width} height={height} aria-hidden="true">
        {family.edges.map((edge) => {
          const from = position.get(edge.from);
          const to = position.get(edge.to);
          if (!from || !to) return null;
          const startY = from.y + CARD_H;
          // 主幹畫成直角折線（像族譜），其餘關係畫成曲線疊在上面，看得出不是主幹
          const d = edge.primary
            ? `M ${from.x} ${startY} V ${(startY + to.y) / 2} H ${to.x} V ${to.y}`
            : `M ${from.x} ${startY} C ${from.x} ${startY + 60}, ${to.x} ${to.y - 60}, ${to.x} ${to.y}`;
          return (
            <path
              key={`${edge.from}-${edge.to}`}
              d={d}
              className={edge.type === "fork" ? styles.fork : styles.concept}
            />
          );
        })}
      </svg>
      {family.nodes.map(({ artwork, column, depth }) => (
        <Link
          key={artwork.slug}
          to={`/gallery/${artwork.slug}`}
          className={`${styles.card} ${artwork.slug === focusSlug ? styles.current : ""}`}
          aria-current={artwork.slug === focusSlug ? "page" : undefined}
          style={{ left: nodeLeft(column), top: nodeTop(depth) }}
        >
          <img
            src={toThumbSrc(artwork.images[0])}
            alt=""
            loading="lazy"
            decoding="async"
          />
          <span className={styles.title}>{artwork.title}</span>
          <span className={styles.date}>{artwork.date}</span>
        </Link>
      ))}
    </div>
  );
}

// 只畫 focusSlug 所在的那個家族：從某件作品點進來，看的是它自己的來龍去脈
export default function GalleryLineage({
  artworks,
  focusSlug,
}: {
  artworks: Artwork[];
  focusSlug: string;
}) {
  const { t } = useTranslation();
  const family = useMemo(
    () =>
      buildLineage(artworks).find((f) =>
        f.nodes.some((node) => node.artwork.slug === focusSlug),
      ),
    [artworks, focusSlug],
  );

  // 家族很長時，點進來的那件可能在畫面外；進場時把它捲到可視範圍中間
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    containerRef.current
      ?.querySelector("[aria-current]")
      ?.scrollIntoView({ block: "center", inline: "center" });
  }, [focusSlug]);

  return (
    <div ref={containerRef} className={styles.lineage}>
      <div className={styles.legend} aria-hidden="true">
        <span>
          <svg width="28" height="8">
            <line x1="0" y1="4" x2="28" y2="4" className={styles.fork} />
          </svg>
          {t.gallery.lineage.fork}
        </span>
        <span>
          <svg width="28" height="8">
            <line x1="0" y1="4" x2="28" y2="4" className={styles.concept} />
          </svg>
          {t.gallery.lineage.concept}
        </span>
      </div>
      {family && (
        <div className={styles.families}>
          <Family family={family} focusSlug={focusSlug} />
        </div>
      )}
    </div>
  );
}
