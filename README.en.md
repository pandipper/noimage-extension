<div align="center">

<img src="./docs/readme-assets/banner.svg" alt="NoImage" width="100%" />

<p>
  <a href="https://github.com/pandipper/noimage-extension/releases/latest"><img src="https://img.shields.io/badge/download-v1.5-3b82f6?style=for-the-badge" alt="download" /></a>
  <img src="https://img.shields.io/badge/platform-Chromium%20%7C%20Edge-22d3ee?style=for-the-badge" alt="platform" />
  <img src="https://img.shields.io/badge/license-MIT-34d399?style=for-the-badge" alt="license" />
</p>

<p>
  <a href="#quick-start">Quick start</a> ·
  <a href="#usage">Usage</a> ·
  <a href="#notes-and-limits">Notes</a> ·
  <a href="README.md">中文</a>
</p>

<img src="./docs/readme-assets/how-to-use.png" alt="Left click toggles, right click opens the menu" width="420" />

<sub>Left-click the icon to toggle, right-click it for the menu</sub>

</div>

## What it does

Turns off images and icons on web pages and keeps the text. Useful for long articles, forums and docs where pictures just get in the way.

- **Left-click the toolbar icon**: toggle on / off. The badge shows `ON` / `OFF`.
- **Right-click the toolbar icon**: a native menu with two items — the detailed settings panel, or one-tap exclusion for the current site.
- **Per-site exceptions**: whitelist the site that needs its images and keep the rest image-free.

## Quick start

Works in any Chromium-based browser (Chrome / Edge / Brave and others).

1. Open `chrome://extensions` or `edge://extensions`
2. Enable **Developer mode** (top right)
3. Click **Load unpacked** and pick the repository root — the folder that contains `manifest.json`

Or download [`dist/noimage-extension-v1.5.zip`](./dist/noimage-extension-v1.5.zip), unzip it and load that folder. The zipped build does not update itself; reload the folder to upgrade.

## Usage

| Action | Result |
| --- | --- |
| Left-click icon | Global toggle, badge `ON` / `OFF` |
| Right-click → 打开设置面板（详细修改） | Separate panel: global toggle, collapse placeholders, hide icons, excluded-site list |
| Right-click → 解除在此站点的使用 | Adds the current site to the excluded list right away; click again on an excluded site to restore it |

Inside the panel:

- **Collapse image placeholders** — remove the empty containers left behind by hidden images.
- **Hide page icons and SVG** — hide UI icons and site logos as well, leaving text only.
- **Excluded sites** — restore any entry one by one.

## Site exclusion rules

Exclusions match by **suffix**: storing `a.com` also covers `x.a.com`. An excluded site takes priority over the global switch — even when the extension is globally `ON`, images on that site are shown.

## Notes and limits

- Manifest V3, with only `storage` and `contextMenus`. No network-interception permission is requested.
- **Images are hidden, not blocked**: the browser still downloads them, so this extension saves no bandwidth — it only changes what you see. Real request blocking would need `declarativeNetRequest` dynamic rules, at the cost of a much heavier install-time permission prompt.
- The right-click menu can only **add** items to the browser's native menu; an extension cannot rewrite or hide the browser's own entries.
- The panel opens as a standalone window via `chrome.windows.create`, because declaring `default_popup` consumes the left click and `action.onClicked` never fires — the two are mutually exclusive.
- Only `http` / `https` pages are affected; `chrome://` pages, extension pages and local files are untouched.

## Changelog

| Version | Changes |
| --- | --- |
| **v1.5** | First context-menu item renamed to 打开设置面板（详细修改）; new second item 解除在此站点的使用 to exclude the current site without opening the panel; panel footer text updated |
| v1.3 | Left click toggles globally, right click opens the panel; panel moved to a standalone window and fixed reading the active tab |
| v1.2 | Custom settings panel and per-site exclude / restore |

## Files

| File | Purpose |
| --- | --- |
| `manifest.json` | MV3 manifest, permissions `storage` `contextMenus` |
| `background.js` | Badge state, left-click toggle, two context-menu items, exclusion storage |
| `content.js` | Page class toggling, container analysis, exclusion matching |
| `content.css` | `html.no-image-mode img { display: none }` and related rules |
| `popup.html` / `popup.css` / `popup.js` | Settings panel |
| `_locales/` | Localized name and description |
| `docs/readme-assets/` | Banner, divider and screenshot used by these READMEs |
| `dist/` | Packaged zip |

## License

[MIT](./LICENSE)

---

<div align="center"><sub>中文文档见 <a href="README.md">README.md</a></sub></div>
