const STORE_KEY = "mastersCut.v1";
const LEGACY_STORE_KEYS = ["aG9sbHl3b29kQ3V0N1dlZWtzUHJvZ3JhbS52MQ==", "c2luYW5UcmFuc2Zvcm1hdGlvbkFwcC52MQ=="];
const PROGRAM_LENGTH_DAYS = 49;
const DAY_MS = 86400000;
const todayAtNoon = () => {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  return d;
};

const workoutPlan = {
  1: {
    name: "Upper Power",
    focus: "Ruecken/Brust",
    cardio: "Incline Walk: 10 Minuten, 10-15 % Steigung, 4.5-5.5 km/h.",
    color: "lime",
    exercises: [
      ex("Bankdruecken oder Schraegbank", 4, "5-8", 120),
      ex("Klimmzuege oder Latziehen", 4, "6-10", 120),
      ex("Rudern Maschine/Kabel", 3, "8-12", 90),
      ex("Brustpresse oder Dips", 3, "8-12", 90),
      ex("Face Pulls", 3, "15", 60),
      ex("Cable Crunch", 3, "12-15", 60)
    ]
  },
  2: {
    name: "Lower + Core + HIIT",
    focus: "Beine/Bauch",
    cardio: "HIIT Bike oder Rudergeraet: 8-10 Minuten. Maximal hart, sauber kurz.",
    color: "red",
    exercises: [
      ex("Kniebeuge oder Beinpresse", 4, "6-10", 120),
      ex("Rumaenisches Kreuzheben", 3, "8-10", 120),
      ex("Beinbeuger", 3, "10-12", 90),
      ex("Wadenheben", 4, "12-20", 60),
      ex("Hanging Leg Raises", 3, "10-15", 60),
      ex("Plank", 3, "45-60s", 45)
    ]
  },
  3: {
    name: "Ruecken/Bauch Definition",
    focus: "Back detail",
    cardio: "Incline Walk: 10-15 Minuten, sprechen moeglich aber nicht bequem.",
    color: "blue",
    exercises: [
      ex("Latziehen eng", 4, "10-12", 90),
      ex("Einarmiges Rudern", 3, "10-12", 90),
      ex("Reverse Fly", 3, "15", 60),
      ex("Rueckenstrecker", 3, "12-15", 60),
      ex("Hammer Curls", 3, "10-12", 60),
      ex("Bauch-Zirkel: Leg Raise, Russian Twist, Mountain Climbers", 3, "3 Runden", 45)
    ]
  },
  4: {
    name: "Push Hypertrophy",
    focus: "Brust/Schulter",
    cardio: "Incline Walk: 10 Minuten als ruhiger Finish.",
    color: "orange",
    exercises: [
      ex("Schraegbank Kurzhantel", 4, "8-12", 90),
      ex("Schulterdruecken", 3, "8-10", 90),
      ex("Kabel Flys", 3, "12-15", 60),
      ex("Seitheben", 4, "15", 60),
      ex("Trizeps Kabel", 3, "12-15", 60),
      ex("Ab Wheel oder Cable Crunch", 3, "10-15", 60)
    ]
  },
  5: {
    name: "Fullbody Athletic Cut",
    focus: "Athletik",
    cardio: "Battle Rope, Sled oder Assault Bike: 6-8 Runden. Danach 5-10 Minuten Cooldown.",
    color: "red",
    exercises: [
      ex("Kreuzheben leicht/moderat oder Trap Bar", 3, "5", 120),
      ex("Kettlebell Swings", 4, "15", 60),
      ex("Rudern Maschine", 3, "12", 75),
      ex("Walking Lunges", 3, "12 je Seite", 75),
      ex("Battle Rope/Sled/Assault Bike", 8, "Runden", 45),
      ex("Bauch-Finisher nonstop", 1, "5 Minuten", 0)
    ]
  }
};

const supplements = [
  ["creatine", "Kreatin Creapure 5g", "Morgens vor Training"],
  ["coffee", "2 Kaffee + Wasser", "Nuechtern vor Training"],
  ["electrolytes", "Elektrolyte optional", "Bei Schwitzen oder schlechter Energie"],
  ["d3k2", "Vitamin D3/K2", "Mit erster Mahlzeit"],
  ["omega3", "Omega-3", "Nachmittag oder erste Mahlzeit"],
  ["whey", "Whey Isolate / Clear Whey", "Nachmittag"],
  ["magnesium", "Magnesium", "Abends"]
];

const meals = [
  ["meal1", "12:00 Protein + Gemuese", "Kleine Carb-Portion nur wenn noetig"],
  ["shake", "Nachmittag Whey + Omega-3", "Protein-Luecke schliessen"],
  ["dinner", "Familienessen low carb", "Protein, Salat/Gemuese, wenige Carbs"],
  ["noSnack", "Keine Snacks nach 20:00", "Fastenfenster schuetzen"]
];

const foodDatabase = {
  "pouletbrust": food("Pouletbrust", 165, 31, 0, 3.6, 180),
  "rindfleisch-mager": food("Rindfleisch mager", 170, 26, 0, 7, 180),
  "lachs": food("Lachs", 208, 20, 0, 13, 160),
  "thon": food("Thon", 132, 29, 0, 1, 150),
  "eier": food("Eier", 155, 13, 1.1, 11, 120),
  "whey": food("Whey", 380, 80, 7, 6, 30),
  "skyr-magerquark": food("Skyr/Magerquark", 67, 12, 4, 0.2, 250),
  "huettenkaese": food("Huettenkaese", 98, 11, 3.4, 4.3, 200),
  "reis": food("Reis gekocht", 130, 2.7, 28, 0.3, 150),
  "kartoffeln": food("Kartoffeln", 77, 2, 17, 0.1, 200),
  "haferflocken": food("Haferflocken", 372, 13.5, 59, 7, 60),
  "gemuese": food("Gemuese", 35, 2, 5, 0.3, 250),
  "salat": food("Salat", 18, 1.2, 2, 0.2, 150),
  "avocado": food("Avocado", 160, 2, 9, 15, 80),
  "olivenoel": food("Olivenoel", 884, 0, 0, 100, 10),
  "nuesse": food("Nuesse", 600, 20, 15, 52, 30),
  "banane": food("Banane", 89, 1.1, 23, 0.3, 120),
  "beeren": food("Beeren", 50, 1, 10, 0.3, 150),
  "kaffee": food("Kaffee", 2, 0, 0, 0, 250),
  "wasser": food("Wasser", 0, 0, 0, 0, 500),
  "zero-getraenke": food("Zero Getraenke", 1, 0, 0, 0, 500)
};

const quickFoods = [
  { label: "Whey Shake", foods: [{ foodId: "whey", grams: 30 }], waterLiters: 0.3 },
  { label: "0.5 L Wasser", foods: [{ foodId: "wasser", grams: 500 }], waterLiters: 0.5 },
  { label: "Poulet + Gemuese", foods: [{ foodId: "pouletbrust", grams: 180 }, { foodId: "gemuese", grams: 250 }] },
  { label: "Eier", foods: [{ foodId: "eier", grams: 120 }] },
  { label: "Skyr", foods: [{ foodId: "skyr-magerquark", grams: 250 }] },
  { label: "Kaffee", foods: [{ foodId: "kaffee", grams: 250 }] },
  { label: "Familienessen low carb", foods: [{ freeText: "Familienessen low carb", protein: 35, calories: 550, carbs: 25, fat: 25, estimated: true }] }
];

let state = loadState();
let activeTab = "today";
let selectedDate = todayAtNoon();
let workoutTimer = null;
let restTimer = null;
let workoutSeconds = 3600;
let restSeconds = 0;

function ex(name, sets, reps, rest) {
  return { id: slug(name), name, sets, reps, rest };
}

function food(name, kcal, protein, carbs, fat, defaultPortion) {
  return { name, kcal, protein, carbs, fat, defaultPortion };
}

function loadState() {
  const fallback = {
    version: 2,
    userProfile: null,
    programState: {},
    settings: { weightGoal: 82, proteinGoal: 180, waterGoal: 3, stepGoal: 8000 },
    logs: {},
    progress: [],
    weightHistory: [],
    foodHistory: [],
    prs: {},
    lastWeights: {},
    exerciseHistory: [],
    backups: [],
    completedWorkouts: []
  };
  try {
    const raw = localStorage.getItem(STORE_KEY) || readLegacyState() || "{}";
    const loaded = { ...fallback, ...JSON.parse(raw) };
    loaded.version = 2;
    loaded.exerciseHistory ||= [];
    loaded.backups ||= [];
    loaded.weightHistory ||= [];
    loaded.foodHistory ||= [];
    loaded.programState ||= {};
    if (!loaded.exerciseHistory.length) migrateExerciseHistory(loaded);
    migrateWeightHistory(loaded);
    migrateCheckinFields(loaded);
    return loaded;
  } catch {
    return fallback;
  }
}

function readLegacyState() {
  for (const encoded of LEGACY_STORE_KEYS) {
    const value = localStorage.getItem(atob(encoded));
    if (value) return value;
  }
  return "";
}

function migrateExerciseHistory(targetState) {
  Object.entries(targetState.logs || {}).forEach(([date, log]) => {
    Object.entries(log.sets || {}).forEach(([exerciseId, rows]) => {
      const exercise = exerciseById(exerciseId);
      rows.forEach((row, index) => {
        const hasData = row.done || row.weight || row.reps || row.rpe || log.notes?.[exerciseId];
        if (!hasData) return;
        const weight = Number(row.weight) || 0;
        const reps = parseRepNumber(row.reps);
        targetState.exerciseHistory.push({
          id: `${date}:${exerciseId}:${index + 1}`,
          date,
          exerciseId,
          exerciseName: exercise?.name || exerciseId,
          setNumber: index + 1,
          weight,
          reps,
          rawReps: row.reps || "",
          rpe: row.rpe || "",
          note: log.notes?.[exerciseId] || "",
          done: !!row.done,
          volume: row.done ? weight * reps : 0
        });
      });
    });
  });
}

function saveState() {
  localStorage.setItem(STORE_KEY, JSON.stringify(state));
}

function getUserProfile() {
  return state.userProfile;
}

function saveUserProfile(profile) {
  state.userProfile = { ...(state.userProfile || {}), ...profile, updatedAt: new Date().toISOString() };
  state.settings.weightGoal = Number(state.userProfile.targetWeight) || state.settings.weightGoal;
  ensureStartWeightEntry();
  refreshProgramState();
  saveState();
}

function getExerciseHistory() {
  return state.exerciseHistory || [];
}

function saveExerciseHistory(history) {
  state.exerciseHistory = history || [];
  saveState();
}

function getWeightHistory() {
  return state.weightHistory || [];
}

function saveWeightHistory(history) {
  state.weightHistory = history || [];
  saveState();
}

function getFoodHistory() {
  return state.foodHistory || [];
}

function saveFoodHistory(history) {
  state.foodHistory = history || [];
  saveState();
}

function ensureStartWeightEntry() {
  const profile = getUserProfile();
  if (!profile?.startDate || !Number(profile.startWeight)) return;
  const history = getWeightHistory();
  const existing = history.find(item => item.date === profile.startDate && item.note === "Startgewicht");
  if (!existing) {
    history.push({ date: profile.startDate, weight: Number(profile.startWeight), note: "Startgewicht", createdAt: profile.createdAt || new Date().toISOString() });
    saveWeightHistory(history.sort((a, b) => a.date.localeCompare(b.date)));
  } else {
    existing.weight = Number(profile.startWeight);
  }
  const progress = state.progress || [];
  const progressEntry = progress.find(item => item.date === profile.startDate);
  if (progressEntry) progressEntry.weight = Number(profile.startWeight);
  else progress.push({ date: profile.startDate, weight: Number(profile.startWeight), waist: "", bodyFat: "", muscle: "" });
  state.progress = progress.sort((a, b) => a.date.localeCompare(b.date));
}

function migrateWeightHistory(targetState) {
  const knownDates = new Set((targetState.weightHistory || []).map(item => item.date));
  (targetState.progress || []).forEach(item => {
    if (item.weight && !knownDates.has(item.date)) {
      targetState.weightHistory.push({ date: item.date, weight: Number(item.weight), note: "Migration aus Messung", createdAt: new Date().toISOString() });
      knownDates.add(item.date);
    }
  });
}

// Ergaenzt bestehende Tages-Logs vorwaertskompatibel um neue checkin-Felder.
// Additiv: vorhandene Werte (inkl. stress/soreness) bleiben unangetastet,
// nur komplett fehlende Felder werden mit Defaults befuellt.
function migrateCheckinFields(targetState) {
  const defaults = defaultCheckin();
  Object.values(targetState.logs || {}).forEach(log => {
    if (!log.checkin) {
      log.checkin = defaultCheckin();
      return;
    }
    for (const [field, value] of Object.entries(defaults)) {
      if (log.checkin[field] === undefined) log.checkin[field] = value;
    }
  });
}

function slug(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function iso(date = selectedDate) {
  const d = new Date(date);
  d.setHours(12, 0, 0, 0);
  return d.toISOString().slice(0, 10);
}

function dateFromIso(value) {
  const parts = String(value || "").split("-").map(Number);
  const d = parts.length === 3 ? new Date(parts[0], parts[1] - 1, parts[2]) : todayAtNoon();
  d.setHours(12, 0, 0, 0);
  return d;
}

function logFor(date = selectedDate) {
  const key = iso(date);
  state.logs[key] ||= { sets: {}, notes: {}, supplements: {}, meals: {}, checkin: defaultCheckin(), nutrition: { water: 0, protein: 0, carbs: "low" }, steps: 0, sleep: 0, energy: 3 };
  return state.logs[key];
}

function defaultCheckin() {
  return { sleep: 3, energy: 3, stress: 3, soreness: 3, hunger: 3, motivation: 3, performance: 3, visualLook: "neutral", notes: "" };
}

function clampDate(date) {
  const d = new Date(date);
  d.setHours(12, 0, 0, 0);
  return d;
}

function dayDiff(a, b) {
  return Math.round((strip(a) - strip(b)) / DAY_MS);
}

function strip(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

function currentPlan(date = selectedDate) {
  if (!isTrainingDay(date)) return null;
  const trainingIndex = trainingDayIndex(date);
  const planKeys = Object.keys(workoutPlan).map(Number);
  return workoutPlan[planKeys[trainingIndex % planKeys.length]] || null;
}

function getProgramState(date = selectedDate) {
  const profile = getUserProfile();
  if (!profile?.startDate) return { todayStatus: "Not Started", currentDay: 0, currentWeek: 0, daysRemaining: PROGRAM_LENGTH_DAYS, finishDate: "", isTrainingDay: false };
  const start = dateFromIso(profile.startDate);
  const finish = new Date(start);
  finish.setDate(start.getDate() + PROGRAM_LENGTH_DAYS - 1);
  const diff = dayDiff(date, start);
  if (diff < 0) return { todayStatus: "Not Started", currentDay: 0, currentWeek: 0, daysRemaining: PROGRAM_LENGTH_DAYS, startsIn: Math.abs(diff), finishDate: iso(finish), isTrainingDay: false };
  if (diff >= PROGRAM_LENGTH_DAYS) return { todayStatus: "Completed", currentDay: PROGRAM_LENGTH_DAYS, currentWeek: 7, daysRemaining: 0, finishDate: iso(finish), isTrainingDay: false };
  const day = diff + 1;
  const training = isTrainingDay(date);
  const status = training ? "Training Day" : (date.getDay() === 0 || date.getDay() === 6 ? "Active Recovery Day" : "Rest Day");
  return { todayStatus: status, currentDay: day, currentWeek: Math.ceil(day / 7), daysRemaining: PROGRAM_LENGTH_DAYS - day, finishDate: iso(finish), isTrainingDay: training };
}

function refreshProgramState() {
  state.programState = getProgramState();
}

function isTrainingDay(date = selectedDate) {
  const days = getUserProfile()?.trainingDays || [1, 2, 3, 4, 5];
  return days.includes(date.getDay()) && getProgramStateRaw(date) === "running";
}

function getProgramStateRaw(date = selectedDate) {
  const profile = getUserProfile();
  if (!profile?.startDate) return "missing";
  const diff = dayDiff(date, dateFromIso(profile.startDate));
  if (diff < 0) return "notStarted";
  if (diff >= PROGRAM_LENGTH_DAYS) return "completed";
  return "running";
}

function trainingDayIndex(date = selectedDate) {
  const profile = getUserProfile();
  if (!profile?.startDate) return 0;
  let count = 0;
  for (let d = dateFromIso(profile.startDate); d <= strip(date); d = new Date(d.getTime() + DAY_MS)) {
    if ((profile.trainingDays || []).includes(d.getDay())) count++;
  }
  return Math.max(0, count - 1);
}

function allExercises() {
  return Object.values(workoutPlan).flatMap(day => day.exercises);
}

function exerciseById(exerciseId) {
  return allExercises().find(item => item.id === exerciseId);
}

function readiness(date = selectedDate) {
  const c = logFor(date).checkin || defaultCheckin();
  const score = Math.round(((c.sleep + c.energy + (6 - c.stress) + (6 - c.soreness) + (6 - c.hunger)) / 25) * 100);
  if (score >= 82) return { score, mode: "HARD DAY", pill: "lime", text: "Sehr guter Score. Normale Einheit fahren, Technik scharf halten und optional den Finisher mitnehmen, wenn die Leistung stabil bleibt." };
  if (score >= 58) return { score, mode: "NORMAL DAY", pill: "blue", text: "Solider Tag. Arbeite die geplante Einheit sauber ab, keine Ego-Saetze, Progression nur wenn die oberen Reps wirklich fallen." };
  return { score, mode: "RECOVERY DAY", pill: "red", text: "Heute Volumen um 20-30 % reduzieren oder Cardio ruhig halten. Ziel bleibt Fettverlust ohne Recovery zu zerlegen." };
}

function formatDate(date) {
  return date.toLocaleDateString("de-DE", { weekday: "long", day: "2-digit", month: "2-digit" });
}

function render() {
  if (!getUserProfile()) {
    document.querySelectorAll(".bottom-nav button").forEach(btn => btn.classList.remove("active"));
    document.getElementById("app").innerHTML = renderOnboarding();
    onboardingBind();
    return;
  }
  refreshProgramState();
  document.querySelectorAll(".bottom-nav button").forEach(btn => btn.classList.toggle("active", btn.dataset.tab === activeTab));
  const routes = { today: renderToday, check: renderDailyCheck, training: renderTraining, nutrition: renderNutrition, progress: renderProgress, coach: renderCoach, settings: renderSettings };
  const binders = { today: todayBind, check: checkBind, training: trainingBind, nutrition: nutritionBind, progress: progressBind, coach: coachBind, settings: settingsBind };
  document.getElementById("app").innerHTML = routes[activeTab]();
  bindCommon();
  binders[activeTab]?.();
}

function renderOnboarding() {
  const today = iso(todayAtNoon());
  return `
    <section class="hero onboarding-hero">
      <div class="status-pill">First Start</div>
      <h2>Masters Cut startet hier</h2>
      <p>Lege dein individuelles 7-Wochen-Programm lokal auf diesem Geraet an. Keine Anmeldung, kein Backend.</p>
    </section>
    <form id="onboardingForm" class="onboarding-form">
      <div class="section-title"><h3>Profil</h3><span>Pflicht</span></div>
      <div class="grid-2">
        <div class="card"><span class="label">Name</span><input class="field" name="name" required placeholder="Dein Name"></div>
        <div class="card"><span class="label">Startgewicht kg</span><input class="field" name="startWeight" inputmode="decimal" required placeholder="z. B. 88.5"></div>
        <div class="card"><span class="label">Zielgewicht optional</span><input class="field" name="targetWeight" inputmode="decimal" placeholder="optional"></div>
        <div class="card"><span class="label">Startdatum</span><input class="field" name="startDate" type="date" required value="${today}"></div>
      </div>
      <div class="section-title"><h3>Trainingstage</h3><span>waehlen</span></div>
      <div class="day-picker">
        ${dayButtons([1, 2, 3, 4, 5])}
      </div>
      <div class="section-title"><h3>Optionen</h3><span>optional</span></div>
      <div class="grid-2">
        <div class="card"><span class="label">Zeit pro Einheit</span><input class="field" name="sessionMinutes" inputmode="numeric" value="60"></div>
        <div class="card"><span class="label">Gym vorhanden</span><select class="field" name="gymAvailable"><option value="true">Ja</option><option value="false">Nein</option></select></div>
      </div>
      <div class="card" style="margin-top:10px">
        <span class="label">Cardio-Praeferenz</span>
        <select class="field" name="cardioPreference">
          <option>Laufband</option>
          <option>Stairmaster/Power-Mill</option>
          <option>Outdoor Walk</option>
          <option>Bike</option>
          <option>egal</option>
        </select>
      </div>
      <button class="primary-button" style="width:100%;margin-top:16px">Programm starten</button>
    </form>
  `;
}

function dayButtons(selected = []) {
  const labels = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
  return labels.map((label, index) => `<button type="button" class="day-chip ${selected.includes(index) ? "active" : ""}" data-day="${index}">${label}</button>`).join("");
}

function onboardingBind() {
  document.querySelectorAll(".day-chip").forEach(btn => btn.addEventListener("click", () => btn.classList.toggle("active")));
  document.getElementById("onboardingForm")?.addEventListener("submit", event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const trainingDays = [...document.querySelectorAll(".day-chip.active")].map(btn => Number(btn.dataset.day));
    if (!trainingDays.length) {
      toast("Bitte mindestens einen Trainingstag waehlen");
      return;
    }
    const createdAt = new Date().toISOString();
    saveUserProfile({
      name: String(form.get("name") || "").trim(),
      startDate: String(form.get("startDate")),
      startWeight: Number(form.get("startWeight")) || 0,
      targetWeight: Number(form.get("targetWeight")) || "",
      trainingDays,
      sessionMinutes: Number(form.get("sessionMinutes")) || 60,
      gymAvailable: form.get("gymAvailable") === "true",
      cardioPreference: String(form.get("cardioPreference") || "egal"),
      createdAt
    });
    selectedDate = todayAtNoon();
    activeTab = "today";
    toast("Programm angelegt");
    render();
  });
}

function renderToday() {
  const profile = getUserProfile();
  const program = getProgramState();
  const plan = currentPlan();
  const log = logFor();
  const r = readiness();
  const weight = weightSummary();
  const fast = fastingStatus();
  const completed = state.completedWorkouts.includes(iso());
  const setDone = countDoneSets(log, plan);
  const setTotal = plan ? plan.exercises.reduce((sum, e) => sum + e.sets, 0) : 0;
  const heroTitle = program.todayStatus === "Not Started"
    ? `Start in ${program.startsIn} Tagen`
    : program.todayStatus === "Completed"
      ? "Programm abgeschlossen"
      : `${program.daysRemaining} Tage bis Cut-Finish`;
  const heroCopy = program.todayStatus === "Completed"
    ? completionSummary()
    : `${formatDate(selectedDate)}. Tag ${program.currentDay || 0}, Woche ${program.currentWeek || 0}. ${todayFocusText(program, plan)}`;
  return `
    <section class="hero">
      <div class="status-pill ${statusClass(program.todayStatus)}">${program.todayStatus}</div>
      <h2>${heroTitle}</h2>
      <p>${heroCopy}</p>
      <div class="hero-row">
        <div class="metric-tile"><span class="label">Person</span><span class="value">${escapeHtml(profile.name)}</span></div>
        <div class="metric-tile"><span class="label">Readiness</span><span class="value">${r.score}<small>/100</small></span></div>
      </div>
    </section>

    <div class="section-title"><h3>Tagescockpit</h3><span>${iso()}</span></div>
    <div class="grid-2">
      <div class="card accent"><span class="label">Status</span><div class="value">${program.todayStatus}</div><div class="progress-bar"><span style="--w:${setTotal ? (setDone / setTotal) * 100 : programProgressPct(program)}%"></span></div></div>
      <div class="card orange"><span class="label">Programm</span><div class="value">${program.currentDay || 0}<small>/49</small></div><div class="progress-bar"><span style="--w:${programProgressPct(program)}%"></span></div></div>
      <div class="card blue"><span class="label">Gewicht</span><div class="value">${weight.current || profile.startWeight}<small> kg</small></div><p class="coach-text">${weight.diffText}</p></div>
      <div class="card"><span class="label">Fasten</span><div class="value">${fast.label}</div><p class="coach-text">12:00-20:00 Essensfenster</p></div>
    </div>

    <div class="section-title"><h3>60-Minuten Timer</h3><span>Morgenroutine</span></div>
    <div class="card">
      <div class="timer-display" id="workoutTimer">${time(workoutSeconds)}</div>
      <div class="button-row" style="margin-top:12px">
        <button class="primary-button" id="timerStart">Start</button>
        <button class="secondary-button" id="timerPause">Pause</button>
        <button class="secondary-button" id="timerReset">Reset</button>
      </div>
    </div>

    <div class="section-title"><h3>Heute</h3><span>Coach-Fokus</span></div>
    <div class="card blue"><p class="coach-text">${dailyCoachText(r, plan, program)}</p></div>

    <div class="section-title"><h3>${program.isTrainingDay ? "Training" : "Heute optional"}</h3><span>${plan ? plan.focus : program.todayStatus}</span></div>
    <div class="card ${plan?.color || "blue"}">
      <span class="label">${plan ? plan.name : optionalDayTitle(program)}</span>
      <p class="coach-text">${plan ? plan.cardio : optionalDayText(program)}</p>
      <div class="button-row" style="margin-top:14px">
        <button class="primary-button" data-go="${plan ? "training" : "progress"}">${plan ? "Workout starten" : "Recovery loggen"}</button>
        <button class="secondary-button" data-go="coach">Check-in</button>
      </div>
    </div>

    <div class="section-title"><h3>Supplements</h3><span>${supplementDone(log)}/${supplements.length}</span></div>
    <div class="list">${supplements.map(item => toggleRow(item[0], item[1], item[2], !!log.supplements[item[0]], "supplement")).join("")}</div>
  `;
}

function renderTraining() {
  const program = getProgramState();
  const plan = currentPlan();
  if (!plan) {
    return `
      <div class="section-title"><h3>${optionalDayTitle(program)}</h3><span>${program.todayStatus}</span></div>
      <div class="card blue"><p class="coach-text">${optionalDayText(program)}</p></div>
      <div class="section-title"><h3>Optionale Aktivitaeten</h3><span>zaehlt nicht als Pflichttraining</span></div>
      <div class="list">${optionalActivities().map(item => `<div class="meal-row"><div><strong>${item}</strong><p>Optional, locker und recovery-freundlich.</p></div></div>`).join("")}</div>
      ${renderQuickProgress()}
    `;
  }
  const log = logFor();
  const r = readiness();
  return `
    <div class="section-title"><h3>${plan.name}</h3><span>${r.mode}</span></div>
    <div class="card ${plan.color}">
      <span class="label">${plan.focus}</span>
      <p class="coach-text">${progressionHint(r)}</p>
      <div class="progress-bar" style="margin-top:14px"><span style="--w:${trainingProgress(plan, log)}%"></span></div>
    </div>
    <div class="section-title"><h3>Rest Timer</h3><span id="restLabel">${restSeconds ? time(restSeconds) : "Bereit"}</span></div>
    <div class="button-row">
      <button class="secondary-button" data-rest="60">60s</button>
      <button class="secondary-button" data-rest="90">90s</button>
      <button class="secondary-button" data-rest="120">120s</button>
    </div>
    <div class="section-title"><h3>Uebungen</h3><span>${countDoneSets(log, plan)} Saetze</span></div>
    <div class="list">${plan.exercises.map(renderExercise).join("")}</div>
    <div class="section-title"><h3>Cardio</h3><span>${plan.color === "red" ? "HIIT" : "Incline"}</span></div>
    <div class="card ${plan.color}"><p class="coach-text">${plan.cardio}</p></div>
    <div class="button-row" style="margin-top:16px">
      <button class="primary-button" id="finishWorkout">Session abschliessen</button>
      <button class="secondary-button" id="clearWorkout">Heute leeren</button>
    </div>
  `;
}

function renderExercise(exercise) {
  const log = logFor();
  const last = lastSession(exercise.id);
  const pr = personalBest(exercise.id);
  const history = historyForExercise(exercise.id);
  const todayVolume = exerciseVolume(exercise.id, iso());
  const sets = Array.from({ length: exercise.sets }, (_, i) => renderSet(exercise, i));
  return `
    <article class="exercise-card">
      <div class="exercise-head">
        <div>
          <h4>${exercise.name}</h4>
          <div class="exercise-meta">${exercise.sets}x${exercise.reps} · Pause ${exercise.rest}s · Volumen heute ${Math.round(todayVolume)} kg</div>
        </div>
        <span class="status-pill">${pr.weight ? `PR ${pr.weight} kg` : "Start"}</span>
      </div>
      <div class="history-summary">
        <div><span class="label">Letztes Mal</span><strong>${formatLastSession(last)}</strong></div>
        <div><span class="label">Vorschlag</span><strong>${progressionSuggestion(exercise, last)}</strong></div>
      </div>
      <div class="set-grid">${sets.join("")}</div>
      <textarea class="textarea" data-note="${exercise.id}" placeholder="Notiz zu Technik, Griff, Maschine">${log.notes[exercise.id] || ""}</textarea>
      <details class="exercise-history">
        <summary>Uebungshistorie & Kraftverlauf</summary>
        ${strengthChart(exercise.id)}
        <div class="history-list">
          ${history.length ? history.slice(0, 5).map(renderHistorySession).join("") : `<div class="empty">Noch keine gespeicherte Historie fuer diese Uebung.</div>`}
        </div>
      </details>
      <div class="quick-actions">
        <button data-rest="${exercise.rest || 60}">Pause starten</button>
        <a target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(exercise.name + " richtige ausfuehrung")}">YouTube Suche</a>
      </div>
    </article>
  `;
}

function renderSet(exercise, index) {
  const row = setRow(exercise.id, index);
  return `
    <div class="set-row">
      <strong>${index + 1}</strong>
      <input class="field" inputmode="decimal" data-set="${exercise.id}" data-i="${index}" data-k="weight" placeholder="kg" value="${row.weight || ""}">
      <input class="field" inputmode="numeric" data-set="${exercise.id}" data-i="${index}" data-k="reps" placeholder="Reps" value="${row.reps || ""}">
      <input class="field" inputmode="decimal" data-set="${exercise.id}" data-i="${index}" data-k="rpe" placeholder="RPE" value="${row.rpe || ""}">
      <button class="check ${row.done ? "done" : ""}" data-check="${exercise.id}" data-i="${index}" aria-label="Satz abhaken">✓</button>
    </div>
  `;
}

function setRow(exerciseId, index) {
  const log = logFor();
  log.sets[exerciseId] ||= [];
  log.sets[exerciseId][index] ||= { weight: "", reps: "", rpe: "", done: false };
  return log.sets[exerciseId][index];
}

function renderNutrition() {
  const log = logFor();
  const n = log.nutrition;
  const totals = foodTotalsForDate();
  const proteinPct = Math.min(100, (Number(totals.protein || 0) / state.settings.proteinGoal) * 100);
  const waterPct = Math.min(100, (Number(totals.water || 0) / state.settings.waterGoal) * 100);
  const refeed = refeedHint();
  const entries = foodEntriesForDate();
  return `
    <div class="section-title"><h3>Ernaehrung</h3><span>12:00-20:00</span></div>
    <div class="card orange">
      <span class="label">16:8 fix</span>
      <div class="value">${fastingStatus().label}</div>
      <p class="coach-text" style="margin-top:10px">Kein Fruehstueck. Morgens nuechtern trainieren mit Kaffee, Wasser, Kreatin und optional Elektrolyten.</p>
    </div>
    <div class="section-title"><h3>Geschaetzt</h3><span>keine exakte Wahrheit</span></div>
    <div class="grid-2">
      <div class="card"><span class="label">Protein</span><div class="value">${Math.round(totals.protein)}<small>/${state.settings.proteinGoal} g</small></div><div class="progress-bar" style="margin-top:12px"><span style="--w:${proteinPct}%"></span></div></div>
      <div class="card"><span class="label">Wasser</span><div class="value">${totals.water.toFixed(1)}<small>/${state.settings.waterGoal} L</small></div><div class="progress-bar" style="margin-top:12px"><span style="--w:${waterPct}%"></span></div></div>
      <div class="card orange"><span class="label">Kalorien</span><div class="value">${Math.round(totals.calories)}<small> kcal</small></div></div>
      <div class="card"><span class="label">Carbs/Fett</span><div class="value">${Math.round(totals.carbs)}<small>g C</small></div><p class="coach-text">${Math.round(totals.fat)} g Fett</p></div>
    </div>
    <div class="section-title"><h3>Quick Add</h3><span>1 Tap</span></div>
    <div class="quick-foods">${quickFoods.map((item, index) => `<button class="secondary-button" data-quick-food="${index}">${item.label}</button>`).join("")}</div>
    <div class="section-title"><h3>Mahlzeit hinzufuegen</h3><span>geschaetzt</span></div>
    <div class="card">
      <div class="grid-2">
        <div><span class="label">Lebensmittel</span><input class="field" id="foodName" list="foodOptions" placeholder="z. B. Pouletbrust"></div>
        <div><span class="label">Menge</span><select class="field" id="foodAmountType"><option value="default">mittel</option><option value="small">klein</option><option value="large">gross</option><option value="grams">Gramm</option></select></div>
        <div><span class="label">Gramm</span><input class="field" id="foodGrams" inputmode="numeric" placeholder="optional"></div>
        <div><span class="label">Uhrzeit</span><input class="field" id="foodTime" type="time"></div>
        <div><span class="label">Protein manuell</span><input class="field" id="foodManualProtein" inputmode="decimal" placeholder="optional"></div>
        <div><span class="label">Kalorien manuell</span><input class="field" id="foodManualCalories" inputmode="numeric" placeholder="optional"></div>
      </div>
      <textarea class="textarea" id="foodNote" placeholder="Notiz optional"></textarea>
      <button class="primary-button" id="addFood" style="width:100%;margin-top:12px">Mahlzeit speichern</button>
      <datalist id="foodOptions">${Object.values(foodDatabase).map(item => `<option value="${item.name}"></option>`).join("")}</datalist>
    </div>
    <div class="section-title"><h3>Heute gegessen</h3><span>${entries.length} Eintraege</span></div>
    <div class="list">${entries.length ? entries.map(renderFoodEntry).join("") : `<div class="empty">Noch kein Food-Log fuer heute.</div>`}</div>
    <div class="section-title"><h3>Mahlzeiten</h3><span>${mealDone(log)}/${meals.length}</span></div>
    <div class="list">${meals.map(item => toggleRow(item[0], item[1], item[2], !!log.meals[item[0]], "meal")).join("")}</div>
    <div class="section-title"><h3>Carb-Status</h3><span>${carbStatus(totals.carbs)}</span></div>
    <div class="button-row">
      <button class="secondary-button" data-carbs="low">Low</button>
      <button class="secondary-button" data-carbs="moderate">Bewusst klein</button>
      <button class="secondary-button" data-carbs="high">Zu hoch</button>
    </div>
    <div class="section-title"><h3>Refeed</h3><span>7-10 Tage</span></div>
    <div class="card ${refeed.ready ? "orange" : "blue"}"><p class="coach-text">${refeed.text}</p></div>
  `;
}

function renderProgress() {
  const log = logFor();
  const p = latestProgress();
  const weight = weightSummary();
  return `
    <div class="section-title"><h3>Fortschritt</h3><span>Trends</span></div>
    <div class="grid-2">
      <div class="card accent"><span class="label">Streak</span><div class="value">${streak()}<small> Tage</small></div></div>
      <div class="card blue"><span class="label">Sessions</span><div class="value">${state.completedWorkouts.length}</div></div>
      <div class="card orange"><span class="label">Wochenvolumen</span><div class="value">${Math.round(weeklyVolume()).toLocaleString("de-DE")}<small> kg</small></div></div>
      <div class="card"><span class="label">Heute Volumen</span><div class="value">${Math.round(totalVolumeForDate(iso())).toLocaleString("de-DE")}<small> kg</small></div></div>
      <div class="card"><span class="label">Startgewicht</span><div class="value">${weight.start || "-"}<small> kg</small></div></div>
      <div class="card blue"><span class="label">Differenz</span><div class="value">${weight.diffText}</div></div>
    </div>
    ${renderQuickProgress()}
    <div class="section-title"><h3>Gewicht</h3><span>${weight.current || p.weight || "-"} kg ${weight.target ? `· Ziel ${weight.target} kg` : ""}</span></div>
    <div class="card">${weightChart()}</div>
    <div class="section-title"><h3>Bauchumfang</h3><span>${p.waist || "-"} cm</span></div>
    <div class="card">${lineChart("waist")}</div>
    <div class="section-title"><h3>Heatmap</h3><span>${getUserProfile()?.startDate || ""} · 49 Tage</span></div>
    <div class="card"><div class="heatmap">${heatmap()}</div></div>
    <div class="section-title"><h3>Heute Aktivitaet</h3><span>${iso()}</span></div>
    <div class="grid-2">
      <div class="card"><span class="label">Schritte</span><input class="field" id="stepsInput" inputmode="numeric" value="${log.steps || 0}"></div>
      <div class="card"><span class="label">Schlaf h</span><input class="field" id="sleepInput" inputmode="decimal" value="${log.sleep || 0}"></div>
    </div>
  `;
}

function renderQuickProgress() {
  const p = progressForToday();
  return `
    <div class="section-title"><h3>Messung</h3><span>Heute speichern</span></div>
    <div class="grid-2">
      <div class="card"><span class="label">Gewicht kg</span><input class="field" id="weightInput" inputmode="decimal" value="${p.weight || ""}"></div>
      <div class="card"><span class="label">Bauch cm</span><input class="field" id="waistInput" inputmode="decimal" value="${p.waist || ""}"></div>
      <div class="card"><span class="label">Koerperfett %</span><input class="field" id="bodyFatInput" inputmode="decimal" value="${p.bodyFat || ""}"></div>
      <div class="card"><span class="label">Muskelmasse kg</span><input class="field" id="muscleInput" inputmode="decimal" value="${p.muscle || ""}"></div>
    </div>
    <button class="primary-button" id="saveProgress" style="width:100%;margin-top:12px">Messung speichern</button>
  `;
}

function renderCoach() {
  const r = readiness();
  const c = logFor().checkin;
  const program = getProgramState();
  return `
    <div class="section-title"><h3>Coach</h3><span>${r.mode}</span></div>
    <div class="card">
      <div class="coach-score" style="--angle:${r.score * 3.6}deg"><strong>${r.score}</strong></div>
      <p class="coach-text">${dailyCoachText(r, currentPlan(), program)}</p>
    </div>
    <div class="section-title"><h3>Daily Check-in</h3><span>1-5</span></div>
    <div class="list">
      ${rangeControl("sleep", "Schlaf", c.sleep)}
      ${rangeControl("energy", "Energie", c.energy)}
      ${rangeControl("stress", "Stress", c.stress)}
      ${rangeControl("soreness", "Muskelkater", c.soreness)}
      ${rangeControl("hunger", "Hunger", c.hunger)}
    </div>
  `;
}

function renderSettings() {
  const profile = getUserProfile();
  return `
    <div class="section-title"><h3>Einstellungen</h3><span>Privat lokal</span></div>
    <div class="card">
      <span class="label">Programm</span>
      <p class="coach-text">Individuelles 49-Tage-Programm ab deinem Startdatum. Trainingstage und Cardio-Praeferenz koennen jederzeit angepasst werden.</p>
    </div>
    <div class="section-title"><h3>Profil</h3><span>editierbar</span></div>
    <div class="grid-2">
      <div class="card"><span class="label">Name</span><input class="field" data-profile="name" value="${escapeAttr(profile.name || "")}"></div>
      <div class="card"><span class="label">Startdatum</span><input class="field" data-profile="startDate" type="date" value="${profile.startDate || iso()}"></div>
      <div class="card"><span class="label">Startgewicht</span><input class="field" data-profile="startWeight" inputmode="decimal" value="${profile.startWeight || ""}"></div>
      <div class="card"><span class="label">Zielgewicht</span><input class="field" data-profile="targetWeight" inputmode="decimal" value="${profile.targetWeight || ""}"></div>
    </div>
    <div class="section-title"><h3>Trainingstage</h3><span>${(profile.trainingDays || []).length} pro Woche</span></div>
    <div class="day-picker settings-days">${dayButtons(profile.trainingDays || [])}</div>
    <div class="section-title"><h3>Optionen</h3><span>editierbar</span></div>
    <div class="grid-2">
      <div class="card"><span class="label">Cardio</span><select class="field" data-profile="cardioPreference">${["Laufband", "Stairmaster/Power-Mill", "Outdoor Walk", "Bike", "egal"].map(item => `<option ${profile.cardioPreference === item ? "selected" : ""}>${item}</option>`).join("")}</select></div>
      <div class="card"><span class="label">Gym</span><select class="field" data-profile="gymAvailable"><option value="true" ${profile.gymAvailable ? "selected" : ""}>Ja</option><option value="false" ${!profile.gymAvailable ? "selected" : ""}>Nein</option></select></div>
      <div class="card"><span class="label">Zeit min</span><input class="field" data-profile="sessionMinutes" inputmode="numeric" value="${profile.sessionMinutes || 60}"></div>
      <div class="card"><span class="label">Protein g</span><input class="field" data-setting="proteinGoal" inputmode="numeric" value="${state.settings.proteinGoal}"></div>
      <div class="card"><span class="label">Wasser L</span><input class="field" data-setting="waterGoal" inputmode="decimal" value="${state.settings.waterGoal}"></div>
      <div class="card"><span class="label">Schritte</span><input class="field" data-setting="stepGoal" inputmode="numeric" value="${state.settings.stepGoal}"></div>
    </div>
    <div class="section-title"><h3>Offline</h3><span>PWA</span></div>
    <div class="card blue"><p class="coach-text" id="pwaStatus">Service Worker wird geprueft...</p></div>
    <div class="section-title"><h3>Backup</h3><span>JSON</span></div>
    <div class="card">
      <p class="coach-text">Export enthaelt alle Satzdaten, Uebungshistorie, PRs, Messungen, Check-ins und Einstellungen. Import ersetzt die lokalen Daten erst nach Sicherheitsabfrage.</p>
      <div class="button-row" style="margin-top:14px">
        <button class="primary-button" id="exportData">Export JSON</button>
        <button class="secondary-button" id="importData">Import JSON</button>
      </div>
      <textarea class="textarea backup-box" id="backupBox" placeholder="Export erscheint hier. Zum Import JSON hier einfuegen."></textarea>
      <p class="coach-text" style="margin-top:10px">Backups in App: ${state.backups?.length || 0}</p>
    </div>
    <button class="danger-button" id="resetData" style="width:100%;margin-top:16px">Alle lokalen Daten loeschen</button>
  `;
}

function toggleRow(id, title, meta, on, type) {
  return `
    <div class="meal-row">
      <div><strong>${title}</strong><p>${meta}</p></div>
      <button class="toggle ${on ? "on" : ""}" data-toggle="${type}" data-id="${id}" aria-label="${title} umschalten"><span></span></button>
    </div>
  `;
}

function rangeControl(key, label, value) {
  return `
    <div class="setting-row">
      <div><strong>${label}</strong><p>${value}/5</p></div>
      <div class="range-row">
        <input type="range" min="1" max="5" value="${value}" data-checkin="${key}">
        <strong>${value}</strong>
      </div>
    </div>
  `;
}

// === Phase 2b.1 — Daily Look Check ===

// Body-Metric Texteingabe (portiert aus c97cf4c, an v1 angepasst: data-metric statt name).
function field(label, name, value, inputmode) {
  return `
    <label class="card">
      <span class="label">${label}</span>
      <input class="field" data-metric="${name}" inputmode="${inputmode}" value="${value === "" || value == null ? "" : value}" autocomplete="off">
    </label>
  `;
}

// Check-Tab: Body Metrics aus progress, Readiness/Look/Notes aus logFor().checkin.
function renderDailyCheck() {
  const m = progressForToday();
  const c = logFor().checkin;
  const looks = [
    ["neutral", "neutral"],
    ["flat", "flach"],
    ["puffy", "aufgequollen"],
    ["sharp", "scharf / definiert"]
  ];
  return `
    <div class="section-title"><h3>Daily Look Check</h3><span>${formatDate(selectedDate)}</span></div>
    <div class="card">
      <p class="coach-text">Ein Eintrag pro Tag. Erneutes Speichern aktualisiert denselben Tag ohne Duplikat.</p>
    </div>
    <div class="section-title"><h3>Body Metrics</h3><span>kg / cm / %</span></div>
    <div class="grid-2 check-metrics">
      ${field("Gewicht kg", "weight", m.weight, "decimal")}
      ${field("Taille cm", "waist", m.waist, "decimal")}
      ${field("Koerperfett %", "bodyFat", m.bodyFat, "decimal")}
    </div>
    <div class="section-title"><h3>Readiness</h3><span>1-5</span></div>
    <div class="list">
      ${rangeControl("energy", "Energie", c.energy)}
      ${rangeControl("hunger", "Hunger", c.hunger)}
      ${rangeControl("sleep", "Schlaf", c.sleep)}
      ${rangeControl("motivation", "Motivation", c.motivation)}
      ${rangeControl("performance", "Training Performance", c.performance)}
    </div>
    <div class="section-title"><h3>Visual Look</h3><span>Tageseindruck</span></div>
    <div class="card">
      <select class="field" data-visual="visualLook">
        ${looks.map(([value, text]) => `<option value="${value}" ${c.visualLook === value ? "selected" : ""}>${text}</option>`).join("")}
      </select>
    </div>
    <div class="section-title"><h3>Notizen</h3><span>optional</span></div>
    <div class="card">
      <textarea class="textarea" data-notes rows="4" placeholder="Kurzer Tageskommentar">${escapeHtml(c.notes || "")}</textarea>
    </div>
    <button class="primary-button" data-action="save-check" style="width:100%;margin-top:12px">Daily Check speichern</button>
  `;
}

// Persistenz Check-Tab: Body Metrics ueber progress, Rest ueber checkin (Spread-Merge).
function checkBind() {
  // Akzeptiert "78,5" und "78.5" gleichermassen.
  const parseNum = s => parseFloat(String(s).replace(",", "."));

  // Body Metrics: blur-Event. Leerer String oder NaN -> Wert unveraendert lassen.
  document.querySelectorAll("[data-metric]").forEach(input => input.addEventListener("blur", () => {
    const raw = input.value.trim();
    if (raw === "") return;
    const num = parseNum(raw);
    if (isNaN(num)) return;
    const metric = input.dataset.metric;
    progressForToday()[metric] = num;
    if (metric === "weight") upsertWeightEntry(iso(), num, "Daily Check");
    saveState();
  }));

  // Readiness Slider: change-Event, Spread-Merge -> stress/soreness bleiben erhalten.
  document.querySelectorAll("[data-checkin]").forEach(input => input.addEventListener("change", () => {
    const log = logFor();
    log.checkin = { ...log.checkin, [input.dataset.checkin]: Number(input.value) };
    saveState();
    render();
  }));

  // Visual Look Dropdown: change-Event, Spread-Merge.
  document.querySelectorAll("[data-visual]").forEach(select => select.addEventListener("change", () => {
    const log = logFor();
    log.checkin = { ...log.checkin, [select.dataset.visual]: select.value };
    saveState();
  }));

  // Notes: blur-Event, Spread-Merge.
  document.querySelectorAll("[data-notes]").forEach(area => area.addEventListener("blur", () => {
    const log = logFor();
    log.checkin = { ...log.checkin, notes: area.value };
    saveState();
  }));

  // Expliziter Save-Button: committet Body Metrics + Notes erneut (gleiche Logik
  // wie blur-Handler), dann Toast. Auto-Save oben bleibt als defensives Backup.
  document.querySelectorAll('[data-action="save-check"]').forEach(btn => btn.addEventListener("click", () => {
    document.querySelectorAll("[data-metric]").forEach(input => {
      const raw = input.value.trim();
      if (raw === "") return;
      const num = parseNum(raw);
      if (isNaN(num)) return;
      const metric = input.dataset.metric;
      progressForToday()[metric] = num;
      if (metric === "weight") upsertWeightEntry(iso(), num, "Daily Check");
    });
    const area = document.querySelector("[data-notes]");
    if (area) {
      const log = logFor();
      log.checkin = { ...log.checkin, notes: area.value };
    }
    saveState();
    toast("Daily Check gespeichert");
  }));
}

function statusClass(status) {
  if (status === "Training Day") return "";
  if (status === "Active Recovery Day") return "blue";
  if (status === "Rest Day" || status === "Not Started") return "orange";
  return "red";
}

function programProgressPct(program = getProgramState()) {
  return Math.min(100, Math.max(0, ((program.currentDay || 0) / PROGRAM_LENGTH_DAYS) * 100));
}

function todayFocusText(program, plan) {
  if (program.todayStatus === "Not Started") return "Vorbereiten, Profil pruefen, Food-Basics setzen.";
  if (program.todayStatus === "Completed") return completionSummary();
  if (plan) return `${plan.name}: ${plan.focus}.`;
  return "Trainingsfrei: Recovery, Schritte, Mobility und Essen sauber halten.";
}

function optionalDayTitle(program) {
  if (program.todayStatus === "Not Started") return "Vorbereitung";
  if (program.todayStatus === "Completed") return "Zusammenfassung";
  return program.todayStatus === "Active Recovery Day" ? "Active Recovery" : "Rest Day";
}

function optionalDayText(program) {
  const pref = getUserProfile()?.cardioPreference || "egal";
  if (program.todayStatus === "Not Started") return `Programm startet in ${program.startsIn || 0} Tagen. Lege Trainingszeiten fest, bereite Einkauf/Food-Basics vor und mache optional einen lockeren Walk.`;
  if (program.todayStatus === "Completed") return completionSummary();
  return `Kein Pflicht-Krafttraining. Optional: 20-40 Minuten lockerer Walk, 10-20 Minuten ${pref === "egal" ? "Cardio easy pace" : pref}, Mobility 10 Minuten, Stretching, Meal Prep, Schlaf/Recovery-Fokus, Supplements checken und Schritte-Ziel erreichen.`;
}

function optionalActivities() {
  const pref = getUserProfile()?.cardioPreference || "egal";
  return [
    "20-40 Minuten lockerer Walk",
    `10-20 Minuten ${pref === "egal" ? "Power-Mill/Stairmaster easy pace" : pref + " easy pace"}`,
    "Mobility 10 Minuten",
    "Stretching",
    "Meal Prep",
    "Schlaf/Recovery Fokus",
    "Supplements checken",
    "Schritte-Ziel erreichen"
  ];
}

function completionSummary() {
  const weight = weightSummary();
  return `49 Tage abgeschlossen. Sessions: ${state.completedWorkouts.length}. Gewicht: ${weight.start || "-"} kg Start, ${weight.current || "-"} kg aktuell, ${weight.diffText}.`;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char]));
}

function escapeAttr(value) {
  return escapeHtml(value).replace(/`/g, "&#096;");
}

function bindCommon() {
  document.querySelectorAll("[data-go]").forEach(btn => btn.addEventListener("click", () => { activeTab = btn.dataset.go; render(); }));
  document.querySelectorAll("[data-toggle]").forEach(btn => btn.addEventListener("click", () => {
    const log = logFor();
    const bucket = btn.dataset.toggle === "meal" ? "meals" : "supplements";
    log[bucket][btn.dataset.id] = !log[bucket][btn.dataset.id];
    saveState();
    render();
  }));
  document.querySelectorAll("[data-setting]").forEach(input => input.addEventListener("change", () => {
    state.settings[input.dataset.setting] = Number(input.value) || 0;
    saveState();
    toast("Ziel aktualisiert");
  }));
  document.querySelectorAll("[data-rest]").forEach(btn => btn.addEventListener("click", () => startRest(Number(btn.dataset.rest))));
  const saveProgressBtn = document.getElementById("saveProgress");
  if (saveProgressBtn) saveProgressBtn.addEventListener("click", saveProgress);
}

function todayBind() {
  document.getElementById("timerStart")?.addEventListener("click", startWorkoutTimer);
  document.getElementById("timerPause")?.addEventListener("click", pauseWorkoutTimer);
  document.getElementById("timerReset")?.addEventListener("click", () => {
    pauseWorkoutTimer();
    workoutSeconds = 3600;
    updateWorkoutTimer();
  });
}

function trainingBind() {
  document.querySelectorAll("[data-set]").forEach(input => input.addEventListener("change", () => {
    const row = setRow(input.dataset.set, Number(input.dataset.i));
    row[input.dataset.k] = input.value;
    updateExerciseStats(input.dataset.set);
    saveState();
  }));
  document.querySelectorAll("[data-check]").forEach(btn => btn.addEventListener("click", () => {
    const row = setRow(btn.dataset.check, Number(btn.dataset.i));
    row.done = !row.done;
    updateExerciseStats(btn.dataset.check);
    saveState();
    render();
  }));
  document.querySelectorAll("[data-note]").forEach(note => note.addEventListener("change", () => {
    logFor().notes[note.dataset.note] = note.value;
    syncExerciseHistory(note.dataset.note);
    saveState();
  }));
  document.getElementById("finishWorkout")?.addEventListener("click", () => {
    const key = iso();
    currentPlan()?.exercises.forEach(item => syncExerciseHistory(item.id));
    if (!state.completedWorkouts.includes(key)) state.completedWorkouts.push(key);
    createBackup("Workout abgeschlossen");
    saveState();
    toast("Session gespeichert. Sauber.");
    render();
  });
  document.getElementById("clearWorkout")?.addEventListener("click", () => {
    logFor().sets = {};
    logFor().notes = {};
    state.completedWorkouts = state.completedWorkouts.filter(d => d !== iso());
    state.exerciseHistory = (state.exerciseHistory || []).filter(item => item.date !== iso());
    saveState();
    render();
  });
}

function nutritionBind() {
  document.getElementById("addFood")?.addEventListener("click", addFoodFromForm);
  document.querySelectorAll("[data-quick-food]").forEach(btn => btn.addEventListener("click", () => {
    addQuickFood(Number(btn.dataset.quickFood));
  }));
  document.querySelectorAll("[data-delete-food]").forEach(btn => btn.addEventListener("click", () => {
    saveFoodHistory(getFoodHistory().filter(item => item.id !== btn.dataset.deleteFood));
    toast("Food-Log geloescht");
    render();
  }));
  document.querySelectorAll("[data-carbs]").forEach(btn => btn.addEventListener("click", () => {
    logFor().nutrition.carbs = btn.dataset.carbs;
    saveState();
    render();
  }));
}

function progressBind() {
  document.getElementById("stepsInput")?.addEventListener("change", e => { logFor().steps = Number(e.target.value) || 0; saveState(); render(); });
  document.getElementById("sleepInput")?.addEventListener("change", e => { logFor().sleep = Number(e.target.value) || 0; saveState(); render(); });
}

function coachBind() {
  document.querySelectorAll("[data-checkin]").forEach(input => input.addEventListener("input", () => {
    logFor().checkin[input.dataset.checkin] = Number(input.value);
    saveState();
    render();
  }));
}

function settingsBind() {
  document.querySelectorAll(".settings-days .day-chip").forEach(btn => btn.addEventListener("click", () => {
    btn.classList.toggle("active");
    const trainingDays = [...document.querySelectorAll(".settings-days .day-chip.active")].map(item => Number(item.dataset.day));
    if (!trainingDays.length) {
      btn.classList.add("active");
      toast("Mindestens ein Trainingstag bleibt aktiv");
      return;
    }
    saveUserProfile({ trainingDays });
    render();
  }));
  document.querySelectorAll("[data-profile]").forEach(input => input.addEventListener("change", () => {
    const key = input.dataset.profile;
    let value = input.value;
    if (["startWeight", "targetWeight", "sessionMinutes"].includes(key)) value = Number(value) || "";
    if (key === "gymAvailable") value = value === "true";
    saveUserProfile({ [key]: value });
    toast("Profil aktualisiert");
    render();
  }));
  document.getElementById("resetData")?.addEventListener("click", () => {
    if (!confirm("Alle lokalen Daten wirklich loeschen? Vorher wird automatisch ein Backup im Exportfeld erzeugt.")) return;
    const box = document.getElementById("backupBox");
    if (box) box.value = exportPayload();
    localStorage.removeItem(STORE_KEY);
    LEGACY_STORE_KEYS.forEach(key => localStorage.removeItem(atob(key)));
    state = loadState();
    toast("Daten geloescht");
    render();
  });
  document.getElementById("exportData")?.addEventListener("click", () => {
    createBackup("Manueller Export");
    saveState();
    const payload = exportPayload();
    const box = document.getElementById("backupBox");
    if (box) {
      box.value = payload;
      box.select();
    }
    downloadJson(payload);
    toast("JSON Export erstellt");
  });
  document.getElementById("importData")?.addEventListener("click", () => {
    const box = document.getElementById("backupBox");
    const raw = box?.value.trim();
    if (!raw) {
      toast("JSON zuerst ins Feld einfuegen");
      return;
    }
    try {
      const imported = JSON.parse(raw);
      const next = imported.state || imported;
      if (!next.logs || !Array.isArray(next.exerciseHistory || [])) throw new Error("ungueltige Struktur");
      if (!confirm("Import ersetzt alle lokalen Daten. Fortfahren?")) return;
      state = { ...loadState(), ...next };
      state.exerciseHistory ||= [];
      state.backups ||= [];
      if (!state.exerciseHistory.length) migrateExerciseHistory(state);
      createBackup("Import-Sicherung");
      saveState();
      toast("JSON Import erfolgreich");
      render();
    } catch {
      toast("Import fehlgeschlagen: JSON pruefen");
    }
  });
  const pwa = document.getElementById("pwaStatus");
  if (pwa) pwa.textContent = "serviceWorker" in navigator ? "Offline-Shell aktivierbar. Nach dem ersten Laden funktioniert die App ohne Internet." : "Dieser Browser meldet keine Service-Worker-Unterstuetzung.";
}

function createBackup(reason) {
  state.backups ||= [];
  state.backups.push({
    createdAt: new Date().toISOString(),
    reason,
    completedWorkouts: state.completedWorkouts.length,
    exerciseHistoryRows: (state.exerciseHistory || []).length
  });
  state.backups = state.backups.slice(-20);
}

function exportPayload() {
  return JSON.stringify({
    exportedAt: new Date().toISOString(),
    app: "Masters Cut",
    state
  }, null, 2);
}

function downloadJson(payload) {
  const blob = new Blob([payload], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `masters-cut-backup-${iso()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function saveProgress() {
  const entry = progressForToday();
  entry.weight = val("weightInput");
  entry.waist = val("waistInput");
  entry.bodyFat = val("bodyFatInput");
  entry.muscle = val("muscleInput");
  if (entry.weight) upsertWeightEntry(iso(), entry.weight, "Messung");
  saveState();
  toast("Messung gespeichert");
  render();
}

function upsertWeightEntry(date, weight, note) {
  const history = getWeightHistory();
  const existing = history.find(item => item.date === date);
  if (existing) {
    existing.weight = Number(weight);
    existing.note = note || existing.note;
  } else {
    history.push({ date, weight: Number(weight), note: note || "", createdAt: new Date().toISOString() });
  }
  saveWeightHistory(history.sort((a, b) => a.date.localeCompare(b.date)));
}

function val(id) {
  const el = document.getElementById(id);
  return el ? Number(el.value) || "" : "";
}

function findFood(value) {
  const normalized = slug(value);
  return Object.entries(foodDatabase).find(([id, item]) => id === normalized || slug(item.name) === normalized);
}

function portionGrams(foodItem, type, gramsValue) {
  if (type === "grams" && Number(gramsValue)) return Number(gramsValue);
  const base = foodItem?.defaultPortion || Number(gramsValue) || 100;
  if (type === "small") return Math.round(base * 0.65);
  if (type === "large") return Math.round(base * 1.5);
  return Number(gramsValue) || base;
}

function estimateFood(foodItem, grams) {
  const factor = grams / 100;
  return {
    calories: (foodItem.kcal || 0) * factor,
    protein: (foodItem.protein || 0) * factor,
    carbs: (foodItem.carbs || 0) * factor,
    fat: (foodItem.fat || 0) * factor
  };
}

function addFoodFromForm() {
  const name = document.getElementById("foodName")?.value.trim();
  if (!name) {
    toast("Lebensmittel eingeben");
    return;
  }
  const found = findFood(name);
  const amountType = document.getElementById("foodAmountType")?.value || "default";
  const manualProtein = Number(document.getElementById("foodManualProtein")?.value) || 0;
  const manualCalories = Number(document.getElementById("foodManualCalories")?.value) || 0;
  let foodEntry;
  if (found) {
    const [foodId, item] = found;
    const grams = portionGrams(item, amountType, document.getElementById("foodGrams")?.value);
    const estimate = estimateFood(item, grams);
    foodEntry = { foodId, name: item.name, grams, estimated: true, ...estimate };
  } else {
    foodEntry = {
      foodId: "",
      name,
      grams: Number(document.getElementById("foodGrams")?.value) || "",
      estimated: false,
      protein: manualProtein,
      calories: manualCalories,
      carbs: 0,
      fat: 0
    };
  }
  addFoodLog({
    mealName: name,
    foods: [foodEntry],
    time: document.getElementById("foodTime")?.value || "",
    note: document.getElementById("foodNote")?.value || "",
    waterLiters: foodEntry.foodId === "wasser" ? (foodEntry.grams || 0) / 1000 : 0
  });
}

function addQuickFood(index) {
  const quick = quickFoods[index];
  if (!quick) return;
  const foods = quick.foods.map(item => {
    if (item.freeText) return { name: item.freeText, grams: "", estimated: item.estimated, protein: item.protein, calories: item.calories, carbs: item.carbs, fat: item.fat };
    const data = foodDatabase[item.foodId];
    return { foodId: item.foodId, name: data.name, grams: item.grams, estimated: true, ...estimateFood(data, item.grams) };
  });
  addFoodLog({ mealName: quick.label, foods, waterLiters: quick.waterLiters || 0, note: "Quick Add" });
}

function addFoodLog(entry) {
  const totals = entry.foods.reduce((sum, item) => ({
    protein: sum.protein + (Number(item.protein) || 0),
    calories: sum.calories + (Number(item.calories) || 0),
    carbs: sum.carbs + (Number(item.carbs) || 0),
    fat: sum.fat + (Number(item.fat) || 0)
  }), { protein: 0, calories: 0, carbs: 0, fat: 0 });
  const next = {
    id: `${iso()}:${Date.now()}`,
    date: iso(),
    mealName: entry.mealName,
    foods: entry.foods,
    estimatedProtein: totals.protein,
    estimatedCalories: totals.calories,
    estimatedCarbs: totals.carbs,
    estimatedFat: totals.fat,
    waterLiters: Number(entry.waterLiters) || 0,
    time: entry.time || "",
    note: entry.note || "",
    createdAt: new Date().toISOString()
  };
  const history = getFoodHistory();
  history.push(next);
  saveFoodHistory(history);
  const log = logFor();
  const totalsForDay = foodTotalsForDate();
  log.nutrition.protein = Math.round(totalsForDay.protein);
  log.nutrition.water = Number(totalsForDay.water.toFixed(1));
  log.nutrition.carbs = carbStatus(totalsForDay.carbs);
  saveState();
  toast("Mahlzeit gespeichert");
  render();
}

function foodEntriesForDate(date = iso()) {
  return getFoodHistory().filter(item => item.date === date).sort((a, b) => (a.time || a.createdAt).localeCompare(b.time || b.createdAt));
}

function foodTotalsForDate(date = iso()) {
  return foodEntriesForDate(date).reduce((sum, item) => ({
    protein: sum.protein + (Number(item.estimatedProtein) || 0),
    calories: sum.calories + (Number(item.estimatedCalories) || 0),
    carbs: sum.carbs + (Number(item.estimatedCarbs) || 0),
    fat: sum.fat + (Number(item.estimatedFat) || 0),
    water: sum.water + (Number(item.waterLiters) || 0)
  }), { protein: 0, calories: 0, carbs: 0, fat: 0, water: 0 });
}

function carbStatus(carbs) {
  if (carbs <= 70) return "low";
  if (carbs <= 130) return "bewusst klein";
  return "zu hoch";
}

function renderFoodEntry(entry) {
  const unestimated = entry.foods.some(item => !item.estimated);
  return `
    <div class="meal-row food-entry">
      <div>
        <strong>${escapeHtml(entry.mealName)} ${unestimated ? "· nicht geschaetzt" : "· geschaetzt"}</strong>
        <p>${entry.foods.map(item => `${escapeHtml(item.name)}${item.grams ? ` ${item.grams}g` : ""}`).join(", ")}</p>
        <p>${Math.round(entry.estimatedProtein)}g Protein · ${Math.round(entry.estimatedCalories)} kcal · ${Math.round(entry.estimatedCarbs)}g Carbs · ${Math.round(entry.estimatedFat)}g Fett</p>
      </div>
      <button class="icon-button" data-delete-food="${entry.id}" aria-label="Food-Log loeschen">×</button>
    </div>
  `;
}

function progressForToday() {
  const key = iso();
  let entry = state.progress.find(p => p.date === key);
  if (!entry) {
    entry = { date: key, weight: "", waist: "", bodyFat: "", muscle: "" };
    state.progress.push(entry);
  }
  return entry;
}

function latestProgress() {
  return [...state.progress].filter(p => p.weight || p.waist).sort((a, b) => a.date.localeCompare(b.date)).at(-1) || {};
}

function weightSummary() {
  const profile = getUserProfile() || {};
  const history = getWeightHistory().filter(item => item.weight).sort((a, b) => a.date.localeCompare(b.date));
  const start = Number(profile.startWeight) || history[0]?.weight || "";
  const current = history.at(-1)?.weight || start || "";
  const target = Number(profile.targetWeight) || "";
  const diff = start && current ? roundWeight(current - start) : 0;
  const diffText = start && current ? `${diff > 0 ? "+" : ""}${diff} kg` : "-";
  return { start, current, target, diff, diffText };
}

function weightChart() {
  const data = getWeightHistory().filter(p => p.weight).sort((a, b) => a.date.localeCompare(b.date));
  if (data.length < 2) return `<div class="empty">Startgewicht ist gespeichert. Eine weitere Messung zeigt den Verlauf.</div>`;
  const values = data.map(p => Number(p.weight));
  const min = Math.min(...values);
  const max = Math.max(...values);
  const spread = max - min || 1;
  const points = values.map((v, i) => {
    const x = 14 + (i / Math.max(1, values.length - 1)) * 292;
    const y = 142 - ((v - min) / spread) * 112;
    return `${x},${y}`;
  }).join(" ");
  return `<svg class="chart" viewBox="0 0 320 160" role="img" aria-label="Gewichtsverlauf">
    <path d="M14 142H306" stroke="rgba(255,255,255,.12)"></path>
    <path d="M14 30H306" stroke="rgba(255,255,255,.06)"></path>
    <polyline points="${points}" fill="none" stroke="#cdff3c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></polyline>
    ${points.split(" ").map(p => `<circle cx="${p.split(",")[0]}" cy="${p.split(",")[1]}" r="4" fill="#cdff3c"></circle>`).join("")}
    <text x="14" y="20" fill="#929a9b" font-size="12">${max} kg</text>
    <text x="14" y="156" fill="#929a9b" font-size="12">${min} kg</text>
  </svg>`;
}

function updateExerciseStats(exerciseId) {
  syncExerciseHistory(exerciseId);
  const rows = logFor().sets[exerciseId] || [];
  rows.forEach(row => {
    const w = Number(row.weight);
    if (row.done && w) {
      state.lastWeights[exerciseId] = w;
      state.prs[exerciseId] = Math.max(state.prs[exerciseId] || 0, w);
    }
  });
}

function syncExerciseHistory(exerciseId, date = selectedDate) {
  const key = iso(date);
  const exercise = exerciseById(exerciseId);
  const log = logFor(date);
  const rows = log.sets[exerciseId] || [];
  state.exerciseHistory = (state.exerciseHistory || []).filter(item => !(item.date === key && item.exerciseId === exerciseId));
  rows.forEach((row, index) => {
    const hasData = row.done || row.weight || row.reps || row.rpe || log.notes[exerciseId];
    if (!hasData) return;
    const weight = Number(row.weight) || 0;
    const reps = parseRepNumber(row.reps);
    state.exerciseHistory.push({
      id: `${key}:${exerciseId}:${index + 1}`,
      date: key,
      exerciseId,
      exerciseName: exercise?.name || exerciseId,
      setNumber: index + 1,
      weight,
      reps,
      rawReps: row.reps || "",
      rpe: row.rpe || "",
      note: log.notes[exerciseId] || "",
      done: !!row.done,
      volume: row.done ? weight * reps : 0
    });
  });
}

function parseRepNumber(value) {
  const match = String(value || "").match(/\d+(\.\d+)?/);
  return match ? Number(match[0]) : 0;
}

function historyRecords(exerciseId, includeCurrent = false) {
  const current = iso();
  return (state.exerciseHistory || [])
    .filter(item => item.exerciseId === exerciseId && (includeCurrent || item.date < current))
    .sort((a, b) => a.date.localeCompare(b.date) || a.setNumber - b.setNumber);
}

function historyForExercise(exerciseId, includeCurrent = false) {
  const grouped = new Map();
  historyRecords(exerciseId, includeCurrent).forEach(item => {
    if (!grouped.has(item.date)) grouped.set(item.date, []);
    grouped.get(item.date).push(item);
  });
  return [...grouped.entries()]
    .map(([date, sets]) => ({ date, sets: sets.sort((a, b) => a.setNumber - b.setNumber), volume: sets.reduce((sum, set) => sum + set.volume, 0), maxWeight: Math.max(...sets.map(set => set.weight || 0)), maxRpe: sets.map(set => set.rpe).filter(Boolean).at(-1) || "" }))
    .sort((a, b) => b.date.localeCompare(a.date));
}

function lastSession(exerciseId) {
  return historyForExercise(exerciseId, false)[0] || historyForExercise(exerciseId, true)[0] || null;
}

function personalBest(exerciseId) {
  const done = historyRecords(exerciseId, true).filter(item => item.done && item.weight);
  if (!done.length) return { weight: 0, date: "", reps: 0 };
  return done.reduce((best, item) => {
    const bestScore = best.weight * (1 + best.reps / 30);
    const score = item.weight * (1 + item.reps / 30);
    return score > bestScore ? { weight: item.weight, date: item.date, reps: item.reps } : best;
  }, { weight: 0, date: "", reps: 0 });
}

function exerciseVolume(exerciseId, date) {
  return (state.exerciseHistory || [])
    .filter(item => item.exerciseId === exerciseId && item.date === date && item.done)
    .reduce((sum, item) => sum + item.volume, 0);
}

function totalVolumeForDate(date) {
  return (state.exerciseHistory || [])
    .filter(item => item.date === date && item.done)
    .reduce((sum, item) => sum + item.volume, 0);
}

function weeklyVolume(date = selectedDate) {
  const monday = new Date(date);
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  return Array.from({ length: 7 }, (_, index) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + index);
    return totalVolumeForDate(iso(d));
  }).reduce((sum, volume) => sum + volume, 0);
}

function formatLastSession(session) {
  if (!session) return "Noch keine Daten";
  const working = session.sets.filter(set => set.weight || set.reps || set.rawReps);
  const weight = working.find(set => set.weight)?.weight || 0;
  const reps = working.map(set => set.rawReps || set.reps || "-").join(" / ");
  const rpe = working.map(set => set.rpe).filter(Boolean).at(-1);
  return `${session.date}: ${weight ? `${weight} kg x ` : ""}${reps}${rpe ? ` · RPE ${rpe}` : ""}`;
}

function progressionSuggestion(exercise, session = lastSession(exercise.id)) {
  const r = readiness();
  if (r.score < 58) return "Recovery: Gewicht halten, 1 Satz weniger";
  if (!session) return "Startgewicht sauber finden";
  const upper = Number(String(exercise.reps).match(/(\d+)(?!.*\d)/)?.[1] || 0);
  const sets = session.sets.filter(set => set.done && set.weight);
  const weight = sets.find(set => set.weight)?.weight || 0;
  if (!sets.length || !upper) return "Gewicht halten und sauber loggen";
  const allTop = sets.length >= exercise.sets && sets.every(set => set.reps >= upper);
  const target = Array.from({ length: Math.min(exercise.sets, sets.length || exercise.sets) }, () => upper).join("/");
  if (allTop && r.score >= 82) return `${roundWeight(weight + 2.5)} kg testen`;
  if (allTop) return `${roundWeight(weight + 2.5)} kg moeglich, Technik entscheidet`;
  return `${weight} kg halten und ${target} schaffen`;
}

function roundWeight(value) {
  return Math.round(value * 2) / 2;
}

function renderHistorySession(session) {
  const reps = session.sets.map(set => set.rawReps || set.reps || "-").join(" / ");
  const weight = session.sets.find(set => set.weight)?.weight || 0;
  const pr = personalBest(session.sets[0].exerciseId);
  const isPr = pr.date === session.date && pr.weight === weight;
  return `
    <div class="history-item">
      <div><strong>${session.date}${isPr ? " · PR" : ""}</strong><p>${weight || "-"} kg x ${reps}${session.maxRpe ? ` · RPE ${session.maxRpe}` : ""}</p></div>
      <span>${Math.round(session.volume)} kg</span>
    </div>
  `;
}

function strengthChart(exerciseId) {
  const sessions = historyForExercise(exerciseId, true).reverse();
  if (sessions.length < 2) return `<div class="empty">Kraftverlauf erscheint nach zwei gespeicherten Sessions.</div>`;
  const values = sessions.map(item => item.maxWeight || 0);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const spread = max - min || 1;
  const points = values.map((v, i) => {
    const x = 14 + (i / Math.max(1, values.length - 1)) * 292;
    const y = 132 - ((v - min) / spread) * 102;
    return `${x},${y}`;
  }).join(" ");
  return `<svg class="chart small-chart" viewBox="0 0 320 150" role="img" aria-label="Kraftverlauf">
    <path d="M14 132H306" stroke="rgba(255,255,255,.12)"></path>
    <polyline points="${points}" fill="none" stroke="#cdff3c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></polyline>
    ${points.split(" ").map((p, i) => `<circle cx="${p.split(",")[0]}" cy="${p.split(",")[1]}" r="4" fill="${values[i] === max ? "#ff9d2e" : "#cdff3c"}"></circle>`).join("")}
    <text x="14" y="18" fill="#929a9b" font-size="12">${max} kg</text>
    <text x="14" y="146" fill="#929a9b" font-size="12">${min} kg</text>
  </svg>`;
}

function recommendation(exercise) {
  const rows = logFor().sets[exercise.id] || [];
  const weights = rows.map(r => Number(r.weight)).filter(Boolean);
  const reps = rows.map(r => String(r.reps || ""));
  const upper = Number(String(exercise.reps).match(/(\d+)(?!.*\d)/)?.[1] || 0);
  if (weights.length && upper && reps.length >= exercise.sets && reps.every(r => Number(r) >= upper)) return "+2.5 kg";
  if (readiness().score < 58) return "Volumen -20%";
  return "halten";
}

function progressionHint(r) {
  if (r.score < 58) return "Readiness niedrig: 1 Satz pro Hauptuebung streichen oder RPE deckeln. Heute gewinnen heisst morgen wieder angreifen koennen.";
  if (r.score >= 82) return "Readiness stark: normale Einheit, Progression nur bei sauberer Technik. Optionaler Finisher ist frei, nicht Pflicht.";
  return "Normale Einheit. Wenn alle Saetze am oberen Rep-Ende sitzen, naechstes Mal +2.5 kg vorschlagen.";
}

function countDoneSets(log, plan) {
  if (!plan) return 0;
  return plan.exercises.reduce((sum, e) => sum + (log.sets[e.id] || []).filter(s => s.done).length, 0);
}

function trainingProgress(plan, log) {
  const total = plan.exercises.reduce((sum, e) => sum + e.sets, 0);
  return total ? Math.round((countDoneSets(log, plan) / total) * 100) : 0;
}

function fastingStatus() {
  const now = new Date();
  const hour = now.getHours() + now.getMinutes() / 60;
  if (hour >= 12 && hour < 20) return { label: "Essen", active: true };
  return { label: "Fasten", active: false };
}

function dailyCoachText(r, plan, program = getProgramState()) {
  if (program.todayStatus === "Not Started") return `Programm startet in ${program.startsIn || 0} Tagen. Heute: Profil pruefen, Food-Basics vorbereiten, ersten Walk locker halten.`;
  if (program.todayStatus === "Completed") return completionSummary();
  const base = plan ? `${plan.name} ist der Auftrag: ${plan.focus}.` : `${program.todayStatus}: Recovery-Kapital aufbauen.`;
  if (r.score >= 82) return `${base} Du bist bereit. Hart arbeiten, aber nicht chaotisch: volle Range, saubere Reps, Bauchspannung bei jedem schweren Satz.`;
  if (r.score >= 58) return `${base} Solider Arbeitstag. Keine Show, nur Ausfuehrung. Triff Protein, halte Carbs klein und beende die Session innerhalb von 60 Minuten.`;
  return `${base} Heute clever kuerzen. Fettverlust kommt von Konstanz, nicht davon, Recovery zu ignorieren. Technik, Schritte, Schlaf.`;
}

function supplementDone(log) {
  return Object.values(log.supplements || {}).filter(Boolean).length;
}

function mealDone(log) {
  return Object.values(log.meals || {}).filter(Boolean).length;
}

function refeedHint() {
  const completed = [...state.completedWorkouts].sort();
  const lastHigh = Object.entries(state.logs).filter(([, l]) => l.nutrition?.carbs === "high").map(([d]) => d).sort().at(-1);
  const from = lastHigh ? new Date(lastHigh) : dateFromIso(getUserProfile()?.startDate || iso());
  const days = dayDiff(selectedDate, from);
  const ready = days >= 7 && completed.length >= 4;
  return {
    ready,
    text: ready
      ? "Refeed-Meal ist okay: geplant, proteinreich, keine Eskalation. Das ist kein Cheat Day."
      : `Noch kein Refeed noetig. Low-Carb weiter sauber halten, kleine bewusste Carb-Portionen bleiben erlaubt.`
  };
}

function lineChart(key) {
  const data = state.progress.filter(p => p[key]).sort((a, b) => a.date.localeCompare(b.date));
  if (data.length < 2) return `<div class="empty">Mindestens zwei Messungen speichern, dann erscheint hier der Trend.</div>`;
  const values = data.map(p => Number(p[key]));
  const min = Math.min(...values);
  const max = Math.max(...values);
  const spread = max - min || 1;
  const points = values.map((v, i) => {
    const x = 14 + (i / Math.max(1, values.length - 1)) * 292;
    const y = 142 - ((v - min) / spread) * 112;
    return `${x},${y}`;
  }).join(" ");
  return `<svg class="chart" viewBox="0 0 320 160" role="img" aria-label="${key} Verlauf">
    <path d="M14 142H306" stroke="rgba(255,255,255,.12)"></path>
    <path d="M14 30H306" stroke="rgba(255,255,255,.06)"></path>
    <polyline points="${points}" fill="none" stroke="#cdff3c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></polyline>
    ${points.split(" ").map(p => `<circle cx="${p.split(",")[0]}" cy="${p.split(",")[1]}" r="4" fill="#cdff3c"></circle>`).join("")}
    <text x="14" y="20" fill="#929a9b" font-size="12">${max}</text>
    <text x="14" y="156" fill="#929a9b" font-size="12">${min}</text>
  </svg>`;
}

function heatmap() {
  const days = [];
  const start = dateFromIso(getUserProfile()?.startDate || iso());
  const end = new Date(start);
  end.setDate(start.getDate() + PROGRAM_LENGTH_DAYS - 1);
  for (let d = new Date(start); d <= end; d = new Date(d.getTime() + DAY_MS)) {
    const key = iso(d);
    days.push(`<div class="heat-day ${state.completedWorkouts.includes(key) ? "done" : ""}" title="${key}"></div>`);
  }
  return days.join("");
}

function streak() {
  let count = 0;
  const start = dateFromIso(getUserProfile()?.startDate || iso());
  for (let d = new Date(selectedDate); d >= start; d = new Date(d.getTime() - DAY_MS)) {
    const key = iso(d);
    if (state.completedWorkouts.includes(key)) count++;
    else if (isTrainingDay(d)) break;
  }
  return count;
}

function startWorkoutTimer() {
  if (workoutTimer) return;
  workoutTimer = setInterval(() => {
    workoutSeconds = Math.max(0, workoutSeconds - 1);
    updateWorkoutTimer();
    if (!workoutSeconds) pauseWorkoutTimer();
  }, 1000);
}

function pauseWorkoutTimer() {
  clearInterval(workoutTimer);
  workoutTimer = null;
}

function updateWorkoutTimer() {
  const el = document.getElementById("workoutTimer");
  if (el) el.textContent = time(workoutSeconds);
}

function startRest(seconds) {
  restSeconds = seconds;
  clearInterval(restTimer);
  updateRest();
  restTimer = setInterval(() => {
    restSeconds = Math.max(0, restSeconds - 1);
    updateRest();
    if (!restSeconds) {
      clearInterval(restTimer);
      toast("Pause vorbei");
    }
  }, 1000);
}

function updateRest() {
  const el = document.getElementById("restLabel");
  if (el) el.textContent = restSeconds ? time(restSeconds) : "Bereit";
}

function time(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, "0");
  const s = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 1800);
}

document.querySelectorAll(".bottom-nav button").forEach(btn => btn.addEventListener("click", () => {
  activeTab = btn.dataset.tab;
  render();
}));

document.getElementById("prevDayBtn").addEventListener("click", () => {
  selectedDate = clampDate(new Date(selectedDate.getTime() - DAY_MS));
  render();
});

document.getElementById("nextDayBtn").addEventListener("click", () => {
  selectedDate = clampDate(new Date(selectedDate.getTime() + DAY_MS));
  render();
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}

if (state.userProfile) {
  ensureStartWeightEntry();
  refreshProgramState();
  saveState();
}

render();
