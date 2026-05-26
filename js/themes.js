/**
 * Chronos - Theme Management
 */
const ChronosThemes = (function () {
  const STORAGE_KEY = 'chronos_theme';

  function init() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const theme = JSON.parse(saved);
        applyTheme(theme);
      } catch (e) {}
    }

    const toggle = document.getElementById('theme-toggle');
    if (toggle) {
      toggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', next === 'light' ? 'light' : '');
        saveTheme({ mode: next });
        ChronosApp?.showToast(`Switched to ${next} mode`, 'success');
      });
    }

    document.querySelectorAll('.theme-card').forEach(card => {
      card.addEventListener('click', () => {
        const preset = card.dataset.preset;
        document.documentElement.setAttribute('data-theme-preset', preset);
        document.querySelectorAll('.theme-card').forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        saveTheme({ preset });
      });
    });

    document.querySelectorAll('.color-swatch').forEach(swatch => {
      swatch.addEventListener('click', () => {
        const accent = swatch.dataset.accent;
        document.documentElement.setAttribute('data-accent', accent);
        document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
        swatch.classList.add('active');
        saveTheme({ accent });
      });
    });

    document.querySelectorAll('.toggle-switch[data-setting]').forEach(toggle => {
      const key = toggle.dataset.setting;
      const saved = localStorage.getItem(`chronos_${key}`);
      if (saved === 'true') toggle.classList.add('active');
      toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        localStorage.setItem(`chronos_${key}`, toggle.classList.contains('active'));
      });
    });
  }

  function applyTheme(theme) {
    if (theme.mode === 'light') document.documentElement.setAttribute('data-theme', 'light');
    if (theme.preset) document.documentElement.setAttribute('data-theme-preset', theme.preset);
    if (theme.accent) document.documentElement.setAttribute('data-accent', theme.accent);
  }

  function saveTheme(updates) {
    const current = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...current, ...updates }));
  }

  return { init, applyTheme, saveTheme };
})();
