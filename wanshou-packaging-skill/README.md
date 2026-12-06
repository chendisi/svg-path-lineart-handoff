# 万寿花纹包装 Skill 与 v002 UV 定位脚本交接

本仓库交接的是本机实际使用过的 `packaging-3d` Codex Skill 副本，以及早期 v002 的 `find_uv_macro.py` 和与它配套的 `place_uv_macro.py`。这两个 Python 文件是工程脚本，**不是 SVG 编辑 Skill，也不是图片转 SVG 工具**。

## 取得文件

GitHub 仓库页面点击 **Code → Download ZIP**。其中 `packaging-3d/` 是 Skill 文件夹；`v002_legacy_uv/` 是早期 UV 近景脚本。也可单独打开文件页面下载。原始万寿花纹贴图和 `.blend` 工程没有上传到这里。

## `packaging-3d` 用途和操作

作用：指导 Codex 在 Blender 中根据用户提供的原稿制作可编辑包装模型，处理 UV 贴图、纸张与金色材质、灯光、相机、预览和交付检查。它参考了 `RobLe3/cc-blender-skill` 固定提交 `11016c9a5847897491dde935c346571bd7548e3d` 中的七份指南，原始 MIT 许可证保留在 Skill 内。

将完整 `packaging-3d` 文件夹放入目标电脑的 Codex Skills 目录，再在新聊天中调用 `$packaging-3d`，例如：“使用 `$packaging-3d`，依据我提供的原稿和尺寸制作可编辑的 Blender 包装模型。”目标电脑还须有 Blender、所需贴图及可用的 Blender 操作方式。仅下载 Skill 不会自动安装 Blender，也不会带来本项目的模型和原稿。

**移机必改：**这是一份原本在一台 Windows 电脑上使用的副本。`packaging-3d/SKILL.md`、`references/local-runtime.md` 和 `scripts/mcp_smoke.py` 记录了那台电脑的 Blender、Python、启动器和 MCP 路径。另一台电脑使用前须检查并改成自己的实际路径；不能照抄原机器的路径。`mcp_smoke.py` 只是连接检查脚本，不是制作或转 SVG 的必需步骤。上游 Blender 指南地址：<https://github.com/RobLe3/cc-blender-skill/tree/11016c9a5847897491dde935c346571bd7548e3d/plugin/skills>。

## `find_uv_macro.py` 用途和操作

它读取 v002 工程里的 `textures/B01_lid_top_uv.png`，在亮区中选一个靠近亮区平均位置的像素，并写入 `uv_macro_target.json`。随后 `place_uv_macro.py` 在 Blender 里读取这个 JSON 和 `parameters.json`，移动 `CAM-08-UV_paper` 相机并检查射线是否击中 `GEO-B01_lid`。这套脚本只用于**早期 v002 的 UV 工艺近景**，不能直接套到后续盒号或新版模型。

运行第一步需要 Python、Pillow、NumPy 和 v002 原有目录与贴图；可在 v002 工程目录中运行 `python scripts/find_uv_macro.py`。第二步必须在已加载 v002 场景的 Blender 中执行 `place_uv_macro.py`，且场景里要有上述确切名称的对象。这里没有上传贴图、`parameters.json` 或 `.blend`，所以仓库中的脚本只是可查看与移植的代码副本，单独下载无法完成定位。

## SVG、Inkscape、PPT、find-skills 的边界

- 建筑线稿 SVG 的脚本与成品在本仓库根目录：<https://github.com/chendisi/svg-path-lineart-handoff>。它是特定建筑的路径绘制脚本。
- 编辑 SVG 可用 Inkscape 官方稳定版：<https://inkscape.org/release/>。自动描摹位图需人工核对，不保证原稿完全准确。
- 本机有 `ppt-master` Skill，官方仓库：<https://github.com/hugohe3/ppt-master>；它是 PPT 制作工具，不是本次 Blender 礼盒或 SVG 线稿使用的 Skill。
- 本机核查时**没有安装 `find-skills` Skill**，此前也未用它实测筛选“最好的 SVG 编辑 Skill”。其上游仓库：<https://github.com/vercel-labs/skills/tree/main/skills/find-skills>。GitHub 搜到的 SVG Skill 只能视为候选，不能当作已验证的最佳方案。

