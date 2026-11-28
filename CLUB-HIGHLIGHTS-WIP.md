# Club Highlights carousel — work in progress

This branch holds the unfinished **Club Highlights** section. It is parked here
deliberately: GitHub Pages publishes only `main`, so nothing on this branch is
built, run, or reachable from umdacs.org. `main` carries none of it.

> Note: the repository itself is on GitHub, so this branch is visible to anyone
> who can see the repo. It is off the live site, not private.

## Resume where we left off

```bash
git checkout club-highlights-wip     # everything below comes back
# preview it:
node serve.mjs                       # or any static server on the repo root
```

To fold it into the live site later, merge this branch into `main`.

## What is on this branch and not on main

### 1. Section swap
- **Removed** the `Resources & Highlights` section (`id="resources"`) — the three
  cards (Undergraduate Research, Speaker Series Archive, Resource Database) and
  the "Open the Resource Database" button.
- **Added** `Club Highlights` (`id="highlights"`), placed directly before
  Tutoring. Band color `bg-acs-cream`; three `posts-18` watermark tiles matching
  the pattern every other section uses.

The nav links to `resources/` (the standalone page) in both the desktop and
mobile menus are untouched and still work — only the homepage section went away.

### 2. Nav
- `Highlights` link added between Events and Tutoring, desktop and mobile.
- `'highlights'` registered in the scroll-spy `sections` array.
- **Unverified:** the desktop nav is 7 links wide with this change. The existing
  code comment notes the row was already moved from `md` to `lg` because six
  links would not fit at 768px, so 1024–1100px is worth eyeballing. If it
  crowds, drop `gap-7` to `gap-5` or push the breakpoint to `xl`.

### 3. Carousel
Three slides, auto-rotating every 5.5s with a 0.55s cross-fade. Pauses on hover,
on keyboard focus, and when scrolled out of view. Prev/next arrows plus three
indicator bars. Slides live in the markup rather than being built by script, so
the captions are real page content and the first one reads with JS off.
`prefers-reduced-motion` disables rotation and transitions.

Implementation notes worth keeping:

- Photos and caption blocks are stacked into one grid cell via
  `.hl-stack > * { grid-area: 1 / 1 }`. Inactive slides use `visibility: hidden`,
  not opacity alone, so they leave the tab order and the accessibility tree.
- Indicator state is driven entirely by `aria-current`, so the script sets one
  attribute and never juggles utility classes.
- **The frame takes the shape of the active photo.** The three photos are not
  the same shape and no single frame fits them all: cropping the Wang Lab group
  shot to a shared ratio clips the people on both ends, because the group spans
  the full width of the original. Height rides on `padding-top` (a percentage
  padding transitions smoothly everywhere, `aspect-ratio` does not) and is set
  inline for the first slide so the card never resizes on load. The script reads
  each slide's ratio from `data-ratio`, so the first paint is correct before any
  photo downloads.

#### Known trade-off, unresolved
Because the frame follows the photo, the card changes height as it rotates —
roughly 490px → 765px → 560px on desktop, animated over 500ms. Content below
shifts with it. The alternatives, if that movement is worse than the cost:

| Approach | Height | Cost |
|---|---|---|
| Frame follows photo *(current)* | changes per slide | card and page content move every rotation |
| Fixed `aspect-[5/4]` | stable | Wang Lab gets 6.7% bars top and bottom; Mole Day 13.4% at the sides |
| Fixed `aspect-[1.444]` | stable | Wang Lab and Speaker perfect; Mole Day gets 36.7% side bars |
| Crop everything to one ratio | stable, no bars | clips people — rejected |

An earlier version filled the leftover space with a blurred, over-scaled copy of
the photo. It was removed when the frame became dynamic; worth remembering if a
fixed frame is chosen instead.

#### A bug already fixed here, do not reintroduce
`aspect-ratio` was first put on the grid container itself. `aspect-ratio` only
sets a *preferred* size, and a grid container's automatic minimum size still
lets tall content stretch it — so the stack took the height of the tallest slide
(the Mole Day portrait) and every shorter photo sat centred in it between two
bands. Whatever owns the ratio must not also be the grid.

## Photos

Originals are in `Club Highlight Pictures/`, untouched. The served copies in
`images/highlights/` were rebuilt from them with a 1600px long edge at quality
85, EXIF rotation baked into the pixels (the Speaker Series original is stored
landscape with an orientation flag; resaving drops EXIF, so an unbaked copy
displays sideways). Crops removed empty ceiling, floor and bare wall only —
never a person.

| File | Original | Served | Crop |
|---|---|---|---|
| `wang-lab-tour.jpg` | 1170×810, 0.27 MB | 1170×810, 211 KB | none |
| `mole-day.jpg` | 3456×4608, 2.91 MB | 1463×1600, 294 KB | top 18% (ceiling + wall) |
| `speaker-series.jpg` | 4032×3024 EXIF 6, 2.59 MB | 1600×1280, 324 KB | top 30% ceiling, bottom 10% carpet |

To swap a photo: drop the new file in `images/highlights/`, update the `<img>`
`width`/`height` to its real pixel size, and update `data-ratio` on the slide to
`width / height`.

## Not finished / not checked

- Never rendered in a real browser. The Chrome extension was unavailable for the
  whole session, so everything was verified statically: both inline scripts pass
  `node --check`, document tag balance is clean, div counts balance, and every
  asset serves 200 over a local static server. The cross-fade timing, the height
  animation, the nav fit, and real mobile breakpoints are all unconfirmed.
- Captions are the three supplied for Wang Lab, Mole Day and Perry Gerakines.
- The section heading eyebrow reads "From This Year" — placeholder wording.
