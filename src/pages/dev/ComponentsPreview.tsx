import { useEffect, useState } from "react";
import Button from "../../components/Button";
import Card from "../../components/Card";
import ExpandableCard from "../../components/ExpandableCard";
import Badge from "../../components/Badge";
import CategoryTooltip from "../../components/CategoryTooltip";
import Chip from "../../components/Chip";
import Input from "../../components/Input";
import Alert from "../../components/Alert";
import Loading from "../../components/Loading";
import EmptyState from "../../components/EmptyState";
import Modal from "../../components/Modal";
import ProgressBar from "../../components/ProgressBar";
import TableOfContents from "../../components/TableOfContents";
import TextLink from "../../components/TextLink";
import Tooltip from "../../components/Tooltip";
import knowledgeData from "../../../content/knowledge.json";
import type { KnowledgeNode } from "../../types/content";
import { useToast } from "../../context/ToastContext";
import { useShake } from "../../hooks/useShake";
import { useTranslation } from "../../i18n/useTranslation";

const knowledgeMap = knowledgeData as Record<string, KnowledgeNode>;

const SECTIONS = [
  { id: "button", label: "Button" },
  { id: "card", label: "Card" },
  { id: "badge", label: "Badge" },
  { id: "chip", label: "Chip" },
  { id: "input", label: "Input" },
  { id: "shake", label: "useShake" },
  { id: "alert", label: "Alert" },
  { id: "toast", label: "Toast" },
  { id: "loading", label: "Loading" },
  { id: "progress-bar", label: "ProgressBar" },
  { id: "text-link", label: "TextLink" },
  { id: "modal", label: "Modal" },
  { id: "tooltip", label: "Tooltip" },
  { id: "empty-state", label: "EmptyState" },
];

function LoadingProgressDemo() {
  const [progress, setProgress] = useState(0);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    if (complete) {
      const resetTimer = setTimeout(() => {
        setComplete(false);
        setProgress(0);
      }, 1000);
      return () => clearTimeout(resetTimer);
    }

    const tickTimer = setInterval(() => {
      setProgress((current) => {
        if (current >= 100) {
          setComplete(true);
          return current;
        }
        return current + 4;
      });
    }, 80);
    return () => clearInterval(tickTimer);
  }, [complete]);

  return (
    <Loading
      size="md"
      label="載入中…"
      progress={progress}
      complete={complete}
    />
  );
}

function ModalDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>開啟 Modal</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        ariaLabel="範例彈窗"
        backdropClassName="bg-black/60 p-6"
        panelClassName="w-full max-w-sm rounded-lg bg-[var(--color-bg)] p-6 shadow-lg"
      >
        <p className="font-semibold">範例彈窗標題</p>
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">
          點背景或按 Esc 即可關閉。ExpandableCard 跟 Friends
          的作品詳情遮罩都是共用這個元件做的，各自用 backdropClassName／
          panelClassName 套自己的樣式。
        </p>
        <Button className="mt-4" onClick={() => setOpen(false)}>
          關閉
        </Button>
      </Modal>
    </>
  );
}

function ShakeDemo() {
  const { ref, shake } = useShake();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const submit = () => {
    if (code === "1234") {
      setError("");
      return;
    }
    setError("邀請碼無效或已使用");
    shake();
  };

  return (
    <div className="mt-3 flex max-w-sm flex-col gap-3">
      <div ref={ref}>
        <Input
          label="邀請碼"
          floatingLabel
          value={code}
          onChange={(event) => setCode(event.target.value)}
          error={error || undefined}
        />
      </div>
      <Button className="self-start" onClick={submit}>
        送出（輸入 1234 以外都會晃）
      </Button>
    </div>
  );
}

function ToastDemo() {
  const { showToast } = useToast();

  return (
    <div className="mt-3 flex flex-wrap gap-3">
      <Button variant="secondary" onClick={() => showToast("這是一則提示訊息")}>
        info
      </Button>
      <Button
        variant="secondary"
        onClick={() => showToast("已開始下載履歷", "success")}
      >
        success
      </Button>
      <Button
        variant="secondary"
        onClick={() => showToast("下載失敗，請稍後再試", "error")}
      >
        error
      </Button>
    </div>
  );
}

export default function ComponentsPreview() {
  const { t } = useTranslation();
  const [chipSelectedDemo, setChipSelectedDemo] = useState<string[]>(["all"]);
  const toggleChipDemo = (key: string) => {
    setChipSelectedDemo((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key],
    );
  };

  return (
    <div className="flex flex-col gap-10">
      <TableOfContents
        title="元件目錄"
        sections={SECTIONS.map(({ id, label }) => ({
          id,
          text: label,
          level: 2 as const,
        }))}
        backLink={{
          to: "/playground",
          label: t.playground.miniWorks.backToPlayground,
        }}
      />
      <section id="button" className="scroll-mt-20">
        <h2 className="text-xl font-bold">Button</h2>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="primary" disabled>
            Disabled
          </Button>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
      </section>

      <section id="card" className="scroll-mt-20">
        <h2 className="text-xl font-bold">Card</h2>
        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Card>一般卡片內容</Card>
          <Card hoverable>滑過會浮起的卡片（無圖，可點擊至其他頁面用）</Card>
          <Card hoverable>
            <div className="flex aspect-video w-full items-center justify-center bg-[var(--color-surface)] text-sm text-[var(--color-text-muted)]">
              圖片預覽
            </div>
            <div className="mt-3 flex items-center justify-between gap-2">
              <p className="font-semibold">範例專案名稱</p>
              <Badge variant="doing" className="shrink-0">
                進行中
              </Badge>
            </div>
            <p className="mt-1 text-sm text-[var(--color-text-muted)] line-clamp-2">
              圖片 + 標題 + 狀態 Badge + 說明文字，對應 Projects／Friends
              頁面的實際排版。
            </p>
          </Card>
          <ExpandableCard
            placard
            image={
              <div className="flex aspect-video w-full items-center justify-center rounded-md bg-[var(--color-surface)] text-sm text-[var(--color-text-muted)]">
                圖片預覽
              </div>
            }
            expandedContent={
              <div className="max-h-60 overflow-y-auto px-6 pb-6 pt-4">
                <p className="text-lg font-semibold">Perlin 山水</p>
                <p className="mt-0.5 text-xs tracking-widest text-[var(--color-text-muted)]">
                  2026 · p5.js · 互動生成
                </p>
                <hr className="my-3 border-[var(--color-border)]" />
                <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
                  以流場噪聲繪製的動態山水，每次載入都是獨一無二的構圖。滑鼠移動可以擾動流場的方向，
                  按住拖曳能在畫面上留下墨色的軌跡；山勢的起伏由多層 Perlin
                  noise 疊加而成，前景與遠景以不同的頻率呼吸。
                  這層展開面板做成「美術館說明牌」：無圓角，淺色模式是啞光紙色、
                  深色模式轉成展牆名牌的暗色配色，跟藝術畫廊的作品介紹同一套。
                  按遮罩外或 Esc 即可關閉。
                </p>
              </div>
            }
          >
            <p className="mt-3 font-semibold">Perlin 山水</p>
            <p className="mt-1 text-sm text-[var(--color-text-muted)] line-clamp-2">
              點擊卡片會在暗色遮罩上展開完整的作品說明牌，
              對應之後藝術畫廊的作品介紹用法。
            </p>
          </ExpandableCard>
          <Card className="flex items-start gap-4">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-md bg-[var(--color-surface)] text-2xl font-semibold text-[var(--color-border)] sm:h-24 sm:w-24">
              文
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-semibold">範例文章標題</p>
              <p className="text-sm text-[var(--color-text-muted)]">
                2026-06-27
              </p>
              <p className="mt-1 text-sm text-[var(--color-text-muted)] line-clamp-2">
                橫向排列、圖片在左側的卡片，對應 Articles 頁面的列表項目排版。
              </p>
            </div>
          </Card>
        </div>
      </section>

      <section id="badge" className="scroll-mt-20">
        <h2 className="text-xl font-bold">Badge</h2>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <Badge variant="neutral">neutral</Badge>
          <Badge variant="todo">todo</Badge>
          <Badge variant="doing">doing</Badge>
          <Badge variant="done">done</Badge>
          <Badge variant="success">success</Badge>
          <Badge variant="danger">danger</Badge>
        </div>
      </section>

      <section id="chip" className="scroll-mt-20">
        <h2 className="text-xl font-bold">Chip</h2>
        <p className="mt-1 text-sm text-[var(--color-text-muted)]">
          內容標籤元件，透明底＋邊框。適用於技能、分類、書卷等標註。
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Chip>default</Chip>
          <Chip variant="competition">competition</Chip>
          <Chip variant="overseas">overseas</Chip>
          <Chip variant="teaching">teaching</Chip>
          <Chip variant="internship">internship</Chip>
          <Chip variant="research">research</Chip>
          <Chip variant="certification">certification</Chip>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <Chip size="sm">default sm</Chip>
          <Chip variant="competition" size="sm">
            competition sm
          </Chip>
          <Chip variant="overseas" size="sm">
            overseas sm
          </Chip>
          <Chip variant="teaching" size="sm">
            teaching sm
          </Chip>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <Chip clickable onClick={() => {}}>
            clickable
          </Chip>
          <Chip clickable variant="competition" onClick={() => {}}>
            clickable competition
          </Chip>
          <Chip clickable variant="overseas" onClick={() => {}}>
            clickable overseas（首頁研究興趣）
          </Chip>
          <Chip clickable variant="research" onClick={() => {}}>
            clickable research
          </Chip>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <Chip selected>selected（靜態）</Chip>
          {["all", "web", "ai", "viz"].map((key) => (
            <Chip
              key={key}
              clickable
              selected={chipSelectedDemo.includes(key)}
              onClick={() => toggleChipDemo(key)}
            >
              {key}
            </Chip>
          ))}
        </div>
      </section>

      <section id="input" className="scroll-mt-20">
        <h2 className="text-xl font-bold">Input</h2>
        <div className="mt-3 flex max-w-sm flex-col gap-4">
          <Input label="暱稱" placeholder="輸入暱稱" />
          <Input
            label="邀請碼"
            placeholder="輸入邀請碼"
            error="邀請碼無效或已使用"
          />
        </div>
        <p className="mt-4 text-sm text-[var(--color-text-muted)]">
          浮動標籤（floatingLabel）
        </p>
        <div className="mt-2 flex max-w-sm flex-col gap-4">
          <Input label="暱稱" floatingLabel />
          <Input
            label="Email"
            type="email"
            floatingLabel
            defaultValue="hello@example.com"
          />
          <Input label="邀請碼" floatingLabel error="邀請碼無效或已使用" />
        </div>
      </section>

      <section id="shake" className="scroll-mt-20">
        <h2 className="text-xl font-bold">useShake</h2>
        <p className="mt-1 text-sm text-[var(--color-text-muted)]">
          搖晃行為：ref 掛到要晃的元素，出錯時呼叫 shake()
        </p>
        <ShakeDemo />
      </section>

      <section id="alert" className="scroll-mt-20">
        <h2 className="text-xl font-bold">Alert</h2>
        <div className="mt-3 flex flex-col gap-3">
          <Alert variant="info">這是一則提示訊息</Alert>
          <Alert variant="success">操作成功</Alert>
          <Alert variant="error">邀請碼無效或已使用</Alert>
        </div>
      </section>

      <section id="toast" className="scroll-mt-20">
        <h2 className="text-xl font-bold">Toast</h2>
        <p className="mt-1 text-sm text-[var(--color-text-muted)]">
          useToast().showToast(訊息, variant)，外觀沿用 Alert 配色
        </p>
        <ToastDemo />
      </section>

      <section id="loading" className="scroll-mt-20">
        <h2 className="text-xl font-bold">Loading</h2>
        <div className="mt-3 flex flex-wrap items-center gap-6">
          <Loading size="sm" label="載入中…" />
          <Loading size="md" label="載入中…" />
          <Loading size="lg" label="載入中…" />
          <LoadingProgressDemo />
        </div>
      </section>

      <section id="progress-bar" className="scroll-mt-20">
        <h2 className="text-xl font-bold">ProgressBar</h2>
        <div className="mt-3 flex max-w-sm flex-col gap-3">
          <ProgressBar progress={30} />
          <ProgressBar current={3} target={10} unit="本" />
        </div>
        <p className="mt-4 text-sm text-[var(--color-text-muted)]">
          分段色塊（segmented）
        </p>
        <div className="mt-2 flex max-w-sm flex-col gap-3">
          <ProgressBar
            progress={37}
            variant="segmented"
            current={37}
            target={100}
            unit="%"
          />
          <ProgressBar
            progress={70}
            variant="segmented"
            current={70}
            target={100}
            unit="%"
          />
        </div>
        <p className="mt-4 text-sm text-[var(--color-text-muted)]">
          腳印（footprint）
        </p>
        <div className="mt-2 flex max-w-sm flex-col gap-3">
          <ProgressBar progress={30} variant="footprint" />
          <ProgressBar progress={70} variant="footprint" />
        </div>
      </section>

      <section id="text-link" className="scroll-mt-20">
        <h2 className="text-xl font-bold">TextLink</h2>
        <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
          <TextLink to="/playground">站內連結（react-router Link）</TextLink>
          <TextLink href="https://github.com">外部連結（新分頁開啟）</TextLink>
          <TextLink href="mailto:test@example.com">
            mailto 連結（不開新分頁）
          </TextLink>
        </div>
      </section>

      <section id="modal" className="scroll-mt-20">
        <h2 className="text-xl font-bold">Modal</h2>
        <div className="mt-3">
          <ModalDemo />
        </div>
      </section>

      <section id="tooltip" className="scroll-mt-20">
        <h2 className="text-xl font-bold">Tooltip</h2>
        <p className="mt-1 text-sm text-[var(--color-text-muted)]">
          Hover／focus 觸發的輕量提示泡泡，跟 Term
          共用同一套「量測後決定開上方或下方」定位邏輯，但外觀更輕量、沒有點擊互動，適合替內文中的專有名詞加上簡短補充。下方套用跟
          MarkdownContent 一樣的 prose 樣式，模擬實際嵌在文章段落中的樣子。
        </p>
        <div className="prose prose-neutral mt-3 max-w-none">
          <p>
            CodePulse 把使用者程式碼跟標準演算法比對
            <Tooltip content={knowledgeMap["cosine-similarity"].definition}>
              <span className="font-semibold">
                {" "}
                {knowledgeMap["cosine-similarity"].term}{" "}
              </span>
            </Tooltip>
            ，相似度高於門檻才觸發對應的動畫效果。
          </p>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-6 text-sm">
          <Tooltip content={knowledgeMap["elo-rating"].definition}>
            {knowledgeMap["elo-rating"].term}
          </Tooltip>
          <Tooltip content={knowledgeMap["rls"].definition}>
            {knowledgeMap["rls"].term}
          </Tooltip>
        </div>
        <p className="mt-4 text-sm text-[var(--color-text-muted)]">
          CategoryTooltip：包在 Chip
          外面、不畫底線的版本，用在知識點分類縮寫（hover 顯示全名）。
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          {["ALGO", "EVAL", "FLT", "NLP"].map((cat) => (
            <CategoryTooltip key={cat} category={cat}>
              <Chip>{cat}</Chip>
            </CategoryTooltip>
          ))}
        </div>
      </section>

      <section id="empty-state" className="scroll-mt-20">
        <h2 className="text-xl font-bold">EmptyState</h2>
        <div className="mt-3">
          <EmptyState title="尚無內容" description="這個區塊還沒有任何資料" />
        </div>
      </section>
    </div>
  );
}
