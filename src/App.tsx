import { Suspense, useEffect, useRef } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router-dom'
import Loading from './components/Loading'
import NavBar from './components/NavBar'
import SiteIntro from './components/SiteIntro'
import { useTrail } from './context/TrailContext'
import { rememberListSearch } from './lib/listReturn'
import { scrollBehavior } from './lib/motion'
import { useTranslation } from './i18n/useTranslation'

// 文章／專案／知識點的詳情頁路徑，「軌跡」只在這三種頁面之間累積
const DETAIL_PATH_PATTERN = /^\/(articles|projects|knowledge)\/[^/]+$/

// history entry 的 key → 離開該頁時的捲動位置，讓瀏覽器「上一頁」返回（POP）時能還原。
// 路徑（pathname+search）→ 離開該頁時的捲動位置，讓「回列表」這類語意上等同上一頁、
// 但技術上是 PUSH 的連結（見 TextLink 的 restoreScroll）也能還原，而不只是真正的瀏覽器返回。
// 放在 module scope 是因為 App 只掛載一次，需要跨路由切換存活。
const scrollPositionsByKey = new Map<string, number>()
const scrollPositionsByPath = new Map<string, number>()

export default function App() {
  const { hash, pathname, search, key, state } = useLocation()
  const navigationType = useNavigationType()
  const restoreScroll = Boolean((state as { restoreScroll?: boolean } | null)?.restoreScroll)
  const { clearTrail } = useTrail()
  const { t } = useTranslation()
  const mainRef = useRef<HTMLElement>(null)

  // 離開詳情頁（回列表、去別的分類、回首頁……）代表這次瀏覽流程結束，
  // 軌跡要歸零；停留在詳情頁之間串連時則不動它，讓 Trail 元件自己去 push
  useEffect(() => {
    if (!DETAIL_PATH_PATTERN.test(pathname)) {
      clearTrail()
    }
  }, [pathname, clearTrail])

  // 記下列表頁目前的篩選參數，讓詳情頁的「回列表」連結能帶回去（見 lib/listReturn.ts）
  useEffect(() => {
    rememberListSearch(pathname, search)
  }, [pathname, search])

  // React Router 不會自動捲到 hash 對應的元素、也不會在切換路由時重置捲動位置
  // （只有整頁重新載入時瀏覽器原生行為才會），SPA 內導覽（如 NavBar 的 CV、About
  // 的「查看完整經歷」）都需要自己補這段。
  // 但兩種情況要還原離開時的捲動位置，而不是跳回最上面：
  // ① 瀏覽器「上一頁」返回（navigationType === 'POP'）
  // ② 語意上是「回列表」的連結（如知識點文章的「← 回知識列表」）——技術上仍是 PUSH，
  //    靠連結自己在 <Link state={{ restoreScroll: true }}> 標記意圖來還原對應路徑的位置。
  useEffect(() => {
    if (hash) {
      // useLocation 給的 hash 是百分比編碼過的，中文標題的 id（例如 #結論）要先解碼才找得到元素
      let id = hash.slice(1)
      try {
        id = decodeURIComponent(id)
      } catch {
        // 編碼不合法就照原字串找
      }
      const scrollToTarget = () => {
        const el = document.getElementById(id)
        el?.scrollIntoView({ behavior: scrollBehavior(), block: 'start' })
        return Boolean(el)
      }
      if (scrollToTarget()) return
      // 直接打開或重新整理帶 hash 的網址時，頁面是 lazy 載入的，這時內容通常還沒渲染，
      // 等目標元素出現再捲過去；等太久（網址的 hash 本來就不存在）就放棄
      const observer = new MutationObserver(() => {
        if (scrollToTarget()) observer.disconnect()
      })
      observer.observe(document.body, { childList: true, subtree: true })
      const timeout = window.setTimeout(() => observer.disconnect(), 3000)
      return () => {
        observer.disconnect()
        window.clearTimeout(timeout)
      }
    }
    if (navigationType === 'POP') {
      window.scrollTo(0, scrollPositionsByKey.get(key) ?? 0)
    } else if (restoreScroll) {
      window.scrollTo(0, scrollPositionsByPath.get(pathname + search) ?? 0)
    } else {
      window.scrollTo(0, 0)
    }
  }, [hash, pathname, search, key, navigationType, restoreScroll])

  // SPA 換頁時瀏覽器不會重設焦點，鍵盤與螢幕閱讀器使用者會停在上一頁的連結上、
  // 也聽不到頁面已經換了。路徑變了就把焦點移到 <main>（preventScroll：捲動位置上面已處理）。
  // 第一次載入不動，避免一進站就搶走焦點。
  const previousPathname = useRef(pathname)
  useEffect(() => {
    if (previousPathname.current === pathname) return
    previousPathname.current = pathname
    mainRef.current?.focus({ preventScroll: true })
  }, [pathname])

  // 持續記錄目前這頁的捲動位置，供之後返回這個 history entry／這個路徑時還原
  useEffect(() => {
    const handleScroll = () => {
      scrollPositionsByKey.set(key, window.scrollY)
      scrollPositionsByPath.set(pathname + search, window.scrollY)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [key, pathname, search])

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      <a
        href="#main-content"
        // 用 onClick 手動聚焦而不是原生錨點：原生 #hash 導覽不會經過 React Router，
        // 網址會多一段 #main-content，也可能跟上面的 hash 捲動邏輯打架
        onClick={(event) => {
          event.preventDefault()
          mainRef.current?.focus()
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:border focus:border-[var(--color-border)] focus:bg-[var(--color-bg)] focus:px-4 focus:py-2 focus:text-[var(--color-text)]"
      >
        {t.nav.skipToContent}
      </a>
      <NavBar />
      <SiteIntro />
      <main ref={mainRef} id="main-content" tabIndex={-1} className="mx-auto max-w-5xl px-4 py-8 outline-none">
        <Suspense
          fallback={
            <div className="flex min-h-[60vh] items-center justify-center">
              <Loading size="lg" />
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>
    </div>
  )
}
