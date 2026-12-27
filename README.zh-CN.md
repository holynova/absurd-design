# 荒诞日常 · Absurd Daily

[English](README.md) · [打开画廊](https://absurd-design.xiaosang.cc/) · [源码](https://github.com/holynova/absurd-design)

清早给公鸡上发条，出门给铁轨扎辫子，睡前到小卖部买五分钟懒觉。十三辑共 1000 张 AI 生成的虚构影像。

- 第十一辑「街坊」收录 100 张（716–815）。从[弄堂的第一声鸡鸣](https://absurd-design.xiaosang.cc/#716)开始，逛过花鸟市场和五金店，最后在宵夜摊[刷月亮结账](https://absurd-design.xiaosang.cc/#815)。
- 第十二辑「远行」收录 100 张（816–915）。沿着[扎了辫子的铁轨](https://absurd-design.xiaosang.cc/#816)出发，住水乡客栈、逛盐湖，天亮前[哄星星睡觉](https://absurd-design.xiaosang.cc/#915)。
- 第十三辑「入梦」收录 85 张（916–1000）。过了[睡意安检](https://absurd-design.xiaosang.cc/#916)，家具出逃，影子放假。最后五张[「千张之约」](https://absurd-design.xiaosang.cc/#996)里，[第一张里戴锅当耳机的大叔](https://absurd-design.xiaosang.cc/#1)又回到了[《千家灯火》](https://absurd-design.xiaosang.cc/#1000)里。

- 第九辑「人间有戏」收录 100 张（516–615）。从[早点铺](https://absurd-design.xiaosang.cc/#516)逛到旧货市场、理发店、小剧场和博物馆，最后回家[给整栋楼盖好被子](https://absurd-design.xiaosang.cc/#615)。
- 第十辑「山海营业」收录 100 张（616–715）。从[云端工厂](https://absurd-design.xiaosang.cc/#616)出发，路过沙漠、渔港、冰川和海底社区，最后坐上[下班回地球](https://absurd-design.xiaosang.cc/#715)的公交车。

- 第七辑「百景」收录 100 张（236–335），从街边摊、菜市场、火车站逛到办公室和深夜街头。
- 第八辑「节日」收录 180 张（336–515），元旦、春节、元宵节、清明节、劳动节、儿童节、端午节、七夕、中秋节、国庆节、万圣节、圣诞节、情人节、妇女节、母亲节、父亲节、教师节、重阳节各 10 张。原圣诞辑的 25 张（211–235）另计。

![画廊首页展示第 1000 张《千家灯火》和弄堂清晨系列](assets/screenshot.png)

## 看图

按辑筛选，按主题浏览，输入中文标题、主题或编号查找作品。手机上点开图片即可全屏浏览。左右滑动切图，轻点隐藏或显示工具栏，双击或双指缩放，放大后可拖动查看细节。还原后向下滑动返回列表。桌面端可用左右方向键切图，按 Esc 退出。

点「下载大图」保存全尺寸 WebP。支持文件分享的浏览器还可以从「分享」选择「分享图片」，通过系统面板发送 JPG。也可以复制单图链接或保存二维码分享卡。收藏只保存在当前浏览器。

看图时先显示缩略图，高清图解码完成后再替换。只预取相邻作品的缩略图。

## 本地运行

需要 Node.js 22 或更高版本、pnpm 和 Python 3。静态站点已包含每张作品的两种尺寸。

```sh
pnpm install --frozen-lockfile
pnpm run check
pnpm run preview
```

打开[本地画廊](http://127.0.0.1:4186/)。正式站使用 Umami 统计访问量。当前版本为 1.4.0。

<img width="148" src="assets/qr.png" alt="扫码打开画廊">
