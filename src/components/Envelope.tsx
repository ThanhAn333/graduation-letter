import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Botanical } from './Botanical'
import { focusChapter, motion } from '../lib/motion'

export function Envelope({ guest, replay }: { guest: string; replay: number }) {
  const scope = useRef<HTMLDivElement>(null)
  const action = useRef<HTMLButtonElement>(null)
  const timeline = useRef<gsap.core.Timeline | null>(null)
  const opened = useRef(false)
  const [state, setState] = useState<'closed' | 'opening' | 'open'>('closed')

  function finish() { opened.current = true; setState('open') }
  const { contextSafe } = useGSAP(() => {
    opened.current = false
    timeline.current = null
    setState('closed')
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const settle = () => {
      if (preference.matches && opened.current) { timeline.current?.kill(); finish() }
    }
    preference.addEventListener('change', settle)
    return () => preference.removeEventListener('change', settle)
  }, { scope, dependencies: [replay], revertOnUpdate: true })

  function open() {
    if (opened.current) return
    opened.current = true
    // Keep keyboard focus on a live control while the envelope becomes disabled.
    if (document.activeElement?.classList.contains('envelope-object')) action.current?.focus({ preventScroll: true })
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { finish(); return }
    setState('opening')
    timeline.current = gsap.timeline({ onComplete: finish })
      .to('.wax-seal', { scale: .92, opacity: 0, duration: motion.micro })
      .to('.envelope-flap', { rotateX: -180, duration: .84, ease: motion.paperEase }, .18)
      .set('.envelope-flap', { zIndex: 0 }, .64)
      .to('.envelope-object', { y: 26, rotate: 0, duration: .84, ease: motion.paperEase }, .92)
      .to('.invitation-insert', { yPercent: -56, duration: 1.04, ease: motion.ease }, .94)
      .to('.invitation-insert', { scale: 1.015, duration: .45, ease: motion.ease }, 1.65)
  }

  function continueStory() {
    timeline.current?.kill()
    finish()
    focusChapter('memories')
  }
  function skip() {
    timeline.current?.kill()
    finish()
    focusChapter('memories', true)
  }

  return <div className={`envelope-stage ${state}`} ref={scope}>
    <div className="envelope-aura" aria-hidden="true" />
    <Botanical className="envelope-botanical" />
    <span className="envelope-side-note" aria-hidden="true" lang="en">a little letter, a lot of love.</span>
    <div className="envelope-float"><button type="button" className="envelope-object" onClick={() => contextSafe(open)()} disabled={state !== 'closed'} aria-label="Chạm để mở thư" aria-expanded={state !== 'closed'} aria-controls="letter-insert">
      <span className="envelope-back" />
      <span className="invitation-insert" id="letter-insert" aria-hidden={state === 'closed'}>
        <span className="insert-kicker" lang="en">YOU ARE INVITED</span>
        <span className="insert-title" lang="en">A beautiful<br /><i>new beginning.</i></span>
        <span className="insert-line" />
        <span className="insert-message">Một ngày đặc biệt.<br />Một lời mời dành riêng cho bạn.</span>
      </span>
      <span className="envelope-front" /><span className="envelope-flap" />
      <span className="wax-seal" aria-hidden="true"><span>em</span><Botanical /></span>
      <span className={`envelope-address ${guest.length > 35 ? 'long-guest' : ''}`}><span>THÂN GỬI</span><span>{guest || 'Người thương mến'}</span></span>
      <span className="envelope-stamp" aria-hidden="true">WITH LOVE<br />& GRATITUDE</span>
    </button></div>
    <div className="envelope-actions">
      <button ref={action} type="button" className="primary-button" onClick={() => contextSafe(state === 'closed' ? open : continueStory)()}>
        {state === 'closed' ? <>Chạm để mở thư <ArrowUpRight size={16} aria-hidden="true" /></> : <>Cùng lật lại kỷ niệm <ArrowDown size={16} aria-hidden="true" /></>}
      </button>
      <p className="envelope-hint" aria-live="polite">{state === 'open' ? 'Một chương mới đang chờ chúng ta.' : state === 'opening' ? 'Lá thư đang mở…' : 'Một lời mời nhỏ, dành riêng cho bạn.'}</p>
      <button type="button" className="skip-intro" onClick={() => contextSafe(skip)()}>Bỏ qua mở đầu <ArrowUpRight size={13} aria-hidden="true" /></button>
    </div>
  </div>
}
