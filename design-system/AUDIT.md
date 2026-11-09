# Rendered visual and motion audit

Reviewed the running invitation in headless Google Chrome at **375 × 812** and **1440 × 960**, including the opening, four timed envelope frames, memory front/back, event stationery, closing, and complete page. Evidence is saved in `artifacts/audit-before/` and `artifacts/audit-after/`. Reproduce with `node scripts/visual-audit.mjs before` or `after` while Vite is running on port 5173.

## Findings and implemented changes

| Finding in the rendered page | Implemented refinement |
| --- | --- |
| First mobile capture showed a partly faded title and absent envelope/controls | Keep envelope controls fully visible from the first frame; reduce heading reveal to 720ms with a 55ms stagger and 10px movement |
| Tiny 6–9px labels and inconsistent event text scale | Introduce a consistent 10–12px supporting scale; 16px story copy on both mobile and desktop; larger university, venue, countdown labels, and actions |
| Photo captions could inherit the Latin-only display font | Use Be Vietnam Pro for configured captions, guest names, graduate details, and all Vietnamese prose |
| Disabled floating music pill obscured mobile invitation and closing text | Keep the unavailable music state at the footer; configured mobile music uses a compact 46px control |
| Memory disclosure expanded each paper frame and displaced the rest of the album | Replace expanding notes with a dimension-preserving, reversible 3D paper turn; expose the new state through an accessible button label and `aria-expanded` |
| Card parallax and entry animation both wrote to the same transform | Apply restrained desktop parallax only to the inner botanical drawing |
| Envelope CTA was replaced on activation, losing keyboard continuity | Keep one persistent action button; transfer focus from the disabled envelope to that live action |
| Skip moved the viewport without moving reading focus | Focus the memory heading after skip/continue; preserve instant skip and native smooth continuation |
| Reduced-motion changes during an active envelope were not handled | Listen for preference changes and settle into the correct final open state immediately |
| Seal lettering and two decorative captions failed desktop contrast checks | Darken the engraved monogram and keepsake captions; retain ivory/sage surfaces |
| Decorative petals ran perpetually offscreen | Play a single restrained pass, pausing while the closing is outside the viewport; remove it under reduced motion |
| Missing configured photos could leave a broken-image box | Replace failed photos with the original botanical artwork in the same reserved frame |
| Pointer interaction displayed an extra focus outline around the Polaroid | Show the paper focus outline only for keyboard focus |

## Art direction retained

Ivory paper, subdued sage, restrained rose, asymmetric Polaroid placement, real CSS paper folds, gentle shadows, and the original bilingual voice. The reverse sides read as notes tucked into an album rather than expanding interface cards. No stock portraits, new event facts, generic dashboard components, bright gradients, or new external visual assets were introduced. The event configuration is unchanged.

## Motion specification

- Heading and chapter reveal: 720ms, `power2.out`, 10–16px travel.
- Envelope: 220ms seal release; 840ms flap with `power2.inOut`; paper extraction begins after flap rotation, rises over 1040ms, and settles at 2.1s total. Continue/skip can interrupt at any point.
- Polaroid: 800ms CSS 3D turn with a decelerating paper curve. Semantic state is immediate and correctness never depends on transition-end events.
- GSAP effects remain scoped, revert on unmount, and refresh after fonts settle. Decorative parallax is disabled on touch/mobile and under reduced motion.

## Verification and limits

The browser suite covers the original configured event/calendar/share/music behaviors plus the audit regressions: immediate controls, stable rapid paper turns, keyboard focus, changes to reduced motion during playback, broken image stability, Vietnamese captions, long guest names, and narrow/landscape layouts. Axe checks the rendered DOM at 375px and 1440px against its WCAG A/AA rules. Passing automated checks is not a claim of complete accessibility certification.

Visual audit captures showed no horizontal document overflow or browser errors. Observed layout shift during the audit remained below 0.04 at both widths; this is a local diagnostic, not field performance data. Personal photographs and real event details remain unconfigured, so the actual experience uses its typographic fallback. Photo handling is additionally tested using controlled fixtures. Physical iOS/Android device performance has not been measured.
