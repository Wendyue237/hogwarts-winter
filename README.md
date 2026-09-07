# 霍格沃茨 · 冬日

根据提供的霍格沃茨冬景图，使用 Three.js 原创建模的交互式网页。模型为艺术化重建，并非影视原始资产；背面、遮挡部分与石桥按场景需要补全。

## 打开

双击本目录的 `启动霍格沃茨.command`，然后访问 http://127.0.0.1:5175 。

有 Node.js 的环境也可以运行：

```sh
npm install
npm run dev -- --port 5175
```

## 操作

- 拖动：环绕观察；右键拖动：平移；滚轮或双指：缩放。
- 点击城堡上的礼堂、学院入口标记：镜头沿曲线路径靠近入口，再衔接室内前推；返回时沿原路径拉远。
- 点击建筑或左侧目录：高亮建筑、镜头拉近、查看材质与结构介绍。
- 单体鉴赏：隐藏其余建筑，独立观察选中模型；可返回完整场景。
- 全景 / 庭院 / 飞览：切换观察方式；拖动会停止自动飞览。
- 环境：冬日、暮色、月夜，雪量和环境动画开关。
- 支持原图对照、全屏、重置视角，Esc 或 R 返回全景。

## 进入大礼堂

点击右上角「进入礼堂」，或选择「大礼堂」后点击「进入大礼堂」。室内包含四列宴席长桌、彩绘高窗、360 支悬浮蜡烛、南瓜灯与星空穹顶。

- 鼠标或手指拖动环顾，WASD / 方向键移动。
- 屏幕右下角方向键可以点按迈步，也可以长按连续移动。
- 桌椅和房间边界有碰撞限制。
- 点击长桌、高窗、烛群或南瓜灯查看说明。
- 「仰望烛海」切换抬头视角；「回到入口」或 R 重置室内位置。
- 「暂停魔法」暂停环境动画；「返回城堡」或 Esc 恢复进入前的外景视角。
- 室内「参考原图」显示用户提供的礼堂参考图。

构建及漫游碰撞测试：`npm run build`、`npm test`。

## 四个学院休息室

在城堡上直接点击对应入口，也可以通过「城堡导览」导览进入：

- 格兰芬多：塔楼，猩红沙发、壁炉、书架、挂毯与夜窗。
- 斯莱特林：湖底地牢，银绿石拱、水下高窗、游鱼与动态水光。
- 赫奇帕奇：厨房附近的半地下，蜂蜜黄软椅、圆门、木拱廊、藤蔓和吊盆。
- 拉文克劳：圆形高塔，蓝色与青铜、环形高窗、云海、书架和旋转天文仪。

室内沿用拖动环顾、WASD / 方向键、右下角触摸移动；点选家具、植物或窗景可以查看说明。「切换地点」再次经过城堡入口导览。「返回城堡」或 Esc 回到进入前的外景；R 在室内回到入口。

入口楼层与空间关系参照原著和官方补充设定。外部建筑布局为原创艺术化重建，未宣称电影或小说具有精确的同一张平面地图。位置依据：[学院休息室](https://www.harrypotter.com/features/everything-we-know-about-the-hogwarts-common-rooms)、[赫奇帕奇](https://www.harrypotter.com/writing-by-jk-rowling/hufflepuff-common-room)、[拉文克劳](https://www.harrypotter.com/fact-file/locations/the-ravenclaw-common-room)。

## 光影与黑湖

城堡外景使用冬日侧光、冷色补光与实时湖面反射；黑湖的盆地紧邻城堡地基，斯莱特林入口沿湖岸下潜到水面以下。湖岸保留远处原有山地，水域内移除了树木。

四学院采用各自的窗光、炉火和室内补光，并为主要光源启用家具、梁柱、植物投影。斯莱特林窗外是有距离层次的湖床、岩石、水草、鱼群和悬浮颗粒；水深越大，色彩与对比度越低。湖面和水下效果都是实时三维渲染。

## 文件

- `src/world.js`：独立建筑建模、程序材质、地形、植被与扫帚。
- `src/hall.js`：礼堂空间、陈设、灯光、漫游和物体点选。
- `src/hall-navigation.js`：桌椅与房间边界碰撞。
- `src/black-lake.js`：湖盆、水面反射、岸边地基与水下景物。
- `src/portals.js`：城堡实景入口、进出镜头与过渡状态。
- `src/room-builder.js`：四学院空间、程序材质、家具与环境动画。
- `src/common-rooms.js`：室内漫游、点选、场景缓存与后期渲染。
- `src/room-navigation.js`：休息室家具与房间边界碰撞。
- `src/main.js`：渲染、灯光、天气、交互与镜头。
- `src/style.css`：桌面及手机界面。
- `public/reference.png`：用户提供的视觉依据，仅用于原图对照。
- `design/verification.md`：视觉及功能验证记录。

全场景使用真实三维网格，原图没有被用作伪 3D 背景。依赖随项目构建打包；运行不需要调用模型服务。需要 WebGL 2 浏览器。移动端有触摸与响应式界面，复杂场景性能取决于设备。

构建：`npm run build`，成品在 `dist/`。

## GitHub Pages

在线访问：https://Wendyue237.github.io/hogwarts-winter/

源码保存在 `main` 分支；构建成品保存在 `gh-pages` 分支，由 GitHub Pages 发布。
资源路径使用 Vite 的相对 `base`，支持仓库子目录，无需单独的服务器或密钥。
配置依据：[Vite 静态部署](https://vite.dev/guide/static-deploy)与 [GitHub Pages 分支发布](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。

后续更新（需要 Node.js、Git，以及具有仓库写权限的 GitHub 登录）：

```sh
npm install
# 修改代码后提交源码
git add .
git commit -m "Update Hogwarts"
git push origin main
# 测试、构建并发布；GitHub 完成 Pages 部署后生效
npm run deploy
```

「城堡导览」还可进入魔药教室与邓布利多办公室。教授支持点击介绍与放大查看，动画可暂停；教授天台已移除。
