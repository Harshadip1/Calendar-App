/**
 * Chronos - Reminders & Notifications
 */
const ChronosReminders = (function () {
  function renderReminders(containerId, filter = 'all') {
    const container = document.getElementById(containerId);
    if (!container) return;

    let reminders = [...ChronosData.reminders];
    if (filter === 'pending') reminders = reminders.filter(r => !r.done);
    if (filter === 'done') reminders = reminders.filter(r => r.done);
    if (filter === 'snoozed') reminders = reminders.filter(r => r.snoozed);

    reminders.sort((a, b) => new Date(a.due) - new Date(b.due));

    container.innerHTML = reminders.slice(0, 60).map(r => `
      <div class="glass-card mb-2 reminder-card ${r.done ? 'opacity-60' : ''}" data-id="${r.id}">
        <div class="flex flex-between flex-center gap-2">
          <div class="flex gap-2 flex-center">
            <input type="checkbox" ${r.done ? 'checked' : ''} onchange="ChronosReminders.toggleDone('${r.id}')">
            <div>
              <h4 style="${r.done ? 'text-decoration:line-through' : ''}">${r.title}</h4>
              <p class="text-sm text-muted">Due: ${new Date(r.due).toLocaleString()} · ${r.type}</p>
            </div>
          </div>
          <div class="flex gap-1">
            <span class="tag tag-${r.category}">${r.category}</span>
            <span class="priority-${r.priority}">●</span>
            ${!r.done ? `<button class="btn btn-ghost btn-sm" onclick="ChronosReminders.snooze('${r.id}')">Snooze</button>` : ''}
          </div>
        </div>
      </div>
    `).join('');
  }

  function toggleDone(id) {
    const r = ChronosData.reminders.find(x => x.id === id);
    if (r) {
      r.done = !r.done;
      ChronosApp.showToast(r.done ? 'Reminder completed' : 'Reminder restored', 'success');
      renderReminders('reminders-list', document.querySelector('.tab.active')?.dataset?.filter || 'all');
    }
  }

  function snooze(id) {
    const r = ChronosData.reminders.find(x => x.id === id);
    if (r) {
      r.snoozed = true;
      r.snoozeCount = (r.snoozeCount || 0) + 1;
      const d = new Date(r.due);
      d.setMinutes(d.getMinutes() + 15);
      r.due = d.toISOString();
      ChronosApp.showToast('Snoozed for 15 minutes', 'info');
      renderReminders('reminders-list');
    }
  }

  function renderNotifications(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = ChronosData.notifications.map(n => `
      <div class="glass-card mb-2 ${n.read ? '' : 'border-accent'}" style="border-left:3px solid ${n.read ? 'var(--border)' : 'var(--accent)'}">
        <div class="flex gap-2">
          <span style="font-size:1.5rem">${n.icon}</span>
          <div class="flex-1">
            <div class="flex flex-between">
              <strong>${n.title}</strong>
              <span class="text-sm text-muted">${ChronosApp.formatRelativeTime(n.time)}</span>
            </div>
            <p class="text-sm text-muted mt-1">${n.body}</p>
          </div>
        </div>
      </div>
    `).join('');
  }

  function startCountdowns() {
    document.querySelectorAll('[data-countdown]').forEach(el => {
      const target = new Date(el.dataset.countdown).getTime();
      setInterval(() => {
        const diff = target - Date.now();
        if (diff <= 0) { el.textContent = 'Now!'; return; }
        const h = Math.floor(diff / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        const s = Math.floor((diff % 60000) / 1000);
        el.textContent = `${h}h ${m}m ${s}s`;
      }, 1000);
    });
  }

  function simulateToast() {
    const upcoming = ChronosData.getTodayEvents().slice(0, 1);
    if (upcoming.length) {
      setTimeout(() => {
        ChronosApp.showToast(`Upcoming: ${upcoming[0].title} at ${upcoming[0].startTime}`, 'info');
      }, 3000);
    }
  }

  return { renderReminders, renderNotifications, toggleDone, snooze, startCountdowns, simulateToast };
})();
