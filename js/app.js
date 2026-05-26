/**
 * Chronos - Core Application Module
 */
const ChronosApp = (function () {
  const NAV_ITEMS = [
    { section: 'Main', links: [
      { href: 'index.html', icon: '🏠', label: 'Dashboard' },
      { href: 'calendar.html', icon: '📅', label: 'Monthly View' },
      { href: 'weekly.html', icon: '📆', label: 'Weekly Planner' },
      { href: 'daily.html', icon: '📋', label: 'Daily Schedule' },
      { href: 'timeline.html', icon: '⏳', label: 'Timeline View' },
    ]},
    { section: 'Events', links: [
      { href: 'events.html', icon: '✨', label: 'All Events' },
      { href: 'add-event.html', icon: '➕', label: 'Add Event' },
      { href: 'event-details.html', icon: '📝', label: 'Event Details' },
      { href: 'categories.html', icon: '🏷️', label: 'Categories' },
      { href: 'birthdays.html', icon: '🎂', label: 'Birthdays & Holidays' },
    ]},
    { section: 'Productivity', links: [
      { href: 'tasks.html', icon: '✅', label: 'Task Planner' },
      { href: 'reminders.html', icon: '⏰', label: 'Reminder Center', badge: '12' },
      { href: 'notifications.html', icon: '🔔', label: 'Notifications', badge: '8' },
      { href: 'meetings.html', icon: '👥', label: 'Meeting Scheduler' },
      { href: 'focus.html', icon: '🎯', label: 'Focus Mode' },
      { href: 'productivity.html', icon: '📊', label: 'Productivity Hub' },
      { href: 'analytics.html', icon: '📈', label: 'Analytics' },
    ]},
    { section: 'Collaboration', links: [
      { href: 'team.html', icon: '👨‍👩‍👧‍👦', label: 'Team Calendar' },
      { href: 'shared.html', icon: '🔗', label: 'Shared Calendars' },
      { href: 'notes.html', icon: '📓', label: 'Notes & Agenda' },
    ]},
    { section: 'Tools', links: [
      { href: 'search.html', icon: '🔍', label: 'Search' },
      { href: 'sync.html', icon: '🔄', label: 'Calendar Sync' },
      { href: 'themes.html', icon: '🎨', label: 'Themes' },
      { href: 'settings.html', icon: '⚙️', label: 'Settings' },
      { href: 'profile.html', icon: '👤', label: 'Profile' },
    ]},
    { section: 'Info', links: [
      { href: 'about.html', icon: 'ℹ️', label: 'About Platform' },
      { href: 'contact.html', icon: '📧', label: 'Contact' },
    ]}
  ];

  function getCurrentPage() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    return path;
  }

  function renderSidebar() {
    const container = document.getElementById('sidebar-nav');
    if (!container) return;
    const current = getCurrentPage();
    let html = '';
    NAV_ITEMS.forEach(section => {
      html += `<div class="nav-section-title">${section.section}</div>`;
      section.links.forEach(link => {
        const active = current === link.href ? 'active' : '';
        const badge = link.badge ? `<span class="nav-badge">${link.badge}</span>` : '';
        html += `<a href="${link.href}" class="nav-link ${active}"><span class="icon">${link.icon}</span>${link.label}${badge}</a>`;
      });
    });
    container.innerHTML = html;
  }

  function initParticles() {
    const container = document.querySelector('.particles');
    if (!container) return;
    for (let i = 0; i < 30; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.animationDelay = Math.random() * 20 + 's';
      p.style.animationDuration = (15 + Math.random() * 15) + 's';
      container.appendChild(p);
    }
  }

  function initSidebar() {
    const toggle = document.getElementById('menu-toggle');
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    if (toggle && sidebar) {
      toggle.addEventListener('click', () => {
        sidebar.classList.toggle('open');
        overlay?.classList.toggle('active');
      });
    }
    overlay?.addEventListener('click', () => {
      sidebar?.classList.remove('open');
      overlay.classList.remove('active');
    });
  }

  function initSearch() {
    const input = document.getElementById('global-search');
    if (!input) return;
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const q = input.value.trim();
        if (q) window.location.href = `search.html?q=${encodeURIComponent(q)}`;
      }
    });
  }

  function initNotifications() {
    const btn = document.getElementById('notif-btn');
    const dropdown = document.getElementById('notif-dropdown');
    if (!btn || !dropdown) return;

    const notifs = ChronosData.notifications.slice(0, 12);
    dropdown.innerHTML = `
      <div class="dropdown-header">
        <span>Notifications</span>
        <a href="notifications.html" class="text-accent text-sm">View all</a>
      </div>
      ${notifs.map(n => `
        <div class="dropdown-item">
          <div class="flex gap-2">
            <span>${n.icon}</span>
            <div>
              <strong style="font-size:0.85rem">${n.title}</strong>
              <p class="text-sm text-muted">${n.body}</p>
              <span class="text-sm text-muted">${formatRelativeTime(n.time)}</span>
            </div>
          </div>
        </div>
      `).join('')}
    `;

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('active');
    });
    document.addEventListener('click', () => dropdown.classList.remove('active'));
  }

  function formatRelativeTime(iso) {
    const diff = Date.now() - new Date(iso).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    return `${Math.floor(hrs / 24)}d ago`;
  }

  function showToast(message, type = 'info') {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const icons = { info: 'ℹ️', success: '✅', warning: '⚠️', error: '❌' };
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.borderLeftColor = type === 'success' ? 'var(--success)' : type === 'warning' ? 'var(--warning)' : 'var(--primary)';
    toast.innerHTML = `<span>${icons[type] || 'ℹ️'}</span><div>${message}</div>`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
  }

  function renderEventItem(event, showDate = false) {
    const catClass = `tag-${event.category}`;
    return `
      <div class="event-item" data-event-id="${event.id}" onclick="window.location.href='event-details.html?id=${event.id}'">
        <div class="event-color-bar cat-${event.category}" style="background:${event.color || 'var(--primary)'}"></div>
        <div class="event-time">${event.startTime}${showDate ? `<br><span class="text-muted">${event.date}</span>` : ''}</div>
        <div class="event-info">
          <h4>${event.title}</h4>
          <p>${event.location} · <span class="tag ${catClass}">${event.category}</span></p>
        </div>
        <span class="priority-${event.priority}">●</span>
      </div>
    `;
  }

  function initIntersectionObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.animationPlayState = 'running';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.glass-card, .timeline-item, .stat-card').forEach(el => {
      el.style.animation = 'fadeIn 0.5s ease backwards';
      observer.observe(el);
    });
  }

  function initKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === 'n' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        window.location.href = 'add-event.html';
      }
      if (e.key === '/' && !e.ctrlKey) {
        e.preventDefault();
        document.getElementById('global-search')?.focus();
      }
      if (e.key === 'd' && e.altKey) {
        window.location.href = 'daily.html';
      }
    });
  }

  function getStoredEvents() {
    try {
      const stored = localStorage.getItem('chronos_events');
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    return null;
  }

  function getEvents() {
    const stored = getStoredEvents();
    return stored && stored.length ? stored : ChronosData.events;
  }

  function saveEvents(events) {
    localStorage.setItem('chronos_events', JSON.stringify(events));
  }

  function init() {
    renderSidebar();
    initParticles();
    initSidebar();
    initSearch();
    initNotifications();
    initIntersectionObserver();
    initKeyboardShortcuts();
    if (typeof ChronosThemes !== 'undefined') ChronosThemes.init();
  }

  return {
    init,
    showToast,
    renderEventItem,
    formatRelativeTime,
    getCurrentPage,
    getEvents,
    saveEvents,
    NAV_ITEMS
  };
})();

document.addEventListener('DOMContentLoaded', () => ChronosApp.init());
