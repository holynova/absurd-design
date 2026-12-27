# Absurd Daily · 荒诞日常

[简体中文](README.zh-CN.md) · [Open gallery](https://absurd-design.xiaosang.cc/) · [Source](https://github.com/holynova/absurd-design)

Wind up the rooster at dawn, braid the railway tracks and buy five more minutes of sleep at the corner shop. Explore 1,000 fictional AI photographs across thirteen volumes.

- Volume 11, **Neighbors** (716–815), starts with a [clockwork rooster](https://absurd-design.xiaosang.cc/#716) and ends with a [late-night snack paid for by moonlight](https://absurd-design.xiaosang.cc/#815).
- Volume 12, **On the Road** (816–915), follows [braided rails](https://absurd-design.xiaosang.cc/#816) to a riverside inn, a salt lake and a [mountaintop observatory](https://absurd-design.xiaosang.cc/#915).
- Volume 13, **Into Dreams** (916–1000), begins at [a checkpoint for sleepiness](https://absurd-design.xiaosang.cc/#916). The [final five pictures](https://absurd-design.xiaosang.cc/#996) bring back the man with saucepan headphones from [picture one](https://absurd-design.xiaosang.cc/#1) for [picture 1,000](https://absurd-design.xiaosang.cc/#1000).

- Volume 9, **Everyday Theatre** (516–615), opens at a [breakfast stall](https://absurd-design.xiaosang.cc/#516) and ends with a [quilt big enough for an apartment block](https://absurd-design.xiaosang.cc/#615).
- Volume 10, **Nature at Work** (616–715), visits a [cloud factory](https://absurd-design.xiaosang.cc/#616), a forest post office and an underwater neighborhood before catching the [bus back to Earth](https://absurd-design.xiaosang.cc/#715).

- Volume 7 adds 100 scenes (236–335) in ten settings, from produce markets to late-night streets.
- Volume 8 adds 180 photographs (336–515) for eighteen holidays, ten per holiday. The original 25-picture Christmas special (211–235) stays in volume 6.

![Gallery with the thousandth photograph and scenes from a Shanghai alley](assets/screenshot.png)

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

Open [localhost:4186](http://127.0.0.1:4186/). The production site uses Umami for traffic statistics. Version 1.4.0.

<img width="148" src="assets/qr.png" alt="Scan to open the gallery">
