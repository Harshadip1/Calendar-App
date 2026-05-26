/**
 * Chronos - Calendar Sync UI
 */
const ChronosSync = (function () {
  function renderSyncCards(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = ChronosData.syncProviders.map(p => `
      <div class="glass-card sync-card">
        <div class="sync-icon">${p.icon}</div>
        <div class="flex-1">
          <h4>${p.name}</h4>
          <p class="text-sm text-muted">${p.events} events synced</p>
          <div class="sync-status ${p.connected ? 'connected' : 'disconnected'}">
            ${p.connected ? '<span class="status-pulse"></span> Connected' : '○ Disconnected'}
            · Last sync: ${p.lastSync}
          </div>
        </div>
        <button class="btn ${p.connected ? 'btn-secondary' : 'btn-primary'} btn-sm" onclick="ChronosSync.toggleSync('${p.id}')">
          ${p.connected ? 'Disconnect' : 'Connect'}
        </button>
      </div>
    `).join('');
  }

  function toggleSync(id) {
    const provider = ChronosData.syncProviders.find(p => p.id === id);
    if (provider) {
      provider.connected = !provider.connected;
      provider.lastSync = provider.connected ? 'Just now' : 'Never';
      ChronosApp.showToast(`${provider.name} ${provider.connected ? 'connected' : 'disconnected'}`, provider.connected ? 'success' : 'info');
      renderSyncCards('sync-cards');
      runSyncAnimation();
    }
  }

  function runSyncAnimation() {
    const el = document.getElementById('sync-animation');
    if (!el) return;
    el.classList.add('syncing');
    el.innerHTML = '<div class="sync-spinner">🔄 Syncing calendars...</div>';
    setTimeout(() => {
      el.classList.remove('syncing');
      el.innerHTML = '<div class="text-success">✓ All calendars synced successfully</div>';
    }, 2500);
  }

  function initSyncAll() {
    document.getElementById('sync-all-btn')?.addEventListener('click', () => {
      ChronosData.syncProviders.forEach(p => {
        if (p.connected) p.lastSync = 'Just now';
      });
      runSyncAnimation();
      renderSyncCards('sync-cards');
    });
  }

  return { renderSyncCards, toggleSync, initSyncAll, runSyncAnimation };
})();
