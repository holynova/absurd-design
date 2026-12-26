# Absurd Daily · 荒诞日常

[简体中文](README.zh-CN.md) · [Open gallery](https://absurd-design.xiaosang.cc/) · [Source](https://github.com/holynova/absurd-design)

A man rolls up the surf like a carpet. A combine harvests scallions in a bowl of noodles. A dragon boat crew tries to park. Explore 515 fictional AI photographs across eight volumes.

- Volume 7 adds 100 scenes (236–335) in ten settings, from produce markets to late-night streets.
- Volume 8 adds 180 photographs (336–515) for eighteen holidays, ten per holiday. The original 25-picture Christmas special (211–235) stays in volume 6.

![Gallery with the rolled-up surf and street scenes](assets/screenshot.png)

## Browse

Browse by volume and theme, or search by Chinese title, theme or image number. On a phone, tap a picture to open the full-screen viewer. Swipe left or right to browse, tap to hide the controls, and double-tap or pinch to zoom. Drag to pan. Zoom back out and swipe down to return to the gallery. On desktop, use the arrow keys to browse and Escape to close.

Download saves the full-size WebP. Browsers that support file sharing can also send a JPEG through the system share sheet. You can copy a direct link or save a QR share card. Favorites stay in this browser.

The viewer shows a thumbnail while the full-size image decodes. It preloads thumbnails for the previous and next pictures.

## Run locally

Use Node.js 22+, pnpm and Python 3. The website is static. The checked-in assets include both sizes of every picture.

```sh
pnpm install --frozen-lockfile
pnpm run check
pnpm run preview
```

Open [localhost:4186](http://127.0.0.1:4186/). The production site uses Umami for traffic statistics. Version 1.2.0.

<img width="148" src="assets/qr.png" alt="Scan to open the gallery">
