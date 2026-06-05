function clear() {
    document.querySelectorAll('[data-testid="trend"]').forEach(e => e.remove());
}

clear();

const obs = new MutationObserver(() => {
    clear();
});

obs.observe(document.body, {
    childList: true,
    subtree: true
});
