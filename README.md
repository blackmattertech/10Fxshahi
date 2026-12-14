# Ten Fabrics × Shahi Exports

Premium horizontal-scrolling executive presentation for **Ten Fabrics E.E.** (Athens, Greece) and the strategic partnership opportunity with **Shahi Exports** (India).

## Stack

- React (JavaScript) + Vite
- GSAP (Observer + ScrollTrigger)
- Lucide React
- Custom CSS design system (no UI kit)

## Run

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

## Navigation

- Mouse wheel / trackpad
- Keyboard: ← →, Space, Backspace, Home, End
- Touch swipe
- Bottom slide indicators + arrows
- Full Screen (top right) via Fullscreen API, with CSS fallback

## Structure

```
src/
  components/   Navigation, progress, fullscreen, reveal helpers
  slides/       Eight full-viewport presentation slides
  hooks/        Presentation navigation + fullscreen
  animations/   GSAP config + entrance timelines
  styles/       Brand tokens + presentation CSS
  assets/       Logo, OS screenshots, showroom image slots
```

## Assets

Showroom photography was not available in the project folder at build time. Drop files into `src/assets/images/` using the names in that folder’s README, then wire them in the Hero and Showroom slides.

Real **10 Fabrics OS** screenshots are already included on Slide 06.

## Design system

- Teal `#0A6C7C`
- Soft yellow `#FEFCA8`
- Olive `#D6D567`
- White `#FFFFFF`
- Typography: SF Pro Display / SF Pro Text via Apple system fonts (`-apple-system`), with Segoe UI / Roboto fallbacks
