import { useEffect, useState } from "react";
import { useMediaQuery } from "../hooks/useMediaQuery";
import styles from "./RotatingWord.module.scss";

interface RotatingWordProps {
  words: string[];
  /** 緊接在詞後面的文字（如「專案。」），放進同一格裡跟著詞走，見 module.scss 的 .slot */
  after?: string;
  /** 整個詞打完後停留多久（ms） */
  hold?: number;
}

type Phase = "typing" | "holding" | "deleting";

const TYPE_MS = 90;
const DELETE_MS = 45;
// 刪完到開始打下一個詞之間的空檔
const GAP_MS = 300;

// 句子裡會定時替換的那一個詞。前文由呼叫端自己寫，後文用 after 傳進來，例如
// 「做過、正在做的<RotatingWord after="專案。" />」。逐字打出 → 停住 → 逐字刪掉 → 換下一個。
// 滑鼠停在詞上時直接補完整個詞並暫停，讓人來得及看；
// 偏好減少動態的使用者不輪播，改成把所有詞用「/」串起來一次列出。
export default function RotatingWord({
  words,
  after = "",
  hold = 2200,
}: RotatingWordProps) {
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [index, setIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [phase, setPhase] = useState<Phase>("typing");
  const [paused, setPaused] = useState(false);

  const current = words.length > 0 ? words[index % words.length] : undefined;
  // 用 Array.from 切字，emoji 之類的多碼元字元才不會被切壞
  const chars = current ? Array.from(current) : [];

  useEffect(() => {
    if (reducedMotion || paused || words.length === 0) return;
    let delay: number;
    let step: () => void;
    if (phase === "typing") {
      if (charCount >= chars.length) {
        delay = 0;
        step = () => setPhase("holding");
      } else {
        delay = TYPE_MS;
        step = () => setCharCount((n) => n + 1);
      }
    } else if (phase === "holding") {
      if (words.length < 2) return;
      delay = hold;
      step = () => setPhase("deleting");
    } else if (charCount > 0) {
      delay = DELETE_MS;
      step = () => setCharCount((n) => n - 1);
    } else {
      delay = GAP_MS;
      step = () => {
        setIndex((i) => (i + 1) % words.length);
        setPhase("typing");
      };
    }
    const id = window.setTimeout(step, delay);
    return () => window.clearTimeout(id);
  }, [reducedMotion, paused, phase, charCount, chars.length, words.length, hold]);

  if (!current) return null;

  if (reducedMotion) {
    return (
      <span>
        {words.map((word, i) => (
          <span key={word}>
            {i > 0 && " / "}
            <span className={styles.plain}>{word}</span>
          </span>
        ))}
        {after}
      </span>
    );
  }

  const pause = () => {
    setPaused(true);
    setCharCount(chars.length);
    setPhase("holding");
  };
  const resume = () => setPaused(false);

  return (
    <span
      className={styles.slot}
      onMouseEnter={pause}
      onMouseLeave={resume}
    >
      {words.map((word) => (
        <span key={word} aria-hidden="true" className={styles.ghost}>
          <span className={styles.word}>
            <span data-label={word} />
            <span className={styles.caret} />
          </span>
          {after && <span data-label={after} />}
        </span>
      ))}
      <span>
        <span className={styles.word}>
          <span className={styles.plain}>
            {/* 畫面上打到一半的字放在偽元素（data-label → ::before），選不到也複製不到；
                真正的 DOM 文字只有 sr-only 這份完整的詞，複製和螢幕閱讀器都只拿到它一次 */}
            <span aria-hidden="true" data-label={chars.slice(0, charCount).join("")} />
            <span className="sr-only">{current}</span>
          </span>
          <span
            aria-hidden="true"
            className={`${styles.caret} ${phase === "holding" ? styles.blink : ""}`}
          />
        </span>
        {after}
      </span>
    </span>
  );
}

