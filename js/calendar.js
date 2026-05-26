/**
 * Chronos - Calendar Rendering & Interactions
 */
const ChronosCalendar = (function () {
  let currentDate = new Date();
  let selectedDate = null;
  let draggedEvent = null;

  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  function getEvents() {
    return typeof ChronosApp !== 'undefined' ? ChronosApp.getEvents() : ChronosData.events;
  }

  function initMonthly(containerId = 'calendar-grid') {
    const container = document.getElementById(containerId);
    if (!container) return;
    renderMonth(container);
    bindNav('month');
    bindDayClicks(container);
    initDragDrop(container);
  }

  function renderMonth(container) {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const titleEl = document.getElementById('calendar-title');
    if (titleEl) titleEl.textContent = `${MONTHS[month]} ${year}`;

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startPad = firstDay.getDay();
    const daysInMonth = lastDay.getDate();
    const events = getEvents().filter(e => e.date.startsWith(`${year}-${String(month + 1).padStart(2, '0')}`));

    const today = new Date();
    const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

    let html = WEEKDAYS.map(d => `<div class="calendar-weekday">${d}</div>`).join('');

    const prevMonth = new Date(year, month, 0);
    for (let i = startPad - 1; i >= 0; i--) {
      const d = prevMonth.getDate() - i;
      html += renderDayCell(d, true, [], year, month - 1);
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const dayEvents = events.filter(e => e.date === dateStr);
      const isToday = dateStr === todayStr;
      html += renderDayCell(d, false, dayEvents, year, month, isToday, dateStr);
    }

    const totalCells = startPad + daysInMonth;
    const remaining = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);
    for (let d = 1; d <= remaining; d++) {
      html += renderDayCell(d, true, [], year, month + 1);
    }

    container.innerHTML = html;
  }

  function renderDayCell(dayNum, otherMonth, events, year, month, isToday = false, dateStr = '') {
    const classes = ['calendar-day'];
    if (otherMonth) classes.push('other-month');
    if (isToday) classes.push('today');
    const displayEvents = events.slice(0, 3);
    const more = events.length - 3;

    return `
      <div class="${classes.join(' ')}" data-date="${dateStr}" draggable="false">
        <div class="day-number">${dayNum}</div>
        <div class="day-events">
          ${displayEvents.map(e => `
            <div class="day-event cat-${e.category}" style="background:${e.color}22;color:${e.color};border-left:3px solid ${e.color}"
              data-event-id="${e.id}" draggable="true" title="${e.title} - ${e.startTime}">
              ${e.startTime} ${e.title}
            </div>
          `).join('')}
          ${more > 0 ? `<div class="day-more">+${more} more</div>` : ''}
        </div>
      </div>
    `;
  }

  function bindNav(type) {
    document.getElementById('cal-prev')?.addEventListener('click', () => {
      if (type === 'month') currentDate.setMonth(currentDate.getMonth() - 1);
      else if (type === 'week') currentDate.setDate(currentDate.getDate() - 7);
      else currentDate.setDate(currentDate.getDate() - 1);
      rerender(type);
    });
    document.getElementById('cal-next')?.addEventListener('click', () => {
      if (type === 'month') currentDate.setMonth(currentDate.getMonth() + 1);
      else if (type === 'week') currentDate.setDate(currentDate.getDate() + 7);
      else currentDate.setDate(currentDate.getDate() + 1);
      rerender(type);
    });
    document.getElementById('cal-today')?.addEventListener('click', () => {
      currentDate = new Date();
      rerender(type);
    });
  }

  function rerender(type) {
    if (type === 'month') initMonthly();
    else if (type === 'week') initWeekly();
    else if (type === 'daily') initDaily();
    else if (type === 'timeline') initTimeline();
  }

  function bindDayClicks(container) {
    container.addEventListener('click', (e) => {
      const day = e.target.closest('.calendar-day');
      if (!day || !day.dataset.date) return;
      if (e.target.closest('.day-event')) return;
      selectedDate = day.dataset.date;
      container.querySelectorAll('.calendar-day').forEach(d => d.classList.remove('selected'));
      day.classList.add('selected');
      const panel = document.getElementById('day-detail-panel');
      if (panel) renderDayPanel(day.dataset.date, panel);
    });
  }

  function renderDayPanel(dateStr, panel) {
    const events = getEvents().filter(e => e.date === dateStr);
    panel.innerHTML = `
      <h3 class="section-title">${dateStr} <span class="text-muted">(${events.length} events)</span></h3>
      ${events.length ? events.map(e => ChronosApp.renderEventItem(e)).join('') : '<div class="empty-state"><div class="icon">📭</div><p>No events this day</p></div>'}
      <a href="add-event.html?date=${dateStr}" class="btn btn-primary btn-sm mt-2">Add Event</a>
    `;
  }

  function initDragDrop(container) {
    container.addEventListener('dragstart', (e) => {
      const el = e.target.closest('.day-event');
      if (!el) return;
      draggedEvent = el.dataset.eventId;
      el.classList.add('dragging');
    });
    container.addEventListener('dragend', (e) => {
      e.target.closest('.day-event')?.classList.remove('dragging');
    });
    container.addEventListener('dragover', (e) => {
      e.preventDefault();
      const day = e.target.closest('.calendar-day');
      if (day) day.style.background = 'rgba(124, 58, 237, 0.15)';
    });
    container.addEventListener('dragleave', (e) => {
      const day = e.target.closest('.calendar-day');
      if (day) day.style.background = '';
    });
    container.addEventListener('drop', (e) => {
      e.preventDefault();
      const day = e.target.closest('.calendar-day');
      if (day && draggedEvent && day.dataset.date) {
        ChronosApp.showToast(`Event moved to ${day.dataset.date}`, 'success');
        day.style.background = '';
      }
      draggedEvent = null;
    });
  }

  function initWeekly() {
    const container = document.getElementById('week-grid');
    if (!container) return;
    const startOfWeek = new Date(currentDate);
    startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());

    const titleEl = document.getElementById('calendar-title');
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(endOfWeek.getDate() + 6);
    if (titleEl) titleEl.textContent = `${startOfWeek.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – ${endOfWeek.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;

    let html = '<div class="week-header-cell"></div>';
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date(startOfWeek);
      d.setDate(d.getDate() + i);
      const isToday = d.toDateString() === today.toDateString();
      html += `<div class="week-header-cell ${isToday ? 'today' : ''}">${WEEKDAYS[i]}<br>${d.getDate()}</div>`;
    }

    for (let h = 6; h <= 22; h++) {
      html += `<div class="week-time-slot">${String(h).padStart(2, '0')}:00</div>`;
      for (let i = 0; i < 7; i++) {
        const d = new Date(startOfWeek);
        d.setDate(d.getDate() + i);
        const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        const hourEvents = getEvents().filter(e => e.date === dateStr && parseInt(e.startTime) === h);
        html += `<div class="week-cell" data-date="${dateStr}" data-hour="${h}">`;
        hourEvents.forEach(e => {
          const height = Math.min((e.duration || 60) / 60 * 48, 144);
          html += `<div class="week-event cat-${e.category}" style="top:2px;height:${height}px;background:${e.color}" data-event-id="${e.id}">${e.title}</div>`;
        });
        html += '</div>';
      }
    }
    container.innerHTML = html;
    bindNav('week');
  }

  function initDaily() {
    const container = document.getElementById('daily-timeline');
    if (!container) return;
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(currentDate.getDate()).padStart(2, '0')}`;
    const titleEl = document.getElementById('calendar-title');
    if (titleEl) titleEl.textContent = currentDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

    const events = getEvents().filter(e => e.date === dateStr).sort((a, b) => a.startTime.localeCompare(b.startTime));

    let html = '';
    for (let h = 6; h <= 22; h++) {
      const hourEvents = events.filter(e => parseInt(e.startTime.split(':')[0]) === h);
      html += `
        <div class="daily-hour">
          <span class="daily-hour-label">${String(h).padStart(2, '0')}:00</span>
          <div class="daily-hour-content">
            ${hourEvents.map(e => `
              <div class="daily-event-block" style="border-left-color:${e.color}" onclick="location.href='event-details.html?id=${e.id}'">
                <div class="flex flex-between flex-center">
                  <strong>${e.title}</strong>
                  <span class="text-sm text-accent">${e.startTime} - ${e.endTime}</span>
                </div>
                <p class="text-sm text-muted mt-1">${e.location} · ${e.category}</p>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }
    container.innerHTML = html || '<div class="empty-state"><div class="icon">📅</div><p>No events scheduled</p></div>';
    bindNav('daily');
  }

  function initTimeline() {
    const container = document.getElementById('timeline-container');
    if (!container) return;
    const events = ChronosData.getUpcomingEvents(25);
    container.innerHTML = `
      <div class="timeline-line"></div>
      ${events.map((e, i) => `
        <div class="timeline-item" style="animation-delay:${i * 0.05}s">
          <div class="timeline-dot" style="background:${e.color}"></div>
          <div class="timeline-content" onclick="location.href='event-details.html?id=${e.id}'">
            <div class="flex flex-between flex-center mb-1">
              <span class="tag tag-${e.category}">${e.category}</span>
              <span class="text-sm text-accent">${e.date} · ${e.startTime}</span>
            </div>
            <h4>${e.title}</h4>
            <p class="text-sm text-muted">${e.location}</p>
          </div>
        </div>
      `).join('')}
    `;
  }

  function initHeatmap(containerId = 'heatmap-grid') {
    const container = document.getElementById(containerId);
    if (!container) return;
    let html = '';
    for (let i = 0; i < 365; i++) {
      const level = Math.floor(Math.random() * 5);
      html += `<div class="heatmap-cell ${level > 0 ? 'level-' + level : ''}" title="${level} events"></div>`;
    }
    container.innerHTML = html;
  }

  function initMiniCalendar(containerId = 'mini-calendar-grid') {
    currentDate = new Date();
    initMonthly(containerId);
  }

  return {
    initMonthly,
    initWeekly,
    initDaily,
    initTimeline,
    initHeatmap,
    initMiniCalendar,
    get currentDate() { return currentDate; }
  };
})();
