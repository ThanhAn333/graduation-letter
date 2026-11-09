import { useEffect, useState } from 'react'
import { ArrowDown, Flower2 } from 'lucide-react'
import { Atmosphere } from './components/Botanical'
import { AmbientMotionControl } from './components/AmbientEffects'
import { Envelope } from './components/Envelope'
import { Navigation } from './components/Navigation'
import { MemoryGallery } from './components/MemoryGallery'
import { EventDetails } from './components/EventDetails'
import { Closing } from './components/Closing'
import { MusicControl } from './components/MusicControl'
import { useStoryMotion } from './hooks/useStoryMotion'
import { guestName, safeUrl } from './lib/invitation'
import { invitation } from './config/invitation'
export default function App() {
  const scope = useStoryMotion(); const [replay, setReplay] = useState(0); const [guest] = useState(() => guestName(window.location.search))
  const [ambientPaused, setAmbientPaused] = useState(false)
  useEffect(() => {
    const site = safeUrl(invitation.siteUrl)
    if (site) {
      const canonical = document.createElement('link'); canonical.rel = 'canonical'; canonical.href = site; document.head.append(canonical)
      const ogUrl = document.createElement('meta'); ogUrl.setAttribute('property', 'og:url'); ogUrl.content = site; document.head.append(ogUrl)
      const image = document.querySelector<HTMLMetaElement>('meta[property="og:image"]'); if (image) image.content = new URL(invitation.shareImageUrl, site).href
      return () => { canonical.remove(); ogUrl.remove() }
    }
  }, [])
  const restart = () => { setReplay(value => value + 1); window.scrollTo({ top: 0, behavior: 'instant' }); document.querySelector<HTMLHeadingElement>('#opening-title')?.focus({ preventScroll: true }); history.replaceState(null, '', `${location.pathname}${location.search}`) }
  return <div ref={scope} className="experience" data-ambient-paused={ambientPaused}><a className="skip-link" href="#celebration">Đến thông tin buổi lễ</a><Atmosphere /><Navigation /><main>
    <section className="opening" id="letter" aria-labelledby="opening-title"><div className="opening-heading"><div className="opening-reveal eyebrow opening-eyebrow"><span className="little-line" /> A GRADUATION INVITATION <span className="little-line" /></div><p className="opening-quote opening-reveal">Some moments are meant to be remembered.</p><h1 id="opening-title" className="opening-reveal" tabIndex={-1}>Elegant <i>Memories</i><span className="title-flower" aria-hidden="true"><Flower2 strokeWidth={.8} /></span></h1><p className="opening-subtitle opening-reveal">A Chapter to Remember</p></div><div className="opening-reveal"><Envelope guest={guest} replay={replay} /></div><div className="opening-bottom"><span>A MILESTONE. A MEMORY. A NEW BEGINNING.</span><a href="#memories">LẬT SANG CHƯƠNG TIẾP <ArrowDown size={14} /></a><span>MADE OF MOMENTS & LOVE</span></div></section>
    <div className="chapter-divider"><span>THE DAYS WERE LONG.</span><Flower2 size={21} strokeWidth={1} aria-hidden="true" /><span>THE YEARS WERE SHORT.</span></div><MemoryGallery /><div className="interlude" data-reveal><span className="eyebrow">TO EVERYONE WHO WAS PART OF THE JOURNEY</span><p>It wouldn’t be the same<br /><i>without you.</i></p><span className="interlude-line" /></div><EventDetails /><Closing onReplay={restart} />
  </main><footer className="footer"><a href="#letter">ELEGANT MEMORIES</a><span>A chapter ends. A story continues.</span><span>GỬI BẠN, VỚI TẤT CẢ YÊU THƯƠNG.</span><MusicControl /><AmbientMotionControl paused={ambientPaused} onToggle={() => setAmbientPaused(value => !value)} /></footer></div>
}
