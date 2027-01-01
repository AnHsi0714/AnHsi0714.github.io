import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import dreamsDataZh from '../../../content/dreams.json'
import dreamsDataEn from '../../../content/dreams.en.json'
import Button from '../../components/Button'
import Card from '../../components/Card'
import Chip from '../../components/Chip'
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

// 已實現只增不減，全部檢視下預設只露出這幾筆，其餘收合，免得紀錄把正在做的事擠到很下面
const ACHIEVED_PREVIEW_COUNT = 3

function isDreamStatus(value: string | null): value is DreamStatus {
  return STATUS_ORDER.some((status) => status === value)
}

// 狀態從進度推算，0 就是還沒開始；只有推算不出來的（沒有數字進度，例如已經在做的遊戲）才在資料上寫 status
function dreamStatus(dream: Dream): DreamStatus {
  if (dream.status) return dream.status
  if (!dream.progress || dream.progress.target <= 0 || dream.progress.current <= 0) return 'not-started'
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
  const [showAllAchieved, setShowAllAchieved] = useState(false)

  // 篩選狀態放網址參數，跟 /articles 一樣可以直接分享某一區的連結
  const [searchParams, setSearchParams] = useSearchParams()
  const statusParam = searchParams.get('status')
  const selectedStatus = isDreamStatus(statusParam) ? statusParam : null
  const selectStatus = (status: DreamStatus | null) =>
    setSearchParams(
      (prev) => {
        const params = new URLSearchParams(prev)
        if (status === null) params.delete('status')
        else params.set('status', status)
        return params
      },
      { replace: true },
    )

  const allGroups = STATUS_ORDER.map((status) => ({
    status,
    dreams: dreams.filter((dream) => dreamStatus(dream) === status),
  }))
  const groups = allGroups.filter(
    (group) => group.dreams.length > 0 && (selectedStatus === null || group.status === selectedStatus),
  )
  // 沒有夢想的狀態不給篩選，點下去只會是空白
  const filters: { status: DreamStatus | null; label: string; count: number }[] = [
    { status: null, label: t.dreams.filterAll, count: dreams.length },
    ...allGroups
      .filter((group) => group.dreams.length > 0)
      .map((group) => ({ status: group.status, label: t.dreams.status[group.status], count: group.dreams.length })),
  ]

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
        <>
          <div className="mt-6 flex flex-wrap gap-2">
            {filters.map((filter) => (
              <Chip
                key={filter.status ?? 'all'}
                clickable
                selected={selectedStatus === filter.status}
                onClick={() => selectStatus(selectedStatus === filter.status ? null : filter.status)}
              >
                {filter.label} {filter.count}
              </Chip>
            ))}
          </div>

          {groups.length === 0 && <EmptyState title={t.dreams.emptyTitle} description={t.dreams.emptyDesc} />}

          {groups.map((group, groupIndex) => {
            // 只在「全部」檢視收合；單獨點開已實現時就是想看完整紀錄，全部列出
            const collapsible =
              group.status === 'achieved' && selectedStatus === null && group.dreams.length > ACHIEVED_PREVIEW_COUNT
            const visibleDreams =
              collapsible && !showAllAchieved ? group.dreams.slice(0, ACHIEVED_PREVIEW_COUNT) : group.dreams
            return (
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
                  {visibleDreams.map((dream, index) => (
                    <li key={dream.title}>
                      <Reveal delay={Math.min(index, 5) * 60}>
                        <DreamCard dream={dream} status={group.status} stampLabel={t.dreams.status.achieved} />
                      </Reveal>
                    </li>
                  ))}
                </ul>
                {collapsible && (
                  <div className="mt-3 flex justify-center">
                    <Button
                      variant="ghost"
                      size="sm"
                      aria-expanded={showAllAchieved}
                      onClick={() => setShowAllAchieved(!showAllAchieved)}
                    >
                      {showAllAchieved ? t.dreams.showLess : t.dreams.showAll(group.dreams.length)}
                    </Button>
                  </div>
                )}
              </section>
            )
          })}
        </>
      )}
    </section>
  )
}
