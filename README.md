# Absurd Daily · 荒诞日常

[简体中文](README.zh-CN.md) · [Open gallery](https://absurd-design.xiaosang.cc/) · [Source](https://github.com/holynova/absurd-design)

Wring out a raincloud, flip a crepe on the Moon and help a T. rex pick up a peanut with extra-long chopsticks. Explore 1,200 fictional AI photographs in 33 volumes.

## Volumes 14–33

Each volume contains ten photographs. The links open the first image of each volume. Choose 选辑 in the gallery to browse one volume at a time.

| 14–18 | 19–23 | 24–28 | 29–33 |
|---|---|---|---|
| [14 · Weather Service](https://absurd-design.xiaosang.cc/#1001) | [19 · Freshwater Games](https://absurd-design.xiaosang.cc/#1051) | [24 · Snowman Town](https://absurd-design.xiaosang.cc/#1101) | [29 · Dinosaurs in Town](https://absurd-design.xiaosang.cc/#1151) |
| [15 · Shop Cats](https://absurd-design.xiaosang.cc/#1011) | [20 · Rooftop Farms](https://absurd-design.xiaosang.cc/#1061) | [25 · The Bamboo Store](https://absurd-design.xiaosang.cc/#1111) | [30 · Lunar Night Market](https://absurd-design.xiaosang.cc/#1161) |
| [16 · Porcelain Town](https://absurd-design.xiaosang.cc/#1021) | [21 · Underground](https://absurd-design.xiaosang.cc/#1071) | [26 · Hot Pot Harbor](https://absurd-design.xiaosang.cc/#1121) | [31 · Giant Lost and Found](https://absurd-design.xiaosang.cc/#1171) |
| [17 · Urban Wildlife](https://absurd-design.xiaosang.cc/#1031) | [22 · Board Games](https://absurd-design.xiaosang.cc/#1081) | [27 · Vegetable Orchestra](https://absurd-design.xiaosang.cc/#1131) | [32 · Idioms in Action](https://absurd-design.xiaosang.cc/#1181) |
| [18 · Sound Workshop](https://absurd-design.xiaosang.cc/#1041) | [23 · Express Delivery](https://absurd-design.xiaosang.cc/#1091) | [28 · Indoor Landscapes](https://absurd-design.xiaosang.cc/#1141) | [33 · After Hours](https://absurd-design.xiaosang.cc/#1191) |

## Earlier volumes

- Volume 11, **Neighbors** (716–815), starts with a [clockwork rooster](https://absurd-design.xiaosang.cc/#716) and ends with a [late-night snack paid for by moonlight](https://absurd-design.xiaosang.cc/#815).
- Volume 12, **On the Road** (816–915), follows [braided rails](https://absurd-design.xiaosang.cc/#816) to a riverside inn, a salt lake and a [mountaintop observatory](https://absurd-design.xiaosang.cc/#915).
- Volume 13, **Into Dreams** (916–1000), begins at [a checkpoint for sleepiness](https://absurd-design.xiaosang.cc/#916). The [final five pictures](https://absurd-design.xiaosang.cc/#996) bring back the man with saucepan headphones from [picture one](https://absurd-design.xiaosang.cc/#1) for [picture 1,000](https://absurd-design.xiaosang.cc/#1000).

- Volume 9, **Everyday Theatre** (516–615), opens at a [breakfast stall](https://absurd-design.xiaosang.cc/#516) and ends with a [quilt big enough for an apartment block](https://absurd-design.xiaosang.cc/#615).
- Volume 10, **Nature at Work** (616–715), visits a [cloud factory](https://absurd-design.xiaosang.cc/#616), a forest post office and an underwater neighborhood before catching the [bus back to Earth](https://absurd-design.xiaosang.cc/#715).

- Volume 7 adds 100 scenes (236–335) in ten settings, from produce markets to late-night streets.
- Volume 8 adds 180 photographs (336–515) for eighteen holidays, ten per holiday. The original 25-picture Christmas special (211–235) stays in volume 6.

![A neighbor wrings out a raincloud on the gallery homepage](assets/screenshot.png)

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

Open [localhost:4186](http://127.0.0.1:4186/). The production site uses Umami for traffic statistics. Version 1.5.0.

<img width="148" src="assets/qr.png" alt="Scan to open the gallery">
