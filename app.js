(() => {
  "use strict";

  const STORAGE_KEY = "my2027LifePlanner_v1";
  const MONTHS_2027 = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const MOODS = [
    { id: "great", label: "Great", emoji: "😄", brightness: 1 },
    { id: "good", label: "Good", emoji: "😊", brightness: 0.85 },
    { id: "okay", label: "Okay", emoji: "😐", brightness: 0.55 },
    { id: "low", label: "Low", emoji: "😔", brightness: 0.32 },
    { id: "rough", label: "Rough", emoji: "😣", brightness: 0.16 }
  ];

  // Utility helpers
  const uid = () => Math.random().toString(36).slice(2, 10);
  const escapeHtml = (str = "") =>
    String(str).replace(/[&<>"']/g, (ch) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch])
    );

  const isPlainObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
  const safeHexColor = (c) =>
    /^#[0-9a-fA-F]{6}$/.test(String(c || "").trim()) ? String(c).trim() : "#2563EB";

  const formatINR = (num) => {
    const n = Number(num) || 0;
    const sign = n < 0 ? "-" : "";
    return `${sign}₹${Math.abs(n).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
  };

  function getToday2027Info() {
    const now = new Date();
    const is2027 = now.getFullYear() === 2027;
    const refDate = is2027 ? now : new Date(2027, 0, 1);
    const start = new Date(2027, 0, 1);
    const dayOfYear = Math.max(
      1,
      Math.min(365, Math.floor((refDate - start) / 86400000) + 1)
    );
    const yyyy = refDate.getFullYear();
    const mm = String(refDate.getMonth() + 1).padStart(2, "0");
    const dd = String(refDate.getDate()).padStart(2, "0");
    const iso = `${yyyy}-${mm}-${dd}`;
    const displayDate = refDate.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric"
    });
    return { now, refDate, dayOfYear, iso, displayDate, monthIndex: refDate.getMonth() };
  }

  function dayOfYearToDate(doy) {
    const d = new Date(2027, 0, doy);
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }

  // Default Pre-filled Demo Data
  function createDefaultState() {
    const today = getToday2027Info();
    const yearMarks = {};
    // Automatically mark today (current day of 2027) as done
    for (let i = 1; i <= today.dayOfYear; i++) {
      yearMarks[i] = i === today.dayOfYear ? "gold" : "done";
    }

    return {
      points: 420,
      streak: 5,
      pomoSessions: 1,
      priorities: [
        { id: "p1", text: "Plan Q1 roadmap & top 3 annual goals", done: true },
        { id: "p2", text: "Finish 45-minute deep focus study block", done: false },
        { id: "p3", text: "Evening walk & stretch before sunset", done: false }
      ],
      todos: [
        { id: "t1", text: "Reply to client proposal email", done: true },
        { id: "t2", text: "Organize desktop files & 2027 folders", done: false },
        { id: "t3", text: "Buy fresh groceries for the week", done: false },
        { id: "t4", text: "Read 20 pages before bedtime", done: false }
      ],
      routines: [
        { id: "r1", text: "Drink a full glass of water on waking", done: true },
        { id: "r2", text: "No phone before 9:00 AM", done: true },
        { id: "r3", text: "10-min morning mobility & sunlight", done: false },
        { id: "r4", text: "Plan tomorrow's top 3 priorities", done: false }
      ],
      schedule: [
        { id: "s1", time: "08:00 AM", title: "Morning routine & coffee", done: true },
        { id: "s2", time: "10:00 AM", title: "Deep work: Priority #1", done: false },
        { id: "s3", time: "01:00 PM", title: "Lunch break & short walk", done: false },
        { id: "s4", time: "03:30 PM", title: "Creative project / reading", done: false },
        { id: "s5", time: "06:30 PM", title: "Workout & dinner", done: false }
      ],
      habits: [
        { id: "h1", name: "💪 Workout", days: [true, true, false, true, true, false, false] },
        { id: "h2", name: "📖 Read 20 mins", days: [true, false, true, true, true, false, false] },
        { id: "h3", name: "📵 No phone before 9 AM", days: [true, true, true, false, true, false, false] },
        { id: "h4", name: "📝 Plan tomorrow", days: [false, true, true, true, false, false, false] }
      ],
      health: {
        mood: "good",
        energy: 74,
        water: 4,
        sleep: 7,
        sleepTarget: 8,
        weekly: [
          { day: "Mon", mood: "great", sleep: 8, water: 7, energy: 85 },
          { day: "Tue", mood: "good", sleep: 7, water: 6, energy: 72 },
          { day: "Wed", mood: "okay", sleep: 6, water: 5, energy: 58 },
          { day: "Thu", mood: "good", sleep: 8, water: 8, energy: 80 },
          { day: "Fri", mood: "good", sleep: 7, water: 4, energy: 74 },
          { day: "Sat", mood: "okay", sleep: 0, water: 0, energy: 0 },
          { day: "Sun", mood: "okay", sleep: 0, water: 0, energy: 0 }
        ]
      },
      goals: [
        {
          id: "g1",
          title: "Launch Side Project MVP",
          category: "Career",
          milestones: [
            { id: "gm1", text: "Validate idea & wireframe UI", done: true },
            { id: "gm2", text: "Build core interactive prototype", done: true },
            { id: "gm3", text: "Test with 5 beta users", done: false },
            { id: "gm4", text: "Ship public launch v1.0", done: false }
          ]
        },
        {
          id: "g2",
          title: "Build Consistent Fitness",
          category: "Health",
          milestones: [
            { id: "gm5", text: "Complete 10 workouts in January", done: true },
            { id: "gm6", text: "Run a non-stop 5K", done: false },
            { id: "gm7", text: "Hit 8 hours sleep 5 days/week", done: false },
            { id: "gm8", text: "Complete 100 workouts in 2027", done: false }
          ]
        },
        {
          id: "g3",
          title: "Read 12 Books in 2027",
          category: "Learning",
          milestones: [
            { id: "gm9", text: "Finish 1 book in Jan", done: true },
            { id: "gm10", text: "Reach 3 books by March", done: false },
            { id: "gm11", text: "Reach 6 books by June", done: false },
            { id: "gm12", text: "Finish book #12 by December", done: false }
          ]
        },
        {
          id: "g4",
          title: "Build ₹1,00,000 Safety Cushion",
          category: "Finance",
          milestones: [
            { id: "gm13", text: "Save first ₹25,000", done: true },
            { id: "gm14", text: "Reach ₹50,000 milestone", done: false },
            { id: "gm15", text: "Track 15 no-spend days in a month", done: false },
            { id: "gm16", text: "Hit ₹1,00,000 emergency fund", done: false }
          ]
        }
      ],
      money: {
        salary: 65000,
        transactions: [
          { id: "tx1", type: "income", desc: "Freelance UI Audit", category: "Side Income", amount: 12000, date: "Jan 1" },
          { id: "tx2", type: "expense", desc: "Monthly Rent", category: "Housing", amount: 16500, date: "Jan 1" },
          { id: "tx3", type: "expense", desc: "Fresh Groceries", category: "Food", amount: 2450, date: "Jan 1" },
          { id: "tx4", type: "expense", desc: "Metro Pass Top-Up", category: "Transport", amount: 800, date: "Jan 1" }
        ],
        jars: [
          { id: "j1", name: "New Phone", target: 50000, current: 18500, color: "#3b82f6" },
          { id: "j2", name: "Manali Trip", target: 30000, current: 12000, color: "#10b981" },
          { id: "j3", name: "Emergency Fund", target: 100000, current: 38000, color: "#f59e0b" }
        ],
        subscriptions: [
          { id: "sub1", name: "Spotify Premium", cost: 119 },
          { id: "sub2", name: "Netflix Mobile", cost: 149 },
          { id: "sub3", name: "Cloud Storage 200GB", cost: 210 },
          { id: "sub4", name: "Gym Membership", cost: 1200 }
        ],
        noSpendDays: {
          "2027-01-01": true
        }
      },
      journal: {
        selectedDate: today.iso,
        entries: {
          [today.iso]: {
            win: "Started 2027 organized with a clear plan and calm mind!",
            good1: "Warm morning sunlight with coffee",
            good2: "Set up my gamified 2027 life planner",
            good3: "Excited for fresh habits and steady progress",
            body: "Today feels like a clean slate. Instead of trying to change everything overnight, I want to climb one small step every single day.",
            sleepNote: "Grateful for a peaceful start. Tomorrow: focus on deep work before checking messages."
          }
        },
        weeklyReview: {
          well: "Showed up consistently and set clear priorities each morning.",
          improve: "Drink water earlier in the afternoon and sleep 30 minutes earlier.",
          focus: "Protect my 10 AM deep focus block every weekday."
        }
      },
      library: {
        finished: [
          { id: "b1", title: "Atomic Habits", author: "James Clear", color: "#2563EB", height: 140 },
          { id: "b2", title: "Deep Work", author: "Cal Newport", color: "#0F766E", height: 128 },
          { id: "b3", title: "Psychology of Money", author: "Morgan Housel", color: "#F59E0B", height: 136 },
          { id: "b4", title: "Show Your Work", author: "Austin Kleon", color: "#EF4444", height: 116 },
          { id: "b5", title: "Make Time", author: "Jake Knapp", color: "#8B5CF6", height: 132 }
        ],
        readingNow: {
          title: "The Almanack of Naval Ravikant",
          author: "Eric Jorgenson",
          progress: 42
        },
        wantToRead: [
          { id: "w1", title: "Designing Data-Intensive Apps", author: "Martin Kleppmann" },
          { id: "w2", title: "Feel-Good Productivity", author: "Ali Abdaal" },
          { id: "w3", title: "Slow Productivity", author: "Cal Newport" }
        ],
        watchList: [
          { id: "wl1", title: "Free Solo", type: "Doc", done: false },
          { id: "wl2", title: "The Bear (S1)", type: "Series", done: false },
          { id: "wl3", title: "12th Fail", type: "Movie", done: true }
        ]
      },
      yearMarks
    };
  }

  // Load & Save state with deep schema validation against defaults
  function loadState() {
    const def = createDefaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (isPlainObject(parsed)) {
          const pHealth = isPlainObject(parsed.health) ? parsed.health : {};
          const pMoney = isPlainObject(parsed.money) ? parsed.money : {};
          const pJournal = isPlainObject(parsed.journal) ? parsed.journal : {};
          const pLibrary = isPlainObject(parsed.library) ? parsed.library : {};

          return {
            points: typeof parsed.points === "number" && Number.isFinite(parsed.points) ? Math.max(0, parsed.points) : def.points,
            streak: typeof parsed.streak === "number" && Number.isFinite(parsed.streak) ? Math.max(0, parsed.streak) : def.streak,
            pomoSessions: typeof parsed.pomoSessions === "number" && Number.isFinite(parsed.pomoSessions) ? Math.max(0, parsed.pomoSessions) : def.pomoSessions,
            priorities: Array.isArray(parsed.priorities) ? parsed.priorities : def.priorities,
            todos: Array.isArray(parsed.todos) ? parsed.todos : def.todos,
            routines: Array.isArray(parsed.routines) ? parsed.routines : def.routines,
            schedule: Array.isArray(parsed.schedule) ? parsed.schedule : def.schedule,
            habits: Array.isArray(parsed.habits) ? parsed.habits : def.habits,
            health: {
              mood: typeof pHealth.mood === "string" ? pHealth.mood : def.health.mood,
              energy: typeof pHealth.energy === "number" && Number.isFinite(pHealth.energy) ? Math.max(0, Math.min(100, pHealth.energy)) : def.health.energy,
              water: typeof pHealth.water === "number" && Number.isFinite(pHealth.water) ? Math.max(0, Math.min(8, pHealth.water)) : def.health.water,
              sleep: typeof pHealth.sleep === "number" && Number.isFinite(pHealth.sleep) ? Math.max(0, pHealth.sleep) : def.health.sleep,
              sleepTarget: typeof pHealth.sleepTarget === "number" && Number.isFinite(pHealth.sleepTarget) && pHealth.sleepTarget > 0 ? pHealth.sleepTarget : def.health.sleepTarget,
              weekly: Array.isArray(pHealth.weekly) && pHealth.weekly.length === 7 ? pHealth.weekly : def.health.weekly
            },
            goals: Array.isArray(parsed.goals) ? parsed.goals : def.goals,
            money: {
              salary: typeof pMoney.salary === "number" && Number.isFinite(pMoney.salary) ? Math.max(0, pMoney.salary) : def.money.salary,
              transactions: Array.isArray(pMoney.transactions) ? pMoney.transactions : def.money.transactions,
              jars: Array.isArray(pMoney.jars) ? pMoney.jars : def.money.jars,
              subscriptions: Array.isArray(pMoney.subscriptions) ? pMoney.subscriptions : def.money.subscriptions,
              noSpendDays: isPlainObject(pMoney.noSpendDays) ? pMoney.noSpendDays : def.money.noSpendDays
            },
            journal: {
              selectedDate: typeof pJournal.selectedDate === "string" ? pJournal.selectedDate : def.journal.selectedDate,
              entries: isPlainObject(pJournal.entries) ? pJournal.entries : def.journal.entries,
              weeklyReview: isPlainObject(pJournal.weeklyReview)
                ? {
                    well: typeof pJournal.weeklyReview.well === "string" ? pJournal.weeklyReview.well : def.journal.weeklyReview.well,
                    improve: typeof pJournal.weeklyReview.improve === "string" ? pJournal.weeklyReview.improve : def.journal.weeklyReview.improve,
                    focus: typeof pJournal.weeklyReview.focus === "string" ? pJournal.weeklyReview.focus : def.journal.weeklyReview.focus
                  }
                : def.journal.weeklyReview
            },
            library: {
              finished: Array.isArray(pLibrary.finished) ? pLibrary.finished : def.library.finished,
              readingNow: isPlainObject(pLibrary.readingNow)
                ? {
                    title: typeof pLibrary.readingNow.title === "string" ? pLibrary.readingNow.title : def.library.readingNow.title,
                    author: typeof pLibrary.readingNow.author === "string" ? pLibrary.readingNow.author : def.library.readingNow.author,
                    progress: typeof pLibrary.readingNow.progress === "number" && Number.isFinite(pLibrary.readingNow.progress)
                      ? Math.max(0, Math.min(100, pLibrary.readingNow.progress))
                      : def.library.readingNow.progress
                  }
                : def.library.readingNow,
              wantToRead: Array.isArray(pLibrary.wantToRead) ? pLibrary.wantToRead : def.library.wantToRead,
              watchList: Array.isArray(pLibrary.watchList) ? pLibrary.watchList : def.library.watchList
            },
            yearMarks: isPlainObject(parsed.yearMarks) ? parsed.yearMarks : def.yearMarks
          };
        }
      }
    } catch (e) {
      console.warn("Could not load state:", e);
    }
    saveState(def);
    return def;
  }

  function saveState(s = state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
    } catch (e) {
      console.warn("Could not save state:", e);
      showToast("⚠️ Could not save data — browser storage may be full.");
    }
  }

  let state = loadState();
  let calMonth = getToday2027Info().monthIndex; // 0-11
  let activeYearBrush = "done";
  let selectedBookId = null;

  // Toast notifications
  function showToast(message, isPoints = false) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const el = document.createElement("div");
    el.className = `toast${isPoints ? " toast-points" : ""}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.classList.add("toast-out");
      setTimeout(() => el.remove(), 260);
    }, 2200);
  }

  function awardPoints(delta, reason) {
    state.points = Math.max(0, (state.points || 0) + delta);
    saveState();
    updateHeaderStats();
    if (delta > 0) {
      showToast(`+${delta} pts • ${reason}`, true);
    }
  }

  // ==================== HEADER & NAV ====================
  function updateHeaderStats() {
    const info = getToday2027Info();
    const hour = info.now.getHours();
    let greet = "Good evening!";
    if (hour < 12) greet = "Good morning!";
    else if (hour < 17) greet = "Good afternoon!";

    document.getElementById("greeting-text").textContent = greet;
    document.getElementById("header-date").textContent = `${info.displayDate} • Day ${info.dayOfYear} of 365`;
    document.getElementById("streak-count").textContent = state.streak;
    document.getElementById("points-count").textContent = state.points;
    document.getElementById("health-date-pill").textContent = info.displayDate;
    const weekBadge = document.getElementById("journal-week-badge");
    if (weekBadge) weekBadge.textContent = `Week ${Math.ceil(info.dayOfYear / 7)}`;
  }

  function setupTabs() {
    const buttons = document.querySelectorAll(".nav-tab");
    const panels = document.querySelectorAll(".tab-panel");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.tab;
        buttons.forEach((b) => {
          b.classList.toggle("active", b === btn);
          b.setAttribute("aria-selected", b === btn ? "true" : "false");
        });
        panels.forEach((p) => {
          p.classList.toggle("active", p.id === `tab-${target}`);
        });
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  // ==================== SVG MOUNTAIN CLIMBER BUILDER ====================
  // Trail waypoints (x, y) in a 460x210 viewBox from base-left to summit
  const MAIN_TRAIL_POINTS = [
    [62, 186],
    [108, 166],
    [144, 150],
    [182, 134],
    [206, 118],
    [232, 98],
    [252, 74],
    [264, 52]
  ];

  function interpolateTrail(points, pct) {
    const clamped = Math.max(0, Math.min(100, pct)) / 100;
    const maxIdx = points.length - 1;
    const scaled = clamped * maxIdx;
    const i = Math.min(maxIdx - 1, Math.floor(scaled));
    const t = scaled - i;
    const [x1, y1] = points[i];
    const [x2, y2] = points[i + 1];
    return [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t];
  }

  function buildMountainSVG(pct, opts = {}) {
    const { mini = false, idSuffix = "main", accent = "#2563EB" } = opts;
    const viewBox = "0 0 460 210";
    const [cx, cy] = interpolateTrail(MAIN_TRAIL_POINTS, pct);
    const trailPath = MAIN_TRAIL_POINTS.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p[0]} ${p[1]}`).join(" ");
    const reachedSummit = pct >= 100;

    return `
      <svg class="mountain-svg" viewBox="${viewBox}" data-summit="${reachedSummit ? "1" : "0"}" role="img" aria-label="Mountain progress ${Math.round(pct)} percent">
        <defs>
          <linearGradient id="mtnGrad-${idSuffix}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${accent}" stop-opacity="0.92"/>
            <stop offset="100%" stop-color="#1e3a8a" stop-opacity="0.96"/>
          </linearGradient>
        </defs>

        <!-- Soft sun & clouds -->
        <circle cx="${mini ? 385 : 380}" cy="44" r="${mini ? 18 : 24}" fill="#FACC15" opacity="0.92"/>
        <circle cx="${mini ? 385 : 380}" cy="44" r="${mini ? 26 : 34}" fill="#FACC15" opacity="0.22"/>
        <g fill="#ffffff" opacity="0.88">
          <ellipse cx="90" cy="48" rx="28" ry="11"/>
          <ellipse cx="108" cy="42" rx="18" ry="10"/>
          <ellipse cx="322" cy="64" rx="24" ry="9"/>
        </g>

        <!-- Distant secondary peak -->
        <polygon points="240,192 355,82 446,192" fill="#93c5fd" opacity="0.72"/>
        <polygon points="355,82 332,106 348,104 356,112 367,104 378,106" fill="#ffffff" opacity="0.88"/>

        <!-- Main mountain -->
        <polygon points="36,192 264,46 410,192" fill="url(#mtnGrad-${idSuffix})"/>
        <!-- Mountain highlight facet -->
        <polygon points="264,46 218,192 410,192" fill="#1d4ed8" opacity="0.28"/>

        <!-- Snowy peak -->
        <polygon points="264,46 206,84 226,88 242,79 258,92 276,81 294,88 312,84" fill="#ffffff"/>

        <!-- Ground hill -->
        <path d="M0,192 Q130,178 240,192 T460,190 L460,210 L0,210 Z" fill="#86efac"/>
        <path d="M0,198 Q180,188 460,200 L460,210 L0,210 Z" fill="#22c55e" opacity="0.45"/>

        <!-- Dotted winding trail -->
        <path d="${trailPath}" fill="none" stroke="#FACC15" stroke-width="${mini ? 4 : 4.5}" stroke-dasharray="2 9" stroke-linecap="round"/>

        <!-- Summit Yellow Flag -->
        <g transform="translate(264, 46)">
          <line x1="0" y1="2" x2="0" y2="-32" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
          <polygon class="flag-wave" points="0,-32 28,-22 0,-12" fill="#FACC15" stroke="#ca8a04" stroke-width="1.2"/>
          ${reachedSummit ? `<circle cx="0" cy="-34" r="5" fill="#fde047"/>` : ""}
        </g>

        <!-- Small Animated Climber Avatar -->
        <g class="climber-group" id="climber-${idSuffix}" transform="translate(${cx.toFixed(1)}, ${cy.toFixed(1)})">
          <!-- Shadow -->
          <ellipse cx="0" cy="4" rx="8" ry="3" fill="#0f172a" opacity="0.25"/>
          <!-- Backpack -->
          <rect x="-10" y="-16" width="7" height="10" rx="2" fill="#facc15" stroke="#854d0e" stroke-width="1"/>
          <!-- Body -->
          <rect x="-5" y="-16" width="10" height="12" rx="4" fill="#ef4444"/>
          <!-- Legs -->
          <line x1="-2" y1="-4" x2="-5" y2="3" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="2" y1="-4" x2="5" y2="3" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>
          <!-- Head -->
          <circle cx="0" cy="-22" r="6" fill="#fde68a" stroke="#1e293b" stroke-width="1.2"/>
          <!-- Cap -->
          <path d="M-6,-23 Q0,-30 6,-23 Z" fill="#2563EB"/>
          <!-- Tiny flag or cheer arm at summit -->
          ${
            reachedSummit
              ? `<line x1="5" y1="-14" x2="12" y2="-24" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round"/>`
              : `<line x1="5" y1="-12" x2="10" y2="-6" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>`
          }
        </g>
      </svg>
    `;
  }

  function renderTodayMountain() {
    const pDone = state.priorities.filter((x) => x.done).length;
    const tDone = state.todos.filter((x) => x.done).length;
    const rDone = state.routines.filter((x) => x.done).length;
    const total = state.priorities.length + state.todos.length + state.routines.length;
    const done = pDone + tDone + rDone;
    const pct = total === 0 ? 0 : Math.round((done / total) * 100);

    document.getElementById("today-climb-pct").textContent = `${pct}%`;
    document.getElementById("today-climb-fill").style.width = `${pct}%`;
    document.getElementById("today-climb-stats").textContent =
      pct >= 100 ? `🎉 Summit reached! ${done}/${total} done` : `${done} / ${total} completed today`;

    const stage = document.getElementById("today-mountain-stage");
    const existingSvg = stage.querySelector("svg.mountain-svg");
    const existingClimber = document.getElementById("climber-today");
    const summitFlag = pct >= 100 ? "1" : "0";
    if (existingSvg && existingClimber && existingSvg.dataset.summit === summitFlag) {
      // Smoothly animate climber position without replacing whole SVG
      const [cx, cy] = interpolateTrail(MAIN_TRAIL_POINTS, pct);
      existingClimber.setAttribute("transform", `translate(${cx.toFixed(1)}, ${cy.toFixed(1)})`);
      existingSvg.setAttribute("aria-label", `Mountain progress ${Math.round(pct)} percent`);
    } else {
      stage.innerHTML = buildMountainSVG(pct, { idSuffix: "today" });
    }
  }

  // ==================== POMODORO TIMER ====================
  let pomoMode = "focus";
  let pomoTotalSecs = 25 * 60;
  let pomoRemaining = 25 * 60;
  let pomoInterval = null;
  let pomoEndTime = null;

  function formatMMSS(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function renderPomoVisual() {
    const pct = pomoTotalSecs > 0 ? ((pomoTotalSecs - pomoRemaining) / pomoTotalSecs) * 100 : 0;
    const wrap = document.getElementById("pomo-mini-mountain");
    const existingSvg = wrap.querySelector("svg.mountain-svg");
    const climber = document.getElementById("climber-pomo");
    const summitFlag = pct >= 100 ? "1" : "0";
    if (existingSvg && climber && existingSvg.dataset.summit === summitFlag) {
      const [cx, cy] = interpolateTrail(MAIN_TRAIL_POINTS, pct);
      climber.setAttribute("transform", `translate(${cx.toFixed(1)}, ${cy.toFixed(1)})`);
      existingSvg.setAttribute("aria-label", `Mountain progress ${Math.round(pct)} percent`);
    } else {
      wrap.innerHTML = buildMountainSVG(pct, { mini: true, idSuffix: "pomo", accent: "#2563EB" });
    }
    document.getElementById("pomo-display").textContent = formatMMSS(pomoRemaining);
    document.getElementById("pomo-sessions-count").textContent = state.pomoSessions;
  }

  function resetPomodoroState() {
    clearInterval(pomoInterval);
    pomoInterval = null;
    pomoEndTime = null;
    pomoMode = "focus";
    pomoTotalSecs = 25 * 60;
    pomoRemaining = 25 * 60;
    const startBtn = document.getElementById("pomo-start-btn");
    if (startBtn) startBtn.textContent = "▶ Start";
    document.querySelectorAll(".pomo-mode-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.mode === "focus");
    });
    renderPomoVisual();
  }

  function setupPomodoro() {
    const modeBtns = document.querySelectorAll(".pomo-mode-btn");
    const startBtn = document.getElementById("pomo-start-btn");
    const resetBtn = document.getElementById("pomo-reset-btn");

    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        clearInterval(pomoInterval);
        pomoInterval = null;
        pomoEndTime = null;
        startBtn.textContent = "▶ Start";
        modeBtns.forEach((b) => b.classList.toggle("active", b === btn));
        pomoMode = btn.dataset.mode;
        pomoTotalSecs = Number(btn.dataset.mins) * 60;
        pomoRemaining = pomoTotalSecs;
        renderPomoVisual();
      });
    });

    startBtn.addEventListener("click", () => {
      if (pomoInterval) {
        if (pomoEndTime !== null) {
          pomoRemaining = Math.max(0, Math.ceil((pomoEndTime - Date.now()) / 1000));
        }
        clearInterval(pomoInterval);
        pomoInterval = null;
        pomoEndTime = null;
        startBtn.textContent = "▶ Resume";
        renderPomoVisual();
        return;
      }
      if (pomoRemaining <= 0) {
        pomoRemaining = pomoTotalSecs;
      }
      pomoEndTime = Date.now() + pomoRemaining * 1000;
      startBtn.textContent = "⏸ Pause";
      pomoInterval = setInterval(() => {
        const nextRemaining = Math.max(0, Math.ceil((pomoEndTime - Date.now()) / 1000));
        if (nextRemaining === pomoRemaining) return;
        pomoRemaining = nextRemaining;
        if (pomoRemaining <= 0) {
          pomoRemaining = 0;
          clearInterval(pomoInterval);
          pomoInterval = null;
          pomoEndTime = null;
          startBtn.textContent = "▶ Start";
          if (pomoMode === "focus") {
            state.pomoSessions = (state.pomoSessions || 0) + 1;
            awardPoints(25, "Focus session complete!");
          } else {
            showToast("Break finished! Ready to climb again?");
          }
          renderPomoVisual();
          return;
        }
        renderPomoVisual();
      }, 250);
    });

    resetBtn.addEventListener("click", () => {
      clearInterval(pomoInterval);
      pomoInterval = null;
      pomoEndTime = null;
      startBtn.textContent = "▶ Start";
      pomoRemaining = pomoTotalSecs;
      renderPomoVisual();
    });

    renderPomoVisual();
  }

  // ==================== TODAY LISTS ====================
  function renderPriorities() {
    const list = document.getElementById("priorities-list");
    const doneCount = state.priorities.filter((p) => p.done).length;
    document.getElementById("priorities-count-badge").textContent = `${doneCount}/${state.priorities.length}`;

    list.innerHTML = state.priorities
      .map(
        (p, idx) => `
      <div class="priority-item ${p.done ? "done" : ""}">
        <span class="priority-num">${idx + 1}</span>
        <input type="text" class="priority-text-input" data-id="${p.id}" value="${escapeHtml(p.text)}" aria-label="Priority ${idx + 1}" />
        <button class="check-btn ${p.done ? "checked" : ""}" data-id="${p.id}" aria-label="Toggle priority ${idx + 1}">
          ${p.done ? "✓" : ""}
        </button>
      </div>`
      )
      .join("");

    list.querySelectorAll(".check-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = state.priorities.find((x) => x.id === btn.dataset.id);
        if (!item) return;
        item.done = !item.done;
        if (item.done) awardPoints(20, "Top priority crushed!");
        else saveState();
        renderPriorities();
        renderTodayMountain();
      });
    });

    list.querySelectorAll(".priority-text-input").forEach((inp) => {
      inp.addEventListener("change", () => {
        const item = state.priorities.find((x) => x.id === inp.dataset.id);
        if (item) {
          item.text = inp.value.trim() || item.text;
          saveState();
        }
      });
    });
  }

  function renderChecklist(containerId, badgeId, items, pointVal, labelName) {
    const list = document.getElementById(containerId);
    const doneCount = items.filter((i) => i.done).length;
    document.getElementById(badgeId).textContent = `${doneCount}/${items.length}`;

    list.innerHTML = items.length
      ? items
          .map(
            (item) => `
        <div class="check-row ${item.done ? "done" : ""}">
          <button class="check-btn ${item.done ? "checked" : ""}" data-id="${item.id}" aria-label="Toggle ${escapeHtml(item.text)}">
            ${item.done ? "✓" : ""}
          </button>
          <span class="check-row-label" data-id="${item.id}">${escapeHtml(item.text)}</span>
          <button class="btn-delete" data-del="${item.id}" title="Delete">✕</button>
        </div>`
          )
          .join("")
      : `<p class="card-subtitle">No items yet. Add one below!</p>`;

    const toggle = (id) => {
      const it = items.find((x) => x.id === id);
      if (!it) return;
      it.done = !it.done;
      if (it.done) awardPoints(pointVal, `${labelName} done!`);
      else saveState();
      renderChecklist(containerId, badgeId, items, pointVal, labelName);
      renderTodayMountain();
    };

    list.querySelectorAll(".check-btn").forEach((b) => b.addEventListener("click", () => toggle(b.dataset.id)));
    list.querySelectorAll(".check-row-label").forEach((s) => s.addEventListener("click", () => toggle(s.dataset.id)));
    list.querySelectorAll(".btn-delete").forEach((b) => {
      b.addEventListener("click", () => {
        const idx = items.findIndex((x) => x.id === b.dataset.del);
        if (idx >= 0) {
          items.splice(idx, 1);
          saveState();
          renderChecklist(containerId, badgeId, items, pointVal, labelName);
          renderTodayMountain();
        }
      });
    });
  }

  function renderSchedule() {
    const list = document.getElementById("schedule-list");
    list.innerHTML = state.schedule.length
      ? state.schedule
          .map(
            (s) => `
        <div class="schedule-row ${s.done ? "done" : ""}">
          <span class="sched-time-pill">${escapeHtml(s.time)}</span>
          <span class="sched-title">${escapeHtml(s.title)}</span>
          <button class="check-btn ${s.done ? "checked" : ""}" data-id="${s.id}">${s.done ? "✓" : ""}</button>
          <button class="btn-delete" data-del="${s.id}" title="Delete">✕</button>
        </div>`
          )
          .join("")
      : `<p class="card-subtitle">No time blocks scheduled yet.</p>`;

    list.querySelectorAll(".check-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const s = state.schedule.find((x) => x.id === btn.dataset.id);
        if (!s) return;
        s.done = !s.done;
        if (s.done) awardPoints(10, "Time block completed!");
        else saveState();
        renderSchedule();
      });
    });

    list.querySelectorAll(".btn-delete").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.schedule = state.schedule.filter((x) => x.id !== btn.dataset.del);
        saveState();
        renderSchedule();
      });
    });
  }

  function renderHabits() {
    const table = document.getElementById("habit-table");
    let totalChecks = 0;
    let totalPossible = state.habits.length * 7;

    const headRow = `
      <thead>
        <tr>
          <th>Habit</th>
          ${WEEKDAYS.map((d) => `<th>${d}</th>`).join("")}
          <th></th>
        </tr>
      </thead>
    `;

    const bodyRows = state.habits
      .map((h) => {
        const cells = h.days
          .map((checked, di) => {
            if (checked) totalChecks++;
            return `<td><button class="habit-cell-btn ${checked ? "checked" : ""}" data-hid="${h.id}" data-di="${di}" aria-label="${escapeHtml(h.name)} ${WEEKDAYS[di]}">${checked ? "✓" : ""}</button></td>`;
          })
          .join("");
        return `
          <tr>
            <td>${escapeHtml(h.name)}</td>
            ${cells}
            <td><button class="btn-delete" data-del="${h.id}" title="Delete habit">✕</button></td>
          </tr>
        `;
      })
      .join("");

    table.innerHTML = `${headRow}<tbody>${bodyRows}</tbody>`;
    const pct = totalPossible ? Math.round((totalChecks / totalPossible) * 100) : 0;
    document.getElementById("habit-week-summary").textContent = `${pct}% this week (${totalChecks}/${totalPossible})`;

    table.querySelectorAll(".habit-cell-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const h = state.habits.find((x) => x.id === btn.dataset.hid);
        if (!h) return;
        const di = Number(btn.dataset.di);
        h.days[di] = !h.days[di];
        if (h.days[di]) awardPoints(5, "Habit checked!");
        else saveState();
        renderHabits();
      });
    });

    table.querySelectorAll(".btn-delete").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.habits = state.habits.filter((x) => x.id !== btn.dataset.del);
        saveState();
        renderHabits();
      });
    });
  }

  // ==================== HEALTH & MOOD TRACKERS (Synced Today + Health) ====================
  function buildHealthWidgetsHTML(prefix) {
    const h = state.health;
    const moodObj = MOODS.find((m) => m.id === h.mood) || MOODS[1];
    const bright = moodObj.brightness;
    const sunFill = bright > 0.7 ? "#FACC15" : bright > 0.45 ? "#FDE047" : "#CBD5E1";
    const cloudOpacity = bright > 0.8 ? 0.15 : bright > 0.5 ? 0.55 : 0.92;
    const sunY = bright > 0.7 ? 24 : bright > 0.45 ? 30 : 38;

    // Water glass math (inner glass y from 14 to 98, total height 84)
    const waterPct = Math.max(0, Math.min(1, h.water / 8));
    const fillH = Math.round(waterPct * 80);
    const fillY = 98 - fillH;

    // Sleep arc math (semi-circle radius 70, circumference = π*r = 219.9)
    const sleepRatio = Math.max(0, Math.min(1, h.sleep / 10));
    const arcLen = 219.9;
    const dashOffset = (arcLen * (1 - sleepRatio)).toFixed(1);

    return `
      <!-- Mood & Energy Card -->
      <div class="card">
        <div class="card-header-row">
          <h3 class="card-title">How do you feel?</h3>
          <span class="badge-soft-yellow">${moodObj.emoji} ${moodObj.label}</span>
        </div>
        <div class="mood-sky-box mood-${escapeHtml(h.mood)}">
          <div>
            <div style="font-weight:800;font-size:0.95rem;">Sky brightness</div>
            <div style="font-size:0.78rem;opacity:0.8;">Mood shapes your horizon</div>
          </div>
          <svg class="mood-sun-svg" viewBox="0 0 80 60" aria-hidden="true">
            <circle class="sun-glow-orb" cx="44" cy="${sunY}" r="18" fill="${sunFill}" opacity="${0.28 + bright * 0.28}"/>
            <circle class="sun-glow-orb" cx="44" cy="${sunY}" r="12" fill="${sunFill}" opacity="${Math.max(0.4, bright)}"/>
            <g class="mood-cloud" opacity="${cloudOpacity}" fill="#ffffff">
              <ellipse cx="32" cy="40" rx="18" ry="9"/>
              <ellipse cx="48" cy="38" rx="14" ry="8"/>
            </g>
          </svg>
        </div>
        <div class="mood-buttons">
          ${MOODS.map(
            (m) => `
            <button class="mood-btn ${h.mood === m.id ? "active" : ""}" data-action="mood" data-val="${m.id}">
              <span class="emo">${m.emoji}</span>
              <span>${m.label}</span>
            </button>`
          ).join("")}
        </div>
        <div class="energy-slider-row">
          <div class="energy-label-row">
            <span>⚡ Energy Level</span>
            <span id="energy-val-${prefix}">${h.energy}%</span>
          </div>
          <input type="range" class="styled-range" min="0" max="100" value="${h.energy}" data-action="energy" aria-label="Energy percentage" />
        </div>
      </div>

      <!-- Water Intake Card -->
      <div class="card">
        <div class="card-header-row">
          <h3 class="card-title">💧 Water Intake</h3>
          <span class="badge-soft-blue">${h.water >= 8 ? "Goal hit!" : `${8 - h.water} left`}</span>
        </div>
        <div class="water-widget-body">
          <button class="water-glass-btn" data-action="water-add" title="Tap glass to add 1 cup of water">
            <svg width="86" height="114" viewBox="0 0 86 114" aria-label="${h.water} of 8 glasses of water">
              <defs>
                <clipPath id="glassClip-${prefix}">
                  <polygon points="10,12 76,12 68,100 18,100"/>
                </clipPath>
              </defs>
              <g clip-path="url(#glassClip-${prefix})">
                <rect x="0" y="0" width="86" height="114" fill="#f1f5f9"/>
                ${fillH > 0 ? `<rect class="water-rect" x="0" y="${fillY}" width="86" height="${fillH + 14}" fill="#38bdf8"/>` : ""}
                <ellipse cx="43" cy="${fillY}" rx="34" ry="4.5" fill="#7dd3fc" opacity="${fillH > 0 ? 0.9 : 0}"/>
              </g>
              <polygon points="10,12 76,12 68,100 18,100" fill="none" stroke="#2563EB" stroke-width="3.5" stroke-linejoin="round"/>
              <line x1="20" y1="24" x2="25" y2="88" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.55"/>
            </svg>
          </button>
          <div class="water-controls-col">
            <div class="water-big-count">${h.water} <span>/ 8 glasses</span></div>
            <div class="water-drops-row">
              ${Array.from({ length: 8 }, (_, i) => `<button class="water-dot ${i < h.water ? "filled" : ""}" data-action="water-set" data-val="${i + 1}" title="Set to ${i + 1} glasses"></button>`).join("")}
            </div>
            <div class="water-btn-row">
              <button class="btn btn-sm btn-outline" data-action="water-sub">−</button>
              <button class="btn btn-sm btn-primary" data-action="water-add">+1 Glass</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Sleep Arc Tracker Card -->
      <div class="card">
        <div class="card-header-row">
          <h3 class="card-title">😴 Sleep Tracker</h3>
          <span class="badge-soft-blue">Target: ${h.sleepTarget}h</span>
        </div>
        <div class="sleep-arc-wrap">
          <svg class="sleep-arc-svg" viewBox="0 0 200 112" aria-label="${h.sleep} hours logged">
            <path d="M 30 96 A 70 70 0 0 1 170 96" fill="none" stroke="#e2e8f0" stroke-width="18" stroke-linecap="round"/>
            <path class="sleep-arc-progress" d="M 30 96 A 70 70 0 0 1 170 96" fill="none" stroke="${h.sleep >= h.sleepTarget ? "#10b981" : "#2563EB"}" stroke-width="18" stroke-linecap="round" stroke-dasharray="${arcLen}" stroke-dashoffset="${dashOffset}"/>
            <text x="100" y="76" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="30" font-weight="700" fill="#1e293b">${h.sleep}h</text>
            <text x="100" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">${h.sleep >= h.sleepTarget ? "Target reached ✨" : `${h.sleepTarget - h.sleep}h under target`}</text>
          </svg>
          <div class="sleep-chips-row">
            ${[6, 7, 8, 9]
              .map(
                (hrs) => `<button class="sleep-chip ${h.sleep === hrs ? "active" : ""}" data-action="sleep" data-val="${hrs}">${hrs}h</button>`
              )
              .join("")}
          </div>
          <p class="sleep-target-note">Tap a quick arc value to update today's sleep.</p>
        </div>
      </div>
    `;
  }

  function syncHealthWeeklyToday() {
    // Update Friday (or current weekday index) in the weekly history demo array
    const wIdx = (getToday2027Info().refDate.getDay() + 6) % 7;
    if (state.health.weekly && state.health.weekly[wIdx]) {
      state.health.weekly[wIdx].mood = state.health.mood;
      state.health.weekly[wIdx].sleep = state.health.sleep;
      state.health.weekly[wIdx].water = state.health.water;
      state.health.weekly[wIdx].energy = state.health.energy;
    }
  }

  function bindHealthWidgetEvents(container) {
    container.querySelectorAll('[data-action="mood"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        state.health.mood = btn.dataset.val;
        syncHealthWeeklyToday();
        saveState();
        renderAllHealth();
      });
    });

    container.querySelectorAll('[data-action="energy"]').forEach((slider) => {
      slider.addEventListener("input", () => {
        state.health.energy = Number(slider.value);
        syncHealthWeeklyToday();
        saveState();
        document.querySelectorAll('[id^="energy-val-"]').forEach((el) => {
          el.textContent = `${state.health.energy}%`;
        });
        document.querySelectorAll('[data-action="energy"]').forEach((s) => {
          if (s !== slider) s.value = state.health.energy;
        });
      });
      slider.addEventListener("change", () => renderHealthHistory());
    });

    container.querySelectorAll('[data-action="water-add"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.health.water < 8) {
          state.health.water++;
          if (state.health.water === 8) awardPoints(15, "Hydration goal hit (8/8)!");
          else awardPoints(2, "Glass of water logged!");
        } else {
          showToast("Already at 8/8 glasses today! Great job!");
        }
        syncHealthWeeklyToday();
        saveState();
        renderAllHealth();
      });
    });

    container.querySelectorAll('[data-action="water-sub"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        state.health.water = Math.max(0, state.health.water - 1);
        syncHealthWeeklyToday();
        saveState();
        renderAllHealth();
      });
    });

    container.querySelectorAll('[data-action="water-set"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = Number(btn.dataset.val);
        state.health.water = val;
        syncHealthWeeklyToday();
        saveState();
        renderAllHealth();
      });
    });

    container.querySelectorAll('[data-action="sleep"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        state.health.sleep = Number(btn.dataset.val);
        syncHealthWeeklyToday();
        saveState();
        renderAllHealth();
        showToast(`Sleep logged: ${state.health.sleep} hours`);
      });
    });
  }

  function renderHealthHistory() {
    const grid = document.getElementById("health-history-chart");
    const todayWIdx = (getToday2027Info().refDate.getDay() + 6) % 7;
    grid.innerHTML = state.health.weekly
      .map((d, idx) => {
        const m = MOODS.find((x) => x.id === d.mood) || MOODS[2];
        const barH = Math.min(100, Math.round((d.water / 8) * 100));
        return `
        <div class="history-day-col ${idx === todayWIdx ? "is-today" : ""}">
          <span class="history-day-name">${d.day}</span>
          <span style="font-size:1.25rem;" title="${m.label}">${d.sleep === 0 && d.water === 0 ? "·" : m.emoji}</span>
          <div class="history-bar-wrap" title="Water: ${d.water}/8 glasses">
            <div class="history-bar-fill" style="height:${barH}%"></div>
          </div>
          <span class="history-metric">${d.water}/8 💧</span>
          <span class="history-metric" style="color:#64748b;">${d.sleep ? `${d.sleep}h 😴` : "—"}</span>
        </div>`;
      })
      .join("");
  }

  function renderAllHealth() {
    const strip = document.getElementById("today-health-strip");
    const full = document.getElementById("health-full-grid");
    strip.innerHTML = buildHealthWidgetsHTML("today");
    full.innerHTML = buildHealthWidgetsHTML("full");
    bindHealthWidgetEvents(strip);
    bindHealthWidgetEvents(full);
    renderHealthHistory();
  }

  // ==================== GOALS TAB ====================
  function renderGoals() {
    const grid = document.getElementById("goals-grid");
    const summary = document.getElementById("goals-summary-strip");

    const totalGoals = state.goals.length;
    const totalMs = state.goals.reduce((acc, g) => acc + g.milestones.length, 0);
    const doneMs = state.goals.reduce((acc, g) => acc + g.milestones.filter((m) => m.done).length, 0);
    const overallPct = totalMs ? Math.round((doneMs / totalMs) * 100) : 0;

    summary.innerHTML = `
      <div class="summary-mini-card">
        <div class="summary-mini-icon">🏔️</div>
        <div>
          <div class="summary-mini-val">${totalGoals}</div>
          <div class="summary-mini-lbl">Active Goal Mountains</div>
        </div>
      </div>
      <div class="summary-mini-card">
        <div class="summary-mini-icon" style="background:var(--yellow-soft);">🚩</div>
        <div>
          <div class="summary-mini-val">${doneMs} / ${totalMs}</div>
          <div class="summary-mini-lbl">Milestones Conquered</div>
        </div>
      </div>
      <div class="summary-mini-card">
        <div class="summary-mini-icon" style="background:var(--green-soft);">📈</div>
        <div>
          <div class="summary-mini-val">${overallPct}%</div>
          <div class="summary-mini-lbl">Overall 2027 Climb</div>
        </div>
      </div>
    `;

    grid.innerHTML = state.goals
      .map((g) => {
        const gDone = g.milestones.filter((m) => m.done).length;
        const gPct = g.milestones.length ? Math.round((gDone / g.milestones.length) * 100) : 0;
        return `
        <div class="card goal-card">
          <div class="card-header-row" style="margin-bottom:0;">
            <div>
              <span class="goal-cat-pill">${escapeHtml(g.category)}</span>
              <h3 class="card-title" style="margin-top:6px;">${escapeHtml(g.title)}</h3>
            </div>
            <div class="climb-percent-badge" style="min-width:64px;padding:4px 10px;">
              <span style="font-size:1.15rem;">${gPct}%</span>
              <small>${gDone}/${g.milestones.length}</small>
            </div>
          </div>

          <div class="mountain-stage">
            ${buildMountainSVG(gPct, { mini: true, idSuffix: `goal-${g.id}` })}
          </div>

          <div class="goal-milestones-list">
            ${g.milestones
              .map(
                (m) => `
              <div class="milestone-row ${m.done ? "done" : ""}">
                <button class="check-btn ${m.done ? "checked" : ""}" data-gid="${g.id}" data-mid="${m.id}">
                  ${m.done ? "✓" : ""}
                </button>
                <span style="flex:1;">${escapeHtml(m.text)}</span>
              </div>`
              )
              .join("")}
          </div>

          <div class="goal-card-footer">
            <span class="xp-hint">${gPct >= 100 ? "🏆 Goal Summit Reached!" : "+25 pts per milestone"}</span>
            <button class="btn-delete" data-del-goal="${g.id}" title="Delete goal">🗑 Remove</button>
          </div>
        </div>`;
      })
      .join("");

    grid.querySelectorAll(".check-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const g = state.goals.find((x) => x.id === btn.dataset.gid);
        const m = g && g.milestones.find((x) => x.id === btn.dataset.mid);
        if (!m) return;
        m.done = !m.done;
        if (m.done) awardPoints(25, "Goal milestone reached!");
        else saveState();
        renderGoals();
      });
    });

    grid.querySelectorAll("[data-del-goal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.goals = state.goals.filter((x) => x.id !== btn.dataset.delGoal);
        saveState();
        renderGoals();
      });
    });
  }

  // ==================== MONEY TAB (₹ INR) ====================
  function renderMoneyOverview() {
    const extraIn = state.money.transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);
    const totalOut = state.money.transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);
    const totalIn = (Number(state.money.salary) || 0) + extraIn;
    const left = totalIn - totalOut;

    document.getElementById("monthly-salary-input").value = state.money.salary;
    document.getElementById("money-overview-cards").innerHTML = `
      <div class="money-kpi-card kpi-in">
        <div class="money-kpi-label">In (Income)</div>
        <div class="money-kpi-amount" style="color:#059669;">${formatINR(totalIn)}</div>
        <div class="money-kpi-sub">Salary ${formatINR(state.money.salary)} + ${formatINR(extraIn)} extra</div>
      </div>
      <div class="money-kpi-card kpi-out">
        <div class="money-kpi-label">Out (Spent)</div>
        <div class="money-kpi-amount" style="color:#dc2626;">${formatINR(totalOut)}</div>
        <div class="money-kpi-sub">${state.money.transactions.filter((t) => t.type === "expense").length} logged expenses</div>
      </div>
      <div class="money-kpi-card kpi-left">
        <div class="money-kpi-label">Left (Balance)</div>
        <div class="money-kpi-amount" style="color:${left >= 0 ? "#1d4ed8" : "#dc2626"};">${formatINR(left)}</div>
        <div class="money-kpi-sub">${left >= 0 ? "Healthy cushion remaining" : "Over monthly budget"}</div>
      </div>
    `;
  }

  function renderSavingJars() {
    const grid = document.getElementById("saving-jars-grid");
    grid.innerHTML = state.money.jars
      .map((j) => {
        const safeTarget = Math.max(1, Number(j.target) || 1);
        const safeCurrent = Math.max(0, Number(j.current) || 0);
        const pct = Math.max(0, Math.min(100, Math.round((safeCurrent / safeTarget) * 100)));
        const innerMaxH = 88;
        const fillH = Math.round((pct / 100) * innerMaxH);
        const fillY = 122 - fillH;

        return `
        <div class="jar-card" data-jar-id="${escapeHtml(j.id)}">
          <div class="jar-visual-wrap" id="jar-wrap-${escapeHtml(j.id)}">
            <svg width="120" height="140" viewBox="0 0 120 140" aria-label="${escapeHtml(j.name)} jar ${pct}% full">
              <defs>
                <clipPath id="jarClip-${escapeHtml(j.id)}">
                  <rect x="22" y="34" width="76" height="90" rx="18"/>
                </clipPath>
              </defs>
              <!-- Lid -->
              <rect x="34" y="16" width="52" height="12" rx="4" fill="#94a3b8" stroke="#475569" stroke-width="2"/>
              <rect x="38" y="28" width="44" height="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>
              <!-- Jar liquid / savings fill -->
              <g clip-path="url(#jarClip-${escapeHtml(j.id)})">
                <rect x="20" y="32" width="80" height="96" fill="#ffffff"/>
                <rect class="jar-liquid-rect jar-liquid-main" x="20" y="${fillY}" width="80" height="${fillH + 6}" fill="#FACC15" opacity="0.82"/>
                <rect class="jar-liquid-rect jar-liquid-shade" x="20" y="${fillY + 12}" width="80" height="${fillH + 6}" fill="#eab308" opacity="0.4"/>
              </g>
              <!-- Jar glass outline -->
              <rect x="22" y="34" width="76" height="90" rx="18" fill="none" stroke="#2563EB" stroke-width="3.5"/>
              <!-- Glass shine -->
              <line x1="34" y1="48" x2="34" y2="108" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.72"/>
              <!-- Percentage inside jar -->
              <text class="jar-pct-text" x="60" y="86" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="18" font-weight="700" fill="#1e293b">${pct}%</text>
            </svg>
          </div>
          <h4 class="jar-name">${escapeHtml(j.name)}</h4>
          <div class="jar-amounts"><strong>${formatINR(safeCurrent)}</strong> / ${formatINR(safeTarget)}</div>
          <div class="jar-actions">
            <button class="btn btn-sm btn-yellow" data-add-coin="${escapeHtml(j.id)}" data-amt="500">+₹500</button>
            <button class="btn btn-sm btn-outline" data-add-coin="${escapeHtml(j.id)}" data-amt="2000">+₹2k</button>
            <button class="btn-delete" data-del-jar="${escapeHtml(j.id)}" title="Delete jar">✕</button>
          </div>
        </div>`;
      })
      .join("");

    grid.querySelectorAll("[data-add-coin]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const jar = state.money.jars.find((x) => x.id === btn.dataset.addCoin);
        if (!jar) return;
        const amt = Math.max(0, Number(btn.dataset.amt) || 500);
        const safeTarget = Math.max(1, Number(jar.target) || 1);
        jar.current = Math.max(0, (Number(jar.current) || 0) + amt);
        saveState();

        // Update only this jar card in place so rapid falling coins finish cleanly
        const card = btn.closest(".jar-card");
        if (card) {
          const pct = Math.max(0, Math.min(100, Math.round((jar.current / safeTarget) * 100)));
          const fillH = Math.round((pct / 100) * 88);
          const fillY = 122 - fillH;
          const svg = card.querySelector("svg");
          const mainRect = card.querySelector(".jar-liquid-main");
          const shadeRect = card.querySelector(".jar-liquid-shade");
          const pctText = card.querySelector(".jar-pct-text");
          const amountsEl = card.querySelector(".jar-amounts");
          if (svg) svg.setAttribute("aria-label", `${jar.name} jar ${pct}% full`);
          if (mainRect) {
            mainRect.setAttribute("y", String(fillY));
            mainRect.setAttribute("height", String(fillH + 6));
          }
          if (shadeRect) {
            shadeRect.setAttribute("y", String(fillY + 12));
            shadeRect.setAttribute("height", String(fillH + 6));
          }
          if (pctText) pctText.textContent = `${pct}%`;
          if (amountsEl) amountsEl.innerHTML = `<strong>${formatINR(jar.current)}</strong> / ${formatINR(safeTarget)}`;
        }

        // Trigger animated falling gold coins!
        const wrap = document.getElementById(`jar-wrap-${jar.id}`);
        if (wrap) {
          for (let c = 0; c < (amt >= 2000 ? 4 : 2); c++) {
            const coin = document.createElement("div");
            coin.className = "falling-coin";
            coin.textContent = "₹";
            coin.style.left = `${44 + Math.random() * 24}px`;
            coin.style.animationDelay = `${c * 0.11}s`;
            wrap.appendChild(coin);
            setTimeout(() => coin.remove(), 900);
          }
        }
        awardPoints(10, `Saved ${formatINR(amt)} to ${jar.name}!`);
      });
    });

    grid.querySelectorAll("[data-del-jar]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.money.jars = state.money.jars.filter((x) => x.id !== btn.dataset.delJar);
        saveState();
        renderSavingJars();
      });
    });
  }

  function renderTransactions() {
    const list = document.getElementById("tx-list");
    document.getElementById("tx-count-badge").textContent = `${state.money.transactions.length} entries`;

    list.innerHTML = state.money.transactions.length
      ? state.money.transactions
          .slice()
          .reverse()
          .map(
            (tx) => `
        <div class="tx-row">
          <div class="tx-info">
            <span class="tx-desc">${escapeHtml(tx.desc)}</span>
            <span class="tx-meta">${escapeHtml(tx.category)} • ${escapeHtml(tx.date || "2027")}</span>
          </div>
          <div class="tx-right">
            <span class="tx-amt ${tx.type}">${tx.type === "income" ? "+" : "−"}${formatINR(tx.amount)}</span>
            <button class="btn-delete" data-del="${tx.id}" title="Delete">✕</button>
          </div>
        </div>`
          )
          .join("")
      : `<p class="card-subtitle">No transactions logged yet.</p>`;

    list.querySelectorAll(".btn-delete").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.money.transactions = state.money.transactions.filter((x) => x.id !== btn.dataset.del);
        saveState();
        renderMoneyOverview();
        renderTransactions();
      });
    });
  }

  function renderSubscriptions() {
    const list = document.getElementById("subs-list");
    const total = state.money.subscriptions.reduce((s, x) => s + (Number(x.cost) || 0), 0);
    document.getElementById("subs-total-badge").textContent = `${formatINR(total)} / mo`;

    list.innerHTML = state.money.subscriptions
      .map(
        (sub) => `
      <div class="sub-row">
        <span style="font-weight:600;">${escapeHtml(sub.name)}</span>
        <div style="display:flex;align-items:center;gap:8px;">
          <span class="sub-cost">${formatINR(sub.cost)}</span>
          <button class="btn-delete" data-del="${sub.id}" title="Delete">✕</button>
        </div>
      </div>`
      )
      .join("");

    list.querySelectorAll(".btn-delete").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.money.subscriptions = state.money.subscriptions.filter((x) => x.id !== btn.dataset.del);
        saveState();
        renderSubscriptions();
      });
    });
  }

  function renderNoSpendCalendar() {
    const cal = document.getElementById("no-spend-calendar");
    document.getElementById("cal-month-label").textContent = `${MONTHS_2027[calMonth]} 2027`;

    const firstDay = new Date(2027, calMonth, 1).getDay();
    const daysInMonth = new Date(2027, calMonth + 1, 0).getDate();
    const todayIso = getToday2027Info().iso;
    const prefix = `2027-${String(calMonth + 1).padStart(2, "0")}-`;

    let monthCount = 0;
    let html = "";

    for (let e = 0; e < firstDay; e++) {
      html += `<span class="cal-day-cell empty"></span>`;
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const iso = `${prefix}${String(d).padStart(2, "0")}`;
      const isMarked = !!state.money.noSpendDays[iso];
      if (isMarked) monthCount++;
      html += `<button class="cal-day-cell ${isMarked ? "no-spend" : ""} ${iso === todayIso ? "is-today" : ""}" data-iso="${iso}" aria-label="${MONTHS_2027[calMonth]} ${d}, 2027">${d}</button>`;
    }

    cal.innerHTML = html;
    document.getElementById("no-spend-count").textContent = `${monthCount} ${monthCount === 1 ? "day" : "days"}`;

    cal.querySelectorAll(".cal-day-cell:not(.empty)").forEach((btn) => {
      btn.addEventListener("click", () => {
        const iso = btn.dataset.iso;
        if (state.money.noSpendDays[iso]) {
          delete state.money.noSpendDays[iso];
          saveState();
        } else {
          state.money.noSpendDays[iso] = true;
          awardPoints(15, "No-spend day marked! 🪙");
        }
        renderNoSpendCalendar();
      });
    });
  }

  // ==================== JOURNAL TAB ====================
  function loadJournalEntryToForm(iso) {
    state.journal.selectedDate = iso;
    const picker = document.getElementById("journal-date-picker");
    picker.value = iso;
    const entry = state.journal.entries[iso] || {};
    document.getElementById("journal-win").value = entry.win || "";
    document.getElementById("journal-good-1").value = entry.good1 || "";
    document.getElementById("journal-good-2").value = entry.good2 || "";
    document.getElementById("journal-good-3").value = entry.good3 || "";
    document.getElementById("journal-body").value = entry.body || "";
    document.getElementById("journal-sleep-note").value = entry.sleepNote || "";
    document.getElementById("journal-save-status").textContent = entry.win || entry.body ? "Loaded saved entry" : "New entry";
  }

  function renderJournalSide() {
    document.getElementById("review-well").value = state.journal.weeklyReview.well || "";
    document.getElementById("review-improve").value = state.journal.weeklyReview.improve || "";
    document.getElementById("review-focus").value = state.journal.weeklyReview.focus || "";

    const keys = Object.keys(state.journal.entries).sort().reverse();
    document.getElementById("journal-entries-count").textContent = keys.length;
    const list = document.getElementById("journal-entries-list");
    list.innerHTML = keys.length
      ? keys
          .map((k) => {
            const e = state.journal.entries[k];
            return `
          <div class="past-entry-item" data-date="${escapeHtml(k)}">
            <div class="past-entry-date">${escapeHtml(k)}</div>
            <div class="past-entry-win">${escapeHtml(e.win || e.body || "Journal entry")}</div>
          </div>`;
          })
          .join("")
      : `<p class="card-subtitle">No saved entries yet.</p>`;

    list.querySelectorAll(".past-entry-item").forEach((el) => {
      el.addEventListener("click", () => loadJournalEntryToForm(el.dataset.date));
    });
  }

  // ==================== LIBRARY TAB ====================
  function renderLibrary() {
    const spines = document.getElementById("bookshelf-spines");
    const fin = state.library.finished;
    document.getElementById("library-finished-count").textContent = `${fin.length} books finished`;

    spines.innerHTML = fin.length
      ? fin
          .map(
            (b) => `
        <button class="book-spine ${selectedBookId === b.id ? "selected" : ""}" data-bid="${escapeHtml(b.id)}" style="background:${safeHexColor(b.color)};height:${Math.max(80, Math.min(200, Number(b.height) || 130))}px;" title="${escapeHtml(b.title)} by ${escapeHtml(b.author || "")}">
          <span class="spine-title">${escapeHtml(b.title)}</span>
        </button>`
          )
          .join("")
      : `<p class="card-subtitle" style="padding:20px;">Your shelf is empty — add your first finished book!</p>`;

    spines.querySelectorAll(".book-spine").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedBookId = selectedBookId === btn.dataset.bid ? null : btn.dataset.bid;
        renderLibrary();
      });
    });

    const detail = document.getElementById("selected-book-detail");
    const selBook = fin.find((b) => b.id === selectedBookId);
    if (selBook) {
      detail.classList.remove("hidden");
      detail.innerHTML = `
        <div>
          <strong>${escapeHtml(selBook.title)}</strong>
          <span style="color:#64748b;font-size:0.86rem;"> by ${escapeHtml(selBook.author || "Unknown")}</span>
        </div>
        <button class="btn btn-sm btn-outline" id="remove-selected-book-btn">Remove from shelf</button>
      `;
      document.getElementById("remove-selected-book-btn").addEventListener("click", () => {
        state.library.finished = state.library.finished.filter((x) => x.id !== selBook.id);
        selectedBookId = null;
        saveState();
        renderLibrary();
      });
    } else {
      detail.classList.add("hidden");
    }

    // Reading Now
    const rn = state.library.readingNow;
    document.getElementById("reading-now-pct-badge").textContent = `${rn.progress}%`;
    document.getElementById("reading-now-container").innerHTML = `
      <div class="reading-now-box">
        <h3 class="reading-now-title">${escapeHtml(rn.title)}</h3>
        <p class="reading-now-author">by ${escapeHtml(rn.author || "Unknown")}</p>
        <input type="range" id="reading-now-slider" class="styled-range" min="0" max="100" value="${rn.progress}" aria-label="Reading progress percentage" />
        <div class="reading-progress-meta">
          <span id="rn-pct-label">${rn.progress}% completed</span>
          <span>${rn.progress >= 100 ? "Ready to shelve!" : "Keep reading!"}</span>
        </div>
        ${
          rn.progress >= 100
            ? `<button id="finish-reading-now-btn" class="btn btn-sm btn-yellow" style="margin-top:10px;width:100%;">🎉 Move to Finished Bookshelf (+30 pts)</button>`
            : ""
        }
      </div>
    `;

    const rnSlider = document.getElementById("reading-now-slider");
    rnSlider.addEventListener("input", () => {
      rn.progress = Number(rnSlider.value);
      document.getElementById("reading-now-pct-badge").textContent = `${rn.progress}%`;
      document.getElementById("rn-pct-label").textContent = `${rn.progress}% completed`;
      saveState();
    });
    rnSlider.addEventListener("change", () => renderLibrary());

    const finishBtn = document.getElementById("finish-reading-now-btn");
    if (finishBtn) {
      finishBtn.addEventListener("click", () => {
        const colors = ["#2563EB", "#F59E0B", "#10B981", "#EF4444", "#8B5CF6", "#0F766E"];
        state.library.finished.push({
          id: uid(),
          title: rn.title,
          author: rn.author,
          color: colors[state.library.finished.length % colors.length],
          height: 118 + Math.floor(Math.random() * 28)
        });
        const next = state.library.wantToRead.shift();
        state.library.readingNow = next
          ? { title: next.title, author: next.author, progress: 0 }
          : { title: "Pick your next book!", author: "Add from Want to Read", progress: 0 };
        awardPoints(30, "Book finished & shelved!");
        renderLibrary();
      });
    }

    // Want to read
    const wList = document.getElementById("want-read-list");
    document.getElementById("want-read-count").textContent = state.library.wantToRead.length;
    wList.innerHTML = state.library.wantToRead.length
      ? state.library.wantToRead
          .map(
            (b) => `
        <div class="check-row">
          <div style="flex:1;min-width:0;">
            <div style="font-weight:700;font-size:0.88rem;">${escapeHtml(b.title)}</div>
            <div style="font-size:0.75rem;color:#64748b;">${escapeHtml(b.author || "")}</div>
          </div>
          <button class="btn-delete" data-start="${b.id}" title="Read now" style="color:#2563EB;">▶</button>
          <button class="btn-delete" data-del="${b.id}" title="Remove">✕</button>
        </div>`
          )
          .join("")
      : `<p class="card-subtitle">Queue is empty.</p>`;

    wList.querySelectorAll("[data-start]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = state.library.wantToRead.findIndex((x) => x.id === btn.dataset.start);
        if (idx >= 0) {
          const [picked] = state.library.wantToRead.splice(idx, 1);
          state.library.readingNow = { title: picked.title, author: picked.author, progress: 0 };
          saveState();
          renderLibrary();
          showToast(`Now reading: ${picked.title}`);
        }
      });
    });

    wList.querySelectorAll("[data-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.library.wantToRead = state.library.wantToRead.filter((x) => x.id !== btn.dataset.del);
        saveState();
        renderLibrary();
      });
    });

    // Watch List
    const wlEl = document.getElementById("watch-list-items");
    document.getElementById("watch-list-count").textContent = state.library.watchList.length;
    wlEl.innerHTML = state.library.watchList.length
      ? state.library.watchList
          .map(
            (w) => `
        <div class="check-row ${w.done ? "done" : ""}">
          <button class="check-btn ${w.done ? "checked" : ""}" data-id="${w.id}">${w.done ? "✓" : ""}</button>
          <span class="check-row-label" data-id="${w.id}">${escapeHtml(w.title)}</span>
          <span class="watch-type-badge">${escapeHtml(w.type)}</span>
          <button class="btn-delete" data-del="${w.id}">✕</button>
        </div>`
          )
          .join("")
      : `<p class="card-subtitle">Nothing in your watch list yet.</p>`;

    const toggleWatch = (id) => {
      const it = state.library.watchList.find((x) => x.id === id);
      if (!it) return;
      it.done = !it.done;
      saveState();
      renderLibrary();
    };
    wlEl.querySelectorAll(".check-btn").forEach((b) => b.addEventListener("click", () => toggleWatch(b.dataset.id)));
    wlEl.querySelectorAll(".check-row-label").forEach((s) => s.addEventListener("click", () => toggleWatch(s.dataset.id)));
    wlEl.querySelectorAll(".btn-delete").forEach((b) => {
      b.addEventListener("click", () => {
        state.library.watchList = state.library.watchList.filter((x) => x.id !== b.dataset.del);
        saveState();
        renderLibrary();
      });
    });
  }

  // ==================== YEAR TAB (365-DAY DOT MOUNTAIN) ====================
  function buildYearDotMountain() {
    // 19 rows: 1, 3, 5, ..., 35 (sum = 324) + base row of 41 = EXACTLY 365 dots!
    const rowCounts = [];
    for (let r = 0; r < 18; r++) rowCounts.push(1 + r * 2);
    rowCounts.push(41);

    const vw = 760;
    const vh = 412;
    const centerX = vw / 2;
    const startY = 46;
    const rowGap = 18;
    const colGap = 16.5;

    // Assign day 1 at bottom-left progressing up to day 365 at the summit peak
    const coords = [];
    for (let ri = rowCounts.length - 1; ri >= 0; ri--) {
      const count = rowCounts[ri];
      const y = startY + ri * rowGap;
      const rowWidth = (count - 1) * colGap;
      const leftX = centerX - rowWidth / 2;
      for (let ci = 0; ci < count; ci++) {
        coords.push({ x: leftX + ci * colGap, y });
      }
    }

    const markColors = {
      done: "#2563EB",
      gold: "#FACC15",
      habit: "#10B981",
      empty: "#ffffff"
    };

    const todayDoy = getToday2027Info().dayOfYear;
    let markedCount = 0;
    let goldCount = 0;
    let habitCount = 0;
    let highestMarked = 1;

    const dotsSVG = coords
      .map((pt, idx) => {
        const doy = idx + 1;
        const status = state.yearMarks[doy] || "empty";
        if (status !== "empty") {
          markedCount++;
          highestMarked = Math.max(highestMarked, doy);
        }
        if (status === "gold") goldCount++;
        if (status === "habit") habitCount++;

        const fill = markColors[status] || "#ffffff";
        const stroke = doy === todayDoy ? "#1e293b" : status === "empty" ? "#93c5fd" : "none";
        const sw = doy === todayDoy ? 2 : 1;
        return `<circle class="year-dot" data-doy="${doy}" cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="5.3" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
      })
      .join("");

    // Position tiny climber near the highest marked day
    const climberPt = coords[Math.min(364, Math.max(0, highestMarked - 1))];

    const stage = document.getElementById("year-mountain-stage");
    stage.innerHTML = `
      <svg class="year-mountain-svg" viewBox="0 0 ${vw} ${vh}" role="img" aria-label="365-day mountain for 2027">
        <!-- Soft sun -->
        <circle cx="660" cy="64" r="28" fill="#FACC15" opacity="0.88"/>
        <circle cx="660" cy="64" r="42" fill="#FACC15" opacity="0.2"/>
        <!-- Summit Yellow Flag -->
        <g transform="translate(${centerX}, ${startY - 6})">
          <line x1="0" y1="2" x2="0" y2="-30" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
          <polygon class="flag-wave" points="0,-30 28,-20 0,-10" fill="#FACC15" stroke="#ca8a04" stroke-width="1.2"/>
        </g>
        <!-- Subtle green ground -->
        <path d="M0,${vh - 18} Q240,${vh - 30} 480,${vh - 18} T${vw},${vh - 20} L${vw},${vh} L0,${vh} Z" fill="#86efac"/>
        <!-- All 365 Dots -->
        ${dotsSVG}
        <!-- Small Climber Marker -->
        <g class="climber-group" transform="translate(${(climberPt.x - 16).toFixed(1)}, ${(climberPt.y - 2).toFixed(1)})">
          <rect x="-4" y="-12" width="8" height="9" rx="3" fill="#ef4444"/>
          <circle cx="0" cy="-16" r="4.5" fill="#fde68a" stroke="#1e293b" stroke-width="1"/>
          <path d="M-4.5,-17 Q0,-22 4.5,-17 Z" fill="#2563EB"/>
        </g>
      </svg>
    `;

    const pct = ((markedCount / 365) * 100).toFixed(1);
    document.getElementById("year-days-count").textContent = markedCount;
    document.getElementById("year-pct-sub").textContent = `${pct}% complete • ${365 - markedCount} days left`;

    document.getElementById("year-stats-row").innerHTML = `
      <div class="summary-mini-card">
        <div class="summary-mini-icon">🔵</div>
        <div>
          <div class="summary-mini-val">${markedCount}</div>
          <div class="summary-mini-lbl">Marked Days</div>
        </div>
      </div>
      <div class="summary-mini-card">
        <div class="summary-mini-icon" style="background:var(--yellow-soft);">⭐</div>
        <div>
          <div class="summary-mini-val">${goldCount}</div>
          <div class="summary-mini-lbl">Golden Days</div>
        </div>
      </div>
      <div class="summary-mini-card">
        <div class="summary-mini-icon" style="background:var(--green-soft);">🌿</div>
        <div>
          <div class="summary-mini-val">${habitCount}</div>
          <div class="summary-mini-lbl">Full Habit Days</div>
        </div>
      </div>
      <div class="summary-mini-card">
        <div class="summary-mini-icon">⏳</div>
        <div>
          <div class="summary-mini-val">${365 - markedCount}</div>
          <div class="summary-mini-lbl">Days Remaining</div>
        </div>
      </div>
    `;
  }

  // ==================== WIRE UP ALL FORMS & EVENTS ====================
  function wireForms() {
    // Reset demo data
    document.getElementById("reset-demo-btn").addEventListener("click", () => {
      if (confirm("Reset all data back to the pre-filled 2027 demo planner?")) {
        state = createDefaultState();
        selectedBookId = null;
        calMonth = getToday2027Info().monthIndex;
        activeYearBrush = "done";
        document.querySelectorAll(".brush-btn").forEach((b) => {
          b.classList.toggle("active", b.dataset.brush === "done");
        });
        resetPomodoroState();
        saveState();
        renderAll();
        showToast("Demo data restored!");
      }
    });

    // Add routine
    document.getElementById("add-routine-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const inp = document.getElementById("new-routine-input");
      const text = inp.value.trim();
      if (!text) return;
      state.routines.push({ id: uid(), text, done: false });
      inp.value = "";
      saveState();
      renderChecklist("routines-list", "routines-count-badge", state.routines, 10, "Routine");
      renderTodayMountain();
    });

    // Add todo
    document.getElementById("add-todo-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const inp = document.getElementById("new-todo-input");
      const text = inp.value.trim();
      if (!text) return;
      state.todos.push({ id: uid(), text, done: false });
      inp.value = "";
      saveState();
      renderChecklist("todos-list", "todos-count-badge", state.todos, 10, "Task");
      renderTodayMountain();
    });

    // Add schedule block
    document.getElementById("add-schedule-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const tInp = document.getElementById("new-sched-time");
      const sInp = document.getElementById("new-sched-title");
      const title = sInp.value.trim();
      if (!title) return;
      state.schedule.push({ id: uid(), time: tInp.value.trim() || "12:00 PM", title, done: false });
      tInp.value = "";
      sInp.value = "";
      saveState();
      renderSchedule();
    });

    // Add habit
    document.getElementById("add-habit-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const inp = document.getElementById("new-habit-input");
      const name = inp.value.trim();
      if (!name) return;
      state.habits.push({ id: uid(), name, days: [false, false, false, false, false, false, false] });
      inp.value = "";
      saveState();
      renderHabits();
    });

    // Goals form toggle & submit
    const goalPanel = document.getElementById("add-goal-panel");
    document.getElementById("toggle-add-goal-btn").addEventListener("click", () => {
      goalPanel.classList.toggle("hidden");
    });
    document.getElementById("cancel-add-goal-btn").addEventListener("click", () => {
      goalPanel.classList.add("hidden");
    });
    document.getElementById("add-goal-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("goal-title-input").value.trim();
      const category = document.getElementById("goal-category-input").value;
      const msRaw = document.getElementById("goal-milestones-input").value;
      const milestones = msRaw
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .map((text) => ({ id: uid(), text, done: false }));
      if (!title || !milestones.length) return;
      state.goals.unshift({ id: uid(), title, category, milestones });
      e.target.reset();
      goalPanel.classList.add("hidden");
      awardPoints(15, "New goal mountain created!");
      renderGoals();
    });

    // Money salary input
    document.getElementById("monthly-salary-input").addEventListener("change", (e) => {
      state.money.salary = Math.max(0, Number(e.target.value) || 0);
      saveState();
      renderMoneyOverview();
    });

    // Saving Jar form
    const jarForm = document.getElementById("add-jar-form");
    document.getElementById("toggle-add-jar-btn").addEventListener("click", () => jarForm.classList.toggle("hidden"));
    document.getElementById("cancel-add-jar-btn").addEventListener("click", () => jarForm.classList.add("hidden"));
    jarForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("jar-name-input").value.trim();
      const target = Math.max(1, Number(document.getElementById("jar-target-input").value) || 10000);
      const current = Math.max(0, Number(document.getElementById("jar-current-input").value) || 0);
      if (!name) return;
      state.money.jars.push({ id: uid(), name, target, current, color: "#3b82f6" });
      e.target.reset();
      jarForm.classList.add("hidden");
      saveState();
      renderSavingJars();
      showToast(`Created "${name}" saving jar!`);
    });

    // Add transaction
    document.getElementById("add-tx-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const type = document.getElementById("tx-type-input").value;
      const desc = document.getElementById("tx-desc-input").value.trim();
      const category = document.getElementById("tx-cat-input").value.trim() || "General";
      const amount = Number(document.getElementById("tx-amt-input").value);
      if (!desc || !Number.isFinite(amount) || amount <= 0) return;
      const info = getToday2027Info();
      const dateStr = info.refDate.toLocaleDateString("en-US", { month: "short", day: "numeric" });
      state.money.transactions.push({ id: uid(), type, desc, category, amount, date: dateStr });
      e.target.reset();
      document.getElementById("tx-cat-input").value = "General";
      saveState();
      renderMoneyOverview();
      renderTransactions();
    });

    // Add subscription
    document.getElementById("add-sub-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("sub-name-input").value.trim();
      const cost = Number(document.getElementById("sub-cost-input").value);
      if (!name || !Number.isFinite(cost) || cost <= 0) return;
      state.money.subscriptions.push({ id: uid(), name, cost });
      e.target.reset();
      saveState();
      renderSubscriptions();
    });

    // Calendar month nav
    document.getElementById("cal-prev-btn").addEventListener("click", () => {
      calMonth = (calMonth + 11) % 12;
      renderNoSpendCalendar();
    });
    document.getElementById("cal-next-btn").addEventListener("click", () => {
      calMonth = (calMonth + 1) % 12;
      renderNoSpendCalendar();
    });

    // Journal events
    document.getElementById("journal-date-picker").addEventListener("change", (e) => {
      if (e.target.value) loadJournalEntryToForm(e.target.value);
    });
    document.getElementById("save-journal-btn").addEventListener("click", () => {
      const iso = document.getElementById("journal-date-picker").value || getToday2027Info().iso;
      const entry = {
        win: document.getElementById("journal-win").value.trim(),
        good1: document.getElementById("journal-good-1").value.trim(),
        good2: document.getElementById("journal-good-2").value.trim(),
        good3: document.getElementById("journal-good-3").value.trim(),
        body: document.getElementById("journal-body").value.trim(),
        sleepNote: document.getElementById("journal-sleep-note").value.trim()
      };
      const hasContent = Object.values(entry).some(Boolean);
      if (!hasContent) {
        showToast("Write something before saving your entry!");
        return;
      }
      const isNew = !state.journal.entries[iso];
      state.journal.entries[iso] = entry;
      document.getElementById("journal-save-status").textContent = "Saved just now ✓";
      if (isNew) awardPoints(15, "Journal entry saved!");
      else {
        saveState();
        showToast("Journal entry updated ✓");
      }
      renderJournalSide();
    });
    document.getElementById("save-review-btn").addEventListener("click", () => {
      state.journal.weeklyReview = {
        well: document.getElementById("review-well").value.trim(),
        improve: document.getElementById("review-improve").value.trim(),
        focus: document.getElementById("review-focus").value.trim()
      };
      saveState();
      showToast("Weekly review saved ✓");
    });

    // Library forms
    const finForm = document.getElementById("add-finished-form");
    document.getElementById("toggle-add-finished-btn").addEventListener("click", () => finForm.classList.toggle("hidden"));
    document.getElementById("cancel-add-finished-btn").addEventListener("click", () => finForm.classList.add("hidden"));
    finForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("fin-title-input").value.trim();
      const author = document.getElementById("fin-author-input").value.trim();
      const color = document.getElementById("fin-color-input").value;
      if (!title) return;
      state.library.finished.push({
        id: uid(),
        title,
        author,
        color,
        height: 118 + Math.floor(Math.random() * 28)
      });
      e.target.reset();
      finForm.classList.add("hidden");
      awardPoints(20, "Book added to shelf!");
      renderLibrary();
    });

    document.getElementById("add-want-read-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("want-read-title").value.trim();
      const author = document.getElementById("want-read-author").value.trim();
      if (!title) return;
      state.library.wantToRead.push({ id: uid(), title, author });
      e.target.reset();
      saveState();
      renderLibrary();
    });

    document.getElementById("add-watch-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("watch-title-input").value.trim();
      const type = document.getElementById("watch-type-input").value;
      if (!title) return;
      state.library.watchList.push({ id: uid(), title, type, done: false });
      e.target.reset();
      saveState();
      renderLibrary();
    });

    // Year brush selector
    document.querySelectorAll(".brush-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeYearBrush = btn.dataset.brush;
        document.querySelectorAll(".brush-btn").forEach((b) => b.classList.toggle("active", b === btn));
      });
    });

    // Delegated hover & click handlers for the 365-day dot mountain
    const yearStage = document.getElementById("year-mountain-stage");
    const yearReadout = document.getElementById("year-hover-readout");
    yearStage.addEventListener("mouseover", (e) => {
      const dot = e.target.closest(".year-dot");
      if (!dot) return;
      const doy = Number(dot.dataset.doy);
      const st = state.yearMarks[doy] || "empty";
      yearReadout.textContent = `${dayOfYearToDate(doy)} • Day ${doy} (${st})`;
    });
    yearStage.addEventListener("click", (e) => {
      const dot = e.target.closest(".year-dot");
      if (!dot) return;
      const doy = Number(dot.dataset.doy);
      if (activeYearBrush === "clear") {
        delete state.yearMarks[doy];
      } else {
        state.yearMarks[doy] = activeYearBrush;
      }
      saveState();
      buildYearDotMountain();
    });
  }

  function renderAll() {
    updateHeaderStats();
    renderPriorities();
    renderChecklist("routines-list", "routines-count-badge", state.routines, 10, "Routine");
    renderChecklist("todos-list", "todos-count-badge", state.todos, 10, "Task");
    renderSchedule();
    renderHabits();
    renderTodayMountain();
    renderAllHealth();
    renderGoals();
    renderMoneyOverview();
    renderSavingJars();
    renderTransactions();
    renderSubscriptions();
    renderNoSpendCalendar();
    loadJournalEntryToForm(state.journal.selectedDate || getToday2027Info().iso);
    renderJournalSide();
    renderLibrary();
    buildYearDotMountain();
  }

  // Initialize
  setupTabs();
  setupPomodoro();
  wireForms();
  renderAll();
})();
