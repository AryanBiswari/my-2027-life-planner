# My 2027 Life Planner

A complete, interactive, gamified **2027 Life Planner** web app built with zero dependencies (pure HTML, CSS, and JavaScript) and automatic `localStorage` persistence.

## Features
- **Gamified Mountain Climber (Today & Goals):** Illustrated SVG mountain with snowy peak, waving yellow flag, dotted trail, and smoothly animated climber avatar. Add custom goals with sub-milestones rendered as mini mountain cards.
- **Today Dashboard:** Top 3 Priorities, To-Do list, Daily Routines, Time-Blocked Schedule, working Pomodoro Focus Timer (with mini mountain climber), and Weekly Habit Tracker (Mon–Sun).
- **One-Tap Health & Mood Trackers (Today & Health):** Mood selector with animated sky/sun brightness + Energy % slider, 0–8 glass Water Tracker, semi-circular Sleep Arc (`6h–9h`), and Weekly Wellness Snapshot.
- **Money Tab (`₹ INR`):** Monthly income/expense overview (`In`, `Out`, `Left`), editable salary, Visual Saving Jars with animated gold coin drops (`+₹500` / `+₹2k`), Subscriptions tracker, and interactive No-Spend Days calendar.
- **Journal & Library:** Daily journal prompts (*Win of the day*, *Three good things*, *Before you sleep*), Weekly Review card, visual colored-spine Bookshelf, *Reading Now* progress slider, *Want to Read* queue, and *Watch List*.
- **Year Tab (365-Day Dot Mountain):** All 365 days of 2027 arranged in a symmetric pyramid with click-to-mark color brushes and a live `X of 365 days` counter.

## Run Locally
Open `index.html` directly in your browser, or serve it with:
```bash
python -m http.server 8765
```

All data stays saved locally in your browser's `localStorage`.
