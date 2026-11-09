# Expressive atmosphere update

The user requested more visible animation and bubble effects after the restrained visual audit. The ivory, sage, rose, typography, and event configuration are preserved.

- Ten translucent, rim-lit bubbles rise on desktop; six on mobile. Separate nested transforms provide vertical travel and lateral drift without layout work.
- Two slow light rings and a small field of luminous motes create background depth. The background cannot intercept pointer input.
- The envelope gently floats on its own wrapper so it does not conflict with the opening timeline. A ring of light expands on opening, and the botanical sprig sways.
- Polaroids enter with a larger staggered paper-placement animation. Mouse movement tilts the surface, independent of the existing reverse-side turn. Touch keeps the simpler interaction.
- Chapter accents rise into place, the interlude line grows, and botanical strokes draw themselves as they enter the viewport.
- Buttons receive a short light sweep on hover or keyboard focus.

The persistent pause button stops the ambient CSS motion. Bubbles pause when the document is hidden. `prefers-reduced-motion` hides the animated background and its control, removes floating/tilt effects, and retains the existing immediate envelope and chapter states. On mobile there are fewer bubbles and motes, smaller rings, no pointer tilt, and no background blur filter or animation loop in JavaScript.

Relevant installed UI UX Pro Max searches: `ambient background animation reduced motion` (UX: reduced motion / excessive motion) and `scroll reveal stagger` (GSAP: stagger and reveal). The stronger motion follows the user's explicit request, while the pause and reduced-motion paths keep the invitation usable.
