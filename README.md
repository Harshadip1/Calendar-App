# Chronos — Premium Calendar & Event Management Platform

A modern, futuristic calendar and scheduling web application built with **HTML5**, **CSS3**, and **vanilla JavaScript**. Designed with glassmorphism UI, smooth animations, and production-ready layouts inspired by leading calendar products.

![Chronos](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

---

## Project Information

| | |
|---|---|
| **Project Name** | Chronos Calendar Platform |
| **Version** | 1.0.0 |
| **Type** | Frontend Demo / Production UI |
| **License** | Open for portfolio & educational use |

### Features

- **Interactive Calendar** — Monthly, weekly, daily, and timeline views with drag-and-drop
- **Event Management** — Create, edit, delete events with categories, priorities, and reminders
- **Reminder System** — 85+ demo reminders with snooze and completion
- **Task Scheduling** — 120 tasks with subtasks and progress tracking
- **Meeting Scheduler** — Time slots, team availability, video call UI
- **Team Collaboration** — Shared calendars, team feeds, 24 team members
- **Analytics Dashboard** — Pie, bar, and line charts with Canvas API
- **Notifications** — 65 notification history items with dropdown
- **Calendar Sync UI** — Google, Outlook, Apple, device, and backup cards
- **Focus Mode** — Pomodoro timer, habits, distraction blocker
- **Search & Filters** — Category, priority, date range filtering
- **Theme Customization** — Dark/light mode, 7 presets, accent colors
- **Massive Demo Data** — 300+ auto-generated events plus birthdays, holidays, notes

### Technologies Used

- HTML5 (semantic markup)
- CSS3 (variables, Flexbox, Grid, animations, glassmorphism)
- Vanilla JavaScript (modular IIFE architecture)
- Canvas API (charts)
- LocalStorage (events & theme persistence)
- Intersection Observer (scroll animations)

---

## How to Run in Visual Studio Code

### Step 1: Install Visual Studio Code

1. Download VS Code from [https://code.visualstudio.com/](https://code.visualstudio.com/)
2. Run the installer and complete setup
3. Launch Visual Studio Code

### Step 2: Open the Project Folder

1. Open VS Code
2. Go to **File → Open Folder**
3. Select the `Calendar App` folder (this project directory)
4. Click **Select Folder**

### Step 3: Install Live Server Extension

1. Click the **Extensions** icon in the left sidebar (or press `Ctrl+Shift+X`)
2. Search for **Live Server**
3. Install **Live Server** by Ritwick Dey
4. Reload VS Code if prompted

### Step 4: Launch the Application

1. In the Explorer panel, locate `index.html`
2. **Right-click** on `index.html`
3. Click **"Open with Live Server"**
4. Your default browser will open at `http://127.0.0.1:5500/index.html`

### Alternative: Open Without Live Server

You can double-click `index.html` to open it in a browser. Live Server is recommended for the best experience (auto-reload, proper routing).

---

## Folder Structure

```
Calendar App/
├── index.html              # Home Dashboard
├── calendar.html           # Monthly Calendar View
├── weekly.html             # Weekly Planner
├── daily.html              # Daily Schedule
├── timeline.html           # Timeline View
├── events.html             # All Events List
├── add-event.html          # Create Event
├── event-details.html      # Event Details
├── reminders.html          # Reminder Center
├── notifications.html      # Notifications Page
├── tasks.html              # Task Planner
├── meetings.html           # Meeting Scheduler
├── team.html               # Team Calendar
├── shared.html             # Shared Calendars
├── analytics.html          # Event Analytics
├── productivity.html       # Productivity Dashboard
├── notes.html              # Notes & Agenda
├── birthdays.html          # Birthdays & Holidays
├── search.html             # Search Results
├── sync.html               # Calendar Sync
├── focus.html              # Focus Mode
├── categories.html         # Event Categories
├── themes.html             # Theme Customization
├── settings.html           # Settings
├── profile.html            # User Profile
├── about.html              # About Platform
├── contact.html            # Contact Page
├── README.md
├── css/
│   ├── style.css           # Base styles & layout
│   ├── calendar.css        # Calendar views
│   ├── dashboard.css       # Dashboard & widgets
│   ├── themes.css          # Theme presets
│   └── responsive.css      # Mobile breakpoints
├── js/
│   ├── data.js             # Demo data generator (300+ events)
│   ├── app.js              # Core app, sidebar, toasts
│   ├── calendar.js         # Calendar rendering & drag-drop
│   ├── events.js           # Event CRUD
│   ├── reminders.js        # Reminders & notifications
│   ├── analytics.js        # Charts & stats
│   ├── themes.js           # Theme persistence
│   ├── sync.js             # Sync UI
│   └── productivity.js     # Tasks, focus, habits
└── assets/
    ├── images/
    ├── sounds/
    └── icons/
```

---

## Usage Guide

### Navigation

Use the **sidebar** to access all 25+ screens. The top bar provides global search, theme toggle, and notifications.

### Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl + N` | New event |
| `/` | Focus search |
| `Alt + D` | Daily view |

### Event Management

1. Click **+** floating button or go to **Add Event**
2. Fill in title, date, time, category, and location
3. Submit to save to LocalStorage
4. View events on any calendar view or **All Events**

### Reminder System

- Open **Reminder Center** for 85+ demo reminders
- Check off completed items
- Use **Snooze** for 15-minute delays

### Calendar Sync UI

- Open **Calendar Sync** to see provider cards
- Click **Connect/Disconnect** or **Sync All Now**
- Animated sync feedback included

### Analytics Dashboard

- View productivity score, charts, and goals
- Pie chart shows category distribution
- Bar chart shows weekly activity

### Theme Customization

- Toggle dark/light with the 🌓 button
- Open **Themes** for presets (Midnight, Aurora, Sunset, etc.)
- Pick accent colors — saved to LocalStorage

---

## Demo Data Overview

| Dataset | Count |
|---------|-------|
| Events | 300+ (auto-generated across 7 months) |
| Reminders | 85 |
| Tasks | 120 |
| Notifications | 65 |
| Meetings | 55 |
| Team Members | 24 |
| Birthdays | 48 |
| Holidays | 20 |
| Notes | 40 |
| Activities | 50 |

---

## Browser Compatibility

| Browser | Supported |
|---------|-----------|
| Chrome 90+ | ✅ |
| Firefox 88+ | ✅ |
| Safari 14+ | ✅ |
| Edge 90+ | ✅ |

Requires: CSS Grid, Flexbox, CSS Variables, LocalStorage, Canvas 2D, Intersection Observer.

---

## Performance Optimization

- Efficient DOM updates per view (only re-render active calendar)
- CSS animations use `transform` and `opacity` for GPU acceleration
- Demo data generated once at load
- Event lists paginated (50 items per view)
- `prefers-reduced-motion` respected in CSS

---

## Troubleshooting

### Live Server not opening?

- Ensure the Live Server extension is installed and enabled
- Check that port 5500 is not in use
- Try: Command Palette (`Ctrl+Shift+P`) → "Live Server: Open with Live Server"

### Styles not loading?

- Confirm you are serving from the project root (not a parent folder)
- Check that `css/` and `js/` paths are correct relative to HTML files

### Events not saving?

- Enable cookies/local storage in browser settings
- Clear storage: Settings page → "Clear Local Storage"

### Charts not visible?

- Ensure JavaScript is enabled
- Open browser console (`F12`) for errors

---

## Deployment

Upload the entire folder to any static host:

- GitHub Pages
- Netlify
- Vercel
- AWS S3

No build step required.

---

## Credits

Built as a premium calendar platform demo. No personal branding or real user data included. All names, emails, and content are fictional demo data.

**Chronos** — Master your time. ⚡
