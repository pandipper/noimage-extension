// background.js

const DEFAULTS = {
    noImageEnabled: false,
    hideContainerEnabled: false,
    noIconEnabled: false,
    excludedHosts: []
};

const MENU_ID = 'noimage_open_panel';
const MENU_EXCLUDE_ID = 'noimage_exclude_site';
const PANEL_WIDTH = 360;
const PANEL_HEIGHT = 620;

function updateBadge(on) {
    if (on) {
        chrome.action.setBadgeText({ text: "ON" });
        chrome.action.setBadgeBackgroundColor({ color: "#22c55e" });
        chrome.action.setTitle({ title: "无图模式：已开启（点击关闭，右键打开面板）" });
    } else {
        chrome.action.setBadgeText({ text: "OFF" });
        chrome.action.setBadgeBackgroundColor({ color: "#94a3b8" });
        chrome.action.setTitle({ title: "无图模式：已关闭（点击开启，右键打开面板）" });
    }
}

function syncBadge() {
    chrome.storage.local.get(DEFAULTS, (result) => {
        updateBadge(!!result.noImageEnabled);
    });
}

// Left click on the toolbar icon: flip the global switch.
function toggleGlobal() {
    chrome.storage.local.get(DEFAULTS, (result) => {
        chrome.storage.local.set({ noImageEnabled: !result.noImageEnabled });
    });
}

// The panel is opened from the context menu, so it has to be a real window:
// action.openPopup() only works while a default_popup is declared, which would
// also capture left clicks and break the toggle behaviour.
function openPanel() {
    const url = chrome.runtime.getURL('popup.html');
    chrome.windows.create(
        { url: url, type: 'popup', width: PANEL_WIDTH, height: PANEL_HEIGHT },
        () => { void chrome.runtime.lastError; }
    );
}

chrome.action.onClicked.addListener(toggleGlobal);

chrome.runtime.onStartup.addListener(syncBadge);

chrome.runtime.onInstalled.addListener(() => {
    chrome.storage.local.get(DEFAULTS, (result) => {
        const patch = {};
        for (const key of Object.keys(DEFAULTS)) {
            if (result[key] === undefined) patch[key] = DEFAULTS[key];
        }
        if (Object.keys(patch).length > 0) chrome.storage.local.set(patch);
        updateBadge(!!result.noImageEnabled);
    });

    // Rebuild the icon context menu on every install/update so it never duplicates.
    chrome.contextMenus.removeAll(() => {
        void chrome.runtime.lastError;
        chrome.contextMenus.create(
            { id: MENU_ID, title: '打开设置面板（详细修改）', contexts: ['action'] },
            () => { void chrome.runtime.lastError; }
        );
        chrome.contextMenus.create(
            { id: MENU_EXCLUDE_ID, title: '解除在此站点的使用', contexts: ['action'] },
            () => { void chrome.runtime.lastError; }
        );
    });
});

function hostFromTab(tab) {
    try {
        const u = new URL(tab && tab.url ? tab.url : '');
        if (u.protocol !== 'http:' && u.protocol !== 'https:') return '';
        return u.hostname.toLowerCase();
    } catch (e) {
        return '';
    }
}

// One-tap shortcut for the panel's main button: clicking it flips this site's
// exclusion, so it never turns into a dead menu entry on an already-excluded site.
function toggleSiteExclusion(host) {
    if (!host) return;
    chrome.storage.local.get(DEFAULTS, (result) => {
        const list = Array.isArray(result.excludedHosts) ? result.excludedHosts.slice() : [];
        const hit = list.find((entry) => {
            const rule = String(entry || '').toLowerCase().trim();
            return rule !== '' && (host === rule || host.endsWith('.' + rule));
        });
        const next = hit
            ? list.filter((entry) => entry !== hit)
            : list.concat([host]);
        chrome.storage.local.set({ excludedHosts: next });
    });
}

chrome.contextMenus.onClicked.addListener((info, tab) => {
    if (info.menuItemId === MENU_ID) {
        openPanel();
        return;
    }
    if (info.menuItemId === MENU_EXCLUDE_ID) {
        toggleSiteExclusion(hostFromTab(tab));
    }
});

chrome.storage.onChanged.addListener((changes, namespace) => {
    if (namespace === 'local' && changes.noImageEnabled) {
        updateBadge(!!changes.noImageEnabled.newValue);
    }
});
