import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion } from '../lib/motion'
gsap.registerPlugin(ScrollTrigger, useGSAP)
export function useStoryMotion() {
  const scope = useRef<HTMLDivElement>(null)
  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      // Keep the envelope controls visible and operable from the first frame.
      gsap.from('.opening-heading .opening-reveal', { opacity: .55, y: 10, duration: motion.reveal, stagger: .055, ease: motion.ease })
      gsap.utils.toArray<HTMLElement>('[data-reveal]:not(.memory-piece)').forEach(element => {
        gsap.from(element, { opacity: 0, y: 16, duration: motion.reveal, ease: motion.ease, scrollTrigger: { trigger: element, start: 'top 95%', once: true } })
      })
      gsap.from('.memory-piece', {
        opacity: 0, y: 52, rotation: (index: number) => index % 2 ? -4 : 4,
        duration: 1.05, stagger: .16, ease: 'power3.out',
        scrollTrigger: { trigger: '.memory-grid', start: 'top 90%', once: true },
      })
      if (scope.current?.querySelector('.portrait-composition')) {
        gsap.from('.portrait-wrap', { y: 48, rotation: (index: number) => index % 2 ? 5 : -5, opacity: 0, duration: 1.2, stagger: .18, ease: 'power3.out', scrollTrigger: { trigger: '.portrait-composition', start: 'top 88%', once: true } })
        gsap.fromTo('.portrait-wrap-0 img', { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.portrait-composition', start: 'top bottom', end: 'bottom top', scrub: 1.2 } })
      }
      gsap.utils.toArray<HTMLElement>('.heading-row h2 i, .event-intro h2 i, .closing h2 i').forEach(heading => {
        gsap.from(heading, { y: 26, rotation: 3, opacity: .2, duration: 1.05, ease: 'power3.out', scrollTrigger: { trigger: heading, start: 'top 94%', once: true } })
      })
      gsap.from('.interlude-line', { scaleY: 0, transformOrigin: 'top', duration: 1.2, ease: motion.ease, scrollTrigger: { trigger: '.interlude', start: 'top 80%', once: true } })
      gsap.utils.toArray<SVGPathElement>('.event-flower path, .closing-mark .botanical path').forEach(path => {
        const length = path.getTotalLength()
        gsap.fromTo(path, { strokeDasharray: length, strokeDashoffset: length }, { strokeDashoffset: 0, duration: 1.8, ease: 'power1.inOut', scrollTrigger: { trigger: path.closest('svg'), start: 'top 90%', once: true } })
      })
    })
    media.add('(min-width: 768px) and (prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
      // Parallax belongs to the illustration, never the card receiving a reveal/press.
      gsap.utils.toArray<HTMLElement>('.keepsake-art .botanical').forEach((element, index) => {
        gsap.to(element, { y: index % 2 ? -10 : 10, ease: 'none', scrollTrigger: { trigger: '.memory-grid', start: 'top bottom', end: 'bottom top', scrub: 1 } })
      })
    })
    let mounted = true
    void document.fonts.ready.then(() => { if (mounted) ScrollTrigger.refresh() })
    return () => { mounted = false; media.revert() }
  }, { scope })
  return scope
}
