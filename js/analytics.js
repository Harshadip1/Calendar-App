/**
 * Chronos - Analytics & Charts (Canvas)
 */
const ChronosAnalytics = (function () {
  function drawPieChart(canvasId, data) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const size = 180;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = size + 'px';
    canvas.style.height = size + 'px';
    ctx.scale(dpr, dpr);

    const total = data.reduce((s, d) => s + d.value, 0);
    let start = -Math.PI / 2;
    const cx = size / 2, cy = size / 2, r = 70;

    data.forEach(item => {
      const slice = (item.value / total) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, start, start + slice);
      ctx.closePath();
      ctx.fillStyle = item.color;
      ctx.fill();
      start += slice;
    });

    ctx.beginPath();
    ctx.arc(cx, cy, 45, 0, Math.PI * 2);
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--bg-secondary').trim() || '#1E293B';
    ctx.fill();
  }

  function drawLineChart(canvasId, data, labels) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.parentElement?.clientWidth || 400;
    const h = 160;
    canvas.width = w;
    canvas.height = h;

    const max = Math.max(...data);
    const padding = 30;
    const chartW = w - padding * 2;
    const chartH = h - padding * 2;

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
    for (let i = 0; i <= 4; i++) {
      const y = padding + (chartH / 4) * i;
      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(w - padding, y);
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.strokeStyle = '#7C3AED';
    ctx.lineWidth = 2;
    data.forEach((val, i) => {
      const x = padding + (chartW / (data.length - 1)) * i;
      const y = padding + chartH - (val / max) * chartH;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.stroke();

    const gradient = ctx.createLinearGradient(0, 0, 0, h);
    gradient.addColorStop(0, 'rgba(124, 58, 237, 0.3)');
    gradient.addColorStop(1, 'rgba(124, 58, 237, 0)');
    ctx.lineTo(padding + chartW, padding + chartH);
    ctx.lineTo(padding, padding + chartH);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();
  }

  function renderBarChart(containerId, data) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const max = Math.max(...data.map(d => d.events));
    container.innerHTML = data.map(d => `
      <div class="bar-item">
        <div class="bar-fill" style="height:${(d.events / max) * 140}px;background:linear-gradient(180deg,${d.focus > 4 ? '#22C55E' : '#7C3AED'},#06B6D4)"></div>
        <span class="bar-label">${d.day}</span>
      </div>
    `).join('');
  }

  function renderProgressRings() {
    document.querySelectorAll('[data-progress]').forEach(el => {
      const value = parseInt(el.dataset.progress);
      const size = 120;
      el.innerHTML = `
        <div class="progress-ring">
          <svg width="${size}" height="${size}">
            <circle cx="${size/2}" cy="${size/2}" r="50" fill="none" stroke="var(--bg-tertiary)" stroke-width="8"/>
            <circle cx="${size/2}" cy="${size/2}" r="50" fill="none" stroke="url(#grad)" stroke-width="8"
              stroke-dasharray="${2 * Math.PI * 50}" stroke-dashoffset="${2 * Math.PI * 50 * (1 - value/100)}"
              stroke-linecap="round"/>
            <defs><linearGradient id="grad"><stop offset="0%" stop-color="#7C3AED"/><stop offset="100%" stop-color="#06B6D4"/></linearGradient></defs>
          </svg>
          <span class="progress-ring-text">${value}%</span>
        </div>
      `;
    });
  }

  function renderDashboardStats() {
    const analytics = ChronosData.analytics;
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    set('stat-productivity', analytics.productivityScore);
    set('stat-tasks', analytics.taskCompletionRate + '%');
    set('stat-meetings', analytics.meetingHours + 'h');
    set('stat-focus', analytics.focusHours + 'h');
    set('stat-events-week', analytics.eventsThisWeek);
    set('stat-completed', analytics.eventsCompleted);
  }

  function renderLegend(containerId, data) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = data.map(d => `
      <div class="legend-item"><span class="legend-dot" style="background:${d.color}"></span>${d.name} (${d.value}%)</div>
    `).join('');
  }

  function init() {
    const analytics = ChronosData.analytics;
    renderDashboardStats();
    drawPieChart('pie-chart', analytics.categoryBreakdown);
    renderLegend('pie-legend', analytics.categoryBreakdown);
    renderBarChart('bar-chart', analytics.weeklyData);
    drawLineChart('line-chart', analytics.monthlyTrend);
    renderProgressRings();

    document.querySelectorAll('[data-goal-progress]').forEach(el => {
      const p = parseInt(el.dataset.goalProgress);
      const t = parseInt(el.dataset.goalTarget);
      el.style.width = (p / t * 100) + '%';
    });
  }

  return { init, drawPieChart, renderBarChart, renderDashboardStats };
})();
