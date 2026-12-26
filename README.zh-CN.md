# 荒诞日常 · Absurd Daily

[English](README.md) · [打开画廊](https://absurd-design.xiaosang.cc/) · [源码](https://github.com/holynova/absurd-design)

有人在海边卷起浪花，有人开着收割机在面碗里收葱，龙舟队员还得一起倒车入库。八辑共 515 张 AI 生成的虚构影像。

- 第七辑「百景」收录 100 张新作（236–335），从街边摊、菜市场、火车站逛到办公室和深夜街头。
- 第八辑「节日」收录 180 张新作（336–515），元旦、春节、元宵节、清明节、劳动节、儿童节、端午节、七夕、中秋节、国庆节、万圣节、圣诞节、情人节、妇女节、母亲节、父亲节、教师节、重阳节各 10 张。原圣诞辑的 25 张（211–235）另计。

![首页展示海浪卷边与街头百业](assets/screenshot.png)

## 看图

按辑筛选，按主题浏览，输入中文标题、主题或编号查找作品。按左右方向键或滑动切换，按 Esc 退出大图。点爱心把作品收藏在当前浏览器，也可以复制单图链接、保存二维码分享卡或下载全尺寸 WebP。列表优先加载缩略图。

## 本地运行

需要 Node.js 22 或更高版本、pnpm 和 Python 3。静态站点已包含每张作品的两种尺寸。

```sh
pnpm install --frozen-lockfile
pnpm run check
pnpm run preview
```

打开[本地画廊](http://127.0.0.1:4186/)。正式站使用 Umami 统计访问量。当前版本为 1.1.1。

<img width="148" src="assets/qr.png" alt="扫码打开画廊">
