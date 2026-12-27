import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPalette, faPuzzlePiece, faShapes, faStar } from "@fortawesome/free-solid-svg-icons";
import Card from "../../components/Card";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { useTranslation } from "../../i18n/useTranslation";

export default function Playground() {
  const { t } = useTranslation();
  useDocumentTitle(`${t.playground.title} · Cheng An Hsi`, t.playground.subtitle);

  const links = [
    { to: "/gallery", icon: faPalette, label: t.nav.gallery, desc: t.playground.galleryDesc },
    { to: "/dreams", icon: faStar, label: t.nav.dreams, desc: t.playground.dreamsDesc },
    {
      to: "/dev/components",
      icon: faShapes,
      label: t.nav.devComponents,
      desc: t.playground.devComponentsDesc,
    },
    {
      to: "/playground/mini-works",
      icon: faPuzzlePiece,
      label: t.playground.miniWorksLabel,
      desc: t.playground.miniWorksDesc,
    },
  ];

  return (
    <section>
      <h1 className="text-2xl font-bold">{t.playground.title}</h1>
      <p className="mt-2 text-[var(--color-text-muted)]">
        {t.playground.subtitle}
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {links.map((link) => (
          <Link key={link.to} to={link.to} className="block h-full">
            <Card hoverable className="h-full">
              <div className="flex flex-col items-center py-2 text-center">
                {/* Font Awesome 只有實心圖示，改成主色描邊、內部透明；viewBox 約 512 單位寬，描邊寬度要用這個尺度算 */}
                <FontAwesomeIcon
                  icon={link.icon}
                  className="text-3xl [&_path]:fill-transparent [&_path]:stroke-[var(--color-primary)] [&_path]:[stroke-width:28] [&_path]:[stroke-linejoin:round]"
                  aria-hidden="true"
                />
                <p className="mt-3 font-semibold">{link.label}</p>
                <p className="mt-1 text-sm text-[var(--color-text-muted)]">{link.desc}</p>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
