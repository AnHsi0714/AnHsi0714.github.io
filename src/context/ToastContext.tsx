import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import Alert from '../components/Alert'
import styles from '../components/Toast.module.scss'

type ToastVariant = 'info' | 'success' | 'error'

interface ToastItem {
  id: number
  message: string
  variant: ToastVariant
  leaving: boolean
}

interface ToastContextValue {
  showToast: (message: string, variant?: ToastVariant) => void
}

const VISIBLE_MS = 2500
// 要跟 Toast.module.scss 的 toast-out 動畫時間一致
const LEAVE_MS = 200

const ToastContext = createContext<ToastContextValue | null>(null)

// 吐司通知：從導覽列下方滑出、停幾秒、淡出。外觀直接用 Alert 的三種配色，
// 跟頁面裡固定的提示框同一套視覺。同時只顯示一則，新的直接取代舊的。
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastItem | null>(null)
  const nextId = useRef(0)

  const showToast = useCallback((message: string, variant: ToastVariant = 'info') => {
    nextId.current += 1
    setToast({ id: nextId.current, message, variant, leaving: false })
  }, [])

  useEffect(() => {
    if (!toast) return
    if (toast.leaving) {
      const removeTimer = setTimeout(() => setToast(null), LEAVE_MS)
      return () => clearTimeout(removeTimer)
    }
    const leaveTimer = setTimeout(
      () => setToast((current) => (current?.id === toast.id ? { ...current, leaving: true } : current)),
      VISIBLE_MS,
    )
    return () => clearTimeout(leaveTimer)
  }, [toast])

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {/* live region 一直掛著，螢幕閱讀器才會念出後來塞進去的訊息 */}
      <div role="status" aria-live="polite" className={styles.region}>
        {toast && (
          <Alert
            key={toast.id}
            role={undefined}
            variant={toast.variant}
            className={[styles.toast, toast.leaving && styles.leaving].filter(Boolean).join(' ')}
          >
            {toast.message}
          </Alert>
        )}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within ToastProvider')
  }
  return context
}
