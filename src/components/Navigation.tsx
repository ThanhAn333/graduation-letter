import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
const chapters = [{ id: 'letter', label: 'Lá thư', number: '01' }, { id: 'memories', label: 'Kỷ niệm', number: '02' }, { id: 'celebration', label: 'Ngày đặc biệt', number: '03' }, { id: 'with-love', label: 'Lời thương', number: '04' }]
export function Navigation() {
  const [active, setActive] = useState('letter')
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id) }), { rootMargin: '-15% 0px -60% 0px' })
    chapters.forEach(({ id }) => { const section = document.getElementById(id); if (section) observer.observe(section) })
    return () => observer.disconnect()
  }, [])
  return <>
    <header className="masthead"><a className="wordmark" href="#letter" aria-label="Elegant Memories — về đầu trang"><span className="monogram">em<span>.</span></span><span className="wordmark-text">ELEGANT<br />MEMORIES</span></a><nav className="top-nav" aria-label="Các chương">{chapters.slice(1).map(chapter => <a key={chapter.id} href={`#${chapter.id}`}>{chapter.label}</a>)}</nav><a className="header-invite" href="#celebration">LỜI MỜI TỐT NGHIỆP <ArrowUpRight size={14} /></a></header>
    <nav className="chapter-nav" aria-label="Điều hướng câu chuyện">{chapters.map(chapter => <a key={chapter.id} href={`#${chapter.id}`} aria-label={`${chapter.number} — ${chapter.label}`} aria-current={active === chapter.id ? 'location' : undefined}><span>{chapter.number}</span><span className="chapter-name">{chapter.label}</span><i /></a>)}</nav>
  </>
}
