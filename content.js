// content.js
// Listens for updates from background or popup, and manages the no-image and no-icon classes

// Function to analyze and mark image containers
function analyzeContainer(img) {
    const parent = img.parentElement;
    if (!parent) return;

    // Check if we've already analyzed this parent (optimization)
    // if (parent.dataset.niAnalyzed) return; 
    // Actually, child count might change, so we should re-analyze if triggered.

    const tagName = parent.tagName.toLowerCase();
    
    // Improved child counting:
    // We need to know if the container has ANY meaningful content besides the image.
    // 'childElementCount' only counts Tags (Element nodes).
    // It ignores Text nodes (like "Hello world").
    // So <p>Text<img></p> has childElementCount = 1 (the img).
    // This causes us to mark it as "only-child", and thus hide the <p>, killing the text!
    
    // Fix: Check childNodes for non-empty text
    let hasTextContent = false;
    for (const node of parent.childNodes) {
        if (node.nodeType === Node.TEXT_NODE && node.textContent.trim().length > 0) {
            hasTextContent = true;
            break;
        }
    }

    const elementCount = parent.childElementCount; 
    
    // Mark the container
    parent.dataset.niContainerType = tagName;
    parent.dataset.niChildCount = elementCount;
    
    // "Only Child" means:
    // 1. Only 1 Element (the image itself)
    // 2. AND No meaningful text content
    if (elementCount === 1 && !hasTextContent) {
        parent.dataset.niOnlyChild = "true";
    } else {
        // If there are other elements OR text, it's not an "only child" scenario for our purpose
        // (Our purpose is: is this container JUST a wrapper for the image?)
        delete parent.dataset.niOnlyChild;
        parent.dataset.niOnlyChild = "false"; // Explicitly mark false to be safe
    }
}

// Observe DOM for new images to analyze their containers
const observer = new MutationObserver((mutations) => {
    // Skip all work on sites where the user revoked this extension.
    if (document.documentElement.classList.contains('ni-excluded-site')) return;
    for (const mutation of mutations) {
        if (mutation.type === 'childList') {
            for (const node of mutation.addedNodes) {
                if (node.nodeType === Node.ELEMENT_NODE) {
                    if (node.tagName === 'IMG') {
                        analyzeContainer(node);
                    } else if (node.querySelectorAll) {
                        const imgs = node.querySelectorAll('img');
                        for (let i = 0; i < imgs.length; i++) {
                            analyzeContainer(imgs[i]);
                        }
                    }
                }
            }
        }
    }
});

observer.observe(document.documentElement, {
    childList: true,
    subtree: true
});

// Periodic scan to catch layout updates or missed elements
setInterval(() => {
    if (document.documentElement.classList.contains('ni-excluded-site')) return;
    document.querySelectorAll('img').forEach(analyzeContainer);
}, 2000);

// Function to update the page based on the current state
function updateState(noImageEnabled, hideContainerEnabled, noIconEnabled, excludedHosts) {
    // Remove all image-related classes first
    document.documentElement.classList.remove('no-image-mode');
    document.documentElement.classList.remove('hide-container-mode');
    document.documentElement.classList.remove('no-icon-mode');

    // Site-level exclusion: "解除在 xxx 上使用" wins over the global switch.
    const host = location.hostname.toLowerCase();
    const excluded = isHostExcluded(host, excludedHosts);
    document.documentElement.classList.toggle('ni-excluded-site', excluded);
    if (excluded) return;

    if (noImageEnabled) {
        document.documentElement.classList.add('no-image-mode');
        
        // Scan images to mark containers when enabled
        document.querySelectorAll('img').forEach(analyzeContainer);
        
        // Only check hideContainer if noImage is enabled
        if (hideContainerEnabled) {
            document.documentElement.classList.add('hide-container-mode');
        }
    }

    if (noIconEnabled) {
        document.documentElement.classList.add('no-icon-mode');
    }
}

// A stored entry also covers its subdomains: "a.com" excludes "x.a.com".
function isHostExcluded(host, list) {
    if (!host || !Array.isArray(list)) return false;
    return list.some((entry) => {
        const rule = String(entry || '').toLowerCase().trim();
        return rule !== '' && (host === rule || host.endsWith('.' + rule));
    });
}

const DEFAULTS = {
    noImageEnabled: false,
    hideContainerEnabled: false,
    noIconEnabled: false,
    excludedHosts: []
};

function applyFromStorage() {
    chrome.storage.local.get(DEFAULTS, (r) => {
        updateState(
            r.noImageEnabled || false,
            r.hideContainerEnabled || false,
            r.noIconEnabled || false,
            r.excludedHosts || []
        );
    });
}

applyFromStorage();

chrome.storage.onChanged.addListener((changes, namespace) => {
    if (namespace === 'local') applyFromStorage();
});
