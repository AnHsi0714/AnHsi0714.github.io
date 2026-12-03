import { useId } from 'react'
import type { InputHTMLAttributes } from 'react'
import styles from './Input.module.scss'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  // 浮動標籤：標籤先放在框內當提示字，聚焦或有輸入值時縮小移到框線上。
  // 這時標籤就是提示字，傳進來的 placeholder 會被忽略
  floatingLabel?: boolean
}

export default function Input({ label, error, floatingLabel = false, id, className, ...rest }: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const isFloating = floatingLabel && Boolean(label)

  const input = (
    <input
      id={inputId}
      className={[styles.input, error && styles.inputError, className].filter(Boolean).join(' ')}
      aria-invalid={Boolean(error)}
      {...rest}
      // 浮動標籤靠 :placeholder-shown 判斷「框是不是空的」，所以一定要有一個（空白的）placeholder
      {...(isFloating && { placeholder: ' ' })}
    />
  )

  return (
    <div className={styles.field}>
      {isFloating ? (
        // label 放在 input 後面，CSS 才能用 + 選擇器依 input 的狀態移動它
        <div className={[styles.floatWrap, error && styles.floatError].filter(Boolean).join(' ')}>
          {input}
          <label htmlFor={inputId} className={styles.floatLabel}>
            {label}
          </label>
        </div>
      ) : (
        <>
          {label && (
            <label htmlFor={inputId} className={styles.label}>
              {label}
            </label>
          )}
          {input}
        </>
      )}
      {error && <p className={styles.error}>{error}</p>}
    </div>
  )
}
