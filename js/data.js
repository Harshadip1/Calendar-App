/**
 * Chronos Platform - Massive Demo Dataset
 * Generates 300+ events, reminders, tasks, team data, analytics
 */
const ChronosData = (function () {
  const CATEGORIES = ['work', 'personal', 'meeting', 'health', 'learning', 'social', 'birthday', 'holiday'];
  const PRIORITIES = ['high', 'medium', 'low'];
  const COLORS = {
    work: '#7C3AED', personal: '#06B6D4', meeting: '#22C55E', health: '#EF4444',
    learning: '#F59E0B', social: '#EC4899', birthday: '#F97316', holiday: '#3B82F6'
  };

  const EVENT_TITLES = {
    work: ['Sprint Planning', 'Code Review', 'Design Sync', 'Product Roadmap', 'Client Demo', 'API Integration', 'Deployment Window', 'Standup Meeting', 'Backlog Grooming', 'Architecture Review', 'Security Audit', 'Performance Tuning', 'Documentation Sprint', 'QA Testing Block', 'Release Preparation', 'Stakeholder Update', 'Budget Review', 'Team Retrospective', 'Feature Flag Rollout', 'Database Migration'],
    personal: ['Grocery Shopping', 'Gym Session', 'Dentist Appointment', 'Car Maintenance', 'Home Cleaning', 'Laundry Day', 'Meal Prep', 'Evening Walk', 'Book Club', 'Coffee with Friend', 'Farmers Market', 'Yoga Class', 'Meditation Session', 'Pet Vet Visit', 'Home Repair', 'Garden Work', 'Cooking Class', 'Spa Day', 'Family Dinner', 'Weekend Hike'],
    meeting: ['Team Standup', 'All Hands', '1:1 with Manager', 'Cross-team Sync', 'Vendor Call', 'Board Presentation', 'Investor Update', 'Partner Discussion', 'Workshop Session', 'Brainstorm Meeting', 'Project Kickoff', 'Status Review', 'Planning Session', 'Training Workshop', 'Office Hours', 'Town Hall', 'Committee Meeting', 'Advisory Call', 'Client Onboarding', 'Contract Review'],
    health: ['Morning Run', 'Doctor Checkup', 'Physical Therapy', 'Nutrition Consult', 'Blood Test', 'Eye Exam', 'Dental Cleaning', 'Mental Health Session', 'Swimming', 'Cycling', 'Pilates Class', 'Wellness Check', 'Vaccination', 'Chiropractor', 'Sleep Study Follow-up'],
    learning: ['Online Course', 'Tech Talk', 'Certification Study', 'Language Lesson', 'Workshop Attendance', 'Tutorial Session', 'Reading Block', 'Practice Exam', 'Mentorship Call', 'Conference Talk', 'Lab Session', 'Research Time', 'Skill Assessment', 'Portfolio Review', 'Hackathon Prep'],
    social: ['Dinner Party', 'Game Night', 'Concert', 'Movie Night', 'Networking Event', 'Volunteer Shift', 'Community Meetup', 'Sports Game', 'Art Gallery Visit', 'Birthday Party', 'Wedding Reception', 'Reunion Dinner', 'Karaoke Night', 'Picnic', 'Festival Visit'],
    birthday: ['Birthday Celebration', 'Surprise Party', 'Gift Shopping', 'Cake Pickup', 'Party Planning', 'Anniversary Dinner'],
    holiday: ['Public Holiday', 'Company Holiday', 'National Day', 'Festival Day', 'Observance Day', 'Day Off']
  };

  const LOCATIONS = ['Conference Room A', 'Conference Room B', 'Virtual - Zoom', 'Virtual - Teams', 'Main Office', 'Building 2 - Floor 3', 'Cafeteria', 'Training Center', 'Client Site', 'Co-working Space', 'Home Office', 'City Park', 'Downtown Cafe', 'Community Center', 'Auditorium', 'Lab 204', 'Innovation Hub', 'Remote', 'Hybrid - Office/Virtual'];

  const FIRST_NAMES = ['Alex', 'Jordan', 'Taylor', 'Morgan', 'Casey', 'Riley', 'Quinn', 'Avery', 'Blake', 'Cameron', 'Dakota', 'Emery', 'Finley', 'Harper', 'Indigo', 'Jamie', 'Kai', 'Logan', 'Marley', 'Noel', 'Parker', 'Reese', 'Sage', 'Skyler', 'Tatum'];
  const LAST_NAMES = ['Chen', 'Patel', 'Kim', 'Rivera', 'Nguyen', 'Foster', 'Brooks', 'Hayes', 'Reed', 'Morgan', 'Clark', 'Bennett', 'Wright', 'Torres', 'Stewart', 'Morris', 'Rogers', 'Cook', 'Bell', 'Murphy'];
  const ROLES = ['Product Manager', 'Software Engineer', 'Designer', 'Data Analyst', 'Project Lead', 'QA Engineer', 'DevOps Specialist', 'Marketing Lead', 'HR Coordinator', 'Support Engineer', 'Research Lead', 'Content Strategist'];

  function randomItem(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function randomInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
  function pad(n) { return String(n).padStart(2, '0'); }
  function formatDate(d) { return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }
  function formatTime(h, m) { return `${pad(h)}:${pad(m)}`; }

  function generateEvents() {
    const events = [];
    const now = new Date();
    const startOffset = -90;
    const endOffset = 120;

    for (let day = startOffset; day <= endOffset; day++) {
      const date = new Date(now);
      date.setDate(date.getDate() + day);
      const dateStr = formatDate(date);
      const eventsPerDay = day % 7 === 0 || day % 7 === 6 ? randomInt(2, 5) : randomInt(3, 8);

      for (let e = 0; e < eventsPerDay; e++) {
        const category = randomItem(CATEGORIES);
        const titles = EVENT_TITLES[category];
        const startHour = randomInt(7, 18);
        const duration = randomItem([30, 45, 60, 90, 120]);
        const id = `evt-${dateStr}-${e}-${randomInt(1000, 9999)}`;

        events.push({
          id,
          title: randomItem(titles) + (randomInt(0, 3) === 0 ? ` #${randomInt(1, 12)}` : ''),
          description: `Scheduled ${category} activity with full agenda and preparation notes. Review materials beforehand and confirm attendance.`,
          date: dateStr,
          startTime: formatTime(startHour, randomItem([0, 15, 30, 45])),
          endTime: formatTime(Math.min(startHour + Math.floor(duration / 60), 23), (startHour * 60 + duration) % 60 === 0 ? 0 : (startHour * 60 + duration) % 60),
          duration,
          category,
          priority: randomItem(PRIORITIES),
          location: randomItem(LOCATIONS),
          color: COLORS[category],
          recurring: randomInt(0, 10) > 8 ? 'weekly' : randomInt(0, 10) > 9 ? 'monthly' : 'none',
          attendees: Array.from({ length: randomInt(0, 5) }, () => `${randomItem(FIRST_NAMES)} ${randomItem(LAST_NAMES).charAt(0)}.`),
          reminders: randomItem(['15min', '30min', '1hour', '1day']),
          attachments: randomInt(0, 3),
          notes: 'Additional context and action items for this session.',
          completed: day < 0 && randomInt(0, 1),
          allDay: randomInt(0, 15) === 0
        });
      }
    }

    // Fixed notable events
    const fixed = [
      { id: 'evt-fixed-1', title: 'Platform Launch Review', date: formatDate(now), startTime: '09:00', endTime: '10:30', category: 'meeting', priority: 'high', location: 'Conference Room A' },
      { id: 'evt-fixed-2', title: 'Quarterly Planning', date: formatDate(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 3)), startTime: '14:00', endTime: '16:00', category: 'work', priority: 'high', location: 'Virtual - Teams' },
      { id: 'evt-fixed-3', title: 'Team Offsite', date: formatDate(new Date(now.getFullYear(), now.getMonth(), 15)), startTime: '09:00', endTime: '17:00', category: 'social', priority: 'medium', location: 'Innovation Hub', allDay: true },
      { id: 'evt-fixed-4', title: 'New Year Day', date: `${now.getFullYear()}-01-01`, startTime: '00:00', endTime: '23:59', category: 'holiday', priority: 'low', allDay: true },
      { id: 'evt-fixed-5', title: 'Independence Day', date: `${now.getFullYear()}-07-04`, startTime: '00:00', endTime: '23:59', category: 'holiday', allDay: true },
    ];
    fixed.forEach(f => {
      events.push({
        ...f,
        description: 'Important scheduled event.',
        color: COLORS[f.category],
        duration: 60,
        recurring: 'none',
        attendees: [],
        reminders: '1day',
        attachments: 0,
        notes: '',
        completed: false
      });
    });

    return events;
  }

  function generateReminders() {
    const reminders = [];
    const types = ['event', 'task', 'meeting', 'birthday', 'daily', 'deadline'];
    const messages = [
      'Team standup starts in 15 minutes',
      'Submit weekly report',
      'Review pull requests before EOD',
      'Call scheduled with client',
      'Medication reminder',
      'Water intake check',
      'Prepare presentation slides',
      'Send meeting notes',
      'Backup calendar data',
      'Review tomorrow agenda',
      'Focus session ending soon',
      'Birthday reminder - buy gift',
      'Flight check-in opens',
      'Gym class in 1 hour',
      'Project deadline approaching'
    ];

    for (let i = 0; i < 85; i++) {
      const due = new Date();
      due.setHours(due.getHours() + randomInt(-48, 72));
      reminders.push({
        id: `rem-${i}`,
        title: randomItem(messages),
        type: randomItem(types),
        due: due.toISOString(),
        snoozed: randomInt(0, 10) > 8,
        snoozeCount: randomInt(0, 3),
        priority: randomItem(PRIORITIES),
        done: randomInt(0, 10) > 7,
        category: randomItem(CATEGORIES)
      });
    }
    return reminders;
  }

  function generateTasks() {
    const tasks = [];
    const taskTitles = [
      'Finalize Q2 roadmap document', 'Update API documentation', 'Review design mockups',
      'Prepare sprint retrospective notes', 'Organize project files', 'Schedule team interviews',
      'Complete security checklist', 'Write unit tests for auth module', 'Update dependency versions',
      'Create onboarding guide', 'Review analytics dashboard', 'Set up CI pipeline',
      'Draft email campaign', 'Update wiki pages', 'Clean up backlog items',
      'Prepare demo environment', 'Review budget spreadsheet', 'Update status report',
      'Configure monitoring alerts', 'Plan team building activity', 'Research new framework',
      'Optimize database queries', 'Create user flow diagrams', 'Test mobile responsiveness',
      'Update privacy policy draft', 'Schedule vendor meetings', 'Review compliance requirements'
    ];

    for (let i = 0; i < 120; i++) {
      const due = new Date();
      due.setDate(due.getDate() + randomInt(-14, 21));
      tasks.push({
        id: `task-${i}`,
        title: randomItem(taskTitles),
        description: 'Task with detailed sub-items and acceptance criteria.',
        due: formatDate(due),
        priority: randomItem(PRIORITIES),
        status: randomItem(['todo', 'in-progress', 'review', 'done']),
        category: randomItem(['work', 'personal', 'learning']),
        subtasks: randomInt(2, 8),
        completedSubtasks: randomInt(0, 5),
        estimatedHours: randomInt(1, 8),
        tags: [randomItem(['urgent', 'important', 'quick-win', 'blocked', 'waiting'])]
      });
    }
    return tasks;
  }

  function generateNotifications() {
    const notifs = [];
    const icons = ['📅', '⏰', '✅', '👥', '📌', '🔔', '💡', '🎯'];
    for (let i = 0; i < 65; i++) {
      const time = new Date();
      time.setMinutes(time.getMinutes() - randomInt(5, 10080));
      notifs.push({
        id: `notif-${i}`,
        title: randomItem(['Event starting soon', 'Reminder triggered', 'Task completed', 'New invitation', 'Calendar synced', 'Meeting updated', 'Daily summary ready', 'Goal achieved']),
        body: randomItem(['Your next event begins in 30 minutes.', '3 tasks due today.', 'Team meeting rescheduled to 3 PM.', 'Sync completed successfully.', 'Weekly report is available.', 'New shared calendar added.', 'Focus session completed - great work!']),
        icon: randomItem(icons),
        read: randomInt(0, 10) > 4,
        time: time.toISOString(),
        type: randomItem(['info', 'warning', 'success', 'event'])
      });
    }
    return notifs.sort((a, b) => new Date(b.time) - new Date(a.time));
  }

  function generateTeam() {
    const team = [];
    for (let i = 0; i < 24; i++) {
      const fn = FIRST_NAMES[i % FIRST_NAMES.length];
      const ln = LAST_NAMES[i % LAST_NAMES.length];
      team.push({
        id: `team-${i}`,
        name: `${fn} ${ln}`,
        initials: `${fn[0]}${ln[0]}`,
        role: ROLES[i % ROLES.length],
        department: randomItem(['Engineering', 'Design', 'Product', 'Marketing', 'Operations', 'Support']),
        status: randomItem(['available', 'busy', 'away', 'in-meeting']),
        eventsToday: randomInt(2, 8),
        email: `${fn.toLowerCase()}.${ln.toLowerCase()}@workspace.local`
      });
    }
    return team;
  }

  function generateBirthdays() {
    const birthdays = [];
    for (let i = 0; i < 48; i++) {
      const month = randomInt(1, 12);
      const day = randomInt(1, 28);
      birthdays.push({
        id: `bday-${i}`,
        name: `${randomItem(FIRST_NAMES)} ${randomItem(LAST_NAMES)}`,
        date: `2026-${pad(month)}-${pad(day)}`,
        type: randomItem(['team', 'contact', 'family']),
        reminder: randomItem(['1week', '3days', '1day']),
        gift: randomInt(0, 1) === 1
      });
    }
    return birthdays.sort((a, b) => a.date.localeCompare(b.date));
  }

  function generateHolidays() {
    return [
      { name: 'New Year\'s Day', date: '2026-01-01', region: 'Global' },
      { name: 'Martin Luther King Jr. Day', date: '2026-01-19', region: 'US' },
      { name: 'Presidents Day', date: '2026-02-16', region: 'US' },
      { name: 'Valentine\'s Day', date: '2026-02-14', region: 'Global' },
      { name: 'St. Patrick\'s Day', date: '2026-03-17', region: 'Global' },
      { name: 'Spring Equinox', date: '2026-03-20', region: 'Global' },
      { name: 'Earth Day', date: '2026-04-22', region: 'Global' },
      { name: 'Memorial Day', date: '2026-05-25', region: 'US' },
      { name: 'Labor Day', date: '2026-09-07', region: 'US' },
      { name: 'Halloween', date: '2026-10-31', region: 'Global' },
      { name: 'Thanksgiving', date: '2026-11-26', region: 'US' },
      { name: 'Christmas Day', date: '2026-12-25', region: 'Global' },
      { name: 'Diwali', date: '2026-10-20', region: 'India' },
      { name: 'Lunar New Year', date: '2026-02-17', region: 'Asia' },
      { name: 'Eid al-Fitr', date: '2026-03-20', region: 'Global' },
      { name: 'Hanukkah Start', date: '2026-12-04', region: 'Global' },
      { name: 'Company Founding Day', date: '2026-06-15', region: 'Organization' },
      { name: 'Wellness Day', date: '2026-08-08', region: 'Organization' },
      { name: 'Innovation Summit', date: '2026-09-15', region: 'Organization' },
      { name: 'Year End Break', date: '2026-12-24', region: 'Organization' },
    ];
  }

  function generateMeetings() {
    const meetings = [];
    for (let i = 0; i < 55; i++) {
      const date = new Date();
      date.setDate(date.getDate() + randomInt(-7, 14));
      meetings.push({
        id: `meet-${i}`,
        title: randomItem(EVENT_TITLES.meeting),
        date: formatDate(date),
        startTime: formatTime(randomInt(8, 17), randomItem([0, 30])),
        duration: randomItem([30, 45, 60]),
        host: `${randomItem(FIRST_NAMES)} ${randomItem(LAST_NAMES)}`,
        participants: randomInt(3, 12),
        platform: randomItem(['Zoom', 'Teams', 'Google Meet', 'In-person']),
        status: randomItem(['scheduled', 'confirmed', 'pending', 'completed']),
        room: randomItem(LOCATIONS)
      });
    }
    return meetings;
  }

  function generateNotes() {
    const notes = [];
    for (let i = 0; i < 40; i++) {
      notes.push({
        id: `note-${i}`,
        title: randomItem(['Daily Standup Notes', 'Meeting Minutes', 'Project Ideas', 'Weekly Goals', 'Brainstorm Session', 'Action Items', 'Research Notes', 'Agenda Draft']),
        content: 'Key discussion points:\n• Review progress on current sprint\n• Discuss blockers and dependencies\n• Plan next iteration priorities\n• Assign action items with owners\n• Schedule follow-up sessions',
        date: formatDate(new Date(Date.now() - randomInt(0, 30) * 86400000)),
        pinned: randomInt(0, 5) === 0,
        tags: [randomItem(['work', 'personal', 'meeting', 'ideas'])]
      });
    }
    return notes;
  }

  function generateActivities() {
    const activities = [];
    const actions = ['created event', 'completed task', 'set reminder', 'joined meeting', 'synced calendar', 'updated schedule', 'shared calendar', 'added note', 'changed theme', 'exported data'];
    for (let i = 0; i < 50; i++) {
      const time = new Date();
      time.setMinutes(time.getMinutes() - randomInt(10, 5000));
      activities.push({
        id: `act-${i}`,
        action: randomItem(actions),
        target: randomItem(['Sprint Planning', 'Team Standup', 'Project Alpha', 'Weekly Review', 'Design Sync', 'Q2 Roadmap']),
        user: `${randomItem(FIRST_NAMES)} ${randomItem(LAST_NAMES).charAt(0)}.`,
        time: time.toISOString(),
        type: randomItem(['event', 'task', 'reminder', 'meeting'])
      });
    }
    return activities.sort((a, b) => new Date(b.time) - new Date(a.time));
  }

  function generateAnalytics() {
    return {
      productivityScore: 87,
      taskCompletionRate: 73,
      meetingHours: 18.5,
      focusHours: 24,
      eventsThisWeek: 42,
      eventsCompleted: 31,
      avgMeetingsPerDay: 3.2,
      weeklyData: [
        { day: 'Mon', events: 8, tasks: 12, focus: 4.5, meetings: 3 },
        { day: 'Tue', events: 7, tasks: 10, focus: 5, meetings: 2.5 },
        { day: 'Wed', events: 9, tasks: 14, focus: 3.5, meetings: 4 },
        { day: 'Thu', events: 6, tasks: 11, focus: 6, meetings: 2 },
        { day: 'Fri', events: 8, tasks: 9, focus: 4, meetings: 3.5 },
        { day: 'Sat', events: 2, tasks: 4, focus: 2, meetings: 0 },
        { day: 'Sun', events: 2, tasks: 3, focus: 1.5, meetings: 0 }
      ],
      categoryBreakdown: [
        { name: 'Work', value: 35, color: '#7C3AED' },
        { name: 'Meetings', value: 28, color: '#22C55E' },
        { name: 'Personal', value: 15, color: '#06B6D4' },
        { name: 'Learning', value: 12, color: '#F59E0B' },
        { name: 'Health', value: 6, color: '#EF4444' },
        { name: 'Social', value: 4, color: '#EC4899' }
      ],
      monthlyTrend: [65, 72, 78, 81, 85, 87, 84, 89, 91, 88, 86, 90],
      habits: ['Exercise', 'Reading', 'Meditation', 'Hydration', 'Sleep 8h', 'No meetings before 10am'],
      goals: [
        { name: 'Complete 50 tasks', progress: 38, target: 50 },
        { name: 'Focus hours (100h)', progress: 67, target: 100 },
        { name: 'Attend all standups', progress: 18, target: 20 },
        { name: 'Learning sessions', progress: 8, target: 12 }
      ],
      mood: [
        { day: 'Mon', score: 4 }, { day: 'Tue', score: 5 }, { day: 'Wed', score: 3 },
        { day: 'Thu', score: 4 }, { day: 'Fri', score: 5 }, { day: 'Sat', score: 5 }, { day: 'Sun', score: 4 }
      ]
    };
  }

  function generateRecentSearches() {
    return ['sprint planning', 'team standup', 'dentist', 'birthday', 'quarterly review', 'gym', 'client demo', 'holiday', 'focus session', 'project alpha'];
  }

  function generateSyncProviders() {
    return [
      { id: 'google', name: 'Google Calendar', icon: '📅', connected: true, lastSync: '2 min ago', events: 342 },
      { id: 'outlook', name: 'Outlook', icon: '📧', connected: true, lastSync: '15 min ago', events: 128 },
      { id: 'apple', name: 'Apple Calendar', icon: '🍎', connected: false, lastSync: 'Never', events: 0 },
      { id: 'device', name: 'Device Sync', icon: '📱', connected: true, lastSync: '1 hour ago', events: 56 },
      { id: 'backup', name: 'Cloud Backup', icon: '☁️', connected: true, lastSync: '6 hours ago', events: 526 }
    ];
  }

  const events = generateEvents();
  const reminders = generateReminders();
  const tasks = generateTasks();
  const notifications = generateNotifications();
  const team = generateTeam();
  const birthdays = generateBirthdays();
  const holidays = generateHolidays();
  const meetings = generateMeetings();
  const notes = generateNotes();
  const activities = generateActivities();
  const analytics = generateAnalytics();
  const recentSearches = generateRecentSearches();
  const syncProviders = generateSyncProviders();

  return {
    events,
    reminders,
    tasks,
    notifications,
    team,
    birthdays,
    holidays,
    meetings,
    notes,
    activities,
    analytics,
    recentSearches,
    syncProviders,
    CATEGORIES,
    COLORS,
    getEventsByDate(dateStr) {
      return events.filter(e => e.date === dateStr);
    },
    getTodayEvents() {
      const today = formatDate(new Date());
      return events.filter(e => e.date === today).sort((a, b) => a.startTime.localeCompare(b.startTime));
    },
    getUpcomingEvents(limit = 10) {
      const today = formatDate(new Date());
      return events.filter(e => e.date >= today).sort((a, b) => (a.date + a.startTime).localeCompare(b.date + b.startTime)).slice(0, limit);
    },
    searchEvents(query) {
      const q = query.toLowerCase();
      return events.filter(e =>
        e.title.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q) ||
        e.location.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q)
      );
    },
    getEventsForMonth(year, month) {
      const prefix = `${year}-${pad(month + 1)}`;
      return events.filter(e => e.date.startsWith(prefix));
    }
  };
})();

if (typeof window !== 'undefined') window.ChronosData = ChronosData;
