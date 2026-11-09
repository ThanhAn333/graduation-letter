# Elegant Memories

A personal graduation invitation, told as a warm editorial memory book. React, TypeScript, Vite, Tailwind CSS v4, GSAP / ScrollTrigger, @gsap/react, and Lucide. Static hosting; no backend required.

## Local development

Use **Node.js 24 LTS** (build scripts and unit tests import TypeScript natively).

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. If PowerShell disables npm scripts, use `npm.cmd` instead of `npm`.

## Personalize

Edit **`src/config/invitation.ts`**. Empty values intentionally produce placeholders or disabled controls.

| Setting | Purpose |
| --- | --- |
| `graduateName`, `university`, `degree`, `graduationYear` | Graduate identity and academic details |
| `dateTimeISO`, `endDateTimeISO` | Start/end instants with explicit UTC offsets |
| `timeZone` | IANA zone for displayed date/time |
| `venue`, `address`, `mapUrl` | Location and full HTTP(S) Google Maps URL |
| `rsvpUrl` | Your RSVP form URL; blank disables RSVP |
| `photos` | Up to six personal photos with alt text/captions |
| `musicUrl` | Optional licensed audio; blank disables the control |
| `invitationMessage` | Invitation paragraph and calendar/share description |
| `siteUrl` | Final public HTTPS URL for sharing/canonical metadata |
| `shareImageUrl` | Default `/social-preview.png` or your static preview |

Illustrative date example (no real event date is preconfigured):

```ts
dateTimeISO: '2027-06-20T09:00:00+07:00',
endDateTimeISO: '2027-06-20T11:00:00+07:00',
timeZone: 'Asia/Ho_Chi_Minh',
```

The offset fixes the instant; the IANA zone controls display. Use the correct offset for the event date, including daylight saving where applicable. Missing/invalid dates show a waiting state; past dates show a commemorative message. Calendar download requires a valid start and later end; it exports UTC instants with RFC 5545 escaping and UTF-8 line folding. Map and RSVP accept HTTP(S) only.

Guest personalization: `/?to=Minh` displays “Thân gửi Minh”. Names are limited to 80 characters and rendered as plain text. A configured `siteUrl` shares the general invitation; otherwise the current URL, including any guest name, is shared.

## Add photographs

Put your own images in `public/photos/`, then configure:

```ts
photos: [
  {
    src: '/photos/memory-960.webp',
    srcSet: '/photos/memory-480.webp 480w, /photos/memory-960.webp 960w',
    alt: 'Describe the actual people, place, and moment',
    caption: 'Một ngày để nhớ.',
  },
],
```

Use 3–6 photos you have permission to share. Prefer WebP/AVIF around 960px wide and below 200KB each. Images lazy-load and reserve their aspect ratios. With no photos, original botanical/typographic keepsakes appear. Tap a keepsake to turn it over and read its reflection; the album retains its height. Broken photos use the same botanical fallback.

Temporary stock photos are included in `public/images/demo/` and clearly marked as samples (`isDemo: true`). Replace the `photos` entries in `src/config/invitation.ts` with your own files and remove `isDemo` (or set it to `false`). The first photo becomes the large portrait; the next two become overlapping snapshots. All configured photos also populate the Polaroid journal. Tap a portrait to open the album; use the arrow buttons or arrow keys to browse, and Escape or the close button to return. Effects respect reduced motion and the ambient pause control.

Demo photo sources (Unsplash): [portrait](https://images.unsplash.com/photo-1494790108377-be9c29b29330), [studio portrait](https://images.unsplash.com/photo-1524504388940-b1c1722653e1), [outdoor portrait](https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43). These are layout samples, not photographs of the graduate.

## Licensed background music

Put a licensed MP3 in `public/audio/` and set `musicUrl: '/audio/your-track.mp3'`. Music starts only after an explicit press, is off on each page load, loops, can be turned off, and gracefully disables on failure. No audio is included or downloaded.

The current invitation is personalized for Ngô Thị Mỹ Duyên at HUTECH, 475A Điện Biên Phủ, phường Thạnh Mỹ Tây, TP.HCM. The map opens Google Maps directions with the school as the destination; guests choose their starting point. The ceremony date remains unset until supplied.

“Thức Giấc — Da LAB” is configured through `musicYoutubeId` using Da LAB's official video. `musicAutoPlay: true` opens the visible player on page load and requests audible autoplay. Browsers may block this request; guests can then press the native play control. Closing the panel stops playback, and the music button reopens it. Set `musicAutoPlay: false` to load the player only on request. A direct YouTube fallback is available. Playback depends on YouTube, network availability, and browser settings. A configured `musicUrl` takes precedence over YouTube.

## Design and accessibility

The animated background includes translucent rising bubbles, drifting light, and slow orbital rings. The bottom-left pause control stops ambient motion. Mobile uses fewer particles, and reduced-motion preferences remove these effects entirely. Polaroids also respond to a mouse with a subtle tilt; touch retains the tap-to-turn interaction. The expressive motion direction is documented in `design-system/MOTION.md`.

`design-system/MASTER.md` documents UI UX Pro Max research, design decisions, tokens, typography, and motion. CSS variables live in `src/index.css`.

The opening and envelope are two scenes in the first chapter; memories, ceremony, and closing complete the five-scene story. Scrolling/navigation remain available during animation. The envelope guards repeat input and supports immediate skip/replay. GSAP effects and timers clean up on unmount. Reduced motion removes reveals/parallax/petals and opens the envelope immediately. Event information is semantic HTML independent of animation state.

Cormorant Garamond and Be Vietnam Pro are self-hosted through the installed Fontsource packages, with `display=swap`. Vietnamese prose, UI, and names use Be Vietnam Pro with Vietnamese subsets. English display type uses Cormorant Garamond. There are no external font requests. Both fonts are distributed under the SIL Open Font License; distributed license notices are in `public/licenses/`. System fallback fonts keep the page usable if a local font request fails.

## Test and build

```sh
npm test
npm run lint
npm run build
npm run preview
npm run test:browser
```

Unit tests cover dates/time zones, countdown states, calendar instants/escaping/folding, safe guest names, URL validation, and sharing fallbacks/cancellation. Browser tests cover 320, 375, 390, 430, 768, 1440px, all chapters, keyboard/repeated envelope input, skip during animation, replay, reversible memories, disabled placeholder actions, clipboard fallback, reduced motion, and safe query text. The audit tests add Axe A/AA scans at 375px/1440px, live reduced-motion changes, keyboard focus continuity, stable interrupted paper turns, failed-photo handling, Vietnamese captions, long names, and landscape layout. The rendered findings are documented in `design-system/AUDIT.md`.

Browser tests use installed Chrome headlessly. If unavailable, run `npx playwright install chromium` and remove `channel: 'chrome'` from `playwright.config.ts`. Review images and test outputs are saved in ignored `artifacts/`.

## Deploy to Vercel

1. Fill in your event details, links, photos, optional licensed music, and `siteUrl`.
2. Run the checks above. Verify the real calendar, RSVP, and Maps destination before sending invitations.
3. Push to your repository, then import into Vercel.
4. Choose **Vite**; build command **`npm run build`**; output **`dist`**; Node **24.x**.
5. Deploy and test on a phone. If the assigned URL differs, update `siteUrl` and rebuild.

No client-side routes or Vercel rewrites are needed. During build, `scripts/metadata.mjs` writes the configured absolute social image, canonical, and Open Graph URL into `dist/index.html` so crawlers need not execute React. Original preview artwork is in `public/social-preview.png`. Optional regeneration: `python scripts/social_preview.py` with Pillow on Windows (uses system Georgia/Arial fonts); this is not part of the app build.

## Important files

- `src/config/invitation.ts` — all event content
- `src/App.tsx` — story composition
- `src/components/` — reusable scenes and controls
- `src/hooks/useStoryMotion.ts` — scoped GSAP/ScrollTrigger effects
- `src/lib/invitation.ts` — date/calendar/guest/share helpers
- `src/index.css` — tokens, paper construction, responsive styles
- `design-system/MASTER.md` — documented visual system
- `index.html`, `scripts/metadata.mjs`, `public/social-preview.png` — social sharing

## Remaining placeholders

Graduate name, institution, degree, year, event dates, venue/address, Maps URL, RSVP URL, personal photos, optional licensed music, and public site URL. The app builds/deploys as a preview now; replace these before sending a real invitation.
