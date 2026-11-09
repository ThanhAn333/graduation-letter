import { useState } from 'react'
import type { PointerEvent } from 'react'
import { Flower2, RotateCcw, RotateCw } from 'lucide-react'
import { invitation } from '../config/invitation'
import { Botanical } from './Botanical'
import { OrganizerPortrait } from './OrganizerPortrait'

const keepsakes = [
  { title: 'The little things.', caption: 'Những điều bé nhỏ', text: 'Những ngày tháng miệt mài, những người bạn đã đồng hành, những lần vấp ngã và trưởng thành…', word: 'grow', sub: 'one little day at a time' },
  { title: 'Together, always.', caption: 'Những người ở lại', text: 'Có những hành trình không được đo bằng thời gian, mà bằng những kỷ niệm chúng ta mang theo.', word: 'together', sub: 'is a beautiful place to be' },
  { title: 'A beautiful chapter.', caption: 'Một thời thanh xuân', text: 'Tất cả đã tạo nên một thanh xuân thật đẹp.', word: 'bloom', sub: 'in your own time' },
]

function tiltMemory(event: PointerEvent<HTMLButtonElement>) {
  if (event.pointerType !== 'mouse' || !matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return
  const bounds = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--tilt-x', `${((.5 - (event.clientY - bounds.top) / bounds.height) * 7).toFixed(2)}deg`)
  event.currentTarget.style.setProperty('--tilt-y', `${(((event.clientX - bounds.left) / bounds.width - .5) * 7).toFixed(2)}deg`)
}
function resetTilt(event: PointerEvent<HTMLButtonElement>) {
  event.currentTarget.style.setProperty('--tilt-x', '0deg')
  event.currentTarget.style.setProperty('--tilt-y', '0deg')
}

export function MemoryGallery() {
  const [selected, setSelected] = useState<number | null>(null)
  const [failedImages, setFailedImages] = useState<number[]>([])
  const items = invitation.photos.length ? invitation.photos.slice(0, 6) : keepsakes
  return <section className="memories section-shell" id="memories" aria-labelledby="memories-title">
    <div className="section-heading" data-reveal>
      <span className="eyebrow">02 / NHỮNG ĐIỀU MÌNH MANG THEO</span>
      <div className="heading-row"><h2 id="memories-title" tabIndex={-1} lang="en">Some days become<br /><i>our forever.</i></h2><p>Có những hành trình không được đo bằng thời gian, mà bằng những kỷ niệm chúng ta mang theo.</p></div>
      <p className="journal-instruction"><RotateCw size={14} aria-hidden="true" /> Chạm vào từng kỷ niệm, đọc một lời ở mặt sau.</p>
    </div>
    <OrganizerPortrait />
    <div className="memory-grid">{items.map((item, index) => {
      const photo = 'src' in item ? item : null
      const memory = keepsakes[index % 3]
      const flipped = selected === index
      const failed = failedImages.includes(index)
      return <article className={`memory-piece memory-${index % 3 + 1} ${flipped ? 'is-flipped' : ''} ${photo ? 'has-photo' : ''}`} key={index} data-reveal>
        <span className="paper-tape" aria-hidden="true" />
        {photo?.isDemo && <span className="memory-demo-label">ẢNH MẪU</span>}
        <button type="button" className="memory-toggle" aria-label={`${flipped ? 'Xem mặt trước' : 'Đọc mặt sau'}: ${photo?.caption || memory.caption}`} aria-expanded={flipped} aria-controls={`memory-note-${index}`} onPointerMove={tiltMemory} onPointerLeave={resetTilt} onPointerCancel={resetTilt} onClick={() => setSelected(flipped ? null : index)}>
          <span className="memory-surface">
            <span className="memory-turn">
              <span className="memory-front" aria-hidden={flipped}>
                {photo && !failed ? <img src={photo.src} srcSet={photo.srcSet} sizes="(max-width: 767px) 75vw, (max-width: 1200px) 30vw, 330px" alt={photo.alt} loading="lazy" decoding="async" width="640" height="800" onError={() => setFailedImages(previous => [...previous, index])} /> : <span className="keepsake-art" aria-hidden="true"><span className="keepsake-small">{failed ? 'A MEMORY, STILL HERE' : 'NOTES TO REMEMBER'}</span><Botanical variant={index % 3 === 1 ? 'branch' : 'flower'} /><span className="keepsake-word">{memory.word}<i>.</i></span><span className="keepsake-sub">{memory.sub}</span></span>}
              </span>
              <span className="memory-note" id={`memory-note-${index}`} aria-hidden={!flipped}>
                <span className="note-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <Flower2 size={24} strokeWidth={1} aria-hidden="true" />
                <span>{photo ? photo.caption : memory.text}</span>
                <span className="note-signoff" lang="en">a little piece of forever.</span>
              </span>
            </span>
          </span>
          <span className="polaroid-caption"><span lang={photo ? 'vi' : 'en'}>{photo?.caption || memory.title}</span>{flipped ? <RotateCcw size={16} aria-hidden="true" /> : <RotateCw size={16} aria-hidden="true" />}</span>
        </button>
        <span className="memory-index">{String(index + 1).padStart(2, '0')} / {photo ? 'MỘT KỶ NIỆM' : memory.caption.toLocaleUpperCase('vi-VN')}</span>
      </article>
    })}</div>
    <p className="memory-footnote" data-reveal><Flower2 size={18} strokeWidth={1} aria-hidden="true" /> Tất cả đã tạo nên một thanh xuân thật đẹp.</p>
  </section>
}
