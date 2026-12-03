import { useCallback, useRef } from 'react'

// 左右搖晃的關鍵影格：幅度逐漸變小，像被推了一下再停住
const SHAKE_KEYFRAMES: Keyframe[] = [
  { transform: 'translateX(0)' },
  { transform: 'translateX(-6px)' },
  { transform: 'translateX(6px)' },
  { transform: 'translateX(-4px)' },
  { transform: 'translateX(4px)' },
  { transform: 'translateX(0)' },
]

// 搖晃（shake）行為：把 ref 掛到要晃的元素上，呼叫 shake() 就晃一次，
// 用來表示「這裡出錯了」，例如輸入錯誤後送出。
// 用 Web Animations 跑，index.css 的 reduced-motion 保底管不到，要在這裡自己跳過。
export function useShake<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null)

  const shake = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    ref.current?.animate(SHAKE_KEYFRAMES, { duration: 400, easing: 'ease-out' })
  }, [])

  return { ref, shake }
}
