# Absurd Daily · 荒诞日常

[简体中文](README.zh-CN.md) · [Open gallery](https://absurd-design.xiaosang.cc/) · [Source](https://github.com/holynova/absurd-design)

A man rolls up the surf like a carpet. A combine harvests scallions in a bowl of noodles. A dragon boat crew tries to park. Explore 515 fictional AI photographs across eight volumes.

- Volume 7 adds 100 scenes (236–335) in ten settings, from produce markets to late-night streets.
- Volume 8 adds 180 photographs (336–515) for eighteen holidays, ten per holiday. The original 25-picture Christmas special (211–235) stays in volume 6.

![Gallery with the rolled-up surf and street scenes](assets/screenshot.png)

## Browse

Browse by volume and theme, or search by Chinese title, theme or image number. Use the arrow keys or swipe to change pictures and Escape to close. Heart a picture to keep it in this browser. Copy a direct link, save a QR share card or download the full-size WebP. The gallery loads thumbnails first.

## Run locally

Use Node.js 22+, pnpm and Python 3. The website is static. The checked-in assets include both sizes of every picture.

```sh
pnpm install --frozen-lockfile
pnpm run check
pnpm run preview
```

Open [localhost:4186](http://127.0.0.1:4186/). The production site uses Umami for traffic statistics. Version 1.1.1.

<img width="148" src="assets/qr.png" alt="Scan to open the gallery">
