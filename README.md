# 霍格沃茨 · 冬日

[在线游览](https://wendyue237.github.io/hogwarts-winter/)　·　[下载离线版 ZIP](https://wendyue237.github.io/hogwarts-winter/hogwarts-winter-offline.zip)

沿黑湖看雪落在塔尖上，等城堡亮灯，再乘一艘提灯小船去礼堂。主城、庭院、村庄、球场和室内均由 Three.js 实时渲染。建筑依据提供的冬景参考图重新建模，背面、桥梁和部分空间按游览需要补全。

## 打开与游览

- **离线游览**　下载并解压上方的 ZIP，双击 `霍格沃茨·冬日.html` 即可离线游览。三维画面需要 WebGL 2，如果浏览器无法创建 WebGL 2 上下文，会打开场景参考图册。
- **从源码启动**　已有依赖时可双击 `启动霍格沃茨.command`，然后访问 [本机 5175 端口](http://127.0.0.1:5175/)。首次安装见下方命令。
- **第一次游览**　用右上角的「暮色」看黑湖倒影，再点「乘提灯小船入学」。行程从黑湖经船屋、临湖石阶到大礼堂，约一分钟，可以暂停或跳过当前路段。退出会恢复出发前的视角和光线。系统启用减少动态效果时，镜头过渡及乘船各段会缩短。
- **六处取景**　用画面下方的前后箭头切换全景、湖畔、地图、庭院、霍格莫德和飞览。「漫游」自动依次游览，拖动画面即可接管镜头。地图上的地点名可点选。球场在城堡东侧空地。
- **城堡内部**　点左上角「大礼堂」或「魔药教室」直接进入。点「学院宿舍」可选格兰芬多、斯莱特林、赫奇帕奇、拉文克劳的公共休息室。点「探索 → 城堡导览」查看全部七处室内，包括邓布利多办公室。点任意地点的实景图或名称即可前往。
- **室内漫游**　用「切换地点」在七处室内直接往返，「返回城堡」回到出发处。点击陈设可查看说明。大礼堂可切换经典宴会、圣诞盛宴与万圣节，仰望烛海或在名册上留名，名册保存在当前浏览器中。
- **建筑细节**　点金色光点直接进屋。点击建筑或打开「探索 → 建筑目录」可在 20 个条目间选择、阅读介绍并进入单体鉴赏。主塔、拉文克劳塔、礼堂等建筑也可以从介绍里前往对应的室内地点。「参考原图」随当前地点切换。
- **光影与声音**　「探索 → 环境设置」调整雪量和环境动画。按 `M` 或在「探索」中打开声音，风声会随飞行速度变化，木码头、石阶、雪路与地毯各有脚步声。在船上举起提灯会听到岸边的回铃。「探索」也可保存无界面的 PNG。原始素材和参考图随离线版本一同打包。

## 操作

| 场景 | 键盘、鼠标与触屏 |
| --- | --- |
| 外景 | 拖动观察，滚轮或双指缩放。左右方向键切换取景，`1`、`2`、`3` 依次切换冬日、暮色、夜景 |
| 庭院和霍格莫德 | 拖动原地转身，`W A S D` 步行。手机可长按方向键移动 |
| 礼堂和其他室内 | 拖动环顾，`W A S D` 或方向键移动，触屏可长按方向键。点选物品后可关闭说明继续走动 |
| 探索 → 第一视角飞行 | 扫帚、夜骐、龙和猫头鹰可随时切换。拖动转向，`W S` 前后，`A D` 横移，`Q E` 下降和上升，`Shift` 加速。手机使用下方飞行键 |
| 取景与返回 | `H` 隐藏或恢复界面，`P` 保存画面，`F` 切换全屏。`R` 回到外景全景或室内入口，`Esc` 逐层关闭面板、停止当前游览或返回外景 |

## 本机开发与构建

```sh
npm install
npm run dev -- --port 5175
```

```sh
npm test
npm run build
npm run build:offline
```

网页版本输出到 `dist/`，通过静态服务器访问。独立版本输出到 `dist-offline/霍格沃茨·冬日.html`，可复制到其他电脑直接打开。使用 `node scripts/build-offline.mjs <输出文件路径>` 可自定义输出位置。

## 场景结构

- `src/main.js`、`winter-views.js`、`exploration-ui.js` 负责渲染循环、横竖屏构图、游览和面板。标注与单体镜头在 `grounds-labels.js`、`winter-gallery.js`。
- `world.js`、`gothic-surfaces.js`、`highlands.js`、`winter-surfaces.js` 构建城堡、石窗、山体、积雪和岩壁。近景松树与山林在 `lake-firs.js`、`spruces.js`。
- `winter-sky.js`、`night-lighting.js`、`winter-weather.js` 和 `winter-optics.js` 处理天空、日照、灯火、飘雪、雾、景深与辉光。硬件不支持浮点渲染目标时走直接渲染路径。`resolution-budget.js` 根据持续帧耗时调整渲染分辨率。
- `black-lake.js`、`lake-boats.js`、`landing-details.js`、`arrival-route.js` 和 `arrival-lantern.js` 管理黑湖、倒影、提灯小船和入学镜头。
- `clock-court.js`、`hogsmeade.js`、`winter-stadium.js` 负责庭院、村庄与球场。`walking.js`、`flying.js` 和 `flight-models.js` 负责步行与飞行。
- `interior-guide.js`、`portals.js`、`hall.js`、`common-rooms.js`、`room-builder.js` 和 `encounter-builder.js` 负责室内导航、漫游、家具及灯光。彩窗、挂饰、织物分别见 `leaded-glass.js`、`hall-festivities.js`、`woven-textiles.js`。

参考项目为本地《御影神社》。同源的两张 HDR 天空、岩石等 CC0 材质详见[天空来源](src/assets/sky/CREDITS.md)和[表面材质来源](src/assets/winter/CREDITS.md)。参考图用于原图对照和无 WebGL 2 时的图册。

入口楼层与空间关系参照原著和官方补充设定。外部建筑布局为原创艺术化重建，未宣称电影或小说具有精确的同一张平面地图。位置依据：[学院休息室](https://www.harrypotter.com/features/everything-we-know-about-the-hogwarts-common-rooms)、[赫奇帕奇](https://www.harrypotter.com/writing-by-jk-rowling/hufflepuff-common-room)、[拉文克劳](https://www.harrypotter.com/fact-file/locations/the-ravenclaw-common-room)。

---

## GitHub Pages

`main` 分支存放源码，`gh-pages` 分支存放网站和离线下载包。每次运行 `npm run deploy` 都会重新构建这两份成品。
资源路径使用 Vite 的相对 `base`，支持仓库子目录，无需单独的服务器或密钥。
配置依据：[Vite 静态部署](https://vite.dev/guide/static-deploy)与 [GitHub Pages 分支发布](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。

更新网站需要 Node.js、Git 和仓库写权限。

```sh
npm install
# 修改代码后提交源码
git add .
git commit -m "Update Hogwarts"
git push origin main
# 测试、构建并发布；GitHub 完成 Pages 部署后生效
npm run deploy
```

## 其他部署

[2026 年 9 月的 Vercel 版本](https://hogwarts-winter.vercel.app/) 单独发布，未连接 Git 自动部署。请使用顶部的 GitHub Pages 链接游览本次更新的冬景版。
