import nameCardDataZh from "../../../../content/namecard.json";
import nameCardDataEn from "../../../../content/namecard.en.json";
import type { NameCardContent } from "../../../types/content";
import NameCard from "../../../components/NameCard";
import { useLocalized } from "../../../lib/localized";
import styles from "./NameCardPage.module.scss";

export default function NameCardPage() {
  const data = useLocalized(nameCardDataZh, nameCardDataEn) as NameCardContent;

  return (
    <div className={styles.page}>
      <NameCard />
      <p className={styles.caption}>{data.caption}</p>
    </div>
  );
}
