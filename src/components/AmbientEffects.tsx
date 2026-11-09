import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { Pause, Play } from 'lucide-react'

const bubbles = [
  [5, 104, 24, -4, 30], [17, 42, 19, -13, -28], [29, 72, 28, -21, 42],
  [43, 30, 21, -8, -35], [56, 124, 32, -18, 26], [69, 54, 25, -6, -38],
  [81, 150, 30, -25, 34], [92, 66, 23, -11, -26], [37, 46, 27, -3, 32],
  [76, 34, 20, -16, -22],
]

export function AmbientEffects() {
  const [hidden, setHidden] = useState(false)
  useEffect(() => {
    const syncVisibility = () => setHidden(document.hidden)
    syncVisibility()
    document.addEventListener('visibilitychange', syncVisibility)
    return () => document.removeEventListener('visibilitychange', syncVisibility)
  }, [])
  return <div className="bubble-field" aria-hidden="true" data-page-hidden={hidden}>
    <div className="ambient-orbit orbit-one" /><div className="ambient-orbit orbit-two" />
    {bubbles.map(([left, size, duration, delay, drift], index) => <span className="ambient-bubble" key={index} style={{
      '--bubble-left': `${left}%`, '--bubble-size': `${size}px`, '--bubble-duration': `${duration}s`,
      '--bubble-delay': `${delay}s`, '--bubble-drift': `${drift}px`,
    } as CSSProperties}><span className="bubble-glass"><span className="bubble-glint" /></span></span>)}
    <div className="ambient-motes">{Array.from({ length: 8 }, (_, index) => <i key={index} style={{ '--mote-index': index } as CSSProperties} />)}</div>
  </div>
}

export function AmbientMotionControl({ paused, onToggle }: { paused: boolean; onToggle: () => void }) {
  return <button className="ambient-control" type="button" aria-label={paused ? 'Tiếp tục hiệu ứng nền' : 'Tạm dừng hiệu ứng nền'} aria-pressed={paused} onClick={onToggle}>
    {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
    <span>{paused ? 'Tiếp tục hiệu ứng' : 'Hiệu ứng nền'}</span>
  </button>
}
