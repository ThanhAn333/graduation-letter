import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Copy, RotateCcw, Share2 } from 'lucide-react'
import { invitation } from '../config/invitation'
import { safeUrl, shareInvitation } from '../lib/invitation'
import { Botanical } from './Botanical'
export function ShareAction() {
  const [status, setStatus] = useState(''); const [manual, setManual] = useState(false); const [busy, setBusy] = useState(false)
  const share = async () => {
    setBusy(true)
    const result = await shareInvitation(invitation)
    setStatus(result === 'copied' ? 'Đã sao chép liên kết thư mời.' : result === 'shared' ? 'Đã chia sẻ thư mời.' : result === 'manual' ? 'Bạn có thể sao chép liên kết bên dưới.' : '')
    setManual(result === 'manual'); setBusy(false)
  }
  return <div className="share-action"><button className="text-button" onClick={share} disabled={busy}><Share2 size={15} /> Chia sẻ thư mời</button><span className="share-status" role="status">{status}</span>{manual && <label className="manual-share"><Copy size={15} /> Liên kết thư mời<input readOnly value={safeUrl(invitation.siteUrl) || window.location.href} onFocus={event => event.target.select()} /></label>}</div>
}
export function Closing({ onReplay }: { onReplay: () => void }) {
  const section = useRef<HTMLElement>(null)
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.target.classList.toggle('is-in-view', entry.isIntersecting))
    }, { threshold: .08 })
    if (section.current) observer.observe(section.current)
    return () => observer.disconnect()
  }, [])
  const rsvp = safeUrl(invitation.rsvpUrl)
  return <section ref={section} className="closing section-shell" id="with-love" aria-labelledby="closing-title"><div className="petals" aria-hidden="true">{[0, 1, 2, 3, 4].map(index => <i key={index} style={{ left: `${12 + index * 18}%`, animationDelay: `${index * -3}s` }} />)}</div>
    <div className="closing-mark" aria-hidden="true"><Botanical /><span>with love, always</span></div><span className="eyebrow" data-reveal>04 / VÌ CÓ BẠN, HÀNH TRÌNH ĐẸP HƠN</span><h2 id="closing-title" tabIndex={-1} lang="en" data-reveal>See you <i>there.</i></h2>
    <div className="closing-letter" data-reveal><p>Thanh xuân là một hành trình thật đẹp.<br />Và ngày tốt nghiệp sẽ càng ý nghĩa hơn khi có những người thân yêu ở bên cạnh.</p><p>Cảm ơn vì đã trở thành một phần trong hành trình của mình. Mình rất mong được gặp bạn trong ngày đặc biệt ấy.</p></div>
    <div className="closing-actions" data-reveal>{rsvp ? <a className="primary-button" href={rsvp} target="_blank" rel="noopener noreferrer">Mình sẽ đến! <ArrowUpRight size={16} /></a> : <><button className="primary-button" disabled>Mình sẽ đến! <ArrowUpRight size={16} /></button><p className="small-note">Xác nhận tham dự sẽ sớm được mở.</p></>}<ShareAction /></div>
    <div className="signature">{invitation.graduateName || 'Một người sắp bước sang chương mới'}<span>WITH LOVE & GRATITUDE</span></div><button className="replay-button text-button" onClick={onReplay}><RotateCcw size={13} /> Xem lại từ đầu</button>
  </section>
}
