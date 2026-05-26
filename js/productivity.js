/**
 * Chronos - Productivity, Focus, Tasks
 */
const ChronosProductivity = (function () {
  let focusSeconds = 25 * 60;
  let focusInterval = null;
  let isRunning = false;

  function renderTasks(containerId, filter = 'all') {
    const container = document.getElementById(containerId);
    if (!container) return;

    let tasks = [...ChronosData.tasks];
    if (filter !== 'all') tasks = tasks.filter(t => t.status === filter);

    container.innerHTML = tasks.slice(0, 40).map(t => `
      <div class="glass-card mb-2">
        <div class="flex flex-between flex-center gap-2">
          <div class="flex gap-2 flex-center">
            <input type="checkbox" ${t.status === 'done' ? 'checked' : ''}>
            <div>
              <h4 style="${t.status === 'done' ? 'text-decoration:line-through;opacity:0.6' : ''}">${t.title}</h4>
              <p class="text-sm text-muted">Due ${t.due} · ${t.completedSubtasks}/${t.subtasks} subtasks · ${t.estimatedHours}h est.</p>
            </div>
          </div>
          <div class="flex gap-1 flex-center">
            <span class="tag tag-${t.category}">${t.category}</span>
            <span class="tag" style="background:var(--bg-tertiary)">${t.status}</span>
            <span class="priority-${t.priority}">●</span>
          </div>
        </div>
        <div style="margin-top:0.5rem;height:4px;background:var(--bg-tertiary);border-radius:99px">
          <div style="width:${(t.completedSubtasks/t.subtasks)*100}%;height:100%;background:var(--gradient-primary);border-radius:99px"></div>
        </div>
      </div>
    `).join('');
  }

  function initFocusTimer() {
    const display = document.getElementById('timer-display');
    const startBtn = document.getElementById('timer-start');
    const pauseBtn = document.getElementById('timer-pause');
    const resetBtn = document.getElementById('timer-reset');

    function updateDisplay() {
      const m = Math.floor(focusSeconds / 60);
      const s = focusSeconds % 60;
      if (display) display.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }

    startBtn?.addEventListener('click', () => {
      if (isRunning) return;
      isRunning = true;
      focusInterval = setInterval(() => {
        focusSeconds--;
        updateDisplay();
        if (focusSeconds <= 0) {
          clearInterval(focusInterval);
          isRunning = false;
          ChronosApp.showToast('Focus session complete! Take a break.', 'success');
          focusSeconds = 5 * 60;
        }
      }, 1000);
    });

    pauseBtn?.addEventListener('click', () => {
      clearInterval(focusInterval);
      isRunning = false;
    });

    resetBtn?.addEventListener('click', () => {
      clearInterval(focusInterval);
      isRunning = false;
      focusSeconds = 25 * 60;
      updateDisplay();
    });

    document.querySelectorAll('[data-timer-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        focusSeconds = parseInt(btn.dataset.timerPreset) * 60;
        updateDisplay();
      });
    });

    updateDisplay();
  }

  function renderHabits(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const habits = ChronosData.analytics.habits;

    container.innerHTML = habits.map(habit => `
      <div class="glass-card mb-2">
        <div class="flex flex-between flex-center mb-2">
          <strong>${habit}</strong>
          <span class="text-accent">${Math.floor(Math.random() * 30 + 70)}%</span>
        </div>
        <div class="habit-grid">
          ${Array.from({length: 28}, () => {
            const r = Math.random();
            return `<div class="habit-day ${r > 0.7 ? 'done' : r > 0.4 ? 'partial' : ''}"></div>`;
          }).join('')}
        </div>
      </div>
    `).join('');
  }

  function renderGoals(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = ChronosData.analytics.goals.map(g => `
      <div class="mb-2">
        <div class="flex flex-between text-sm mb-1">
          <span>${g.name}</span>
          <span>${g.progress}/${g.target}</span>
        </div>
        <div style="height:8px;background:var(--bg-tertiary);border-radius:99px">
          <div data-goal-progress="${g.progress}" data-goal-target="${g.target}"
            style="width:${g.progress/g.target*100}%;height:100%;background:var(--gradient-primary);border-radius:99px;transition:width 1s"></div>
        </div>
      </div>
    `).join('');
  }

  function renderMeetings(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = ChronosData.meetings.slice(0, 30).map(m => `
      <div class="glass-card mb-2">
        <div class="flex flex-between flex-center">
          <div>
            <h4>${m.title}</h4>
            <p class="text-sm text-muted">${m.date} · ${m.startTime} · ${m.duration}min · ${m.platform}</p>
            <p class="text-sm">Host: ${m.host} · ${m.participants} participants · ${m.room}</p>
          </div>
          <span class="tag" style="background:${m.status === 'confirmed' ? 'rgba(34,197,94,0.2)' : 'rgba(245,158,11,0.2)'};color:${m.status === 'confirmed' ? '#4ADE80' : '#FBBF24'}">${m.status}</span>
        </div>
      </div>
    `).join('');
  }

  function renderTimeSlots(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const slots = [];
    for (let h = 8; h <= 18; h++) {
      for (const m of [0, 30]) {
        slots.push({ time: `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`, busy: Math.random() > 0.7 });
      }
    }
    container.innerHTML = slots.map(s => `
      <div class="time-slot ${s.busy ? 'busy' : ''}" onclick="${s.busy ? '' : "ChronosApp.showToast('Slot selected: " + s.time + "', 'success')"}">${s.time}</div>
    `).join('');
  }

  return { renderTasks, initFocusTimer, renderHabits, renderGoals, renderMeetings, renderTimeSlots };
})();
