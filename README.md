<div align="center">

<img src="./docs/readme-assets/banner.svg" alt="NoImage 无图模式" width="100%" />

<p>
  <a href="https://github.com/pandipper/noimage-extension/releases/latest"><img src="https://img.shields.io/badge/%E4%B8%8B%E8%BD%BD-v1.5-3b82f6?style=for-the-badge" alt="download" /></a>
  <img src="https://img.shields.io/badge/platform-Chromium%20%7C%20Edge-22d3ee?style=for-the-badge" alt="platform" />
  <img src="https://img.shields.io/badge/license-MIT-34d399?style=for-the-badge" alt="license" />
</p>

<p>
  <a href="#快速开始">快速开始</a> ·
  <a href="#用法">用法</a> ·
  <a href="#说明与限制">说明与限制</a> ·
  <a href="README.en.md">English</a>
</p>

<img src="./docs/readme-assets/how-to-use.png" alt="左键开关，右键菜单" width="420" />

<sub>左键点图标开关，右键点图标调出菜单</sub>

</div>

## 它做什么

关掉网页里的图片和图标，只留文字。适合看长文、刷论坛、读文档这类不需要图的地方。

- **左键点工具栏图标**：一键开关，徽章显示 `ON` / `OFF`。
- **右键点工具栏图标**：原生菜单两项——详细设置面板，或者在当前站点上一键解除。
- **按站点例外**：某个站点离不开图，就只对它恢复，别处照旧隐藏。

## 快速开始

Chromium 内核浏览器（Chrome / Edge / Brave / 百分等）通用。

1. 打开 `chrome://extensions` 或 `edge://extensions`
2. 右上角开启「开发者模式」
3. 点「加载已解压的扩展程序」，选中本仓库根目录（含 `manifest.json` 的那一层）

也可以下载 [`dist/noimage-extension-v1.5.zip`](./dist/noimage-extension-v1.5.zip)，解压后按第 3 步加载。这种方式不自动更新，升级要重新加载目录。

## 用法

| 操作 | 结果 |
| --- | --- |
| 左键点图标 | 全局开关，徽章 `ON` / `OFF` |
| 右键 → 打开设置面板（详细修改） | 独立面板：全局开关、折叠占位、隐藏图标、已解除站点列表 |
| 右键 → 解除在此站点的使用 | 直接把当前站点加入解除列表，不必开面板；已在列表内时再点一次即恢复 |

面板里能调的三件事：

- **折叠图片占位**：图片隐藏后留下的空白容器一起收掉，版面更紧。
- **隐藏页面图标与 SVG**：连界面图标、站点 logo 一起隐藏，只剩文字。
- **已解除列表**：逐条「恢复」。

## 站点解除规则

排除项按**后缀匹配**：存 `a.com` 会同时覆盖 `x.a.com`。站点一旦被解除，该站点优先于全局开关——即使全局是 `ON`，该站点的图片也正常显示。

## 说明与限制

- MV3 扩展，只申请 `storage` 与 `contextMenus`，不申请任何网络拦截权限。
- **图片是「不显示」，不是「不下载」**：浏览器仍会请求图片资源，所以本扩展不省流量，只改显示层。真要拦请求得用 `declarativeNetRequest` 动态规则，代价是安装时的权限提示明显变重。
- 右键菜单只能往浏览器原生菜单里**加**项，改不了也藏不掉浏览器自带的那几条。
- 面板用 `chrome.windows.create` 开独立窗口：声明了 `default_popup` 之后左键就被 popup 吃掉、`action.onClicked` 不再触发，两者互斥。
- 只处理 `http` / `https` 页面，`chrome://`、扩展页、本地文件不生效。

## 版本记录

| 版本 | 变化 |
| --- | --- |
| **v1.5** | 右键第一项文案改为「打开设置面板（详细修改）」；新增第二项「解除在此站点的使用」，不进面板即可解除当前站点；面板底部提示同步更新 |
| v1.3 | 左键切全局开关、右键开面板；面板改为独立浮窗，修复面板内取不到当前标签页 |
| v1.2 | 新增自绘设置面板与按站点「解除 / 恢复」 |

## 文件

| 文件 | 作用 |
| --- | --- |
| `manifest.json` | MV3 清单，权限 `storage` `contextMenus` |
| `background.js` | 徽章状态、左键开关、右键菜单两项、站点解除读写 |
| `content.js` | 页面 class 切换、容器分析、排除站点判定 |
| `content.css` | `html.no-image-mode img { display: none }` 等隐藏规则 |
| `popup.html` / `popup.css` / `popup.js` | 设置面板 |
| `_locales/` | 名称与描述的多语言文案 |
| `docs/readme-assets/` | README 用的 banner、分隔线与示意图 |
| `dist/` | 打包好的 zip |

## 许可

[MIT](./LICENSE)

---

<div align="center"><sub>English docs live in <a href="README.en.md">README.en.md</a></sub></div>
