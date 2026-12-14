# Framed Stories Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Behind a flag, show `/framed/2026` as full-screen story slides, each shareable as a 1080 × 1920 picture.

**Architecture:** New presentational components under `src/Apps/Framed/Components/Stories/`, fed by the existing `FramedPageData` from `toFramedPageData`, so no new Relay fragments. Slides are laid out at a fixed 540 × 960 and scaled to fit; sharing snapshots the slide DOM with `html-to-image`, loaded on demand, then uses `navigator.share({ files })` or a download. The route picks stories or the scrolling page from an Unleash flag and `?view=page`.

**Tech Stack:** React, Palette, Found, Jest + React Testing Library, `html-to-image` 1.11.x.

**Spec:** `docs/superpowers/specs/2026-12-14-framed-stories-design.md`

## Global Constraints

- Force conventions: explicit returns for JSX, named exports, no index files, absolute imports, object params beyond the first argument, no nested ternaries, curly quotes in copy.
- Slide layout size: 540 × 960; capture `pixelRatio: 2` → 1080 × 1920 PNG.
- Download file name: `artsy-framed-2026-<n>.png` (`n` = 1-based slide position).
- Auto-advance: 6000 ms; the last slide never advances; hold/hover pauses.
- Tap zones: left third goes back, right two-thirds go forward. ArrowLeft / ArrowRight too.
- Desktop: slide centred on `FRAMED_COLORS.ink` (#1A1A1A) at 9:16, up to 540 px wide.
- Pictures contain no prices, no links, no progress bars, icons or buttons; they add the Artsy logo and “artsy.net” in a corner.
- Flag: `onyx_framed-stories`. Flag off, or `?view=page`: the scrolling page.
- `html-to-image` is imported only via dynamic `import()` inside the share path.
- Slide images use `crossOrigin="anonymous"`.

## Review Focus

- A user cancels the share sheet (`navigator.share` rejects with `AbortError`): no error toast, nothing logged. → Task 3.
- Share tapped twice quickly: the second tap does nothing while a share is running. → Task 5.
- Images still loading when share is tapped: capture waits for every `<img>` in the slide. → Task 3.
- Rotating a phone or resizing a window: the slide rescales to fit. → Task 4.
- “Share your year” on slide 6 shares slide 1 even though slide 1 isn’t on screen. → Task 5.

---

### Task 1: Slide order and skipping

**Files:**
- Create: `src/Apps/Framed/Utils/getFramedStorySlides.ts`
- Test: `src/Apps/Framed/Utils/__tests__/getFramedStorySlides.jest.ts`

**Interfaces:**
- Consumes: `FramedPageData` from `Apps/Framed/framedTypes`.
- Produces: `type FramedStorySlideId = "intro" | "highlights" | "topArtist" | "freshDiscoveries" | "galleryWall" | "nextYear"` and `getFramedStorySlides(data: FramedPageData): FramedStorySlideId[]`.

- [ ] **Step 1: Write the failing tests** using `framed2026` from `Apps/Framed/framedFixture`:
  - `returns all six slides in order` → `["intro","highlights","topArtist","freshDiscoveries","galleryWall","nextYear"]`
  - `skips the top artist slide when there is no top artist` (`topArtist: null`)
  - `skips fresh discoveries when there are no new artists` (`freshDiscoveries: []`)
  - `skips the gallery wall when every slot is empty` (all four `null`)
  - `keeps the next year slide with no recommendations` (`recommendations: []` → still ends with `"nextYear"`)
- [ ] **Step 2: Run** `yarn jest src/Apps/Framed/Utils/__tests__/getFramedStorySlides.jest.ts 2>&1 | grep -E "Tests:|✕|FAIL"` — expect FAIL (module not found).
- [ ] **Step 3: Implement** `getFramedStorySlides` in `src/Apps/Framed/Utils/getFramedStorySlides.ts` (filter a fixed ordered list).
- [ ] **Step 4: Run** the same command — expect `Tests: 5 passed`.
- [ ] **Step 5: Commit** `feat(framed): order and skip story slides`.

### Task 2: Navigation state

**Files:**
- Create: `src/Apps/Framed/hooks/useFramedStoryNavigation.ts`
- Test: `src/Apps/Framed/hooks/__tests__/useFramedStoryNavigation.jest.ts`

**Interfaces:**
- Produces: `useFramedStoryNavigation({ count }: { count: number }): { index: number; isPaused: boolean; next: () => void; previous: () => void; goTo: (index: number) => void; pause: () => void; resume: () => void }`. One `useReducer` with state `{ index, isPaused }` and events `NEXT | PREVIOUS | GO_TO | PAUSE | RESUME | TICK`; a `setTimeout` of 6000 ms dispatches `TICK` (= `NEXT`) unless paused or on the last slide; the timer restarts whenever `index` changes.

- [ ] **Step 1: Write the failing tests** with `renderHook` and `jest.useFakeTimers()`:
  - `starts on the first slide`
  - `next and previous move within bounds` (previous at 0 stays 0; next at `count - 1` stays)
  - `advances on its own after 6 seconds` (`advanceTimersByTime(6000)` → index 1)
  - `does not advance while paused`
  - `never advances past the last slide` (goTo last, advance 6000 → unchanged)
- [ ] **Step 2: Run** `yarn jest src/Apps/Framed/hooks/__tests__/useFramedStoryNavigation.jest.ts 2>&1 | grep -E "Tests:|✕|FAIL"` — expect FAIL.
- [ ] **Step 3: Implement** the hook.
- [ ] **Step 4: Run** — expect `Tests: 5 passed`.
- [ ] **Step 5: Commit** `feat(framed): story navigation state`.

### Task 3: Capture and share a slide

**Files:**
- Modify: `package.json`, `yarn.lock` (`yarn add html-to-image@^1.11.13`)
- Create: `src/Apps/Framed/Utils/shareFramedSlide.ts`
- Test: `src/Apps/Framed/Utils/__tests__/shareFramedSlide.jest.ts`

**Interfaces:**
- Produces: `shareFramedSlide({ node, position }: { node: HTMLElement; position: number }): Promise<"shared" | "downloaded" | "cancelled">`. Throws on capture failure.
  - Waits for every `img` in `node` to finish loading (`img.decode()` with a `complete` short-circuit; ignore individual decode errors).
  - `const { toBlob } = await import("html-to-image")`; `toBlob(node, { pixelRatio: 2, cacheBust: true, filter })` where `filter` drops elements with `data-framed-share="exclude"`.
  - On Safari (`/^((?!chrome|android).)*safari/i` on `navigator.userAgent`), call `toBlob` twice and use the second result.
  - File: `new File([blob], \`artsy-framed-2026-${position}.png\`, { type: "image/png" })`.
  - If `navigator.canShare?.({ files: [file] })`: `await navigator.share({ files: [file], title: "My 2026, Framed on Artsy" })` → `"shared"`; an `AbortError` → `"cancelled"`.
  - Otherwise download via an object URL and a temporary `<a download>` → `"downloaded"`.

- [ ] **Step 1: Write the failing tests**, mocking `html-to-image` (`jest.mock("html-to-image", () => ({ toBlob: jest.fn() }))`):
  - `shares the picture when the browser can share files` (stub `navigator.canShare` → true, `navigator.share` resolved; expect file name `artsy-framed-2026-3.png` for `position: 3`, result `"shared"`)
  - `downloads when the browser cannot share files` (no `canShare`; spy `URL.createObjectURL`, expect result `"downloaded"`)
  - `returns cancelled when the user dismisses the share sheet` (`share` rejects `new DOMException("", "AbortError")`)
  - `throws when the picture cannot be made` (`toBlob` resolves `null`)
  - `waits for slide images before capturing` (an `img` whose `decode` resolves later; assert `toBlob` not called until it resolves)
  - `captures twice on Safari` (userAgent Safari → `toBlob` called 2 times)
  - `passes a filter that drops excluded elements` (call the filter with an element carrying `data-framed-share="exclude"` → false)
- [ ] **Step 2: Run** `yarn jest src/Apps/Framed/Utils/__tests__/shareFramedSlide.jest.ts 2>&1 | grep -E "Tests:|✕|FAIL"` — expect FAIL.
- [ ] **Step 3: Install** `yarn add html-to-image@^1.11.13` and **implement** `shareFramedSlide`.
- [ ] **Step 4: Run** — expect `Tests: 7 passed`.
- [ ] **Step 5: Commit** `feat(framed): capture and share a story slide`.

### Task 4: Slide frame and the six slides

**Files:**
- Create: `src/Apps/Framed/Components/Stories/FramedStoryFrame.tsx` — fixed 540 × 960 box scaled with `transform: scale()` to fit its parent; recomputes on resize via `ResizeObserver` on the parent.
- Create: `src/Apps/Framed/Components/Stories/FramedStoryWatermark.tsx` — Artsy logo + “artsy.net”, bottom corner; rendered on every slide (it is part of the picture).
- Create, one per file, each taking `{ data: FramedPageData }`:
  - `Slides/FramedStoryIntro.tsx` — ink background with the ornate frame image (`FRAMED_FRAME_IMAGE`), “ARTSY” box, “Your 2026” / “Framed” (sky), greeting (same rule as `FramedHero`: `Hi ${firstName},` or `Hi,`), the three hero works framed on cream with artist name and italic title.
  - `Slides/FramedStoryHighlights.tsx` — cream; “Take a Closer Look / at the Highlights”; the stats stacked with sky rules, values via `FramedCountUp` and `formatFramedCount` (floors 10/10/30), busiest month; blank stats dropped.
  - `Slides/FramedStoryTopArtist.tsx` — ink + frame image; “Your Top Artist / of 2026”; cover work framed on cream; name 80 px sky; nationality; “The one you returned to again and again”.
  - `Slides/FramedStoryFreshDiscoveries.tsx` — pale blue; “Fresh Discoveries”; “New artists who caught your eye this year”; each artist: work in a white frame beside name (deep blue) and nationality.
  - `Slides/FramedStoryGalleryWall.tsx` — ink + frame image; “Your Gallery Wall”; cream wall with up to four works in white frames, artist and italic title under each; caption “Four works that stayed with you”, with the number word from the count shown (One/Two/Three/Four, “work” when 1).
  - `Slides/FramedStoryNextYear.tsx` — cream; “On to 2027”; the personal or Most Loved intro copy from `FramedNextYear`; up to three recommendation images with artist and title (no prices); the “See More for You” / “Explore Now” button with the same links as `FramedNextYear`, wrapped in `data-framed-share="exclude"`.
- Modify: `src/Apps/Framed/Components/FramedImageBox.tsx` — pass `crossOrigin="anonymous"` to the image.
- Test: `src/Apps/Framed/Components/Stories/__tests__/FramedStorySlides.jest.tsx`

**Interfaces:**
- Consumes: `FramedPageData`, `FRAMED_COLORS`, `FRAMED_FRAME_IMAGE`, `FRAMED_LINKS`, `FramedImageBox`, `FramedCountUp`, `formatFramedCount`.
- Produces: `FramedStoryFrame: React.FC<{ children: React.ReactNode }>` (forwards a ref to the 540 × 960 node, which is what gets captured); one component per slide as listed, each `React.FC<{ data: FramedPageData }>`; `FRAMED_STORY_SLIDES: Record<FramedStorySlideId, React.FC<{ data: FramedPageData }>>` exported from `Slides/framedStorySlides.ts`.

- [ ] **Step 1: Write the failing tests** with `framed2026`:
  - `intro greets the user and shows three works` (text “Hi Maya, here’s your year in art.”, 3 `img`)
  - `highlights drops a blank busiest month` (`busiestMonth: null` → no “was your busiest month”)
  - `top artist shows the name and nationality`
  - `gallery wall caption counts the works shown` (two non-null slots → “Two works that stayed with you”)
  - `next year shows Explore Now for Most Loved and marks it excluded from the picture` (`hasPersonalRecommendations: false` → link “Explore Now” to `/collection/most-loved`, inside an element with `data-framed-share="exclude"`)
  - `no slide shows a price` (render every slide; `queryByText(/US\$/)` is null)
  - `every slide carries the artsy.net watermark`
  - `the frame rescales when its container resizes` (mock `ResizeObserver`; fire a callback with width 270 → the inner node’s style has `scale(0.5)`)
- [ ] **Step 2: Run** `yarn jest src/Apps/Framed/Components/Stories 2>&1 | grep -E "Tests:|✕|FAIL"` — expect FAIL.
- [ ] **Step 3: Implement** the frame, watermark, six slides and `FRAMED_STORY_SLIDES`. Absolute positions and sizes follow the story-cards canvas (`claude.ai/artifact/QcA9gf6sAK7c2wrzArjCin`); Palette `Box`/`Text`/`Image` throughout.
- [ ] **Step 4: Run** — expect `Tests: 8 passed`; also `yarn jest src/Apps/Framed 2>&1 | grep -E "Tests:|✕|FAIL"` stays green (the `crossOrigin` change).
- [ ] **Step 5: Commit** `feat(framed): story slides`.

### Task 5: The stories shell

**Files:**
- Create: `src/Apps/Framed/Components/Stories/FramedStories.tsx`
- Create: `src/Apps/Framed/Components/Stories/FramedStoriesProgress.tsx` — one bar per slide; past bars full, current bar fills over 6 s (CSS animation, paused when `isPaused`), future empty.
- Test: `src/Apps/Framed/Components/Stories/__tests__/FramedStories.jest.tsx`

**Interfaces:**
- Consumes: `getFramedStorySlides`, `useFramedStoryNavigation`, `FRAMED_STORY_SLIDES`, `FramedStoryFrame`, `shareFramedSlide`.
- Produces: `FramedStories: React.FC<{ data: FramedPageData }>`.
  - Renders the current slide in `FramedStoryFrame`, plus an off-screen (`position: fixed; left: -10000px`) `FramedStoryFrame` holding the intro slide, used by “Share your year”.
  - Tap zones: two transparent buttons over the slide, “Previous slide” (left third) and “Next slide” (right two-thirds); `keydown` ArrowLeft/ArrowRight on `window`.
  - `onPointerDown` → `pause`, `onPointerUp`/`onPointerLeave` → `resume`; `onMouseEnter`/`onMouseLeave` do the same on desktop.
  - Top-right: share icon button (“Share this slide”) and close link (“Close”) to `/framed/2026?view=page`.
  - Slide 6 gets a “Share your year” button (Palette `Button`, `data-framed-share="exclude"`) that shares the intro frame with `position: 1`.
  - Sharing: one status (`"idle" | "sharing"`); while sharing, the icon shows a `Spinner`, navigation is paused, and further share taps are ignored. On a thrown error: `useToasts().sendToast({ variant: "error", message: "Sorry, we couldn’t make your picture. Please try again." })` and `console.error`.
  - Layout: full-viewport `Flex` on `FRAMED_COLORS.ink`; slide area 9:16, `maxWidth: 540px`, full width and height on phones.

- [ ] **Step 1: Write the failing tests** (mock `Apps/Framed/Utils/shareFramedSlide`):
  - `shows the first slide and one progress bar per slide` (6 bars for `framed2026`)
  - `the right side goes forward and the left side goes back`
  - `arrow keys move between slides`
  - `share captures the current slide at its position` (on slide 2, share → called with `position: 2`)
  - `Share your year shares the intro slide` (go to last slide, click → called with `position: 1`)
  - `ignores a second share tap while sharing` (share returns a pending promise; click twice → called once)
  - `shows a toast when the picture can’t be made` (rejects → toast text)
  - `close links to the scrolling page` (`href` `/framed/2026?view=page`)
- [ ] **Step 2: Run** `yarn jest src/Apps/Framed/Components/Stories/__tests__/FramedStories.jest.tsx 2>&1 | grep -E "Tests:|✕|FAIL"` — expect FAIL.
- [ ] **Step 3: Implement** `FramedStoriesProgress` and `FramedStories`.
- [ ] **Step 4: Run** — expect `Tests: 8 passed`.
- [ ] **Step 5: Commit** `feat(framed): story shell with sharing`.

### Task 6: Flag and route wiring

**Files:**
- Modify: `src/Apps/Framed/Utils/framedConstants.ts` — `export const FRAMED_STORIES_FLAG = "onyx_framed-stories"`.
- Modify: `src/Apps/Framed/FramedApp.tsx` — new prop `isStoriesView: boolean`; renders `<FramedStories data={…} />` when true, `<FramedPage data={…} />` otherwise (the `MetaTags` live in `FramedPage`; add the same tags to `FramedStories` or lift them into `FramedApp`, so both views keep them).
- Modify: `src/Apps/Framed/framedRoutes.tsx` — in `render`, `isStoriesView = !!match.context.featureFlags?.isEnabled(FRAMED_STORIES_FLAG) && match.location.query.view !== "page"`; stories use `layout: "Blank"` when `isStoriesView` (check how `artAssistantRoutes` sets layout; if layout can’t vary per request, render the stories in a full-viewport fixed overlay instead).
- Test: `src/Apps/Framed/__tests__/FramedApp.jest.tsx`

**Interfaces:**
- Consumes: `FramedStories`, `FramedPage`, `toFramedPageData`.
- Produces: `FramedAppProps = { framed: FramedApp_framed$key; isStoriesView: boolean }`.

- [ ] **Step 1: Write the failing tests** (extend the existing Relay test):
  - `shows the stories when isStoriesView is true` (“Next slide” button present)
  - `shows the scrolling page when isStoriesView is false` (“Your 2026 Gallery Wall” heading present)
- [ ] **Step 2: Run** `yarn jest src/Apps/Framed/__tests__/FramedApp.jest.tsx 2>&1 | grep -E "Tests:|✕|FAIL"` — expect FAIL.
- [ ] **Step 3: Implement** the constant, the prop and the route logic.
- [ ] **Step 4: Run** — expect all `FramedApp` tests pass.
- [ ] **Step 5: Commit** `feat(framed): open the stories behind onyx_framed-stories`.

### Task 7: Verify

- [ ] **Step 1:** `yarn relay; yarn type-check 2>&1 | tail -20; yarn jest src/Apps/Framed 2>&1 | grep -E "Tests:|Suites:|✕|FAIL"; yarn lint $(git ls-files --modified --others --exclude-standard) 2>&1 | tail -20` — expect no type errors, all suites passing, lint clean.
- [ ] **Step 2:** Push, and on the review app with the flag on for your user: step through every slide on a phone and a desktop browser; share each slide on iOS Safari and Android Chrome (share sheet) and desktop Chrome (download). Check every picture is 1080 × 1920, uses Unica77, shows all artworks, has the watermark and no buttons, prices or progress bars.
- [ ] **Step 3:** If Unica77 is missing from pictures, pass `fontEmbedCSS` built from the page’s inline `@font-face` rules (in `src/html.ts` via `getFontTags`) to `toBlob`; re-check, commit `fix(framed): embed Unica77 in story pictures`.
