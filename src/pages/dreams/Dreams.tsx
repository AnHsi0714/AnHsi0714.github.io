import dreamsDataZh from '../../../content/dreams.json'
import dreamsDataEn from '../../../content/dreams.en.json'
import Card from '../../components/Card'
import EmptyState from '../../components/EmptyState'
import ProgressBar from '../../components/ProgressBar'
import Reveal from '../../components/Reveal'
import TableOfContents from '../../components/TableOfContents'
import type { Dream, DreamStatus } from '../../types/content'
import { useLocalized } from '../../lib/localized'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { useTranslation } from '../../i18n/useTranslation'
import styles from './Dreams.module.scss'

// 進行中的排最前面，因為那是現在正在推的事；已實現的放最後當紀錄
const STATUS_ORDER: DreamStatus[] = ['in-progress', 'not-started', 'achieved']

// 資料上明寫的 status 優先；沒寫才看進度：有設目標就算已經在推了，即使進度還是 0（例如年初剛訂的年度目標）
function dreamStatus(dream: Dream): DreamStatus {
  if (dream.status) return dream.status
  if (!dream.progress || dream.progress.target <= 0) return 'not-started'
  return dream.progress.current >= dream.progress.target ? 'achieved' : 'in-progress'
}

function DreamCard({ dream, status, stampLabel }: { dream: Dream; status: DreamStatus; stampLabel: string }) {
  const body = (
    <>
      <p className="font-semibold">{dream.title}</p>
      <p className="mt-1 text-sm text-[var(--color-text-muted)]">{dream.desc}</p>
      {status === 'in-progress' && dream.progress && (
        <div className="mt-3">
          <ProgressBar current={dream.progress.current} target={dream.progress.target} unit={dream.progress.unit} />
        </div>
      )}
    </>
  )

  // 還沒開始的用虛線框，像一格還沒填上的空位，和實線的 Card 區分開
  if (status === 'not-started') return <div className={styles.placeholder}>{body}</div>

  return (
    <Card className={status === 'achieved' ? styles.achievedCard : undefined}>
      {body}
      {status === 'achieved' && (
        <span className={styles.stamp} aria-hidden="true">
          {stampLabel}
        </span>
      )}
    </Card>
  )
}

export default function Dreams() {
  const { t } = useTranslation()
  useDocumentTitle(`${t.dreams.title} · Cheng An Hsi`, t.dreams.subtitle)
  const dreams = useLocalized(dreamsDataZh, dreamsDataEn) as Dream[]

  const groups = STATUS_ORDER.map((status) => ({
    status,
    dreams: dreams.filter((dream) => dreamStatus(dream) === status),
  })).filter((group) => group.dreams.length > 0)

  return (
    <section>
      <TableOfContents
        title=""
        sections={[]}
        backLink={{ to: '/playground', label: t.playground.miniWorks.backToPlayground }}
      />

      <Reveal>
        <h1 className="text-2xl font-bold">{t.dreams.title}</h1>
        <p className="mt-2 text-[var(--color-text-muted)]">{t.dreams.subtitle}</p>
      </Reveal>

      {dreams.length === 0 ? (
        <EmptyState title={t.dreams.emptyTitle} description={t.dreams.emptyDesc} />
      ) : (
        groups.map((group, groupIndex) => (
          <section key={group.status} className="mt-8" aria-labelledby={`dreams-${group.status}`}>
            <Reveal delay={groupIndex * 60}>
              <h2 id={`dreams-${group.status}`} className="font-semibold text-[var(--color-primary)]">
                {t.dreams.status[group.status]}
                <span className="ml-2 text-sm font-normal text-[var(--color-text-muted)]">
                  {group.dreams.length}
                </span>
              </h2>
            </Reveal>
            <ul className="mt-3 flex flex-col gap-3">
              {group.dreams.map((dream, index) => (
                <li key={dream.title}>
                  <Reveal delay={Math.min(index, 5) * 60}>
                    <DreamCard dream={dream} status={group.status} stampLabel={t.dreams.status.achieved} />
                  </Reveal>
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </section>
  )
}
