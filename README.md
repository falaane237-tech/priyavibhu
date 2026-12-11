# Priya ❤️ Vibhu — Wedding Countdown Website

A handcrafted, fully responsive wedding celebration site. Open `index.html` in any modern browser — no build step, no dependencies, no server required.

## What's inside

```
index.html          All content & sections
css/style.css       The full design system & responsive layout
js/main.js          Countdowns, gallery, surprise, music, animations
assets/             Five original SVG gallery artworks (placeholders)
```

## The two countdowns

Both timers are accurate to **Asia/Kolkata (IST)** and update every second. They never go negative — once a date arrives, the card switches to a celebration message.

To change the ceremony times, open `js/main.js` and edit the `EVENTS` object at the top:

```js
const EVENTS = {
  engagement: {
    target: '2027-02-10T00:00:00+05:30', // date + time in IST
    ...
  },
  wedding: {
    target: '2027-02-15T00:00:00+05:30',
    ...
  }
};
```

Only the `target` strings need changing (keep the `+05:30` offset). The calendar buttons build their `.ics` files from the same dates, so remember to update `calendarDate` / `calendarEnd` too.

## Editable venue & ceremony details

In `index.html`, find the two celebration cards (section id `celebration`). Look for:

```html
<!-- EDIT HERE: update the ceremony time once confirmed -->
<!-- EDIT HERE: update the venue once confirmed -->
```

The countdown cards also contain a small note reading “Counting to midnight… IST” — update or remove it when timings are confirmed.

## Replacing the gallery placeholders

The gallery intentionally uses original floral illustrations, not photographs. To add real photos:

1. Put your images in `assets/` (e.g. `assets/priya-vibhu-01.jpg`).
2. Replace the `src` of the relevant `<img>` in the gallery section of `index.html`.
3. Update that image's `alt` text and the gallery button's `data-caption` / `aria-label`.

The lightbox automatically uses whatever `<img>` is inside each gallery button, so no JavaScript changes are needed. Recommended aspect ratio: 4:5 portrait, roughly 1000 × 1250 px.

## Music

Background music is **generated live in the browser** with the Web Audio API — a soft, slow D-major piano-like ambience. Nothing autoplays: audio only begins when a visitor taps **Music Off**. Click again to pause. No audio files are needed.

## Other notes

- The design honours `prefers-reduced-motion`.
- The surprise letter, gallery lightbox and mobile menu are keyboard accessible (Esc closes overlays, arrow keys navigate photos).
- SEO metadata, Open Graph tags and JSON-LD event data are included in `<head>`.
- Fonts load from Google Fonts; elegant serif fallbacks are defined if offline.
