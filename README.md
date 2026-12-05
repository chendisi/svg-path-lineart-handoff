# 太平路天后宫戏楼线稿 SVG

本目录提供一份已有建筑线稿的可运行生成脚本及生成好的 SVG。脚本直接写出 SVG `<path>` 等矢量元素；它不是照片自动描摹器，也没有用于万寿花纹包装原稿矢量化。

## 文件

- `taiping_tianhou_elevation.cjs`：Node.js 脚本，运行后生成 `outputs/青岛太平路天后宫戏楼_黑白线稿.svg`。只依赖 Node.js 内置模块。
- `青岛太平路天后宫戏楼_黑白线稿.svg`：已生成的线稿，可直接下载并用 Inkscape 打开。

## 使用

1. 在仓库页面下载 ZIP 并解压，或仅下载上述 SVG。
2. 要重新生成 SVG，安装 Node.js，在本目录打开终端，运行 `node taiping_tianhou_elevation.cjs`。
3. 要编辑或导出 PNG，用 Inkscape 打开 SVG。Windows 稳定版官方页面：<https://inkscape.org/release/1.4.4/windows/>。从官方页面选择电脑对应的安装包；本仓库不再分发 Inkscape 安装程序。

## 位图转路径的区别

在 Inkscape 中把图片导入后，选择图片，再用“路径 → 描摹位图”生成可编辑路径，最后检查字形、细线和颜色。官方说明：<https://inkscape-manuals.readthedocs.io/en/latest/tracing-an-image.html>。自动描摹不会保证 100% 忠于原图，复杂文字、细线和多色图案尤其需要人工校正。

本仓库的建筑线稿是脚本绘制，不是 Inkscape 自动描摹结果。这里的 SVG 不包含万寿花纹包装原稿、Blender 工程或贴图。

