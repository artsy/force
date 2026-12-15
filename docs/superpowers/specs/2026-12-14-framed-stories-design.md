# Framed 2026 as shareable stories — design

## Intent

Experiment with turning “Your 2026, Framed” into full-screen story slides,
one at a time, with each slide saveable as a picture people can post. The aim
is reach: a year in art people want to put on their Instagram story, carrying
Artsy’s name. The scrolling page stays as it is, so the two can be compared.

Design source: the “Artsy Wrapped 2026 story cards” canvas
(claude.ai/artifact/QcA9gf6sAK7c2wrzArjCin), five 540 × 960 cards. Interaction
reference: First Thursday’s wrapped page (progress bars, tap to move, download
on every slide).

## Goals

- A story view of the same data the page already reads from `me.framed`.
- Any slide can be shared as a 1080 × 1920 PNG: the share sheet on phones,
  a download elsewhere.
- Behind a feature flag; the scrolling page is untouched for everyone else.

## Non-goals

- Shareable links or any public page. Nothing personal goes online unless the
  user posts the picture themselves.
- New Metaphysics or Vortex work. Everything the slides show is already in
  `me.framed`.
- Server-rendered images, link previews.

## Anti-goals (a failure even if it works)

- A shared picture that shows a price, a link or anything not on the slide.
- A share that silently produces a picture with missing artwork or fallback
  fonts.
- Breaking or slowing the scrolling page.

## Constraints

- Force conventions (Palette, explicit returns, curly quotes, no index files).
- Artwork images come from Artsy’s CloudFront resizer and originals; both
  allow cross-origin use (checked from artsy.net in Chrome on 2026-12-14:
  loaded with `crossOrigin="anonymous"`, drawn to a canvas and exported
  without tainting).
- The page requires login; the stories do too (same route).
- The capture library is loaded only when someone taps share.

## Approaches

1. **Snapshot the slide in the browser** (picked). A small library renders
   the slide’s DOM to a PNG. One source per slide; no server work. Watch:
   Unica77 must be embedded, Safari can miss images on a first capture.
2. **Draw each share picture on a canvas by hand.** No library, full control,
   but every layout exists twice and copy changes are made twice.
3. **Server-made picture.** Same on every device, could power link previews,
   but new server dependencies, a private image route, slower shares.

Picked 1: quickest to something people can try, and a single source per
slide.

## What the user sees

Route: `/framed/2026`, as today. With the flag on, it opens the stories;
a close (×) button goes to the scrolling page (`?view=page`, which also works
directly).

- **Layout:** full screen on phones. On larger screens, one slide centred on
  `ink` (#1A1A1A) at 9:16, up to 540 px wide. Progress bars along the top,
  one per slide; share and close icons top right.
- **Moving:** tap or click the right two-thirds to go forward, the left third
  to go back; arrow keys too. Slides advance on their own after 6 seconds;
  holding a finger down (or hovering on desktop) pauses. The last slide
  doesn’t advance.
- **Slides** (copy from the cards and the final v20 page copy):
  1. Intro — “Your 2026 / Framed”, “Hi Maya, here’s your year in art.”,
     the three hero works framed with artist and title.
  2. Highlights — the four stats stacked, numbers counting up.
  3. Top artist — cover work framed, name large in sky blue, nationality,
     “The one you returned to again and again”.
  4. Fresh Discoveries — two or three new artists, work beside name and
     nationality.
  5. Gallery wall — up to four wall works on a cream wall, “Four works that
     stayed with you” (count follows the works shown).
  6. On to 2027 — the recommendations, the “See More for You” / “Explore Now”
     button, and a large “Share your year” button.
- **Gaps:** a slide with nothing to show is skipped (no top artist → no
  slide 3; no new artists → no slide 4; empty wall → no slide 5; no
  recommendations → slide 6 keeps only the button and share). Greeting and
  stats follow the page’s existing rules.
- **Sharing:** the share icon captures the current slide at 1080 × 1920
  (2× the 540 × 960 layout). Phones with file sharing get the native share
  sheet (`navigator.share({ files })`); everything else downloads
  `artsy-framed-2026-<n>.png`. “Share your year” on slide 6 shares slide 1.
- **What a picture contains:** the slide as shown, minus the progress bars,
  icons and buttons, plus an Artsy logo and “artsy.net” in a corner. No
  prices, no links.
- **While sharing:** the icon shows a spinner; auto-advance pauses. If
  capture fails, a toast says it couldn’t make the picture and the error is
  logged.

## Builder notes

- New components under `src/Apps/Framed/Components/Stories/`, fed by the
  existing `FramedPageData` (`toFramedPageData`), so no new fragments.
- Slides are laid out at a fixed 540 × 960 and scaled to fit, so on-screen
  and captured layouts are identical.
- Capture: `html-to-image` (`toBlob`, `pixelRatio: 2`, `cacheBust`), loaded
  with a dynamic import. Embed Unica77 via the library’s font embedding, and
  verify early that it works with Artsy’s webfont host. Wait for every image
  in the slide to load first, and capture twice on Safari if the first comes
  back blank.
- Images in slides need `crossOrigin="anonymous"`.
- Flag: an Unleash flag, `onyx_framed-stories` (needs creating), read in the
  route; flag off → scrolling page.
- Tests: slide order and skipping, tap/arrow navigation, share falls back to
  download when `navigator.canShare` is missing, capture failure shows a
  toast. Capture itself is mocked.

## My calls (not discussed)

- Keeping the scrolling page and switching by flag, with `?view=page`.
- Adding slide 6 (the cards stop at five) so the shopping links survive.
- 6-second auto-advance with hold to pause.
- Logo and “artsy.net” on the pictures; “Share your year” shares slide 1.
- Flag name.
