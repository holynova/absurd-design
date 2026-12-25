# Absurd Daily · 荒诞日常

[简体中文](README.zh-CN.md) · [Open gallery](https://absurd-design.xiaosang.cc/) · [Source](https://github.com/holynova/absurd-design)

A commuter wears a saucepan as headphones. A repair crew changes the moon. Explore 235 AI-generated photographs across six volumes, from improvised household fixes and impossible landscapes to a Christmas special where Santa waits in line at a parcel locker. The scenes are fictional.

![Gallery with a cloud on a tricycle and four everyday inventions](assets/screenshot.png)

## Browse

Filter by volume or search a title in Chinese or an image number. Use the arrow keys or swipe to change pictures and Escape to close. Heart a picture to keep it in this browser. Copy a direct link, save a QR share card or download the full-size WebP. The gallery loads thumbnails first.

## Run locally

Use Node.js 22+, pnpm and Python 3. The website is static. The checked-in assets include both sizes of every picture.

```sh
pnpm install --frozen-lockfile
pnpm run check
pnpm run preview
```

Open [localhost:4186](http://127.0.0.1:4186/). The production site uses Umami for traffic statistics. Version 1.0.2.

<img width="148" src="assets/qr.png" alt="Scan to open the gallery">
