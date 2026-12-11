<div align="center">
  <img src="./docs/readme-assets/logo.png" alt="NoImage logo" width="120" />
  <h1>NoImage · 无图模式</h1>
  <p><strong>把网页里的图片和图标关掉，只留下文字。</strong><br />
  <em>Turn off images and icons on any page, keep the text.</em></p>
  <p>
    <img src="https://img.shields.io/badge/platform-Chromium%20%7C%20Edge-2563EB" alt="platform" />
    <img src="https://img.shields.io/badge/version-v1.5-10A37F" alt="version" />
    <img src="https://img.shields.io/badge/permissions-storage%20%7C%20contextMenus-6B7280" alt="permissions" />
  </p>
  <p>
    <a href="https://github.com/pandipper/noimage-extension/releases/latest"><strong>下载 v1.5</strong></a>
    ·
    <a href="#中文">中文</a>
    ·
    <a href="#english">English</a>
  </p>
</div>

<p align="center">
  <img src="./docs/readme-assets/how-to-use.png" alt="左键开关，右键菜单" width="460" />
</p>

<p align="center"><sub>左键点图标开关，右键点图标调出菜单</sub></p>

---

## 中文

### 它做什么

- **左键点工具栏图标**：一键开关。图标徽章显示 `ON` / `OFF`。
- **右键点工具栏图标**：原生菜单两项，第二项可以在当前站点上一键解除，不必先开面板。
- **文字优先阅读**：图片、背景图、内嵌图标的占位一并处理，适合看长文、刷论坛、读文档。
- **按站点例外**：某个站点离不开图片，就在那个站点上单独恢复，其他站点照旧隐藏。

### 安装

Chromium 内核浏览器（Chrome / Edge / Brave / 百分等）通用。

**方式一：加载源码目录（推荐，方便改）**

1. 打开 `chrome://extensions` 或 `edge://extensions`
2. 右上角开启「开发者模式」
3. 点「加载已解压的扩展程序」，选中本仓库根目录（含 `manifest.json` 的那一层）

**方式二：用打包件**

下载 [`dist/noimage-extension-v1.5.zip`](./dist/noimage-extension-v1.5.zip)，解压后按上面第 3 步加载。打包方式不会自动更新，升级需要重新加载目录。

### 用法

| 操作 | 结果 |
| --- | --- |
| 左键点图标 | 全局开关，徽章 `ON` / `OFF` |
| 右键 → 打开设置面板（详细修改） | 打开独立面板：全局开关、折叠占位、隐藏图标、已解除站点列表 |
| 右键 → 解除在此站点的使用 | 直接把当前站点加入解除列表，无需开面板；已在列表内时再点一次即恢复 |

面板里能调的三件事：

- **折叠图片占位**：图片隐藏后留下的空白容器一起收掉，版面更紧。
- **隐藏页面图标与 SVG**：连界面图标、站点 logo 一起隐藏，只剩文字。
- **已解除列表**：逐条「恢复」。

### 站点解除规则

排除项按**后缀匹配**：存 `a.com` 会同时覆盖 `x.a.com`。站点一旦被解除，该站点优先于全局开关——即使全局是 `ON`，该站点图片也正常显示。

### 说明与限制

- MV3 扩展，只申请 `storage` 与 `contextMenus` 两个权限，不申请任何网络拦截权限。
- **图片是「不显示」，不是「不下载」**：浏览器仍会请求图片资源，因此本扩展不省流量，只改显示层。真要拦请求得用 `declarativeNetRequest` 动态规则，代价是安装时的权限提示明显变重。
- 右键菜单是往浏览器原生菜单里**加**项，扩展无法改写或隐藏浏览器自带的那几条。
- 面板用 `chrome.windows.create` 开独立窗口：声明了 `default_popup` 之后左键就会被 popup 吃掉，`action.onClicked` 不再触发，所以只能二选一。
- 只处理 `http` / `https` 页面，`chrome://`、扩展页、本地文件不生效。

### 版本记录

| 版本 | 变化 |
| --- | --- |
| **v1.5** | 右键菜单第一项文案改为「打开设置面板（详细修改）」；新增第二项「解除在此站点的使用」，不进面板即可解除当前站点；面板底部提示同步更新 |
| v1.3 | 左键切全局开关、右键开面板；面板改为独立浮窗，修复面板内取不到当前标签页 |
| v1.2 | 新增自绘设置面板与按站点「解除 / 恢复」 |

### 文件

| 文件 | 作用 |
| --- | --- |
| `manifest.json` | MV3 清单，权限 `storage` `contextMenus` |
| `background.js` | 徽章状态、左键开关、右键菜单两项、站点解除读写 |
| `content.js` | 页面 class 切换、容器分析、排除站点判定 |
| `content.css` | `html.no-image-mode img { display: none }` 等隐藏规则 |
| `popup.html` / `popup.css` / `popup.js` | 设置面板 |
| `_locales/` | 名称与描述的多语言文案 |
| `docs/readme-assets/` | README 用的 logo 与示意图 |
| `dist/` | 打包好的 zip |

---

## English

### What it does

- **Left-click the toolbar icon**: toggle on / off. The badge shows `ON` / `OFF`.
- **Right-click the toolbar icon**: a native menu with two items; the second one disables the extension on the current site without opening the panel.
- **Text-first reading**: images, background images and inline icons are hidden, which suits long articles, forums and docs.
- **Per-site exceptions**: whitelist a single site and keep the rest image-free.

### Install

Works in any Chromium-based browser (Chrome / Edge / Brave and others).

1. Open `chrome://extensions` or `edge://extensions`
2. Enable **Developer mode** (top right)
3. Click **Load unpacked** and pick the repository root — the folder that contains `manifest.json`

Or download [`dist/noimage-extension-v1.5.zip`](./dist/noimage-extension-v1.5.zip), unzip it and load that folder. The zipped build does not update itself; reload the folder to upgrade.

### Usage

| Action | Result |
| --- | --- |
| Left-click icon | Global toggle, badge `ON` / `OFF` |
| Right-click → 打开设置面板（详细修改） | Opens a separate panel: global toggle, collapse placeholders, hide icons, excluded-site list |
| Right-click → 解除在此站点的使用 | Adds the current site to the excluded list right away; click again on an excluded site to restore it |

Inside the panel:

- **Collapse image placeholders** — remove the empty containers left behind by hidden images.
- **Hide page icons and SVG** — hide UI icons and site logos as well, leaving text only.
- **Excluded sites** — restore any entry one by one.

### Site exclusion rules

Exclusions match by **suffix**: storing `a.com` also covers `x.a.com`. An excluded site takes priority over the global switch — even when the extension is globally `ON`, images on that site are shown.

### Notes and limits

- Manifest V3, with only `storage` and `contextMenus` permissions. No network-interception permission is requested.
- **Images are hidden, not blocked**: the browser still downloads them, so this extension saves no bandwidth — it only changes what you see. Real request blocking would need `declarativeNetRequest` dynamic rules, at the cost of a much heavier install-time permission prompt.
- The right-click menu only **adds** items to the browser's native menu; an extension cannot rewrite or hide the browser's own entries.
- The panel opens as a standalone window via `chrome.windows.create`, because declaring `default_popup` consumes the left click and `action.onClicked` never fires — the two are mutually exclusive.
- Only `http` / `https` pages are affected; `chrome://` pages, extension pages and local files are untouched.

### Changelog

| Version | Changes |
| --- | --- |
| **v1.5** | First context-menu item renamed to 打开设置面板（详细修改）; new second item 解除在此站点的使用 to exclude the current site without opening the panel; panel footer text updated |
| v1.3 | Left click toggles globally, right click opens the panel; panel moved to a standalone window and fixed reading the active tab |
| v1.2 | Custom settings panel and per-site exclude / restore |

### Files

| File | Purpose |
| --- | --- |
| `manifest.json` | MV3 manifest, permissions `storage` `contextMenus` |
| `background.js` | Badge state, left-click toggle, two context-menu items, exclusion storage |
| `content.js` | Page class toggling, container analysis, exclusion matching |
| `content.css` | `html.no-image-mode img { display: none }` and related rules |
| `popup.html` / `popup.css` / `popup.js` | Settings panel |
| `_locales/` | Localized name and description |
| `docs/readme-assets/` | Logo and screenshot used by this README |
| `dist/` | Packaged zip |
