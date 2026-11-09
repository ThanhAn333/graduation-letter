import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Expand, Flower2, X } from 'lucide-react'
import { invitation } from '../config/invitation'
import type { InvitationPhoto } from '../config/invitation'

function PortraitImage({ photo }: { photo: InvitationPhoto }) {
  const [failed, setFailed] = useState(false)
  return failed ? <span className="portrait-fallback"><Flower2 size={40} aria-hidden="true" /><span>Khoảnh khắc đang chờ được thêm vào.</span></span> : <img src={photo.src} srcSet={photo.srcSet} sizes="(max-width: 767px) 85vw, 500px" alt={photo.alt} width="800" height="1000" loading="lazy" decoding="async" onError={() => setFailed(true)} />
}

export function OrganizerPortrait() {
  const photos = invitation.photos.slice(0, 6)
  const dialog = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState<number | null>(null)
  useEffect(() => {
    if (selected === null) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [selected])
  if (!photos.length) return null
  const open = (index: number) => { setSelected(index); dialog.current?.showModal() }
  const move = (step: number) => setSelected(index => ((index ?? 0) + step + photos.length) % photos.length)
  return <>
    <section className="organizer-story" aria-labelledby="organizer-title">
      <div className="organizer-copy" data-reveal>
        <span className="eyebrow">NGƯỜI GỬI LỜI MỜI</span>
        <p className="portrait-prelude" lang="en">Here’s to<br /><i>becoming.</i></p>
        <h3 id="organizer-title">{invitation.graduateName || 'Một chương mới của mình'}</h3>
        <p>Một chặng đường khép lại, một thế giới mới mở ra. Thật vui vì trong ngày đặc biệt ấy, mình có bạn.</p>
        <span className="portrait-handnote" lang="en">a little older, a little braver.</span>
        {photos.some(photo => photo.isDemo) && <p className="demo-photo-note">Ảnh mẫu minh họa · Sẽ thay bằng ảnh của Mỹ Duyên.</p>}
      </div>
      <div className="portrait-composition">
        <span className="portrait-outline" aria-hidden="true" />
        <span className="portrait-petal petal-a" aria-hidden="true"><Flower2 strokeWidth={.8} /></span>
        <span className="portrait-petal petal-b" aria-hidden="true"><Flower2 strokeWidth={.8} /></span>
        {photos.slice(0, 3).map((photo, index) => <div className={`portrait-wrap portrait-wrap-${index}`} key={photo.src}>
          <button type="button" className="portrait-photo" aria-label={`Xem ảnh lớn ${index + 1}: ${photo.caption}`} onClick={() => open(index)}>
            <span className="portrait-image"><PortraitImage photo={photo} /></span>
            <span className="portrait-photo-caption">{photo.isDemo ? 'ẢNH MẪU' : 'MỘT CHÚT THANH XUÂN'} <Expand size={14} aria-hidden="true" /></span>
          </button>
        </div>)}
        <span className="portrait-edition" aria-hidden="true" lang="en">THE PORTRAIT / A NEW CHAPTER</span>
      </div>
    </section>
    <dialog className="photo-viewer" ref={dialog} aria-label="Album ảnh kỷ niệm" onClose={() => setSelected(null)} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }} onKeyDown={event => {
      if (event.key === 'ArrowRight') { event.preventDefault(); move(1) }
      if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1) }
    }}>
      <div className="photo-viewer-content">
        <button className="photo-viewer-close" type="button" aria-label="Đóng ảnh" onClick={() => dialog.current?.close()} autoFocus><X size={22} /></button>
        {selected !== null && <figure><div className="photo-viewer-image" key={photos[selected].src}><PortraitImage photo={photos[selected]} /></div><figcaption aria-live="polite">{photos[selected].isDemo && <span>Ảnh mẫu · </span>}{photos[selected].caption}</figcaption></figure>}
        <div className="photo-viewer-controls"><button type="button" aria-label="Ảnh trước" disabled={photos.length < 2} onClick={() => move(-1)}><ArrowLeft size={20} /></button><span aria-live="polite">{(selected ?? 0) + 1} / {photos.length}</span><button type="button" aria-label="Ảnh tiếp theo" disabled={photos.length < 2} onClick={() => move(1)}><ArrowRight size={20} /></button></div>
      </div>
    </dialog>
  </>
}
