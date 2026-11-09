# Elegant Memories — visual system

## Research and decisions

The installed UI UX Pro Max design-system search (`luxury invitation editorial storytelling`, density 2, motion 3) identified **scroll-triggered storytelling**, chapter progress, a Cormorant display face, and restrained reveals. Its Liquid Glass / black-and-gold recommendations conflict with the brief and are rejected. A narrower `minimal editorial invitation` style search returned Minimalism & Swiss Style: use its negative space, hierarchy, quiet interactions, and responsive grid, adapted to warm printed stationery. The React stack search confirms cleanup of effects and subscriptions.

Official implementation references: https://gsap.com/docs/v3/GSAP/gsap.matchMedia/ and https://tailwindcss.com/docs/installation/using-vite.

## Art direction

A letter left in afternoon sunlight. The opening is a full-page editorial cover with large mixed roman/italic type and a CSS paper envelope, not an overlay that traps scrolling. Each chapter is always available by navigation. The journal uses typographic keepsakes and botanical line drawings until personal photographs are supplied. No stock portraits or fabricated personal history.

## Tokens

- Paper / background: ivory `#F8F5EF`; alternate paper `#EDE3D5`.
- Accent: sage `#8F9B87`; rose `#CDAFAA`. These lighter colors are decorative, not small-text foregrounds.
- Text: dark ink `#34352F`; secondary ink `#66685B`; action green `#52604A` with ivory text.
- Display: Cormorant Garamond 400/500, occasional italic. Body and Vietnamese UI: Be Vietnam Pro 400/500.
- Type: body 16px / 1.8; labels 11–12px / 1.6 with letter spacing; display clamp 60–136px; section titles 52–88px.
- Spacing: 4, 8, 12, 16, 24, 32, 48, 64, 96, 144px. Maximum content width 1200px. Mobile gutters 24px (18px at 320px).
- Borders: 1px ink at 18% opacity. Soft paper contact shadows. Square paper corners, rounded pill actions only.
- Motion: micro 220ms; reveal 800ms; envelope 2.1s; ease `power2.out`. Reduced motion renders final states and disables petals/parallax. No scroll hijacking or pinning.

## Composition and interactions

1. A letter for you: small masthead, chapter nav, generous serif title, envelope, clear open and skip controls.
2. The letter opens: 3D flap and invitation rise in one interruptible GSAP timeline; repeated taps are guarded and skip completes immediately.
3. Our memories: asymmetric three-piece journal. Click a keepsake to reveal a short personal reflection; user photos replace these pieces through config.
4. A special day: invitation laid out like a printed program; no invented date. Missing details show gentle Vietnamese placeholders. Countdown and calendar depend on validated dates.
5. With love: letter, quiet petals, explicit RSVP availability, share and replay.

## Accessibility and responsive rules

44px minimum interaction targets, visible focus, skip link, semantic sections and headings. Decorative SVGs hidden from assistive technology. Configured dates require an explicit UTC offset and an IANA display zone. Important content never depends on animation completion. Test 320, 375, 390, 430, 768, 1440px and reduced motion. Text remains selectable and query personalization is plain React text.
