import { useRef, useState } from 'react'
import { Music2, Volume2, VolumeX } from 'lucide-react'
import { invitation } from '../config/invitation'
export function MusicControl() {
  if (!invitation.musicUrl && /^[a-zA-Z0-9_-]{11}$/.test(invitation.musicYoutubeId || '')) return <YouTubeMusic />
  return <AudioMusic />
}

function YouTubeMusic() {
  const [open, setOpen] = useState(!!invitation.musicAutoPlay)
  const title = invitation.musicTitle || 'Nhạc cùng lời mời'
  return <div className="music-control music-available" onKeyDown={event => {
    if (event.key === 'Escape') { setOpen(false); event.currentTarget.querySelector('button')?.focus() }
  }}>
    <button type="button" aria-label={open ? 'Đóng trình phát nhạc' : `Mở nhạc ${title}`} aria-expanded={open} aria-controls="invitation-music" onClick={() => setOpen(value => !value)}>
      <Music2 size={15} aria-hidden="true" /><span>{open ? 'Đóng trình phát' : title}</span>
    </button>
    {open && <section className="music-player" id="invitation-music" aria-label="Nhạc cùng lời mời">
      <p>{title}</p>
      <p className="music-help">Nếu chưa nghe thấy nhạc, chạm nút phát trong khung bên dưới.</p>
      <iframe title={title} width="360" height="203" src={`https://www.youtube.com/embed/${invitation.musicYoutubeId}?autoplay=1&playsinline=1&loop=1&playlist=${invitation.musicYoutubeId}`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
      <a href={`https://www.youtube.com/watch?v=${invitation.musicYoutubeId}`} target="_blank" rel="noopener noreferrer">Nghe trên YouTube nếu không phát được ↗</a>
    </section>}
  </div>
}

function AudioMusic() {
  const audio = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false); const [failed, setFailed] = useState(false); const [busy, setBusy] = useState(false)
  const toggle = async () => {
    if (!audio.current || busy) return
    if (playing) { audio.current.pause(); setPlaying(false); return }
    setBusy(true)
    try { await audio.current.play(); setPlaying(true) } catch { setFailed(true); setPlaying(false) } finally { setBusy(false) }
  }
  const available = !!invitation.musicUrl && !failed
  return <div className={`music-control ${invitation.musicUrl ? 'music-available' : 'music-unavailable'}`}>{invitation.musicUrl && <audio ref={audio} src={invitation.musicUrl} loop preload="none" onError={() => { setFailed(true); setPlaying(false) }} />}
    <button onClick={toggle} disabled={!available || busy} aria-busy={busy} aria-pressed={playing} aria-label={failed ? 'Không thể tải nhạc' : !available ? 'Chưa có nhạc nền' : playing ? 'Tắt nhạc nền' : 'Bật nhạc nền'}>{playing ? <Volume2 size={15} /> : available ? <VolumeX size={15} /> : <Music2 size={15} />}<span>{busy ? 'Đang tải nhạc…' : failed ? 'Nhạc chưa khả dụng' : !available ? 'Chưa có nhạc nền' : playing ? 'Nhạc đang bật' : 'Bật một chút nhạc'}</span></button>
  </div>
}
