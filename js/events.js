/**
 * Chronos - Event Management (CRUD)
 */
const ChronosEvents = (function () {
  function getEvents() {
    return ChronosApp.getEvents();
  }

  function getEventById(id) {
    return getEvents().find(e => e.id === id);
  }

  function renderEventList(containerId, filter = {}) {
    const container = document.getElementById(containerId);
    if (!container) return;

    let events = [...getEvents()];
    if (filter.category) events = events.filter(e => e.category === filter.category);
    if (filter.priority) events = events.filter(e => e.priority === filter.priority);
    if (filter.dateFrom) events = events.filter(e => e.date >= filter.dateFrom);
    if (filter.dateTo) events = events.filter(e => e.date <= filter.dateTo);
    if (filter.search) {
      const q = filter.search.toLowerCase();
      events = events.filter(e => e.title.toLowerCase().includes(q) || e.location.toLowerCase().includes(q));
    }

    events.sort((a, b) => (b.date + b.startTime).localeCompare(a.date + a.startTime));

    const limit = filter.limit || 50;
    const display = events.slice(0, limit);

    container.innerHTML = display.length ? display.map(e => `
      <div class="glass-card mb-2" style="cursor:pointer" onclick="location.href='event-details.html?id=${e.id}'">
        <div class="flex flex-between flex-center gap-2">
          <div class="flex gap-2 flex-center">
            <div style="width:4px;height:40px;border-radius:99px;background:${e.color}"></div>
            <div>
              <h4>${e.title}</h4>
              <p class="text-sm text-muted">${e.date} · ${e.startTime} - ${e.endTime} · ${e.location}</p>
            </div>
          </div>
          <div class="flex gap-1 flex-center">
            <span class="tag tag-${e.category}">${e.category}</span>
            <span class="priority-${e.priority}">●</span>
          </div>
        </div>
      </div>
    `).join('') + (events.length > limit ? `<p class="text-center text-muted mt-2">Showing ${limit} of ${events.length} events</p>` : '') 
      : '<div class="empty-state"><div class="icon">📅</div><p>No events found</p></div>';
  }

  function renderEventDetails() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const event = id ? getEventById(id) : getEvents()[0];
    if (!event) return;

    const set = (sel, val) => { const el = document.querySelector(sel); if (el) el.textContent = val; };
    set('#event-title', event.title);
    set('#event-date', event.date);
    set('#event-time', `${event.startTime} - ${event.endTime}`);
    set('#event-location', event.location);
    set('#event-category', event.category);
    set('#event-priority', event.priority);
    set('#event-description', event.description);
    set('#event-notes', event.notes || 'No additional notes.');

    const attendeesEl = document.getElementById('event-attendees');
    if (attendeesEl) {
      attendeesEl.innerHTML = (event.attendees || []).map(a => `<span class="avatar avatar-sm">${a.split(' ').map(n => n[0]).join('')}</span>`).join('') || '<span class="text-muted">No attendees</span>';
    }

    document.title = `${event.title} - Chronos`;
  }

  function initAddEventForm() {
    const form = document.getElementById('add-event-form');
    if (!form) return;

    const params = new URLSearchParams(window.location.search);
    const dateInput = form.querySelector('[name="date"]');
    if (dateInput && params.get('date')) dateInput.value = params.get('date');
    else if (dateInput) dateInput.value = new Date().toISOString().split('T')[0];

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const newEvent = {
        id: 'evt-' + Date.now(),
        title: fd.get('title'),
        description: fd.get('description') || '',
        date: fd.get('date'),
        startTime: fd.get('startTime'),
        endTime: fd.get('endTime'),
        category: fd.get('category'),
        priority: fd.get('priority'),
        location: fd.get('location') || 'TBD',
        color: ChronosData.COLORS[fd.get('category')] || '#7C3AED',
        duration: 60,
        recurring: fd.get('recurring') || 'none',
        attendees: [],
        reminders: fd.get('reminder') || '30min',
        attachments: 0,
        notes: fd.get('notes') || '',
        completed: false
      };

      const events = getEvents();
      events.push(newEvent);
      ChronosApp.saveEvents(events);
      ChronosApp.showToast('Event created successfully!', 'success');
      setTimeout(() => window.location.href = `event-details.html?id=${newEvent.id}`, 800);
    });
  }

  function initFilters() {
    document.querySelectorAll('[data-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderEventList('events-list', { category: btn.dataset.filter === 'all' ? null : btn.dataset.filter });
      });
    });
  }

  function deleteEvent(id) {
    const events = getEvents().filter(e => e.id !== id);
    ChronosApp.saveEvents(events);
    ChronosApp.showToast('Event deleted', 'success');
    window.location.href = 'events.html';
  }

  return { renderEventList, renderEventDetails, initAddEventForm, initFilters, getEventById, deleteEvent };
})();
