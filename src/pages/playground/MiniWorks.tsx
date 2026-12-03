import { Link } from "react-router-dom";
import Card from "../../components/Card";
import TableOfContents from "../../components/TableOfContents";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { useTranslation } from "../../i18n/useTranslation";
import { miniWorks } from "./miniWorksRegistry";

export default function MiniWorks() {
  const { t } = useTranslation();
  useDocumentTitle(`${t.playground.miniWorks.title} · Cheng An Hsi`, t.playground.miniWorks.subtitle);

  const links = miniWorks.map((work) => ({
    to: `/playground/mini-works/${work.slug}`,
    label: work.label(t),
    desc: work.desc(t),
  }));

  return (
    <section>
      <TableOfContents
        title=""
        sections={[]}
        backLink={{ to: "/playground", label: t.playground.miniWorks.backToPlayground }}
      />

      <h1 className="text-2xl font-bold">{t.playground.miniWorks.title}</h1>
      <p className="mt-2 text-[var(--color-text-muted)]">
        {t.playground.miniWorks.subtitle}
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {links.map((link) => (
          <Link key={link.to} to={link.to}>
            <Card hoverable>
              <p className="font-semibold">{link.label}</p>
              <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                {link.desc}
              </p>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
