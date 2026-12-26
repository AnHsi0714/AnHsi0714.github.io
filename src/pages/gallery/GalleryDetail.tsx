import { useEffect, useRef, type CSSProperties } from "react";
import { Link, useParams } from "react-router-dom";
import type p5 from "p5";
import artworksDataZh from "../../../content/artworks.json";
import artworksDataEn from "../../../content/artworks.en.json";
import type { Artwork } from "../../types/content";
import sketches from "./sketches";
import TextLink from "../../components/TextLink";
import styles from "./GalleryDetail.module.scss";
import { useLocalized } from "../../lib/localized";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { useTranslation } from "../../i18n/useTranslation";
import { linksOf } from "../../lib/artworkRelations";
import { listReturnPath } from "../../lib/listReturn";

export default function GalleryDetail() {
  const { slug } = useParams();
  const { t, language } = useTranslation();
  const artworks = useLocalized(artworksDataZh, artworksDataEn) as Artwork[];
  const artwork = artworks.find((a) => a.slug === slug);
  useDocumentTitle(
    artwork ? `${artwork.title} · Cheng An Hsi` : `${t.gallery.title} · Cheng An Hsi`,
    artwork?.description,
    { image: artwork?.images[0] },
  );
  const sketchEntry = slug ? sketches[slug] : undefined;
  const links = slug ? linksOf(slug) : undefined;
  const titleOf = (target: string) =>
    artworks.find((a) => a.slug === target)?.title ?? target;
  const linkGroups = links
    ? [
        { label: t.gallery.lineage.forkedFrom, slugs: links.forkedFrom },
        { label: t.gallery.lineage.forks, slugs: links.forks },
        { label: t.gallery.lineage.concepts, slugs: links.concepts },
      ].filter((group) => group.slugs.length > 0)
    : [];
  const canvasHostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = canvasHostRef.current;
    if (!sketchEntry || !host) return;

    let instance: p5 | undefined;
    let cancelled = false;

    import("p5").then(({ default: P5 }) => {
      if (cancelled || !host) return;
      const width = host.clientWidth;
      const height = width / sketchEntry.aspect;
      instance = new P5(sketchEntry.factory(width, height), host);
    });

    return () => {
      cancelled = true;
      instance?.remove();
    };
  }, [sketchEntry]);

  // 帶上離開展牆時的篩選再加 lineage，從脈絡圖按「回展牆」才會回到原本篩選過的展牆
  const lineageHref = (slug: string) => {
    const params = new URLSearchParams(listReturnPath("/gallery").split("?")[1] ?? "");
    params.set("lineage", slug);
    return `/gallery?${params}`;
  };

  if (!artwork) {
    return (
      <section className={styles.stage}>
        <Link to={listReturnPath("/gallery")} className={styles.back}>
          {t.gallery.back}
        </Link>
        <p className={styles.notFound}>{t.gallery.notFound}</p>
      </section>
    );
  }

  return (
    <section className={styles.stage}>
      <Link
        to={listReturnPath("/gallery")}
        state={{ focusSlug: artwork.slug }}
        className={styles.back}
      >
        {t.gallery.back}
      </Link>
      <div className={styles.spotlight}>
        {sketchEntry ? (
          <div
            ref={canvasHostRef}
            className={styles.canvasHost}
            style={
              { "--sketch-aspect": sketchEntry.aspect } as CSSProperties
            }
          />
        ) : (
          <img
            src={artwork.images[0]}
            alt={artwork.title}
            decoding="async"
            className={styles.image}
          />
        )}
      </div>
      <div className={styles.caption}>
        <h1>{artwork.title}</h1>
        <p>{artwork.date}</p>
        {sketchEntry && (
          <p className={styles.hint}>
            {[
              ...(sketchEntry.animated ? [t.gallery.livingHint] : []),
              ...sketchEntry.interactions.map((i) => t.gallery.hints[i]),
              t.gallery.saveHint((sketchEntry.saveKey ?? "S").toUpperCase()),
            ].join(language === "en" ? "; " : "，")}
            {language === "en" ? "." : "。"}
          </p>
        )}
        {artwork.openProcessingUrl && (
          <TextLink
            href={artwork.openProcessingUrl}
            className={styles.openProcessing}
          >
            {t.gallery.viewOnOpenProcessing}
          </TextLink>
        )}
        {linkGroups.length > 0 && (
          <>
            <dl className={styles.relations}>
              {linkGroups.map((group) => (
                <div key={group.label}>
                  <dt>
                    {group.label}
                    {language === "en" ? ":" : "："}
                  </dt>
                  <dd>
                    {group.slugs.map((target, index) => (
                      <span key={target}>
                        {index > 0 && (language === "en" ? ", " : "、")}
                        <Link to={`/gallery/${target}`}>{titleOf(target)}</Link>
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
            <Link to={lineageHref(artwork.slug)} className={styles.lineageLink}>
              {t.gallery.lineage.open}
            </Link>
          </>
        )}
      </div>
    </section>
  );
}
