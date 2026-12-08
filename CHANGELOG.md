# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## 0.5.1-deepspring.28

- Button: a label squeezed by its container ends in an ellipsis. It used to run off both sides of the centred pill, so "Sign and send to Mariam" read "ign and send to Mariar" in a two-button bar on a 375px phone. Block padding inside the clip keeps descenders and Arabic marks whole. Labels that fit are unchanged. Found 8 December 2026 on TheMachine's evaluation form.

## 0.5.1-deepspring.27

- Right to left: Journey, Composer and Timeline space their leading edge with logical properties. The vertical Journey (phones) reserved its marker room on the left with `padding: 0 0 14px 28px`, so in an Arabic page the marker, which already sat on the right, overlapped the step labels. Composer's 18px field indent and Timeline's dot offset follow the reading direction the same way. Found 8 December 2026 on TheMachine's evaluation screen in Arabic at phone size.

## 0.5.1-deepspring.26

- Right to left: Menu and Select panels align "start" and "end" with the reading direction. In an Arabic page a `top-start` menu now opens against the trigger's right edge (it opened against the left), and the pop animation grows from that corner. `useAnchoredPosition` reads the anchor's `direction` (the panel's for a context menu's virtual anchor). Found 8 December 2026 on TheMachine's account menu in Arabic.

## 0.5.1-deepspring.25

- New token `--lk-accent-ink`: the accent used as text on the page (links, selected tabs and menu items, badges, table sort, select check, toast icon, pricing price, code keywords). In the default theme it is a slightly deeper blue (`#2a64dc` light, 4.65:1 on the page) than the button fill (`#2f6fed`), which stays as in the sketches; dark keeps `#5b8cff`. Named palettes set it to their own accent (`[data-palette]` in themes.css), so they are unchanged. Components read `var(--lk-accent-ink, var(--lk-accent))`.
- Default theme faint text (`--lk-fg-subtle`, `--lk-label-tertiary`) raised to 4.5:1: `#676d7b` light (was `#8a90a0`, 2.79:1) and `#7d8393` dark (was `#727889`, 3.99:1 on raised surfaces). Saeed approved this on 7 December 2026, keeping two sketch values below the floors: light secondary text (5.42:1) and white on the dark accent (3.16:1). `themes.test.ts` now checks `--lk-accent-ink` against the 4.5 floor in every palette.

## 0.5.1-deepspring.24

- The default theme now uses the palette of the evaluation sketches Saeed approved on 7 December 2026 ("the sketch looks better. i want you make them jsut like that. everything."). Light: page `#edf0f5`, raised surface `#ffffff`, text `#14161b`, secondary `#5b6170`, faint `#8a90a0`, accent `#2f6fed`, separators `rgba(20,22,27,.09)`, control fill (`--lk-fill-quaternary`) `rgba(20,22,27,.045)`. Dark: page `#0c0e13`, surface `#161920`, text `#eef0f5`, secondary `#a3a9b8`, faint `#727889`, accent `#5b8cff` with white button text, separators `rgba(255,255,255,.08)`. The label hierarchy (`--lk-label*`) follows the same text colours, and the status hues (blue, amber, purple, teal, coral, gray) take the sketch's base, soft and ink values. Separators are much lighter than the iOS values they replace. This changes every app on the default theme; the named palettes keep their own colours.
- Five default values sit under the readability floors that the named palettes meet: light secondary text 5.42:1 (floor 6), light faint text 2.79:1 and accent link text 3.98:1 (floor 4.5), dark faint text 3.99:1 on raised surfaces and white on the dark accent 3.16:1 (floor 4.5). `themes.test.ts` holds the default theme to these ratios so nothing drops further. Increased contrast still raises secondary and faint text to the body colour.
- `ChoiceTiles` tiles use the control fill (`--lk-fill-quaternary`), as in the sketches.

## 0.5.1-deepspring.23

- `Sidebar` items are regular weight (400) in the theme's muted text colour (`--lk-fg-muted`), with the current place still filled with the accent. They were weight 500 in the label colour, which read heavier than the sketches Saeed approved on 7 December 2026. This changes every sidebar.

## 0.5.1-deepspring.22

- `ChoiceTiles` `md` tiles are a fixed 54 x 44 px instead of stretching to fill their column (in a wide column they had grown to about 79 x 50 px with the detail wrapping to two lines). The detail is 9.5 px in the muted colour, and a tile takes a `title` for the full wording behind a short detail.
- `ChoiceTiles` `lg`: the chosen tile is the accent tint with a 2 px accent edge and keeps its text colour, instead of a solid accent fill; the number sits at the top. Both follow the sketch Saeed approved on 7 December 2026.

## 0.5.1-deepspring.21

- Status hues for showing where things are: `--lk-hue-blue`, `amber`, `purple`, `teal`, `coral` and `gray`, each with `-soft` (a fill) and `-ink` (text on that fill) in light and dark. `.lk-hue-<name>` sets `--lk-h`, `--lk-h-soft` and `--lk-h-ink`, and the `Hue` type and `hueClass()` are exported. They are for status only; the theme's palette and accent are unchanged.
- `Badge` and `Avatar` take a `hue`: a soft fill with ink text, and for a badge a dot in the hue.
- `List` takes `plain`: rows on the page with hairline separators and no card behind them, for content that should not sit in a box. Its titles are 16 px, weight 600.
- `Progress` ring takes a `label` for custom centre content.
- New `Journey`: the steps something passes through, done, current and still to come, each step in its own hue; `compact` draws four dots for a list row, and it stacks vertically in a narrow container.
- New `Timeline`: who did what and when, one dot per event in its hue, with or without a connecting line.
- New `ChoiceTiles`: a radio group drawn as tiles with a number and a word, `md` in a row and `lg` as a two-by-two grid for thumbs on a phone. Native radios underneath, so keyboard and screen readers work as usual. Hover applies only to devices with a pointer, so it cannot stick after a tap.
- New `StackedBar`: one bar split into coloured segments with a legend; with `onSelect` the segments are buttons and `selected` dims the others.
- New `SuccessMark`: an animated check for a finished action, static under reduced motion.
- The accent button is now filled with the accent and uses `--lk-accent-fg` for its label (it was a 14% accent tint with ordinary text, which made the main action on a page weak). The accent and its foreground already meet 4.5:1 in every theme (`themes.test.ts`). This changes how every accent button looks.
- None of the new components uses `backdrop-filter`.

## 0.5.1-deepspring.20

- Light mode: cards and buttons separate from the page the iOS way, with no outline. Cards use a whiter tint (`--lk-card-tint`, 72% white) and lift 1.1:1 off the page; buttons use a faint grey control tint (`--lk-control-tint`) and a short two-layer shadow (`--lk-control-shadow`), so a button on a card reads at 1.04:1 plus its shadow. Dark mode is unchanged (the tokens fall back to the glass tint and `--lk-shadow-1`). Increased contrast uses solid glass for cards. `themes.test.ts` checks both lifts. Outlined, filled, re-rimmed and dark-edged buttons were tried and rejected by Saeed on 7 December.
- Disabled buttons keep their glass and only dim the label, so content behind a sticky bar no longer shows through them. A disabled accent button falls back to the control tint.
- Display size: an app can scale the whole interface with CSS `zoom` on the root and `--lk-zoom`. Modal, Sheet and the page templates divide viewport heights by `--lk-zoom`, and anchored menus, selects and popovers measure the zoom so they open next to their trigger.
- `Tabs` keep equal segments with the labels centred (grid track, and the control no longer shrinks inside a flex row).
- Select and Menu panels open above a Modal (z-index 1100). A Select inside a dialog, such as a role picker in Settings, opened behind it and appeared to show nothing.
- Cards use 20 px and 16 px padding for `lg` and `md` on phones (640 px and below), close to iOS insets.

## 0.5.1-deepspring.19

- New `EmptyState` for a page or list with nothing to show yet. Size `lg` puts an illustration on a glass disc over a soft glow in the theme's accent, with a title, description and optional actions; it rises in once and is static after that, so it costs nothing on older phones. Size `sm` is a quiet title and line for an empty list or a search with no results. The illustration is decorative (hidden from screen readers) and should be drawn in `currentColor` and `var(--lk-accent)` so it follows the theme. Added because TheMachine's empty pages were a bare sentence, each styled by hand.

## 0.5.1-deepspring.18

- Light palettes keep white glass, as the default theme does. Their cards were tinted in the page's own hue, so they barely lifted off the page (Amber 1.02:1, Glacier 1.02:1, against 1.08:1 for default) and Glacier light still read as one cyan wash after 0.5.1-deepspring.17. `--lk-glass-tint` and `--lk-glass-tint-strong` are now white at 45% and 62% in every light palette, and light pages are closer to neutral (OKLCH chroma at most 0.016). The palette shows in the page hue, the accent and dark mode. `themes.test.ts` now requires light cards to lift at least 1.06:1 off the page with chroma at most 0.012.
- `Button` keeps its padding inside the pill when it is rendered outside `.lk-root` (`box-sizing: border-box` on the inner row).

## 0.5.1-deepspring.17

- Every theme, light and dark, now passes one readability test (`src/styles/themes.test.ts`). Text colours are measured against both page surfaces after compositing: body text at least 12:1, secondary text 6:1, faint captions and placeholders 4.5:1, accent links and status text 4.5:1, button text on the accent 4.5:1. The page background must stay near neutral (OKLCH chroma at most 0.025 light, 0.045 dark). A palette that cannot meet these is fixed here, not in the app.
- Secondary and faint text are darker in light mode (74% and 64% of the text colour, from 62% and 42%) and faint text is brighter in dark mode (54%, from 40%). Faint text is used for captions, chart labels and placeholders and was 2.2 to 3.6:1.
- Light-mode status colours are darker so they read as text: success `#11733a`, warning `#9a5400`, danger `#c32b33` (were 2.1 to 3.3:1).
- Default accent: light uses `#0062d6` instead of iOS systemBlue `#007aff`, which gave white button text 4.0:1. Dark keeps `#0a84ff` with dark text `#00142e`, as the other dark palettes do; white on it was 3.6:1.
- Glacier light is no longer a cyan wash: near-neutral page `#e1eff2`, dark teal text `#03222a` (was `#014f61` at 7.5:1), accent `#006874`, lighter glass tints.
- Indigo dark page is `#080b18` instead of the saturated `#00002a`. Amber light accent is `#a8452f` so it reads as link text.

## 0.5.1-deepspring.16

- **BREAKING — remove the `edgeLens` rim.** Safari and Firefox cannot bend a backdrop, so the lens ran an SVG filter over the content behind the glass on the main thread. In real Safari, scrolling under a lensed panel fell from 60 to about 1 frame per second; frost alone ran at 56. Chrome's version also leaked unblurred content on wide-gamut displays. Floating bars and overlays now use the material frost, the same in every browser. Remove `edgeLens` from callers and the `data-lk-lens-backdrop`, `data-lk-lens-scope` and `data-lk-lens-source` markers from pages.
- Make the regular material slightly clearer so overlays read as glass over plain pages: 16 px blur with a 52% light or 56% dark veil, down from 24 px and 66%. Thin moves to 14 px and 48% (50% dark) to stay below it.
- Overlays are frosted from their first frame. Modal, popover, menu, select and toast entrances faded the glass surface's own opacity, which makes it a backdrop root: its blur saw nothing behind it until the fade ended, so the panel looked clear for half a second. The surface now moves as a whole and its layers fade.

## 0.5.1-deepspring.15

- Make the Safari and Firefox lens bend content behind detached overlays and floating bars. WebKit ignores an SVG filter on any element that contains a scrolling container, and it resolves user-space filter coordinates against that scroller. The lens now filters the largest elements under the glass that hold no scroller or fixed layer, places its map in element-relative fractions, and normalizes the displacement so Safari, Firefox and Chromium bend by the same 22 CSS pixels.

## 0.5.1-deepspring.14

- Detached overlays can refract a marked application backdrop in Safari and Firefox. Reuse the scrolling lens map and keep independent filters for overlapping panels.

## 0.5.1-deepspring.13

- Release the spring entrance compositing layer after animation so a toast can sample the actual page beneath it.

## 0.5.1-deepspring.12

- Use the regular floating glass material and optical rim for dialogs, menus, sheets, popovers, selects and toasts. Remove the separate modal coating and opaque menu backing.

## 0.5.1-deepspring.11

- Frost shared dialogs and drawers using the selected theme, with a solid reduced-transparency fallback. Add a checked clipboard navigation icon.

## 0.5.1-deepspring.10

- Give dialogs and application drawers a shared opaque surface and defined edges. Separate modal titles, scrollable content and actions, and constrain nested layout styling to the modal itself.

## 0.5.1-deepspring.9

- Safari can refract explicitly marked scrolling content behind a floating bar. The sidebar uses the existing theme separator along its edge.

## [Unreleased]

### DeepSpring 0.5.1-deepspring.8

- Restore neutral surface colors. Floating bars use a narrow, backdrop-sampling optical rim in Chromium with a frosted fallback.

### DeepSpring 0.5.1-deepspring.7

- Cards, sidebars, grouped lists and regular glass surfaces pick up the active palette along their rounded edge and tint.

### DeepSpring 0.5.1-deepspring.6

- Restore the original button material and interaction styling from 0.5.1-deepspring.3.

### DeepSpring 0.5.1-deepspring.5

- Enabled buttons show a translucent, frosted face with a curved highlight and soft edge. On pointer hover the face and rim catch the light together. Reduced-transparency and increased-contrast modes keep opaque controls.

### DeepSpring 0.5.1-deepspring.4

- Buttons distinguish primary actions, pressed toggles, keyboard focus and disabled controls using the active palette. Rounded shadows and pointer reflection remain on enabled glass buttons.

### DeepSpring 0.5.1-deepspring.3

- Modal panels use an opaque theme background so underlying content stays outside the dialog. The scrim, rounded edge and exterior shadow remain.

### DeepSpring 0.5.1-deepspring.2

- Shared glass surfaces use a single resting edge with soft exterior shadows and a pointer-following rim reflection. Tabs and dock selections use a tint. Toolbars, sliders and toggles use simpler surfaces, and button hover and press movement is smaller.

### Added

- **The catalog is server-rendered and hydrated in CI.** `src/test/hydration.test.tsx` walks the
  same docs registry the smoke suite does, `renderToString`s every documented example and hydrates
  the result, and fails on any recoverable error. The smoke suite renders on the client only, into
  an empty div, so it can never see a server/client divergence — which is how a `typeof document`
  branch inside render reached a release. Against that implementation this lane fails 67 of its 68
  cases; every consumer of this library runs in a browser and at least one server-renders.
- **`AppFrame`** — the viewport-locked application frame. A fixed column of furniture beside a
  work area, both on a golden-ratio spacing ladder (frame padding · gutter · content inset =
  1 · φ · φ²), with the document itself held still for as long as it is mounted. Below
  `minWidth` (820 px by default) it renders a notice instead of a squeezed frame.
- **`Section` / `SectionHeader` / `SectionBody` / `SectionFooter`** — one work area, one layout:
  a header row that never scrolls, exactly one body that does, and an optional footer docked to
  the bottom of the frame. `SectionBody` reserves the scrollbar's width instead of letting it sit
  on the content. `SectionHeader` carries the title / subtitle / eyebrow / actions pattern, and
  its `children` replace the title block outright so a wordmark can be a section header.
- **`Sidebar` collapse and resize.** A 12 px hit strip on the trailing edge: drag it to resize
  (clamped, `col-resize`, the width transition suspended so the column tracks the pointer 1:1),
  release without travelling to collapse to an icon rail. Arrow keys resize it from the keyboard.
  Collapsed and expanded are the same element and the same DOM — labels are hidden visually, not
  removed, so the rail still announces itself. New props: `collapsed`, `collapsedWidth`,
  `onToggleCollapsed`, `resizable`, `minWidth`, `maxWidth`, `onResize`, `edgeLabel`.
- **`Sidebar` `density`** — `comfortable` gives the desktop-application ladder (41 px rows,
  9×12 padding, 23 px icons, 16 px apart) beside the existing `compact` default.
- **`useSidebarState`** — width, collapsed, and the memory of both, handed back as a `props`
  bundle to spread onto `<Sidebar>`.
- **`Table` `stickyHeader`** — pins the header row to the top of whatever region scrolls the
  table. The wrapper switches from `overflow: hidden` to `overflow: clip` when it is on, because
  `hidden` makes the wrapper its own scrollport and a header stuck to a box that never scrolls
  looks exactly like no sticky header at all.
- **`Table` as a desktop data grid.** The table was a web table — comfortable rows, a fixed set of
  columns, no selection. It is now either, and the second half is what a file manager needs:
  - `density="compact"` — a 31 px header over 32 px rows, 12 px/600 header cells at 8×10 padding,
    13 px data cells at 7×10, single-line and ellipsised, with a 1 px rule between header columns.
    Nine rows of it occupy about the space four comfortable ones do.
  - `sort` / `onSortChange`, and `sortKey` per column — a sortable header becomes a button with an
    accent caret on the active column, and the `th` carries `aria-sort`. Ordering stays the
    caller's; the table only reports the click.
  - `sizedColumns` + `resizable` per column — `table-layout: fixed` and a 7 px drag handle on the
    header separator, with `ArrowLeft`/`ArrowRight` doing the same job from the keyboard.
    `minWidth` is the floor; `onColumnResize` reports the result.
  - `selectedKeys` + `onRowClick` / `onRowActivate` / `onRowContextMenu` — selection is a solid
    accent row that takes the cells' own secondary colours with it, double-click and `Enter` open,
    and right-click reports the point it happened at. With any of these the table becomes an ARIA
    `grid`: rows carry `aria-selected`, one tab stop lands on the selected row, and Up/Down walk
    the rows.
  - `groupOf` — a run of rows sharing a group key is headed by a sticky heading with a count
    ("Documents · 4 items"). Zebra striping is counted over the data rather than the rendered
    lines, so a heading in the middle does not restart the alternation under it.
  - `scroll` — the table owns its own scroll region inside a `radius` panel, so a list can be one
    bordered object filling the space it was given instead of a block that grows.
  - `loading` / `busyLabel` / `skeletonRows` / `emptyState` — a 3 px indeterminate bar riding the
    panel's top edge inside its corners, a floating pill naming the operation, and skeleton rows
    on a first load. A reload keeps the rows and reports over them; only a first load draws shape.
  - `rowClassName` — one extra class per row, for a state only the caller knows about.

  In `compact` the header carries no rule under it — the column separators do
  the dividing, and a horizontal border as well costs the row the half-pixel
  that keeps it at 31.
- **`Progress` `indeterminate`** — work whose end is not known. The bar sweeps a segment across the
  track (1.15 s), the ring spins an arc; both drop `aria-valuenow` entirely, which is what tells a
  screen reader there is no percentage. Under `prefers-reduced-motion` neither stops outright — a
  frozen progress indicator is a lie about whether anything is still happening — they slow to a
  pulse instead.
- **`SectionToolbar`** — the header row a *browser* wears: one slim 54 px line of chrome carrying
  `leading` controls, where the reader is as plain text, and a trailing group. The same row as
  `SectionHeader` minus the announcement, for a screen whose content already names itself.
- **`Table` `glass={false}`** now means the elevated surface, flat, and lays out its own column —
  so `scroll` works without the glass wrapper that used to supply it. A table filling a work area
  is the stage, not something floating over it.
- **`Table` `resizeLabel`** (`'Resize column'`) and **`groupCountLabel`** (`n => '${n} items'`) —
  the two strings the table used to bake in with no way to reword or translate them.
- `ChevronLeftIcon`.
- Tokens: `--lk-tracking-micro` (0.04 em, for small uppercase labels — the optical tracking in the
  system scale is far too tight for them), `--lk-weight-strong` (650), `--lk-duration-panel`
  (340 ms, a frame column changing width).

### Changed

- **A `Menu` panel is no longer glass.** A menu is chrome you have to read, and frosted it showed
  the rows sliding beneath its own labels. The panel is the solid elevated surface, and the blur
  behind it is removed outright rather than covered over.
- The package builds on install (`prepare`), so a git dependency resolves to a built `dist/`.

### Fixed

- **A group heading no longer collides with another run of the same group.** Headings were keyed by
  the group key alone, so an ordering that interleaves two groups gave two headings the same React
  key and had the rows between them duplicated or dropped. The key now carries where the run starts.
- **`Table` is one tab stop again when more than one row is selected.** Every selected row carried
  `tabIndex=0`, which makes a grid as many tab stops as it has selected rows; and a `selectedKeys`
  naming a row that is not on screen left the grid with no tab stop at all. The stop is now the
  first selected row, or the first row.
- **The opaque `Table` and `Sidebar` position their own overlays.** `.lk-table-wrap--bare` and
  `.lk-sidebar--bare` were missing the `position: relative` the glass wrapper has, so the loading
  bar, the busy pill and the sidebar's edge strip resolved against whatever positioned ancestor the
  page happened to have.
- **`SectionHeader` and `SectionToolbar` size themselves outside a `<Section>`.** Their type scale
  came from custom properties declared on `.lk-section` with no fallback, so a header rendered on
  its own dropped the declaration and fell back to the UA's.
- **The `Composer` keeps a visible focus indicator under forced colours**, where the bar's
  `box-shadow` ring is dropped and the field sets `outline: none` of its own.

- **A themed portal no longer resets an app's font.** Typography, spacing, motion and radius
  tokens were declared under `[data-theme='light']` as well as `:root`; because liquidkit themes a
  portal by putting `data-theme` on the portal element itself, every menu, toast and modal
  re-declared them and silently undid an app's override inside itself. They now live on `:root`
  alone, and `src/styles/tokens.test.ts` walks the stylesheets and fails if one moves back.
- Test setup polyfills `PointerEvent` from `MouseEvent`, which jsdom does not implement — without
  it a fired pointer event arrives with no coordinates, which is the whole content of a drag.
- **A portal no longer breaks hydration.** `useThemedPortal` made its container during render
  behind a `typeof document` check, so the server rendered nothing where the client's very first
  render already had a portal. Any provider that keeps a portal open — `ToastProvider` does, from
  the moment it mounts — therefore handed React a client tree the server HTML did not contain, and
  React discarded and re-rendered the whole document. In a Next.js app that also recreates every
  `<script>` in `<head>`, and a script React creates on the client never runs. The container is now
  made in an effect, so the first client render matches the server's and the overlay arrives one
  commit later.
- **A panel that mounts already open still measures, positions and takes focus.** Everything that
  reaches into a portaled panel — `Menu` and `Select`'s positioner, `Modal` and `Sheet`'s focus
  trap, the focus-the-first-item effects — now waits for the portal container rather than firing on
  `open` alone. Keyed on `open` they ran one commit early, against an empty ref, and had no reason
  to run again: a right-click `Menu` was left at its pre-measure `visibility: hidden`, and a dialog
  that mounted open never trapped focus.

## [0.5.0] - 2026-08-05

### Added

- **Accessibility material layer (`src/styles/a11y.css`).** Glass surfaces now answer the two OS
  settings that are actually about glass: `prefers-reduced-transparency: reduce` drops the blur and
  makes surfaces opaque, and `prefers-contrast: more` additionally gives them a defined,
  contrasting border. Previously both settings were ignored and users got the full frost regardless.
  New tokens: `--lk-glass-solid`, `--lk-scrim-solid`.
- **Gesture momentum primitives**, exported: `projectMomentum()`, `rubberband()`,
  `VelocityTracker` and `DECELERATION`. Ports of Apple's *Designing Fluid Interfaces* reference
  implementations, for building drag interactions that settle where the gesture was heading.
- **Typography tracking and leading tokens** — `--lk-tracking-*` paired to each `--lk-text-*` size,
  plus `--lk-leading-display|title|body|dense`. Tracking has to be size-specific; one fixed
  `letter-spacing` is wrong at some size. Additive: nothing applies them automatically.
- `Sheet` now has a test suite (13 cases) covering drag, dismissal, momentum and cancellation.

### Changed

- **`Sheet` drag now carries momentum.** On release the sheet settles at the detent nearest the
  *projected* resting point rather than the release point, so a flick throws it the way it does on
  iOS. At zero release velocity behaviour is unchanged — a slow drag lands exactly where it did
  before. A drag past the tallest detent now rubber-bands instead of stopping dead, and a press
  must travel 10px before it becomes a drag, so a tap on the grabber no longer nudges the sheet.

### Fixed

- **`Sheet` no longer jumps when grabbed mid-animation.** The drag start read the *target* height
  rather than the on-screen one, so grabbing a sheet that was still springing between detents
  snapped it to where it was heading before following the finger.
- `Sheet` now ends its drag on `pointercancel` / lost pointer capture. Previously an interrupted
  gesture (a system gesture, an incoming call) left the drag state armed.

## [0.4.0] - 2026-07-28

### Removed

- **BREAKING — the SVG displacement (refraction) engine is gone.** Glass surfaces are
  now a frosted `backdrop-filter` (`blur() saturate() brightness()`) plus the existing
  tint, bevel and sheen layers. The lensing only ever rendered in Chromium, cost a GPU
  pass per surface, and didn't read as convincing glass at the sizes real components
  are, so it has been removed rather than kept on life support.

  Deleted modules and exports: `displacementMapDataUri`, `glassFilterMarkup`,
  `glassFilterKey`, `useGlassFilter`, `isGlassEngineSupported`, and the types
  `GlassFilterParams`, `DisplacementMapOptions`, `UseGlassFilterOptions`,
  `UseGlassFilterResult`. The `--lk-refract`, `--lk-refract-bezel` and `--lk-dispersion`
  CSS custom properties are gone too.

  **Kept as accepted-but-ignored for one deprecation cycle** (so existing apps still
  compile): `refraction`, `dispersion`, `bezel` and `glass` on `LiquidGlass`;
  `refraction` / `dispersion` on `Button` and `GlassIcon`; `glass` on
  `GlassConfigProvider`. Each is marked `@deprecated` and warns once in development.
  They will be deleted in the next major.

### Changed

- `GlassConfigProvider`'s `performance` tier now only scales the blur radius: `high`
  and `balanced` render the full frost, `low` softens it. `resolveGlassTier()` takes
  just the tier and returns `{ blurScale }`.
- The docs playground is now a frost playground (blur / material / tint / radius), and
  the "Glass Engine" guide documents the four layers that make up a surface.

### Fixed

- Glass surfaces render their frost again. `.lk-glass__sheen` carried
  `mix-blend-mode: screen`, and a blended child turns `.lk-glass` into an isolated
  group — which makes it a *backdrop root*, so every `backdrop-filter` inside it was
  filtering an empty backdrop and silently doing nothing on every surface with `sheen`
  (the default). The blend is gone; the rim is white-on-white, so it looks the same.

### Added

- **`CodeBlock`** — a read-only source block for rendering snippets, built for chat
  transcripts and docs. Header carries the language (or a `title` filename) plus a
  copy-to-clipboard button; `showLineNumbers` adds a gutter, `wrap` soft-wraps,
  `maxLines` collapses long blocks behind a "Show all" toggle, and `hideHeader`
  floats the copy button over a bare block.
  Syntax highlighting is dependency-free (~2KB, no Prism/Shiki) so a transcript can
  mount dozens of blocks cheaply, and it is **palette-derived** — tokens are an
  accent→foreground scale, so code follows the active theme and palette instead of
  fighting it with a fixed syntax theme. Grammars ship for the curly-brace family,
  Python, Ruby, SQL, shell, JSON, YAML/TOML, CSS, HTML, Go and Rust; unknown
  languages degrade to the curly-brace grammar and `text` disables highlighting.
  The tokenizer is also exported directly as `tokenize` / `normalizeLanguage`.
- `--lk-text-caption2` (11px), extending the type scale one step below `caption`
  for dense chrome (badges, code headers).

## [0.3.3] - 2026-07-20

### Fixed

- **Crash (`Maximum update depth exceeded`) when opening a second `Menu` flyout**,
  and the same failure for any glass surface whose content re-renders (it is why a
  growing field could not live inside a glass bar). `LiquidGlass` built its callback
  ref inline with `mergeRefs(...)`, so the ref changed identity on every render;
  React detached and re-attached it each time, tearing down and rebuilding the
  `useSize` ResizeObserver and re-measuring — and any re-render fed the next. The
  merged ref is now memoised, so it keeps one identity and the observer is created
  once. Regression test asserts the element is observed exactly once across renders.
- `Menu` flyout positioning no longer hands React a new style object when the
  flyout has not moved (it also runs from a capture-phase scroll listener), and
  menu/flyout focus uses `preventScroll` so focusing a row cannot scroll an
  ancestor and re-trigger the positioner.

## [0.3.2] - 2026-07-19

### Fixed

- **Crash when continuously resizing a glass surface** (e.g. dragging a sidebar
  edge): an infinite render loop (`Maximum update depth exceeded`) unmounted the
  whole app, leaving a blank screen. Two 0.3.0 changes were reverted/reworked:
  - `useSize` deferred its ResizeObserver measurement to `requestAnimationFrame`,
    which hid the resize→layout→resize cycle from the browser's own
    ResizeObserver loop-detection. Restored the synchronous measurement (the 1px
    dead-band still guards sub-pixel jitter).
  - `useInView` set React state from inside its callback ref (which `mergeRefs`
    re-invokes every render). Reworked to hold the node in a ref and observe
    directly, so `inView` only changes from the observer callback.

## [0.3.1] - 2026-07-19

### Fixed

- Revert the size-aware filter region introduced in 0.3.0. Making the region
  percentage depend on the surface size meant it jumped at the filter-size
  buckets during a resize (e.g. dragging a sidebar edge), which on some GPUs
  flashed the surface **black** while the compositor reallocated the backdrop
  texture. The region is a fixed 170% again. Every other 0.3.0 optimization —
  off-screen pausing, filter sharing, memoization, ResizeObserver coalescing,
  the capability gate — is unchanged.

## [0.3.0] - 2026-07-19

Performance pass: the glass engine now bounds its GPU / compositor cost so pages
with many live surfaces stay smooth, **with no change to how anything looks**.

### Added

- **`GlassConfigProvider` / `useGlassConfig`** — optional app-wide glass config:
  a `performance` tier (`'high' | 'balanced' | 'low'`, default `'high'` = full
  fidelity), a `pauseOffscreen` toggle, and an app-wide `glass` override. The
  lower tiers are opt-in escape hatches for constrained devices; the default
  removes nothing.
- **`isGlassEngineSupported()`** — the exported browser-capability probe.

### Changed

- **Off-screen surfaces are paused** — a shared `IntersectionObserver` releases a
  surface's `backdrop-filter` (and its cached filter) while it is scrolled out of
  view and restores it just before it returns, bounding GPU memory to what's on
  screen. Invisible.
- **Filter definitions are shared more aggressively** — the displacement
  `<filter>` is cached by bucketed size, so many similarly-sized surfaces
  reference one definition instead of minting their own.
- **The filter region is now sized to each surface** (was a fixed 170%),
  shrinking the GPU texture for large panels with no visible change.
- **The SVG engine is skipped where it isn't honored** (Safari, Firefox) — those
  browsers get the frosted fallback directly instead of generating a filter they
  discard. Chromium / Electron are unchanged, full effect.
- **`LiquidGlass`, `Button`, `Card`, and `IconButton` are memoized**, so an
  unrelated parent re-render no longer rebuilds every glass surface on the page.

### Fixed

- The glass `ResizeObserver` can no longer drive a feedback loop on a
  continuously growing child — size updates are coalesced to one per animation
  frame.

## [0.2.0]

### Added

- 13 new stroke icons (additive) for file-manager and collapsible-sidebar UIs:
  `EyeIcon`, `DownloadIcon`, `TrashIcon`, `InfoIcon`, `ListIcon`, `CopyIcon`,
  `DuplicateIcon`, `TagIcon`, `PaletteIcon`, `RefreshIcon`, `ChevronUpIcon`,
  `ComposeIcon` (a pencil-on-note, for "compose / new chat"), and `PanelLeftIcon`
  (a sidebar/panel toggle). Built from the icons hand-rolled for The Machine's UI.

## [0.1.0]

A hardening pass turning the initial prototype into a publish-ready library —
the first published release.

### Added

- **Preset themes** — six named palette themes (`aurora`, `indigo`, `orchid`,
  `amber`, `glacier`, `rose`), each with a full **light and dark** variant,
  shipped in an optional `@hamidrezazargham/liquidkit/themes.css` (zero cost unless imported).
  Palette and mode are independent axes: set `data-palette="…"` (or
  `<ThemeProvider defaultPalette="…">`) and the light/dark toggle switches the
  theme's two variants. `ThemeProvider` gains `palette`/`setPalette` and a
  `defaultPalette` prop (persisted under `` `${storageKey}-palette` ``);
  portaled overlays mirror the active palette. The `themePresets` list is
  exported for building a theme picker.
- **Raw palette swatches** — the named colors behind the presets are exposed
  on their own: a typed `palettes` JS export (`palettes.amber.flameAmber`) and
  matching CSS custom properties in an optional `@hamidrezazargham/liquidkit/palettes.css`
  (`--lk-amber-flame-amber`). Swatches are grouped by palette without repeating
  the palette name; `aurora` merges its three source groups (Ice · Forest ·
  Borealis) into one palette.
- **Next.js / React Server Components support** — the library build is marked
  `"use client";`, so components can be imported from Server Components.
- **Right-to-left (RTL) support** across the component set via CSS logical
  properties; transform-driven parts (Switch thumb, Tabs indicator) flip under
  `dir="rtl"`.
- **Focus management** for `Modal` and `Sheet`: focus trap, initial focus,
  focus restoration on close, and `aria-labelledby`.
- **Keyboard navigation** (arrow keys + Home/End, roving tabindex) for `Menu`,
  `Select`, `Tabs`, and `TabBar`.
- **Portaled dropdowns** — `Menu` and `Select` panels render to the document
  body with anchored positioning and flip-on-overflow, so they no longer clip
  inside `overflow: hidden` or scrolling ancestors.
- **Themed portal container** so body-portaled overlays (`Modal`, `Sheet`,
  `Toast`, dropdowns) follow the chosen theme instead of the OS color scheme.
- **Showcase templates** — `PhoneFrame` and `MacWindow`.
- **Consistent prop & ref forwarding** across components (correct HTML
  attribute typing, `forwardRef`, `...rest` spread).
- **Tests** — data-driven smoke tests over every export plus interaction tests
  (Vitest + Testing Library), with coverage reporting.
- **Tooling** — ESLint (typescript-eslint, react-hooks, jsx-a11y), Prettier,
  and a GitHub Actions CI workflow (type-check, lint, format, test, build).
- **Publish-readiness** — `prepublishOnly`, `engines`, and `publishConfig` in
  `package.json`.
- **Project hygiene** — `CHANGELOG.md`, `CONTRIBUTING.md`, `.editorconfig`, and
  a (manual) GitHub Pages docs-deploy workflow.

### Changed

- README: corrected the component / icon / template counts, documented the full
  component list, and added Next.js usage and accessibility notes.
- `Modal` and `Sheet` scrims now read a themeable `--lk-scrim` token (light/dark
  aware) instead of a hardcoded `rgba(0, 0, 0, …)`, so the backdrop dim follows
  the theme and can be overridden.

### Fixed

- Theme hydration flash — `localStorage` / `matchMedia` reads are now
  mount-gated to avoid an SSR/client markup mismatch.
- Portaled overlays no longer fall back to the OS color scheme when they escape
  the theme provider wrapper.
- `Toast` error variant announces assertively (`role="alert"`).
- `StatTile` and `List` glass surfaces no longer shrink-wrap (inline-flex fix).

[Unreleased]: https://github.com/hamidrezazargham/liquidkit/commits/main
