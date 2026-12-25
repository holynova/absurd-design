# 荒诞日常 · Absurd Daily

[English](README.md) · [打开画廊](https://absurd-design.xiaosang.cc/) · [源码](https://github.com/holynova/absurd-design)

有人把锅当耳机，有人爬上路灯给月亮换灯泡，还有圣诞老人老老实实排队取快递。六辑共 235 张 AI 生成的虚构影像，从日用品改造一路走到不可能的风景与圣诞日常。

![首页展示三轮车运云和四件日常发明](assets/screenshot.png)

## 看图

按辑筛选，输入中文标题或编号查找作品。按左右方向键或滑动切换，按 Esc 退出大图。点爱心把作品收藏在当前浏览器，也可以复制单图链接、保存二维码分享卡或下载全尺寸 WebP。列表优先加载缩略图。

## 本地运行

需要 Node.js 22 或更高版本、pnpm 和 Python 3。静态站点已包含每张作品的两种尺寸。

```sh
pnpm install --frozen-lockfile
pnpm run check
pnpm run preview
```

打开[本地画廊](http://127.0.0.1:4186/)。正式站使用 Umami 统计访问量。当前版本为 1.0.2。

<img width="148" src="assets/qr.png" alt="扫码打开画廊">
