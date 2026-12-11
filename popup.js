// popup.js

const DEFAULTS = {
    noImageEnabled: false,
    hideContainerEnabled: false,
    noIconEnabled: false,
    excludedHosts: []
};

const el = (id) => document.getElementById(id);

let state = Object.assign({}, DEFAULTS);
let host = '';

function extractHost(url) {
    try {
        const u = new URL(url);
        if (u.protocol !== 'http:' && u.protocol !== 'https:') return '';
        return u.hostname.toLowerCase();
    } catch (e) {
        return '';
    }
}

// The panel opens in its own window, so "the active tab" must come from the
// last focused NORMAL window, not from this popup window.
async function resolveHost() {
    try {
        const win = await chrome.windows.getLastFocused({ populate: true, windowTypes: ['normal'] });
        const tab = (win.tabs || []).find((t) => t.active && extractHost(t.url || ''));
        if (tab) return extractHost(tab.url);
    } catch (e) { /* fall through */ }

    try {
        const wins = await chrome.windows.getAll({ populate: true, windowTypes: ['normal'] });
        for (const win of wins) {
            const tab = (win.tabs || []).find((t) => t.active && extractHost(t.url || ''));
            if (tab) return extractHost(tab.url);
        }
    } catch (e) { /* fall through */ }

    try {
        const tabs = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
        return tabs && tabs[0] ? extractHost(tabs[0].url || '') : '';
    } catch (e) {
        return '';
    }
}

function matchEntry(h) {
    return state.excludedHosts.find((entry) => {
        const rule = String(entry || '').toLowerCase().trim();
        return rule !== '' && (h === rule || h.endsWith('.' + rule));
    });
}

function render() {
    el('global').checked = !!state.noImageEnabled;
    el('optHide').checked = !!state.hideContainerEnabled;
    el('optIcon').checked = !!state.noIconEnabled;

    const btn = el('siteBtn');
    const hostLine = el('host');
    const stateLine = el('siteState');

    if (!host) {
        hostLine.textContent = '当前页面';
        stateLine.textContent = '此页面不支持按站点设置';
        stateLine.className = 'state plain';
        btn.textContent = '解除在此站点的使用';
        btn.disabled = true;
        btn.className = 'btn';
    } else {
        hostLine.textContent = host;
        const hit = matchEntry(host);

        if (!state.noImageEnabled) {
            stateLine.textContent = '全局已关闭，本站点无需解除';
            stateLine.className = 'state plain';
        } else if (hit) {
            stateLine.textContent = '已解除：本站点正常显示图片';
            stateLine.className = 'state off';
        } else {
            stateLine.textContent = '生效中：本站点图片被隐藏';
            stateLine.className = 'state on';
        }

        btn.disabled = false;
        if (hit) {
            btn.textContent = '恢复在 ' + host + ' 上使用';
            btn.className = 'btn';
        } else {
            btn.textContent = '解除在 ' + host + ' 上使用';
            btn.className = 'btn danger';
        }
    }

    const wrap = el('listWrap');
    const list = el('list');
    if (state.excludedHosts.length === 0) {
        wrap.hidden = true;
        list.textContent = '';
    } else {
        wrap.hidden = false;
        el('listCount').textContent = '(' + state.excludedHosts.length + ')';
        list.textContent = '';
        state.excludedHosts.forEach((entry) => {
            const li = document.createElement('li');
            const name = document.createElement('span');
            name.className = 'name';
            name.textContent = entry;
            const rm = document.createElement('button');
            rm.className = 'rm';
            rm.type = 'button';
            rm.textContent = '恢复';
            rm.addEventListener('click', () => {
                save({ excludedHosts: state.excludedHosts.filter((x) => x !== entry) });
            });
            li.appendChild(name);
            li.appendChild(rm);
            list.appendChild(li);
        });
    }
}

function save(patch) {
    state = Object.assign({}, state, patch);
    chrome.storage.local.set(patch);
    render();
}

el('global').addEventListener('change', (e) => save({ noImageEnabled: e.target.checked }));
el('optHide').addEventListener('change', (e) => save({ hideContainerEnabled: e.target.checked }));
el('optIcon').addEventListener('change', (e) => save({ noIconEnabled: e.target.checked }));

el('siteBtn').addEventListener('click', () => {
    if (!host) return;
    const hit = matchEntry(host);
    if (hit) {
        save({ excludedHosts: state.excludedHosts.filter((x) => x !== hit) });
    } else {
        save({ excludedHosts: state.excludedHosts.concat([host]) });
    }
});

async function refresh() {
    const stored = await chrome.storage.local.get(DEFAULTS);
    state = Object.assign({}, DEFAULTS, stored);
    host = await resolveHost();
    render();
}

// The panel lives in a standalone window: re-read when the user comes back to it.
window.addEventListener('focus', () => { refresh(); });

refresh();
