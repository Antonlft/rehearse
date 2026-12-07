(() => {
const STORE_KEY = "rehearse.v3";
const GEN_SHARE = 0.25;
const CATEGORIES = [
  { id: "acc", group: "core", name: "Accounting & statements", desc: "The three statements, working capital and key International Financial Reporting Standards (IFRS) rules" },
  { id: "val", group: "core", name: "Valuation", desc: "Multiples, the bridge from enterprise value (EV) to equity value, discounted cash flow (DCF) and terminal value" },
  { id: "cf", group: "core", name: "Corporate finance", desc: "Cost of capital, capital structure and payout policy" },
  { id: "mna", group: "deals", name: "M&A process & documents", desc: "Mergers and acquisitions (M&A): auctions, letters of intent (LOIs), share purchase agreements (SPAs), deal protection, accretion/dilution" },
  { id: "lbo", group: "deals", name: "LBO & private equity", desc: "Leveraged buyouts (LBOs): returns, leverage, fund economics and exits" },
  { id: "rx", group: "deals", name: "Restructuring", desc: "Priority of claims, Chapter 11, schemes and liability management" },
  { id: "memo", group: "deals", name: "Information & investment memos", desc: "The sell-side information memorandum (IM) and the fund's investment committee (IC) memo: what goes in each, how to build it and how to make it convincing" },
  { id: "terms", group: "deals", name: "Deal terms & protections", desc: "Share purchase agreement (SPA) protections, from signing to completion, the management package and the shareholders' agreement" },
  { id: "credit", group: "mkt", name: "Credit & debt", desc: "Covenants, ratings, bonds and seniority" },
  { id: "cm", group: "mkt", name: "ECM & DCM", desc: "Equity and debt capital markets (ECM, DCM): initial public offerings (IPOs), rights issues, block trades, convertibles and bond issuance" },
  { id: "fig", group: "mkt", name: "Financial institutions (FIG)", desc: "Financial institutions group (FIG): banks, insurers and asset managers, their capital, margins and valuation" },
  { id: "econ", group: "mkt", name: "Economics & markets", desc: "Rates, inflation, foreign exchange (FX) and the macro cycle" },
  { id: "maths", group: "puzzles", name: "Quick maths", desc: "Compound annual growth rate (CAGR), discounting, perpetuities, breakevens and basis points" },
  { id: "bt", group: "puzzles", name: "Brain teasers", desc: "Probability, logic puzzles and mental arithmetic" },
  { id: "hk", group: "hl", name: "Hotel economics & KPIs", desc: "Key performance indicators (KPIs): occupancy, average daily rate (ADR), revenue per available room (RevPAR), gross operating profit (GOP) and earnings before interest, tax, depreciation and amortisation (EBITDA)" },
  { id: "hom", group: "hl", name: "Hotel operating models", desc: "Lease vs management vs franchise, operating and property company (OpCo/PropCo) splits, and fee structures" },
  { id: "rev", group: "hl", name: "Real estate valuation", desc: "Yields, price per key and bed, net operating income (NOI), discounted cash flow (DCF) and exit yields, and real estate investment trusts (REITs)" },
  { id: "liv", group: "hl", name: "Living sectors: PBSA, BTR, co-living", desc: "Purpose-built student accommodation (PBSA), build-to-rent (BTR) and co-living: how each works, its income and its valuation" },
  { id: "pf", group: "hl", name: "Property finance & rates", desc: "Loan-to-value (LTV), interest cover (ICR) and debt service cover (DSCR) ratios, debt yield, swaps, benchmark rates and leverage" },
  { id: "hds", group: "hl", name: "Hospitality & living deal structuring", desc: "Sale process, asset vs share deals, leasebacks, joint ventures (JVs), forward funding" }
];
// Groups, in the order shown. family sets the colour (finance navy, hospitality teal) and the label of a mixed selection.
const GROUPS = [
  { id: "core", family: "fin", name: "Accounting & valuation" },
  { id: "deals", family: "fin", name: "Deals: M&A, LBOs & restructuring" },
  { id: "mkt", family: "fin", name: "Debt, capital markets & banks" },
  { id: "puzzles", family: "fin", name: "Maths & brain teasers" },
  { id: "hl", family: "hl", name: "Hospitality & living" }
];
const groupById = id => GROUPS.find(g => g.id === id);
const LEVELS = { 1: "Basic", 2: "Intermediate", 3: "Advanced" };
const catById = id => CATEGORIES.find(c => c.id === id);
const groupLabel = ids => {
  const gs = [...new Set(ids.map(id => catById(id).group))].map(groupById), fams = new Set(gs.map(g => g.family));
  return gs.length === 1 ? gs[0].name : fams.size === 1 && fams.has("fin") ? "Finance & accounting" : fams.size === 1 ? gs[0].name : "Finance, real estate & hospitality";
};
const RETRY = "retry";
// "Due for review": a round of only the written questions (new formats included, when on) due for review, most overdue first, kept
// apart from the main test (its own attempts / history / totals entry, like "retry"). Unlike retry it counts toward
// category accuracy and the weak-spots report: these are fresh reviews, not a re-ask of a fixed list of misses.
const DUE = "due", DUE_MAX = 20;
// "Interview plan": today's session for one interview (startPlan), its own attempts / history / totals entry. Its answers
// count like any fresh round.
const PLAN = "plan";
const modeInfo = mode => mode === "mixed" ? { title: "Full test", sub: "Finance & accounting", n: 20 }
  : mode === RETRY ? { title: "Mistakes practice", sub: "Questions you got wrong or skipped", n: 0 }
  : mode === DUE ? { title: "Due for review", sub: "Questions due for review", n: DUE_MAX }
  : mode === PLAN ? { title: "Interview plan", sub: "Today's session", n: 0 }
  : { title: catById(mode).name, sub: "Topic practice", n: 10 };

const store = {
  load() { try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { return {}; } },
  // Returns false if the browser refused to save (e.g. storage full), so persist() can warn once.
  save(d) { try { localStorage.setItem(STORE_KEY, JSON.stringify(d)); return true; } catch { return false; } }
};
const db = store.load();
db.attempts ||= {}; db.history ||= {}; db.totals ||= {}; db.seen ||= {}; db.catStats ||= {}; db.excluded ||= [];
db.qStats ||= {}; // written question id -> { n: times answered, wrong: times wrong or skipped, last: "ok" | "wrong" }
// Permanent answer log: one entry per answered question in every submitted round. Only ever appended to, never edited or trimmed.
// Answer entry: { qid (null for calculation questions), cat, ok, at (submit time), usedMs (time on screen), answeredAt (last answer click),
//   mode, i (position in the round), timePressure, trap (mistake type, wrong tagged answers only) }. Older entries lack the last three.
// Note entry: { kind: "cause", cause, ref, i, at } — added after submit (e.g. "I read it wrong"); the latest note for (ref, i) wins.
db.log ||= [];
// Schema version: documentation and safety only. Fields are only ever added, so the number only ever goes up.
//   1: everything live before the answer log (attempts, history, totals, seen, catStats, excluded, qStats)
//   2: added db.log; rounds in progress also gain spentMs[] and answeredAt[]
//   3: added db.lastBackupAt and db.backupNudgeDismissedAt (backup download and reminder)
//   4: answer entries in db.log gain i, timePressure and (for tagged wrong options) trap;
//      db.log can also hold notes { kind: "cause", cause: "misread" | null, ref: <round's submit time>, i, at }
//   5: added db.schedule, db.srsEnabled and db.srsExcluded (spaced repetition)
db.lastBackupAt ||= null;           // when a backup was last downloaded
db.backupNudgeDismissedAt ||= null; // when the home-page backup reminder was last dismissed

/* Spaced repetition: when each written question is next due.
   Wrong answer: due tomorrow, interval reset to 1 day. Right answer: interval doubles (first time: 2 days), up to 60 days.
   A right answer rated for confidence counts for less when you weren't sure: "Guess" comes back tomorrow like a miss
   (a lucky guess isn't learning), "Think so" keeps the current interval instead of doubling it (first time: 1 day).
   "Sure", or no rating, doubles as above.
   A right answer given before the question is due doesn't double the interval, so practising the same question
   several times in a day can't push it weeks away. "Due" means from local midnight of that day.
   The schedule is always kept up to date; switching spaced repetition off only stops draw() from using it.
   Calculation questions (new numbers each time) are scheduled too, by their generator's permanent key, as
   "gen:<key>" (e.g. "gen:val-c2"); a calculation's multiple-choice and typed versions share one entry. */
const SRS_MAX_DAYS = 60;
const startOfDay = (ts, plusDays = 0) => { const d = new Date(ts); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + plusDays); return d.getTime(); };
function scheduleAnswer(s, qid, ok, at, conf) {
  const cur = s[qid];
  if (!ok) s[qid] = { dueAt: startOfDay(at, 1), intervalDays: 1, lastOk: false };
  else if (conf === "guess") s[qid] = { dueAt: startOfDay(at, 1), intervalDays: 1, lastOk: true };
  else if (conf === "think" && (!cur || at >= cur.dueAt)) { const n = cur ? Math.max(1, cur.intervalDays) : 1; s[qid] = { dueAt: startOfDay(at, n), intervalDays: n, lastOk: true }; }
  else if (!cur) s[qid] = { dueAt: startOfDay(at, 2), intervalDays: 2, lastOk: true };
  else if (at < cur.dueAt) cur.lastOk = true; // right, but not due yet: keep the schedule
  else { const n = Math.min(SRS_MAX_DAYS, cur.intervalDays * 2); s[qid] = { dueAt: startOfDay(at, n), intervalDays: n, lastOk: true }; }
}
// What an item or a log entry is scheduled by: a written question's id, or "gen:" + a calculation's key. Null for
// case studies and for calculation answers logged before keys existed (schema 21), which can't be scheduled.
const schedKey = x => x.id || x.qid || (x.gkey ? "gen:" + x.gkey : null);
// Rebuild the whole schedule by replaying the answer log in order.
function buildSchedule(log) {
  const s = {};
  for (const e of log) if (!e.kind && schedKey(e)) scheduleAnswer(s, schedKey(e), e.ok, e.at, e.confidence);
  return s;
}
db.schedule ||= buildSchedule(db.log); // question id -> { dueAt, intervalDays, lastOk }
// ??= rather than ||=: "off" is stored as false, and ||= would switch it back on at every page load.
db.srsEnabled ??= true;
db.srsExcluded ||= []; // category ids where spaced repetition is off
const srsOn = cat => db.srsEnabled && !db.srsExcluded.includes(cat);
//   6: added db.roundModes; rounds in progress, results and answer log entries from Learning rounds carry learning: true
// Timed test (default, the original behaviour) or Learning (no time limit, answer shown after each question).
// Remembered separately for the main test and for one-category practice. Mistakes practice is always timed.
db.roundModes ||= {};
db.roundModes.test ||= "timed";
db.roundModes.practice ||= "timed";
const LEARNING_MS = 100 * 365 * 864e5; // Learning rounds keep a deadline, just 100 years away (Infinity can't be saved as JSON)
const learningFor = mode => mode === RETRY || mode === DUE ? false : db.roundModes[mode === "mixed" ? "test" : "practice"] === "learning";
//   7: added db.calcPrefs; rounds in progress, results and answer log entries carry calc: true when the calculator was allowed
// Is the calculator allowed? Default: off in the timed main test (like a real interview), on everywhere else.
// Overrides are remembered per entry point and mode, e.g. { "test-timed": true }; only overrides are stored.
db.calcPrefs ||= {};
const calcKey = (entry, learning) => `${entry}-${learning ? "learning" : "timed"}`;
const calcPref = (entry, learning) => db.calcPrefs[calcKey(entry, learning)] ?? (calcKey(entry, learning) !== "test-timed");
const calcFor = mode => mode === RETRY || mode === DUE ? calcPref("practice", false) : calcPref(mode === "mixed" ? "test" : "practice", learningFor(mode));
//   8: added db.newFormats; typed-answer questions keep their typed text in attempts' answers[] and a checked[] list in
//      Learning mode; their answer log entries gain given (the number read) and cause ("calculation-slip" | "concept-gap")
// New question formats (typed answers; ordering later) are opt-in, so rounds stay exactly as before unless switched on.
db.newFormats ??= false; // ??= like srsEnabled: "off" is stored as false
const NUMERIC_SHARE = 0.5; // with new formats on, half the calculation slots in categories that have them are typed
//   9: ordering questions: a round's answers[] can hold an ordering (step numbers in the order chosen), and
//      their answer log entries have type: "order" and given (that ordering). No new top-level fields.
//  10: classification grids: a round's answers[] can hold one column number (or null) per grid row; their answer
//      log entries have type: "grid", given (those picks) and rowsRight. No new top-level fields.
//  11: walk-through cards (self-graded): a round's answers[] can hold "got" | "partly" | "missed", a round in progress
//      can have walkShown[] (cards whose model answer was revealed), and their answer log entries have type: "walk" and
//      given (the self-grade). Only "got" counts as correct. No new top-level fields.
//  12: added db.sprints: the last 50 mental maths sprints, each { at, ok, n, answered, ms, kinds: { kind: { n, ok } } }.
//      Sprints are separate from rounds: they don't touch the answer log, spaced repetition or category accuracy.
db.sprints ||= [];
//  13: added db.formatsOnly (default false, ??=): with newFormats on, rounds use only the new formats.
//      Question style on the home page: Classic = newFormats off; Mixed = on; New formats only = on + formatsOnly.
db.formatsOnly ??= false;
//  14: multi-step case studies (new formats only): a round's answers[] can hold a list of typed answers, one per step
//      (null for steps not answered), a round in progress can have caseDone[] (how many steps of each case have been
//      checked), and their answer log entries have type: "case", given (each step's reading, or null) and stepsRight,
//      plus cause / trap from the first wrong step. A case counts as correct only if every step is. No new top-level fields.
//  15: confidence ratings. Added db.askConfidence (default true, ??=): ask "Sure / Think so / Guess" before showing an
//      answer. A round in progress can have askConf (the setting when it started) and conf[] (each question's rating);
//      a finished round in history can have conf[]; answer log entries can have confidence: "sure" | "think" | "guess".
//      Only multiple choice, typed answers, ordering and grids are rated (not walk-throughs or case studies).
db.askConfidence ??= true;
//  16: answer + reason questions (new formats only): a round's answers[] can hold [answer picked, reason picked] (each a
//      position as shown, or null), and their answer log entries have type: "reason", given (those two picks) and, when
//      the answer was right but the reason wrong, cause: "wrong-reason". Only both right counts; they're rated for
//      confidence like multiple choice. No new top-level fields.
//  17: spot-the-error questions (new formats only): a round's answers[] can hold [line picked, fix picked] (the line by
//      its number from 0, the fix by its position as shown, or null), and their answer log entries have type: "spot",
//      given (those two picks) and, when the line was right but the fix wrong, cause: "wrong-fix". Only both right
//      counts; rated for confidence like answer + reason. No new top-level fields.
//  18: a timed round left part-way (Save & exit, another screen, the page closed or hidden) is paused: it gains
//      pausedAt (when it was left), and on coming back its deadline and start move on by the time away, then pausedAt
//      is removed. Rounds saved before this have no pausedAt and keep their deadline. No new top-level fields.
//  19: added db.lessonRead: { category: { "section title": when it was first opened } }, for the read ticks on lesson
//      sections and the "3 of 6 read" count on lesson cards. Only lessons shown as sections (two or more) use it.
//      Keyed by the section's title (without any "1." numbering), so renaming a section drops its tick.
db.lessonRead ||= {};
//  20: Learning mode asks missed questions again at the end of the round. A Learning round in progress can hold extra
//      items after the original ones, each with againOf (the original's position) and again (try number, 2 or 3),
//      and its per-question arrays grow to match. On submit they're removed again, so finished rounds, the answer log
//      and stats hold first tries only; a finished Learning round can have laterRight (how many missed questions were
//      then answered right on a later try). No new top-level fields.
//  21: calculation questions join spaced repetition. Generated items in rounds (in progress and finished) can carry
//      gkey, their generator's permanent key; their answer log entries carry gkey too, and db.schedule gains entries
//      keyed "gen:<key>". Calculation answers logged before this have no gkey and stay unscheduled. No new top-level fields.
//  22: added db.formulaSchedule: the formula recall drill's spaced repetition, { "<category>|<formula name>": { dueAt,
//      intervalDays, lastOk } }, updated by the same rule as db.schedule (Not yet = wrong, Got it = right, no confidence).
//      Keyed by the formula's name (its title, else its section's), so renaming one starts it afresh.
db.formulaSchedule ||= {};
//  23: added db.interviews: [{ id, firm, role, stage, format, date ("YYYY-MM-DD"), time ("HH:MM" or ""), minutes (time per
//      day), focus: { category: 1 (useful) | 2 (key) }, notes, link, outcome, createdAt, updatedAt, today?: { day
//      ("YYYY-MM-DD"), done: { questions?, formulas?, read? } } }]. Today's session is a round of mode "plan" (its own
//      attempts / history / totals entry); its round in progress and results carry ivId. Interviews only read the shared
//      progress, and plan rounds update it like any other round.
db.interviews ||= [];
//  24: added db.paperLbos: the last 30 paper LBOs (the timed trainer), each { at, v (the case's id, e.g. "classic"), ms (time
//      taken), right (steps right), n (steps) }. Like sprints, they don't touch the answer log, spaced repetition or
//      accuracy. An interview's today.done can also hold paper (a paper LBO finished from its plan).
db.paperLbos ||= [];
//  25: out-loud answers. Added db.outLoudLog: the last 300 self-checks, each { pid (the prompt's id), at, got (key points
//      covered), n (key points), ms (time taken), rec (recorded or not), iv? (the interview whose plan it was done from) },
//      and db.outLoudSchedule: their spaced repetition, { "<prompt id>": { dueAt, intervalDays, lastOk } }, by the same
//      rule as db.schedule (right = at least 80% of the key points). Recordings aren't in here: they're kept in IndexedDB
//      ("rehearse-audio"). An interview's today.done can also hold vocal.
db.outLoudLog ||= [];
db.outLoudSchedule ||= {};
//  26: added db.outLoudNotes: your own answer to an out-loud prompt, { "<prompt id>": text } (up to 2,000 characters),
//      shown after you answer, next to the key points; db.outLoudTranscript: true once you turn on "Write down what I
//      say" (the browser's speech-to-text). Out-loud log entries answered with it on can also hold words (word count),
//      wpm (words a minute, when long enough to tell) and fill (filler phrases heard).
db.outLoudNotes ||= {};
db.outLoudTranscript = db.outLoudTranscript === true;
//  27: added db.dailyGoal: the daily goal (0 = off, or 10, 20 or 40 a day), 20 to start. What counts towards it is worked
//      out from what's already saved (see goalDays), so nothing else is stored.
db.dailyGoal = [0, 10, 20, 40].includes(db.dailyGoal) ? db.dailyGoal : 20;
const SCHEMA_VERSION = 27;
db.schemaVersion = Math.max(db.schemaVersion || 1, SCHEMA_VERSION);
let saveWarned = false;
const persist = () => {
  if (store.save(db) || saveWarned) return;
  saveWarned = true; // warn once per visit; saving keeps being attempted as normal
  setTimeout(() => confirmModal("Your progress couldn't be saved",
    "This browser refused to save your latest progress, usually because its storage is full. Download a backup now so you don't lose anything.",
    "Download backup", exportBackup, "Close"), 0);
};

const app = document.getElementById("app");
const meta = document.getElementById("topMeta");
const modalRoot = document.getElementById("modalRoot");
let tick = null;
// "?page=formulas" opens the formula sheet straight away (a direct link; the deploy also prints the PDF from it).
// The address is then tidied back to the plain site, so a refresh later doesn't jump back to the sheet.
let view = { name: "home" };
try {
  if (new URLSearchParams(location.search).get("page") === "formulas") {
    view = { name: "formulas" };
    history.replaceState(null, "", location.pathname);
  }
} catch {}
let reviewFilter = "all";
let catsOpen = false; // results page: the folded "By topic" list, kept open across filter clicks

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
/* Glossary terms (site/js/glossary.js) in lessons and explanations are marked so pointing at or tapping them shows
   their full name and definition. Only the first use is marked: per explanation, or per lesson page while a lesson
   renders (glOnce). Question text and options use esc(), never rich(), so a definition can't give an answer away. */
const GL = window.Glossary || [];
const GL_RAW = new Map(GL.map(g => [g.term, g]));
const GL_ESC = new Map(GL.map(g => [esc(g.term), g]));
const GL_RE = GL.length ? new RegExp(`(?<![A-Za-z0-9&;-])(${[...GL_ESC.keys()].sort((a, b) => b.length - a.length).map(t => t.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")).join("|")})(s?)(?![A-Za-z0-9])`, "g") : null;
let glOnce = null;
const glossify = h => {
  if (!GL_RE) return h;
  const seen = glOnce || new Set();
  return h.replace(GL_RE, (m, t, s) => {
    if (seen.has(t)) return m;
    seen.add(t);
    return `<span class="gl" tabindex="0" data-gl="${t}">${t}${s}</span>`;
  });
};
// Escaped text with powers shown as superscripts: "2.73^(1/5)" → 2.73<sup>1/5</sup>, "1.08^5" → 1.08<sup>5</sup>.
// Content keeps plain "^" text; only the display changes. Used for explanations and lessons.
// In formulas, {{a // b}} is shown as a stacked fraction (a over b).
const mathify = h => h
  .replace(/\{\{(.+?)\s\/\/\s(.+?)\}\}/g, '<span class="frac"><span class="frac-n">$1</span><span class="frac-d">$2</span></span>')
  .replace(/\((<span class="frac">.*?<\/span><\/span>)\)/g, '<span class="big-paren">(</span>$1<span class="big-paren">)</span>') // brackets as tall as the fraction
  .replace(/\^\(([^()]+)\)/g, "<sup>$1</sup>").replace(/\^(\d+(?:\.\d+)?|[A-Za-z]\w*)/g, "<sup>$1</sup>");
const rich = s => mathify(glossify(esc(s)));
const fmt = ms => { const t = Math.max(0, Math.ceil(ms / 1000)); return String(Math.floor(t / 60)).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0"); };
const shuffle = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const written = cat => Bank.written[cat] || [];
const gens = cat => Bank.gens[cat] || [];
const totalWritten = () => CATEGORIES.reduce((s, c) => s + written(c.id).length, 0);
const selectedCats = () => {
  const ids = CATEGORIES.map(c => c.id).filter(id => !db.excluded.includes(id));
  return ids.length ? ids : CATEGORIES.map(c => c.id);
};
const selectionLabel = ids => ids.length === CATEGORIES.length ? "all topics" : `${ids.length} of ${CATEGORIES.length} topics`;
// New-format written questions (e.g. ordering) join a category's pool only when new formats are on.
const formatQs = cat => db.newFormats ? (Bank.formats[cat] || []) : [];
// Questions spaced repetition can bring back in a category (the same written pool draw() uses): the classic ones, plus the
// new-format ones (answer + reason, spot the error, ordering, grids, walk-through cards) when new formats are on
// (question style Mixed or New formats only).
const reviewPool = cat => [...written(cat), ...formatQs(cat)];
const isDue = (q, now = Date.now()) => !!db.schedule[q.id] && db.schedule[q.id].dueAt <= now;
// Calculations by key: when one is due (Infinity if never answered since keys existed), its typed twin, and those due now.
const genDueAt = fn => fn.key && db.schedule["gen:" + fn.key] ? db.schedule["gen:" + fn.key].dueAt : Infinity;
const typedTwin = (cat, fn) => (Bank.numeric[cat] || []).find(t => t.key === fn.key) || null;
const dueGens = (cat, now = Date.now()) => gens(cat).filter(fn => genDueAt(fn) <= now);
// Walk-through cards only ever replace a question (at most one per 10 in a round), so they never add to capacity.
const capacity = cat => gens(cat).length ? Infinity : written(cat).length + formatQs(cat).filter(q => q.type !== "walk").length;
const WALK_EVERY = 10; // at most one walk-through card per this many questions in a round
const CASE_EVERY = 10; // at most one case study per this many questions in a round
const CASE_SHARE = 0.5; // with new formats on, chance that a calculation slot in a category with cases becomes a case
const casesOf = cat => Bank.cases[cat] || [];
// False for a category that so far has only its lesson: no question of any kind to practise yet.
const hasQuestions = cat => !!(written(cat).length || gens(cat).length || (Bank.formats[cat] || []).length || (Bank.numeric[cat] || []).length || casesOf(cat).length);
const onlyNew = () => db.newFormats && db.formatsOnly; // "New formats only" question style
const styleOf = () => !db.newFormats ? "classic" : db.formatsOnly ? "new" : "mixed";
const STYLES = [
  ["classic", "Classic", "Multiple choice, including calculation questions."],
  ["mixed", "Mixed", "Multiple choice plus the new formats: typed answers, ordering, classification grids, walk-through cards and case studies."],
  ["new", "New formats only", "Only typed answers, ordering, classification grids, walk-through cards and case studies. Rounds are shorter where a topic has few of them."]
];
// How many new-format questions a category can supply to one round (walk-through cards and case studies count once).
const newCount = cat => { const f = Bank.formats[cat] || []; return f.filter(q => q.type !== "walk").length + (f.some(q => q.type === "walk") ? 1 : 0) + (Bank.numeric[cat] || []).length + (casesOf(cat).length ? 1 : 0); };

/* Round building */
function generated(fn) {
  let g;
  for (let i = 0; i < 30; i++) {
    g = fn();
    if (g.o.length === 4 && new Set(g.o).size === 4 && !g.o.some(s => /NaN|Infinity|undefined/.test(s))) break;
  }
  return { ...g, gen: true, ...(fn.key ? { gkey: fn.key } : {}) };
}

// A random starting order for an ordering question that is never already the right one.
function orderStart(n) {
  let p;
  do p = shuffle([...Array(n).keys()]); while (p.every((v, k) => v === k));
  return p;
}

function materialize(src, cat) {
  if (src.type === "order")
    return { cat, id: src.id, gen: false, lv: src.lv || null, type: "order", q: src.q, why: src.why, answer: src.answer, start: orderStart(src.answer.length) };
  if (src.type === "grid") // rows are shown in a shuffled order; answers are kept by original row number
    return { cat, id: src.id, gen: false, lv: src.lv || null, type: "grid", q: src.q, why: src.why, columns: src.columns, rows: src.rows, rowOrder: shuffle([...src.rows.keys()]) };
  if (src.type === "walk") // walk-through card: answered out loud, then self-graded against the model answer
    return { cat, id: src.id, gen: false, lv: src.lv || null, type: "walk", q: src.q, why: src.why, points: src.points };
  if (src.type === "reason") return reasonItem(src, cat);
  if (src.type === "spot") return spotItem(src, cat);
  const perm = shuffle([0, 1, 2, 3]);
  const item = { cat, id: src.id || null, gen: !!src.gen, ...(src.gkey ? { gkey: src.gkey } : {}), lv: src.lv || null, q: src.q, why: src.why,
    o: perm.map(i => src.o[i]), a: perm.indexOf(0), x: perm.map(i => i === 0 ? null : src.x[i - 1]), ...(src.table ? { table: src.table } : {}) };
  // Mistake-type tags travel with the wrong options through the shuffle (only when the question has them).
  if (src.trap) item.trap = perm.map(i => i === 0 ? null : src.trap[i - 1] || null);
  return item;
}

// Answer + reason: the answers and the reasons are each shuffled. In the source the right one comes first in both lists,
// and the notes (answerNotes, reasonNotes) follow the wrong ones in order, as x does for multiple choice.
function reasonItem(src, cat) {
  const pa = shuffle([...src.answers.keys()]), pr = shuffle([...src.reasons.keys()]);
  return { cat, id: src.id, gen: false, lv: src.lv || null, type: "reason", q: src.q, why: src.why,
    ans: pa.map(k => src.answers[k]), ansOk: pa.indexOf(0), ansX: pa.map(k => k === 0 ? null : src.answerNotes[k - 1]),
    rsn: pr.map(k => src.reasons[k]), rsnOk: pr.indexOf(0), rsnX: pr.map(k => k === 0 ? null : src.reasonNotes[k - 1]) };
}
// The reverse, for asking a finished question again: right ones first, so reasonItem() can reshuffle it.
function reasonSource(it) {
  const firstOk = (list, ok) => [list[ok], ...list.filter((_, j) => j !== ok)];
  return { id: it.id, lv: it.lv, type: "reason", q: it.q, why: it.why,
    answers: firstOk(it.ans, it.ansOk), answerNotes: firstOk(it.ansX, it.ansOk).slice(1),
    reasons: firstOk(it.rsn, it.rsnOk), reasonNotes: firstOk(it.rsnX, it.rsnOk).slice(1) };
}
// Spot the error: the worked lines keep their order (wrong = the number of the line with the mistake, from 0, and
// lineNotes has one note per line, null on the wrong one); the fixes are shuffled, the right one first in the source.
function spotItem(src, cat) {
  const pf = shuffle([...src.fixes.keys()]);
  return { cat, id: src.id, gen: false, lv: src.lv || null, type: "spot", q: src.q, why: src.why,
    lines: src.lines, wrong: src.wrong, lineNotes: src.lineNotes,
    fix: pf.map(k => src.fixes[k]), fixOk: pf.indexOf(0), fixX: pf.map(k => k === 0 ? null : src.fixNotes[k - 1]) };
}
function spotSource(it) {
  const firstOk = (list, ok) => [list[ok], ...list.filter((_, j) => j !== ok)];
  return { id: it.id, lv: it.lv, type: "spot", q: it.q, why: it.why, lines: it.lines, wrong: it.wrong, lineNotes: it.lineNotes,
    fixes: firstOk(it.fix, it.fixOk), fixNotes: firstOk(it.fixX, it.fixOk).slice(1) };
}
// Two-part questions (answer + reason, spot the error): what each part offers, in the order shown.
const isTwoPart = it => it.type === "reason" || it.type === "spot";
const partLists = it => it.type === "reason" ? [it.ans, it.rsn] : [it.lines, it.fix];

// A typed-answer calculation question, ready for a round.
function typedItem(fn, cat) {
  let g;
  for (let k = 0; k < 30; k++) { g = fn(); if (Number.isFinite(g.answer)) break; }
  return { cat, id: null, gen: true, ...(fn.key ? { gkey: fn.key } : {}), ...g };
}

// A case study, ready for a round (new numbers each time, like typed calculations).
function caseItem(fn, cat) {
  let g;
  for (let k = 0; k < 30; k++) { g = fn(); if (g.steps.every(s => Number.isFinite(s.answer))) break; }
  return { cat, id: null, gen: true, ...g };
}

/* Grading: the one place that decides whether an answer is right, for every question format. */
const isBlank = a => a === null || a === undefined || a === "";
function grade(it, ans) {
  if (it.type === "case") { // right only if every step is right; right = steps right, steps = each step's grade
    const steps = it.steps.map((s, k) => { const raw = Array.isArray(ans) ? ans[k] : null; return isBlank(raw) ? { ok: false, blank: true, value: null } : Typed.grade(s, raw, Typed.caseContext(it, k)); });
    const right = steps.filter(s => s.ok).length;
    return { ok: right === steps.length, right, steps, ...(isBlank(ans) ? { blank: true } : {}) };
  }
  if (isBlank(ans)) return { ok: false, blank: true };
  if (it.type === "numeric") return Typed.grade(it, ans); // { ok, value, cause, trap, note, unreadable }
  if (it.type === "order") { // only the exact sequence is right; placed = steps in the right position
    const placed = Array.isArray(ans) ? ans.filter((v, k) => v === k).length : 0;
    return { ok: Array.isArray(ans) && placed === it.answer.length, placed };
  }
  if (it.type === "grid") { // right only if every row is right; rowsRight for "4 of 6 right"
    const right = it.rows.filter((r, k) => Array.isArray(ans) && ans[k] === r.answer).length;
    return { ok: right === it.rows.length, right };
  }
  if (it.type === "walk") return { ok: ans === "got", self: ans }; // self-graded: only "Got it" counts as correct
  if (it.type === "reason") { // right only if both the answer and the reason are right
    const p = Array.isArray(ans) ? ans : [], answerOk = p[0] === it.ansOk, reasonOk = p[1] === it.rsnOk;
    return { ok: answerOk && reasonOk, answerOk, reasonOk };
  }
  if (it.type === "spot") { // right only if both the line and the fix are right
    const p = Array.isArray(ans) ? ans : [], lineOk = p[0] === it.wrong, fixOk = p[1] === it.fixOk;
    return { ok: lineOk && fixOk, lineOk, fixOk };
  }
  return { ok: ans === it.a };
}
// Learning mode reveals an answer once it's final: multiple choice on click, typed answers on "Check".
const needsCheck = it => it.type === "numeric" || it.type === "order" || it.type === "grid" || it.type === "case"; // cases are checked step by step (caseDone)
// Confidence ratings: rated formats, and whether this round asks (decided when it started, so old rounds are unchanged).
const CONF = [["sure", "Sure"], ["think", "Think so"], ["guess", "Guess"]];
const confLabel = k => (CONF.find(c => c[0] === k) || [, ""])[1];
const isRated = it => !it.type || it.type === "mcq" || it.type === "numeric" || it.type === "order" || it.type === "grid" || it.type === "reason" || it.type === "spot";
// A two-part question (answer + reason, spot the error) is final once both parts are picked.
const reasonDone = (it, ans) => !isTwoPart(it) || (Array.isArray(ans) && ans[0] != null && ans[1] != null);
const confNeeded = (at, i) => !!at.askConf && isRated(at.items[i]);
const confOf = (at, i) => (at.conf && at.conf[i]) || null;
// Learning mode shows the answer once it's final: chosen (and checked, for typed, ordering and grids) and, when the
// round asks for it, rated, so the rating is always given before the answer is seen.
const isRevealed = (at, i) => !!at.learning && !isBlank(at.answers[i]) && (!needsCheck(at.items[i]) || !!(at.checked && at.checked[i])) && reasonDone(at.items[i], at.answers[i]) && (!confNeeded(at, i) || !!confOf(at, i));
// How far off a wrong typed answer is, in words: "Your answer is 11% above the right one." ("" when the right answer is 0)
const offText = g => {
  if (g.rel == null) return "";
  const p = Math.abs(g.rel) * 100, shown = p < 0.1 ? "less than 0.1" : p < 10 ? String(+p.toFixed(1)) : String(Math.round(p));
  return `Your answer is ${shown}% ${g.rel > 0 ? "above" : "below"} the right one.`;
};
// Why a typed answer was wrong: the known mistake it matches, else the slip the mistake detective found (Typed.diagnose),
// else how far off it is and what that suggests.
const causeText = g => g.unreadable ? "Your answer couldn't be read as a number."
  : g.note ? g.note
  : g.hint ? (g.hint.lead ? g.hint.text : [offText(g), g.hint.text].filter(Boolean).join(" "))
  : [offText(g),
     g.cause === "calculation-slip" ? "That's close, so it's most likely a calculation slip: redo the arithmetic."
     : g.rel != null && Math.abs(g.rel) <= 0.5 ? "That's a fair way off, so a step is probably missing or done differently: check the method."
     : "That's far off, so check the method from the start."].filter(Boolean).join(" ");

/* "Ask Claude about this", under every answer (right, wrong, or skipped on the review page): an optional box for the
   user's working, a button that copies a ready-made message (AskClaude.message, in askclaude.js) and a link that opens
   Claude. The site sends nothing anywhere. The working typed here isn't saved: it's kept only until the page is
   closed, so it survives the screen being redrawn. askKey names one answer (round position + the start of the question).
   The wording follows the outcome; a right answer rated "Guess" or "Think so" gets a stronger nudge. */
const ASK_TEXT = {
  wrong: { head: "Still not sure why? Ask Claude", label: "How did you get your answer?", eg: "For example: EBIT 18, plus depreciation 20 = 38" },
  right: { head: "Right, but not sure why? Ask Claude", label: "Why did you pick it?", eg: "For example: depreciation isn't cash, so only the tax saving is" },
  unsure: { head: "You weren't sure, so this one's worth checking: ask Claude", label: "Why did you pick it?", eg: "For example: depreciation isn't cash, so only the tax saving is" },
  skipped: { head: "Skipped this one? Ask Claude to walk you through it", label: "What did you try, or where did you get stuck?", eg: "For example: I didn't know whether to take tax off" }
};
const askBuild = new Map(), askWork = new Map(), askOpen = new Set(), askIds = new Map();
const askKey = (where, i, it, step) => `${where}${i}${step != null ? "s" + step : ""}:${String(it.q).slice(0, 60)}`;
function askHtml(key, build, kind = "wrong") {
  if (!window.AskClaude) return "";
  const t = ASK_TEXT[kind] || ASK_TEXT.wrong;
  if (!askIds.has(key)) askIds.set(key, askIds.size + 1);
  const id = askIds.get(key);
  askBuild.set(id, build);
  return `<details class="ask-claude${kind === "unsure" ? " unsure" : ""}" data-ask="${id}"${askOpen.has(id) ? " open" : ""}>
      <summary>${esc(t.head)}</summary>
      <div class="ask-body">
        <label class="ask-label" for="askWork${id}">${esc(t.label)} <span class="muted">(optional)</span></label>
        <textarea class="ask-work" id="askWork${id}" data-ask-work="${id}" rows="2" placeholder="${esc(t.eg)}">${esc(askWork.get(id) || "")}</textarea>
        <div class="ask-actions">
          <button class="btn primary" type="button" data-ask-copy="${id}">Copy for Claude</button>
          <a class="btn" href="https://claude.ai/new" target="_blank" rel="noopener noreferrer">Open Claude <span aria-hidden="true">↗</span></a>
        </div>
        <p class="ask-hint" id="askHint${id}" aria-live="polite">Copies a message with the question, ${kind === "skipped" ? "" : "your answer, "}the right answer and the site's working. Paste it into Claude and send.</p>
        <textarea class="ask-fallback" id="askFallback${id}" readonly hidden aria-label="Message for Claude: select it all and copy"></textarea>
      </div>
    </details>`;
}
document.addEventListener("input", e => { const id = e.target.dataset?.askWork; if (id) askWork.set(+id, e.target.value); });
document.addEventListener("toggle", e => { // toggle doesn't bubble, so it's caught on the way down
  const id = e.target.dataset?.ask;
  if (id) e.target.open ? askOpen.add(+id) : askOpen.delete(+id);
}, true);
document.addEventListener("click", e => {
  const btn = e.target.closest?.("[data-ask-copy]");
  if (!btn) return;
  const id = +btn.dataset.askCopy, build = askBuild.get(id);
  if (!build) return;
  const msg = build(askWork.get(id) || ""), hint = document.getElementById(`askHint${id}`), box = document.getElementById(`askFallback${id}`);
  const fallback = () => { // copying was blocked: show the message to copy by hand
    box.value = msg; box.hidden = false; box.focus(); box.select();
    hint.textContent = "Your browser didn't allow copying. The message is selected below: copy it (Cmd + C, or long-press → Copy), then paste it into Claude.";
  };
  if (!navigator.clipboard?.writeText) return fallback();
  navigator.clipboard.writeText(msg).then(() => {
    btn.textContent = "Copied ✓";
    hint.textContent = "Copied. Now open Claude, paste the message (Cmd + V, or long-press → Paste) and send.";
    setTimeout(() => { if (btn.isConnected) btn.textContent = "Copy for Claude"; }, 4000);
  }, fallback);
});
// What the site said about each part of a wrong answer, for the message.
const askNotes = (it, ans, g) => it.type === "numeric" ? [causeText(g)]
  : it.type === "case" ? it.steps.map((s, k) => !g.steps[k].ok && !g.steps[k].blank ? `Step ${k + 1}: ${causeText(g.steps[k])}` : null).filter(Boolean)
  : it.type === "reason" ? [!g.answerOk && it.ansX[ans?.[0]], !g.reasonOk && it.rsnX[ans?.[1]]].filter(Boolean)
  : it.type === "spot" ? [!g.lineOk && ans?.[0] != null && it.lineNotes[ans[0]] ? `Line ${ans[0] + 1}: ${it.lineNotes[ans[0]]}` : null, !g.fixOk && it.fixX[ans?.[1]]].filter(Boolean)
  : it.type === "grid" ? it.rows.map((r, k) => Array.isArray(ans) && ans[k] !== r.answer && r.note ? `${r.text}: ${r.note}` : null).filter(Boolean)
  : it.type === "order" ? []
  : [it.x[ans]].filter(Boolean);
// Which version of the section an answer gets: wrong, right (unsure = rated "Guess" or "Think so"), or skipped.
const askKind = (ok, blank, conf) => blank ? "skipped" : !ok ? "wrong" : conf === "guess" || conf === "think" ? "unsure" : "right";
// The Ask Claude section for a whole question (not for walk-throughs, which the user marks themselves).
const askFor = (where, i, it, ans, conf = null) => {
  if (it.type === "walk") return "";
  const blank = isBlank(ans), g = blank ? { ok: false } : grade(it, ans), kind = askKind(g.ok, blank, conf);
  const outcome = kind === "unsure" ? "right" : kind;
  return askHtml(askKey(where, i, it), work => AskClaude.message(it, ans, { cat: catById(it.cat).name, outcome, notes: outcome === "wrong" ? askNotes(it, ans, g) : [], work }), kind);
};

const MISSED_WEIGHT = 3;
const missedLast = q => db.qStats[q.id]?.last === "wrong";
// Weighted random pick: questions whose last answer was wrong or skipped are MISSED_WEIGHT times as likely.
function pickWeighted(pool) {
  const wt = q => missedLast(q) ? MISSED_WEIGHT : 1;
  let r = Math.random() * pool.reduce((s, q) => s + wt(q), 0);
  for (const q of pool) if ((r -= wt(q)) < 0) return q;
  return pool[pool.length - 1];
}

function draw(cat, used) {
  const fq = formatQs(cat).filter(q => q.type !== "walk" || used.walkLeft > 0); // [] when new formats are off
  const w = db.newFormats ? [...written(cat), ...fq] : written(cat), g = gens(cat);
  if (w.length && !(g.length && Math.random() < GEN_SHARE)) {
    // Spaced repetition: a question that's due comes first (most overdue first, ties broken at random).
    // When it's off for this category, this block is skipped and everything below runs exactly as before.
    if (srsOn(cat)) {
      const now = Date.now();
      const due = w.filter(q => !used.has(q.id) && db.schedule[q.id] && db.schedule[q.id].dueAt <= now);
      if (due.length) {
        const q = shuffle(due).reduce((a, b) => db.schedule[b.id].dueAt < db.schedule[a.id].dueAt ? b : a);
        used.add(q.id);
        if (q.type === "walk") used.walkLeft--;
        const seenList = (db.seen[cat] ||= []);
        if (!seenList.includes(q.id)) seenList.push(q.id);
        return materialize(q, cat);
      }
    }
    const seen = (db.seen[cat] ||= []);
    // Unseen questions, plus seen ones you last got wrong, so misses come back before the bank cycles.
    let pool = w.filter(q => !used.has(q.id) && (!seen.includes(q.id) || missedLast(q)));
    if (!w.some(q => !seen.includes(q.id) && !used.has(q.id))) { db.seen[cat] = []; pool = w.filter(q => !used.has(q.id)); }
    if (pool.length) {
      const q = pickWeighted(pool);
      used.add(q.id);
      if (q.type === "walk") used.walkLeft--;
      if (!db.seen[cat].includes(q.id)) db.seen[cat].push(q.id);
      return materialize(q, cat);
    }
  }
  // Spaced repetition: a calculation that's due comes first in a calculation slot (most overdue first), with new
  // numbers. With new formats on and a typed version, it's typed half the time, like any calculation slot.
  if (srsOn(cat)) {
    const now = Date.now(), dg = g.filter(fn => !used.has(fn) && genDueAt(fn) <= now);
    if (dg.length) {
      const fn = shuffle(dg).reduce((a, b) => genDueAt(b) < genDueAt(a) ? b : a), t = typedTwin(cat, fn);
      used.add(fn); if (t) used.add(t); // one version per round
      return t && db.newFormats && Math.random() < NUMERIC_SHARE ? typedItem(t, cat) : materialize(generated(fn), cat);
    }
  }
  // New formats: a calculation slot can become a case study, at most one per CASE_EVERY questions. Categories without
  // cases (and rounds with new formats off) skip this entirely, without drawing a random number.
  const freshCase = db.newFormats && used.caseLeft > 0 ? casesOf(cat).filter(fn => !used.has(fn)) : [];
  if (freshCase.length && Math.random() < CASE_SHARE) {
    const cf = pick(freshCase);
    used.add(cf); used.caseLeft--;
    return caseItem(cf, cat);
  }
  // New formats: some calculation slots become typed-answer questions. Skipped entirely when switched off.
  // Each typed calculation is used at most once per round, so a category with only one doesn't repeat it.
  const freshTyped = db.newFormats ? (Bank.numeric[cat] || []).filter(fn => !used.has(fn)) : [];
  if (freshTyped.length && Math.random() < NUMERIC_SHARE) {
    const tf = pick(freshTyped);
    used.add(tf);
    return typedItem(tf, cat);
  }
  const fresh = g.filter(fn => !used.has(fn));
  const fn = pick(fresh.length ? fresh : g);
  used.add(fn);
  return materialize(generated(fn), cat);
}

// Spread n slots evenly across categories, never asking a category for more unique questions than it has.
function allocate(cats, n) {
  const quota = Object.fromEntries(cats.map(c => [c, 0]));
  let filled = 0;
  while (filled < n) {
    let progressed = false;
    for (const c of shuffle(cats)) {
      if (filled >= n) break;
      if (quota[c] < capacity(c)) { quota[c]++; filled++; progressed = true; }
    }
    if (!progressed) break;
  }
  return shuffle(cats.flatMap(c => Array(quota[c]).fill(c)));
}

// "New formats only": formats and typed calculations from the chosen categories, each at most once, spread across
// categories in turn, due (spaced repetition) questions first, walk-through cards capped at one per 10 questions.
function buildRoundNew(mode, cats) {
  const n = modeInfo(mode).n, now = Date.now();
  let walksLeft = Math.floor(n / WALK_EVERY), casesLeft = Math.floor(n / CASE_EVERY);
  const lists = Object.fromEntries(cats.map(cat => {
    const f = Bank.formats[cat] || [];
    const due = f.filter(q => srsOn(cat) && db.schedule[q.id] && db.schedule[q.id].dueAt <= now);
    const typed = Bank.numeric[cat] || [], dueTyped = srsOn(cat) ? typed.filter(fn => genDueAt(fn) <= now) : [];
    const dueFirst = [...due.map(q => ({ q, t: db.schedule[q.id].dueAt })), ...dueTyped.map(fn => ({ fn, t: genDueAt(fn) }))].sort((a, b) => a.t - b.t);
    const rest = shuffle(f.filter(q => !due.includes(q)));
    return [cat, [...dueFirst, ...shuffle([...rest.map(q => ({ q })), ...typed.filter(fn => !dueTyped.includes(fn)).map(fn => ({ fn })), ...casesOf(cat).map(cs => ({ cs }))])]];
  }));
  const items = [];
  let progressed = true;
  while (items.length < n && progressed) {
    progressed = false;
    for (const cat of shuffle(cats)) {
      if (items.length >= n) break;
      const list = lists[cat];
      let k = list.findIndex(x => !(x.q && x.q.type === "walk" && walksLeft <= 0) && !(x.cs && casesLeft <= 0));
      if (k < 0) continue;
      const [x] = list.splice(k, 1);
      if (x.q) {
        if (x.q.type === "walk") walksLeft--;
        const seenList = (db.seen[cat] ||= []);
        if (!seenList.includes(x.q.id)) seenList.push(x.q.id);
        items.push(materialize(x.q, cat));
      } else if (x.cs) { casesLeft--; items.push(caseItem(x.cs, cat)); }
      else items.push(typedItem(x.fn, cat));
      progressed = true;
    }
  }
  if (mode !== "mixed" && items.some(it => it.lv)) items.sort((a, b) => (a.lv || 2) - (b.lv || 2));
  return items;
}

function buildRound(mode, cats) {
  if (onlyNew()) return buildRoundNew(mode, cats);
  const used = new Set();
  used.walkLeft = Math.floor(modeInfo(mode).n / WALK_EVERY);
  used.caseLeft = Math.floor(modeInfo(mode).n / CASE_EVERY);
  const items = allocate(cats, modeInfo(mode).n).map(cat => draw(cat, used));
  // Single-category practice runs from basic to advanced when the category has levels. Questions without a level
  // (e.g. some calculation questions) sort as intermediate; the sort is stable, so fully levelled rounds are unchanged.
  if (mode !== "mixed" && items.some(it => it.lv)) items.sort((a, b) => (a.lv || 2) - (b.lv || 2));
  return items;
}

function beginAttempt(mode, items, sub, learning = false, calc = false) {
  db.attempts[mode] = { mode, sub, items, answers: Array(items.length).fill(null), marked: Array(items.length).fill(false),
    cur: 0, start: Date.now(), deadline: Date.now() + (learning ? LEARNING_MS : (items.length + items.filter(it => it.type === "walk" || it.type === "spot").length + items.reduce((s, it) => s + (it.type === "case" ? it.steps.length - 1 : 0), 0)) * 60000), ...(learning ? { learning: true } : {}), ...(calc ? { calc: true } : {}), ...(db.askConfidence ? { askConf: true } : {}) };
  persist();
  reviewFilter = "all";
  go({ name: "quiz", mode });
}

// A due calculation in a review round, with new numbers: typed when new formats are on and it has a typed version.
function dueGenItem(fn, cat) {
  const t = db.newFormats && typedTwin(cat, fn);
  return t ? typedItem(t, cat) : materialize(generated(fn), cat);
}
// Questions due now in the selected categories where spaced repetition is on, most overdue first: written ones (new
// formats included when on) and calculations. Each is { cat, dueAt, make() → the item for a round }.
function dueQuestions() {
  const now = Date.now();
  return selectedCats().filter(srsOn).flatMap(cat => [
    ...reviewPool(cat).filter(q => isDue(q, now)).map(q => ({ cat, dueAt: db.schedule[q.id].dueAt, make: () => materialize(q, cat) })),
    ...dueGens(cat, now).map(fn => ({ cat, dueAt: genDueAt(fn), make: () => dueGenItem(fn, cat) }))
  ]).sort((a, b) => a.dueAt - b.dueAt);
}
// A review round: always timed (1 minute a question, like mistakes practice); calculator as set for category practice.
function startDue() {
  const due = dueQuestions().slice(0, DUE_MAX);
  if (!due.length) return confirmModal("Nothing due right now", "No questions are due for review in your selected topics. Answered questions come back here when they're due.", "OK", () => {}, null);
  beginAttempt(DUE, due.map(d => d.make()), `${due.length} question${due.length > 1 ? "s" : ""} due for review, most overdue first`, false, calcFor(DUE));
}

function startRound(mode) {
  if (mode === DUE) return startDue();
  if (mode === PLAN) { const iv = ivUpcoming()[0]; return iv ? startPlan(iv.id) : undefined; }
  const cats = mode === "mixed" ? selectedCats() : [mode], learning = learningFor(mode);
  const sub = (mode === "mixed" ? `${groupLabel(cats)} · ${selectionLabel(cats)}` : "Topic practice") + (learning ? " · Learning mode" : "");
  const items = buildRound(mode, cats);
  if (!items.length) return confirmModal("No new-format questions here yet", "This topic has no typed answers, ordering, grids, walk-through cards or case studies yet. Switch the question style to Classic or Mixed to practise it.", "OK", () => {}, null);
  beginAttempt(mode, items, sub + (onlyNew() ? " · New formats only" : ""), learning, calcFor(mode));
}

function newRound(mode) {
  if (db.attempts[mode]) confirmModal("Start a new round?", "Your round in progress will be discarded.", "Start new round", () => startRound(mode));
  else startRound(mode);
}

// An item asked again: rebuilt as "correct option first" and run through materialize() again, so the options come
// back in a new order. Used by mistakes practice and by Learning mode's second tries.
function reaskItem(it) {
    if (it.type === "numeric") return { ...it }; // typed answers have no options to reshuffle
    if (it.type === "order") return { ...it, start: orderStart(it.answer.length) }; // a fresh starting order
    if (it.type === "grid") return { ...it, rowOrder: shuffle([...it.rows.keys()]) }; // rows in a new order
    if (it.type === "walk") return { ...it }; // walk-through cards are asked again as they are
    if (it.type === "case") return { ...it }; // case studies too, with the same numbers
    if (it.type === "reason") return reasonItem(reasonSource(it), it.cat); // answers and reasons in a new order
    if (it.type === "spot") return spotItem(spotSource(it), it.cat); // the same lines, the fixes in a new order
    const wrong = [0, 1, 2, 3].filter(j => j !== it.a);
    return materialize({ id: it.id, gen: it.gen, ...(it.gkey ? { gkey: it.gkey } : {}), lv: it.lv, q: it.q, why: it.why,
      o: [it.o[it.a], ...wrong.map(j => it.o[j])], x: wrong.map(j => it.x[j]),
      ...(it.trap ? { trap: wrong.map(j => it.trap[j]) } : {}), ...(it.table ? { table: it.table } : {}) }, it.cat);
}
// Re-ask a finished round's missed items, in a new order.
function startRetry(items) {
  const go_ = () => beginAttempt(RETRY, shuffle(items).map(reaskItem), `${items.length} question${items.length > 1 ? "s" : ""} you got wrong or skipped`, false, calcFor(RETRY));
  if (db.attempts[RETRY]) confirmModal("Start a new mistakes practice?", "Your mistakes practice in progress will be discarded.", "Start practice", go_);
  else go_();
}

/* Time per question, for the round in progress.
   at.spentMs[i]    total time question i has been on screen (added up across visits)
   at.answeredAt[i] when question i's answer was last chosen
   at.viewStart / at.viewIdx: the visit currently being timed (null when nothing is on screen).
   Rounds started before this existed get the arrays on first use. */
function ensureTiming(at) {
  at.spentMs ||= Array(at.items.length).fill(0);
  at.answeredAt ||= Array(at.items.length).fill(null);
}
// Pausing a timed round: leaving it records when; coming back moves its deadline and start on by the time away, so
// only time spent in the round counts. Learning rounds have no countdown, so they're never paused.
function pauseRound(at) { if (at && !at.learning && at.pausedAt == null) at.pausedAt = Date.now(); }
function resumeRound(at) {
  if (!at || at.pausedAt == null) return;
  const away = Math.max(0, Date.now() - at.pausedAt);
  at.deadline += away; at.start += away;
  delete at.pausedAt;
}
function startVisit(at) { ensureTiming(at); at.viewStart = Date.now(); at.viewIdx = at.cur; }
function endVisit(at) {
  ensureTiming(at);
  if (at.viewStart != null && at.viewIdx != null) {
    const end = Math.min(Date.now(), at.deadline); // nothing counts after time runs out
    at.spentMs[at.viewIdx] += Math.max(0, end - at.viewStart);
  }
  at.viewStart = null; at.viewIdx = null;
}

/* Glossary definition box: shown while pointing at, focusing or after tapping a marked term; hidden on leaving,
   tapping elsewhere, Escape, scrolling or changing screen. It ends with a link to the lesson that covers the term,
   except during a live quiz (so it can't pull you out of a round) and inside that lesson itself. Leaving the term
   waits a moment before hiding, so the pointer can reach the link. */
const glTip = document.createElement("div");
glTip.id = "glTip"; glTip.className = "gl-tip"; glTip.setAttribute("role", "tooltip"); glTip.hidden = true;
document.body.appendChild(glTip);
let glFor = null, glHideT = null, glPressing = false;
// A press inside the box (tapping its link) moves focus off the term; that mustn't hide the box before the tap lands.
glTip.addEventListener("pointerdown", () => { glPressing = true; });
const glCancelHide = () => { clearTimeout(glHideT); glHideT = null; };
function glShow(el) {
  const g = GL_RAW.get(el.dataset.gl);
  if (!g) return;
  glCancelHide();
  if (glFor && glFor !== el) glFor.removeAttribute("aria-describedby");
  glFor = el;
  const c = catById(g.cat), l = Lessons.all[g.cat];
  const link = c && l && l.status !== "stub" && view.name !== "quiz" && !(view.name === "lesson" && view.cat === g.cat)
    ? `<button type="button" class="link gl-tip-link" data-tip-lesson="${esc(g.cat)}">Open the ${esc(c.name)} lesson</button>` : "";
  glTip.innerHTML = `<span class="gl-tip-head"><b>${esc(g.term)}</b> · ${esc(g.full)}</span><span>${esc(g.def)}</span>${link}`;
  glTip.hidden = false;
  el.setAttribute("aria-describedby", "glTip");
  const r = el.getBoundingClientRect(), w = glTip.offsetWidth, h = glTip.offsetHeight;
  let top = r.bottom + 6;
  if (top + h > innerHeight - 8) top = Math.max(8, r.top - h - 6);
  glTip.style.left = Math.max(8, Math.min(r.left + r.width / 2 - w / 2, innerWidth - w - 8)) + "px";
  glTip.style.top = top + "px";
}
function glHide() { glCancelHide(); glPressing = false; if (glFor) glFor.removeAttribute("aria-describedby"); glFor = null; glTip.hidden = true; }
document.addEventListener("mouseover", e => {
  if (e.target.closest && e.target.closest("#glTip")) { glCancelHide(); return; } // pointing at the box keeps it open
  const el = e.target.closest && e.target.closest(".gl");
  if (el) { if (el !== glFor) glShow(el); else glCancelHide(); }
  else if (glFor && document.activeElement !== glFor && !glHideT) glHideT = setTimeout(glHide, 250);
});
document.addEventListener("focusin", e => { if (e.target.classList && e.target.classList.contains("gl")) glShow(e.target); });
document.addEventListener("focusout", e => { if (e.target === glFor && !glPressing && !glTip.contains(e.relatedTarget)) glHide(); });
document.addEventListener("click", e => {
  const go2 = e.target.closest && e.target.closest("[data-tip-lesson]");
  if (go2) { const cat = go2.dataset.tipLesson; glHide(); go({ name: "lesson", cat, back: { ...view } }); return; }
  if (e.target.closest && e.target.closest("#glTip")) { glPressing = false; return; }
  const el = e.target.closest && e.target.closest(".gl"); if (el) glShow(el); else if (glFor) glHide();
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && glFor) glHide(); });
window.addEventListener("scroll", () => { if (glFor) glHide(); }, { passive: true });

/* Browser Back and Forward. Every screen change (go) adds a browser history entry, and this visit's screens are kept
   in memory by position (navStack), so Back shows the screen before as you left it (its home tab, its scroll position).
   The settings panel, a lesson's formulas and the search pop-up add an entry too, so Back closes them first. The site's
   own Back links, when they lead to the screen before, step back the same way, so the two never go round in circles.
   A finished round, sprint or saved interview replaces its entry (Back then skips the finished test or the form).
   Nothing is saved: after a reload, entries from before it lead home. */
const NAV_ID = Date.now().toString(36); // tells this load's history entries from an earlier load's
const NAV_KEYS = ["cat", "mode", "id", "pid", "ivId", "overview", "run", "result", "filter", "date"];
let navStack = [], navMeta = [], navIdx = 0, panelEntry = false, skipPop = 0, reuseEntry = false;
const sameScreen = (a, b) => !!a && !!b && a.name === b.name && NAV_KEYS.every(k => (a[k] ?? null) === (b[k] ?? null));
function navInit() {
  navStack = [view]; navMeta = [{}]; navIdx = 0;
  try { history.scrollRestoration = "manual"; history.replaceState({ nav: 0, id: NAV_ID }, ""); } catch {}
}
// From go(): note how the screen being left looked, then add the new screen's entry (or overwrite the current one).
function navPush(v, replace) {
  navMeta[navIdx] = { tab: homeTab, y: scrollY };
  try {
    if (reuseEntry) { // a panel closed to go somewhere: its entry becomes the new screen's
      reuseEntry = false; navIdx++; navStack.length = navMeta.length = navIdx;
      navStack[navIdx] = v; history.replaceState({ nav: navIdx, id: NAV_ID }, "");
    } else if (replace) {
      navStack[navIdx] = v; history.replaceState({ nav: navIdx, id: NAV_ID }, "");
    } else {
      navIdx++; navStack.length = navMeta.length = navIdx;
      navStack[navIdx] = v; history.pushState({ nav: navIdx, id: NAV_ID }, "");
    }
  } catch {}
}
// A panel or pop-up opening adds an entry (one shared entry when one hands over to another).
function panelOpened() {
  if (panelEntry) return;
  try { history.pushState({ nav: navIdx, id: NAV_ID, panel: true }, ""); panelEntry = true; } catch {}
}
// how: "user" (✕, Esc, outside click: drop the entry), "nav" (going to a screen: it reuses the entry),
// "handover" (another panel opens: keep it), "pop" (Back closed it: the entry is already gone).
function panelClosed(how) {
  if (!panelEntry || how === "handover") return;
  panelEntry = false;
  if (how === "user") { skipPop++; history.back(); }
  else if (how === "nav") reuseEntry = true;
}
addEventListener("popstate", e => {
  if (skipPop) { skipPop--; return; }
  const st = e.state;
  if (settingsOpen || searchOpen || fxOpen) {
    panelEntry = false;
    if (settingsOpen) closeSettings("pop");
    if (searchOpen) closeSearch(true, "pop");
    if (fxOpen) closeLessonFormulas(true, "pop");
    if (st && st.id === NAV_ID && st.nav === navIdx && !st.panel) return; // Back only closed the panel
  }
  panelEntry = false;
  if (!st || st.id !== NAV_ID || !navStack[st.nav]) { // an entry from before a reload: start again from home
    view = { name: "home" }; navInit(); go({ name: "home" }, "pop"); return;
  }
  if (st.nav === navIdx) return; // the same screen (e.g. Forward onto a panel that was closed)
  let v = navStack[st.nav];
  if (v.name === "quiz") v = db.attempts[v.mode] ? { name: "quiz", mode: v.mode } : { name: "home" }; // reopened like Resume (its clock restarts), or home if it has since been finished or discarded
  if (v.name === "sprint" && !v.overview && !v.result) v = { name: "sprint", overview: true }; // a sprint can't be re-entered
  const meta = navMeta[st.nav] || {};
  navIdx = st.nav;
  if (v.name === "home" && meta.tab) homeTab = meta.tab;
  go(v, "pop");
  if (meta.y) scrollTo(0, meta.y);
});

// how: none (a new screen), "replace" (overwrite this screen's history entry), "push" (always a new entry, never a
// step back) or "pop" (the browser's Back or Forward).
function go(v, how) {
  if (how !== "pop") {
    if (settingsOpen) closeSettings("nav");
    if (searchOpen) closeSearch(false, "nav");
    if (fxOpen) closeLessonFormulas(false, "nav");
    // A link to the screen before (a Back link, or Home from a page opened from home) steps back like the browser.
    if (!how && !reuseEntry && navIdx > 0 && sameScreen(v, navStack[navIdx - 1])) {
      navStack[navIdx - 1] = v; navMeta[navIdx - 1] = { ...navMeta[navIdx - 1], tab: homeTab };
      history.back(); return;
    }
  }
  glHide();
  if (v.name !== "quiz") CalcUI.hide(); // the calculator only lives on the quiz screen
  if (v.name !== "sprint") sprint = null; // leaving a sprint abandons it; only finished sprints are saved
  if (!(v.name === "vocal" && vocal && v.pid === vocal.pid)) olCleanup(); // leaving a question stops any recording
  if (!(v.name === "paper" && v.run)) paper = null; // leaving a paper LBO drops it; only finished ones are saved
  if (v.name !== "drill") drill = null; // leaving a recall drill drops the set; cards already marked stay scheduled
  if (v.name !== "interviewEdit") ivDraft = null; // leaving the interview form drops what wasn't saved
  // Leaving a live round (Save & exit, logo, etc.): stop its clock so time away isn't counted.
  if (view.name === "quiz" && view.live && db.attempts[view.mode]) { endVisit(db.attempts[view.mode]); pauseRound(db.attempts[view.mode]); persist(); }
  if (how !== "pop") navPush(v, how === "replace");
  view = v;
  clearInterval(tick);
  closeModal();
  window.scrollTo(0, 0);
  render();
}
// Hiding or closing the page during a timed round (another tab or app, phone locked, tab closed) pauses it too;
// showing the page again resumes it.
function pageAway() {
  const at = view.name === "quiz" && view.live ? db.attempts[view.mode] : null;
  if (!at || at.pausedAt != null) return;
  endVisit(at); pauseRound(at); persist();
}
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") return pageAway();
  const at = view.name === "quiz" && view.live ? db.attempts[view.mode] : null;
  if (at && at.pausedAt != null) { resumeRound(at); startVisit(at); persist(); }
});
window.addEventListener("pagehide", pageAway);
/* Focus after a tap. Many controls redraw their part of the page and then put focus back on the new copy of the button,
   so keyboard and screen-reader users keep their place. Some browsers (Safari especially) then draw the focus ring as if
   the keyboard had been used, and it stays until the next tap. Focus that lands just after a tap or click is marked
   (tap-focus) and shows no ring; any key press removes the mark, so Tab and Enter show the ring as before. Text boxes
   keep their ring, so you can see where you're typing. */
let lastPointer = 0;
addEventListener("pointerdown", () => { lastPointer = Date.now(); }, true);
addEventListener("keydown", () => { lastPointer = 0; document.activeElement?.classList?.remove("tap-focus"); }, true);
addEventListener("focusin", e => { if (Date.now() - lastPointer < 1000) e.target.classList?.add("tap-focus"); }, true);
addEventListener("focusout", e => { e.target.classList?.remove("tap-focus"); }, true);

function render() {
  pvHide();
  // A timed round or a running sprint (not the sprint's intro or results page) hides search and settings.
  const timed = view.name === "quiz" || (view.name === "sprint" && !view.overview && !view.result);
  if (searchBtn) searchBtn.hidden = timed; // no searching during a timed round
  if (settingsBtn) settingsBtn.hidden = timed; // no settings during a timed round either
  app.classList.toggle("wide", view.name === "lessons" || view.name === "home" || view.name === "formulas" || view.name === "welcome"); // the home page (with the lessons grid) and the formula sheet use the full header width
  if (view.name === "quiz") renderQuiz();
  else if (view.name === "results") renderResults();
  else if (view.name === "setup") renderSetup();
  else if (view.name === "report") renderReport();
  else if (view.name === "category") renderCategory();
  else if (view.name === "lesson") renderLesson();
  else if (view.name === "sprint") renderSprint();
  else if (view.name === "lessons") { homeTab = "lessons"; view = { name: "home" }; renderHome(); } // the Lessons page is now a home tab
  else if (view.name === "glossary") renderGlossary();
  else if (view.name === "formulas") renderFormulas();
  else if (view.name === "drill") renderDrill();
  else if (view.name === "paper") renderPaper();
  else if (view.name === "vocal") renderVocal();
  else if (view.name === "interviews") { homeTab = "interviews"; view = { name: "home" }; renderHome(); } // the interviews page is now a home tab
  else if (view.name === "interview") renderInterview();
  else if (view.name === "interviewEdit") renderInterviewEdit();
  else if (view.name === "welcome") renderWelcome();
  else if (view.name === "search") { view = view.back || { name: "home" }; render(); openSearch(); } // search is now a pop-up over the page
  else renderHome();
  // During a test the footer is hidden and, on a phone, Previous / Next / Mark sit in a bar fixed to the bottom.
  document.body.classList.toggle("in-quiz", view.name === "quiz");
}

/* Round setup */
// Setup screen: category descriptions are cut to one line once you've played a main-test round (they spell out every
// acronym, which adds a lot of scrolling for a returning user); "Show full descriptions" expands them. First-timers
// see them in full. The choice lasts until the page is closed; nothing is saved.
let setupFullDesc = null;
function renderSetup() {
  meta.innerHTML = `<button class="link" id="backHome" type="button">Back</button>`;
  const sel = new Set(selectedCats()), fullDesc = setupFullDesc ?? !db.totals.mixed;
  const descLabel = full => full ? "Shorter descriptions" : "Show full descriptions";
  app.innerHTML = `
    <header class="page-head"><p class="lh-kicker">Practice</p><h1>Full test</h1><p>Set up your round: the topics, the mode and the calculator.</p></header>
    <section class="card setup${fullDesc ? "" : " short-desc"}" id="setupCard">
      <div class="setup-head">
        <div><h2>Choose your topics</h2><p class="muted">Untick anything that isn't relevant to you. Your choice is remembered for next time.</p></div>
        <div class="setup-links"><button class="link" id="allBtn" type="button">Select all</button><button class="link" id="noneBtn" type="button">Clear all</button><button class="link" id="descBtn" type="button" aria-pressed="${fullDesc}">${descLabel(fullDesc)}</button></div>
      </div>
      ${GROUPS.map(g => `
        <div class="check-group">
          <div class="check-group-head grp-${g.family}"><h3>${esc(g.name)}</h3><button class="link" type="button" data-only="${g.id}">Only this group</button></div>
          <div class="check-grid">
            ${CATEGORIES.filter(c => c.group === g.id).map(c => `
              <label class="check" for="cat-${c.id}">
                <input type="checkbox" id="cat-${c.id}" value="${c.id}" data-group="${c.group}" ${sel.has(c.id) ? "checked" : ""}>
                <span><b>${esc(c.name)}</b><small title="${esc(c.desc)}">${esc(c.desc)}</small></span>
              </label>`).join("")}
          </div>
        </div>`).join("")}
      <fieldset class="mode-choice">
        <legend>How do you want to practise?</legend>
        <div class="mode-grid">
          ${[["timed", "Timed test", "1 minute per question. Answers and explanations at the end."],
             ["learning", "Learning", "No time limit. See the answer and explanation after each question."]].map(([v, t, d]) => `
            <label class="mode-card" for="mode-${v}">
              <input type="radio" name="roundMode" id="mode-${v}" value="${v}" ${db.roundModes.test === v ? "checked" : ""}>
              <span><b>${t}</b><small>${d}</small></span>
            </label>`).join("")}
        </div>
      </fieldset>
      <label class="calc-allow" for="calcAllow"><input type="checkbox" id="calcAllow" ${calcPref("test", db.roundModes.test === "learning") ? "checked" : ""}><span>Allow the calculator in this round <small>Off by default in the timed test, on in Learning mode</small></span></label>
      <label class="calc-allow" for="formatsAllow"><input type="checkbox" id="formatsAllow" ${db.newFormats ? "checked" : ""}><span>Include new question formats <small>Typed answers for some calculations, putting process steps in order, and sorting items into groups. Applies to all rounds.</small></span></label>
      <div class="setup-foot">
        <p id="setupSummary" aria-live="polite"></p>
        <div class="actions"><button class="btn" id="cancelBtn" type="button">Cancel</button><button class="btn primary lg" id="goBtn" type="button">Start round</button></div>
      </div>
    </section>`;
  const boxes = [...app.querySelectorAll(".check input")];
  const summary = document.getElementById("setupSummary"), goBtn = document.getElementById("goBtn");
  const chosen = () => boxes.filter(b => b.checked).map(b => b.value);
  const sync = () => {
    const ids = chosen();
    const n = Math.min(modeInfo("mixed").n, ids.reduce((s, id) => s + capacity(id), 0));
    const time = db.roundModes.test === "learning" ? "no time limit" : `${n} minutes`;
    const calc = calcPref("test", db.roundModes.test === "learning") ? "calculator on" : "no calculator";
    summary.textContent = ids.length ? `${n} questions · ${time} · ${calc} · ${selectionLabel(ids)}` : "Select at least one topic to start.";
    goBtn.disabled = !ids.length;
  };
  boxes.forEach(b => b.onchange = sync);
  const calcAllow = document.getElementById("calcAllow");
  app.querySelectorAll('input[name="roundMode"]').forEach(r => r.onchange = () => {
    db.roundModes.test = r.value; persist();
    calcAllow.checked = calcPref("test", r.value === "learning"); // each mode has its own calculator setting
    sync();
  });
  document.getElementById("formatsAllow").onchange = e => { db.newFormats = e.target.checked; persist(); };
  calcAllow.onchange = () => { db.calcPrefs[calcKey("test", db.roundModes.test === "learning")] = calcAllow.checked; persist(); sync(); };
  document.getElementById("descBtn").onclick = e => {
    const full = document.getElementById("setupCard").classList.toggle("short-desc") === false;
    setupFullDesc = full;
    e.target.textContent = descLabel(full); e.target.setAttribute("aria-pressed", full);
  };
  document.getElementById("allBtn").onclick = () => { boxes.forEach(b => b.checked = true); sync(); };
  document.getElementById("noneBtn").onclick = () => { boxes.forEach(b => b.checked = false); sync(); };
  app.querySelectorAll("[data-only]").forEach(l => l.onclick = () => { boxes.forEach(b => b.checked = b.dataset.group === l.dataset.only); sync(); });
  document.getElementById("cancelBtn").onclick = () => go({ name: "home" });
  document.getElementById("backHome").onclick = () => go(view.back || { name: "home" });
  goBtn.onclick = () => {
    const ids = chosen();
    db.excluded = CATEGORIES.map(c => c.id).filter(id => !ids.includes(id));
    persist();
    newRound("mixed");
  };
  sync();
}

/* Home */
function actionButtons(mode, label, primary) {
  if (db.attempts[mode]) {
    const at = db.attempts[mode], done = at.answers.filter(a => !isBlank(a)).length;
    return `<button class="btn primary" type="button" data-resume="${mode}">Resume · ${done}/${at.items.length}</button>
            <button class="btn" type="button" data-new="${mode}">New round</button>`;
  }
  return `<button class="btn ${primary ? "primary" : ""}" type="button" data-new="${mode}">${label}</button>`;
}

// One topic's row: its map level and the same detail as its map tile (last 20 answers, mistakes practice left out).
function catRow(c, L = catLevel(c.id)) {
  const w = written(c.id).length, g = gens(c.id).length;
  const nc = onlyNew() ? newCount(c.id) : null;
  const bank = nc !== null ? (nc ? `${nc} new-format question${nc > 1 ? "s" : ""}` : "No new-format questions yet")
    : w && g ? `${w} written + calculations` : w ? `${w} written` : g ? "Calculations only" : "No questions yet";
  const none = nc === 0 || !hasQuestions(c.id); // nothing to practise yet (a new category can start with its lesson only)
  const detail = levelDetail(L);
  const l = Lessons.all[c.id], hasLesson = l && l.status !== "stub";
  return `
    <div class="cl-row">
      <div class="cl-main"><h3><button class="link cat-link" type="button" data-cat-page="${c.id}">${esc(c.name)}</button></h3><p class="cl-meta">${bank}${hasLesson ? ` · <button class="link" type="button" data-learn="${c.id}">Lesson</button>` : ""}</p></div>
      <div class="cl-acc">${levelBadge(L.lvl)}${detail ? `<span class="muted">${detail}</span>` : ""}</div>
      <div class="cl-act">${none && !db.attempts[c.id] ? `<button class="btn" type="button" disabled title="${nc === 0 ? "No new-format questions in this topic yet" : "No questions in this topic yet: read the lesson for now"}">Practise</button>` : actionButtons(c.id, "Practise", false)}</div>
    </div>`;
}

/* Home: a title, a tab bar and one of four sections. The open tab is transient (not saved): a reload always lands
   on Practice, while coming back from a screen opened inside the site returns to the tab you left. The old Lessons
   page ({ name: "lessons" }, still used by Back links) now opens the Lessons tab. */
let homeTab = "practice";
// [value, full label, short label]: phones (520px and narrower) show the short label, so all four tabs fit on one line.
const HOME_TABS = [["practice", "Practice", "Practice"], ["lessons", "Lessons", "Lessons"], ["browse", "Topics", "Topics"], ["interviews", "Interviews", "Interviews"], ["progress", "Progress", "Progress"]];

function renderHome() {
  pvHide();
  meta.innerHTML = `<span>Progress is saved in this browser</span>`;
  const body = homeTab === "browse" ? renderBrowseTab() : homeTab === "progress" ? renderProgressTab() : homeTab === "lessons" ? renderLessonsTab() : homeTab === "interviews" ? renderInterviewsTab() : renderPracticeTab();
  app.innerHTML = `
    <h1 class="sr-only">Rehearse: interview practice</h1>
    <nav class="home-tabs" aria-label="Home sections">
      <div class="seg" role="group" aria-label="Home sections">
        ${HOME_TABS.map(([v, l, short]) => `<button type="button" data-home-tab="${v}" aria-pressed="${homeTab === v}" aria-label="${esc(l)}"><span class="tab-full">${esc(l)}</span><span class="tab-short" aria-hidden="true">${esc(short)}</span></button>`).join("")}
      </div>
    </nav>
    <div class="home-pane home-${homeTab}">${body}</div>`;
  wireHome();
}

// Practice: the landing section. One "Up next" card with one main button (today's interview session when an interview
// is coming up, otherwise the full test), then every other way to practise as a plain list of rows.
function renderPracticeTab() {
  const reminder = backupReminder();
  const iv = ivUpcoming()[0];
  return `
    ${reminder ? `<div class="nudge" role="status">
      <p>${esc(reminder)} Your progress is saved only in this browser.</p>
      <div class="nudge-actions"><button class="link" type="button" data-backup>Download backup</button><button class="link" type="button" data-snooze>Not now</button></div>
    </div>` : ""}
    ${goalLine()}
    <h2 class="home-label">Up next</h2>
    ${iv ? interviewCard() : testCard()}
    <h2 class="home-label">Ways to practise</h2>
    <div class="card ways">
      ${[iv ? testWay() : "", retryWay(), dueWay(), formulaWay(), sprintWay(), paperWay(), outLoudWay(), iv ? "" : interviewWay()].filter(Boolean).join("")}
    </div>`;
}

// The full test as the "Up next" card (when no interview is coming up).
function testCard() {
  const seen = CATEGORIES.reduce((s, c) => s + (db.seen[c.id] || []).length, 0), tw = totalWritten(), sel = selectedCats();
  const scope = sel.length === CATEGORIES.length ? `All ${CATEGORIES.length} topics` : `${esc(groupLabel(sel))} · ${sel.length} of ${CATEGORIES.length} topics`;
  return `<section class="card test-card">
      <div class="test-row">
        <div class="test-info">
          <p class="label">${scope}</p>
          <h2>Full test</h2>
          <ul class="facts">
            <li>${onlyNew() ? "Up to <b>20</b> questions" : "<b>20</b> questions"}</li><li>${db.roundModes.test === "learning" ? "Learning mode, no time limit" : "<b>20</b> minutes"}</li>
          </ul>
          <p class="test-seen">${seen
            ? `<span><b>${seen}</b> of ${tw} written questions seen</span><span class="bar" aria-hidden="true"><i style="width:${Math.min(100, Math.round(seen / tw * 100))}%"></i></span>`
            : `${tw} written questions, plus calculations that change every round`}</p>
        </div>
        <div class="test-actions">${actionButtons("mixed", "Start round", true)}<button class="btn" type="button" data-setup>Choose topics &amp; mode</button></div>
      </div>
    </section>`;
}

/* One row of "Ways to practise": an icon, a name, one short line and an optional badge. The whole row is one button
   (its data attribute picks the handler in wireHome); `extra` is an optional second control beside it, such as Discard.
   A row with nothing to do right now is shown without the arrow and isn't clickable. */
const WAY_ICONS = {
  test: `<path d="M9 4h6M9 4a1 1 0 0 0-1 1v1h8V5a1 1 0 0 0-1-1M8 6H6v14h12V6h-2"/><path d="m9 12.5 2 2 4-4"/>`,
  retry: `<path d="M4 12a8 8 0 1 0 2.3-5.7L4 8.6"/><path d="M4 4v4.6h4.6"/><path d="m10 10 4 4m0-4-4 4"/>`,
  due: `<path d="M20 12a8 8 0 0 1-14.3 4.9M4 12a8 8 0 0 1 14.3-4.9"/><path d="M18.5 3v4.2h-4.2M5.5 21v-4.2h4.2"/>`,
  formula: `<path d="M17 5H7l6 7-6 7h10"/>`,
  sprint: `<path d="M13 3 5 13.5h6L10 21l8-10.5h-6L13 3z"/>`,
  paper: `<path d="M14 3H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7l-4-4z"/><path d="M14 3v4h4M9 12h6M9 16h4"/>`,
  outloud: `<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>`,
  interview: `<rect x="4" y="5" width="16" height="15" rx="1.5"/><path d="M4 10h16M8 3v4M16 3v4"/>`,
};
function wayRow({ icon, name, line, badge, attr, label, extra, tone }) {
  const inner = `<span class="way-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${WAY_ICONS[icon]}</svg></span>
        <span class="way-text"><span class="way-name">${esc(name)}</span><span class="way-line">${line}</span></span>
        ${badge ? `<span class="way-badge${tone ? ` ${tone}` : ""}">${badge}</span>` : ""}`;
  return `<div class="way">
      ${attr ? `<button type="button" class="way-main" ${attr}${label ? ` aria-label="${esc(label)}"` : ""}>${inner}<span class="way-go" aria-hidden="true">›</span></button>`
        : `<div class="way-main off">${inner}</div>`}
      ${extra || ""}
    </div>`;
}
const answeredOf = at => at.answers.filter(a => !isBlank(a)).length;

function testWay() {
  const at = db.attempts.mixed;
  return wayRow({ icon: "test", name: "Full test", line: `20 questions · ${selectionLabel(selectedCats())}`,
    badge: at ? `${answeredOf(at)}/${at.items.length}` : "", tone: "go",
    attr: at ? `data-resume="mixed"` : "data-setup", label: at ? "Resume the full test" : "Set up a full test round" });
}
function retryWay() {
  const at = db.attempts[RETRY];
  if (!at) return "";
  return wayRow({ icon: "retry", name: "Mistakes practice", line: "The questions you got wrong or skipped",
    badge: `${answeredOf(at)}/${at.items.length}`, tone: "go", attr: `data-resume="${RETRY}"`, label: "Resume mistakes practice",
    extra: `<button class="link way-extra" type="button" data-discard="${RETRY}">Discard</button>` });
}
// Review: questions due in the categories the main test draws from. It starts its own round (mode DUE: only due
// questions, most overdue first, up to DUE_MAX), separate from the main test's Start / Resume.
function dueWay() {
  const due = dueQuestions().length, at = db.attempts[DUE];
  if (at) return wayRow({ icon: "due", name: "Review", line: "Review in progress", badge: `${answeredOf(at)}/${at.items.length}`, tone: "go",
    attr: `data-resume="${DUE}"`, label: "Resume review", extra: `<button class="link way-extra" type="button" data-discard="${DUE}">Discard</button>` });
  if (!db.srsEnabled) return wayRow({ icon: "due", name: "Review", line: "Review is off: turn it on in Settings", attr: "data-settings", label: "Open Settings to turn on Review" });
  if (!Object.keys(db.schedule).length) return wayRow({ icon: "due", name: "Review", line: "Questions you answer come back here: wrong ones the next day, right ones later", badge: "Nothing due" });
  if (!due) return wayRow({ icon: "due", name: "Review", line: "Nothing due in your selected topics right now", badge: "Up to date" });
  return wayRow({ icon: "due", name: "Review", line: due > DUE_MAX ? `Questions due again: the ${DUE_MAX} most overdue first` : "Questions due again, most overdue first",
    badge: `${due} due`, tone: "go", attr: `data-new="${DUE}"`, label: `Start review: ${Math.min(due, DUE_MAX)} question${due > 1 ? "s" : ""}` });
}
// Formula recall: formulas due in the recall drill (all lessons), shown only when some are due.
function formulaWay() {
  const n = db.srsEnabled ? formulaDue().length : 0;
  return n ? wayRow({ icon: "formula", name: "Formula recall", line: "Recall each formula from memory, then check it", badge: `${n} due`, tone: "go", attr: "data-drill" }) : "";
}
function sprintWay() {
  return wayRow({ icon: "sprint", name: "Mental maths sprint", line: "2 minutes of quick sums, no calculator",
    badge: db.sprints.length ? `Best ${sprintBest()}` : "", attr: "data-sprint-overview", label: "Mental maths sprint: how it works" });
}
function paperWay() {
  const l = db.paperLbos[db.paperLbos.length - 1];
  return wayRow({ icon: "paper", name: "Paper LBO", line: "A whole buyout in about 10 minutes, on paper",
    badge: l ? `Last ${l.right}/${l.n}` : "", attr: "data-paper-open" });
}
function outLoudWay() {
  const all = olPrompts(), due = all.filter(p => db.outLoudSchedule[p.id] && db.outLoudSchedule[p.id].dueAt <= Date.now()).length;
  return wayRow({ icon: "outloud", name: "Out loud", line: "Answer interview questions aloud, then check the key points",
    badge: due ? `${due} due` : "", tone: "go", attr: "data-vocal-open" });
}
function interviewWay() {
  return wayRow({ icon: "interview", name: "Interview plan", line: "Add an interview's date and role for a plan tailored to it",
    attr: db.interviews.length ? "data-iv-list" : "data-iv-new", label: db.interviews.length ? "Your interviews" : "Add an interview" });
}

// Lessons: the library. Glossary and formula sheet first, then group chips (All, or one group) and every lesson as a
// card with how many of its sections you've read. The chosen chip lasts for this visit only; nothing is saved.
const LIB_SHORT = { core: "Accounting & valuation", deals: "Deals", mkt: "Debt & markets", puzzles: "Maths & teasers", hl: "Hospitality & living" };
let lessonsFilter = "all";
const libIcon = d => `<span class="lib-tool-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${d}</svg></span>`;
function renderLessonsTab() {
  const prog = c => { const st = secTitles(Lessons.all[c.id]); return { n: st.length, r: st.filter(t => isRead(c.id, t)).length }; };
  if (lessonsFilter !== "all" && !GROUPS.some(g => g.id === lessonsFilter)) lessonsFilter = "all";
  const shown = GROUPS.filter(g => lessonsFilter === "all" || g.id === lessonsFilter);
  const chip = (id, label) => `<button type="button" class="fs-chip lib-chip" data-lib-filter="${id}" aria-pressed="${lessonsFilter === id}">${esc(label)}</button>`;
  const card = (c, g) => {
    const l = Lessons.all[c.id] || { status: "stub" }, news = lessonNews(l), p = prog(c), pct = p.n ? Math.round(p.r / p.n * 100) : 0;
    const progress = !p.n ? `<span class="muted">One page</span>`
      : p.r === p.n ? `<span class="lib-done">All ${p.n} sections read</span><span class="bar" aria-hidden="true"><i style="width:100%"></i></span>`
      : `<span>${p.r ? `<b>${p.r}</b> of ${p.n} sections read` : `${p.n} sections`}</span><span class="bar" aria-hidden="true"><i style="width:${pct}%"></i></span>`;
    return `<button type="button" class="lib-card grp-${g.family}" data-lesson="${c.id}">
        <span class="lib-name">${esc(c.name)}${news.length ? newPill(news.join(" and ").replace(/^./, s => s.toUpperCase())) : ""}${lessonStatusPill(l)}</span>
        <span class="lib-desc">${esc(c.desc)}</span>
        <span class="lib-prog">${progress}</span>
      </button>`;
  };
  return `
    <div class="lib-tools">
      <button type="button" class="lib-tool" data-glossary>${libIcon(`<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5"/><path d="M8.5 7.5h7M8.5 11h5"/>`)}<span><b>Glossary</b><small>${GL.length} terms, from accretion to yield</small></span><span class="lib-go" aria-hidden="true">›</span></button>
      <button type="button" class="lib-tool" data-formulas>${libIcon(WAY_ICONS.formula)}<span><b>Formula sheet</b><small>Every formula on one page, printable</small></span><span class="lib-go" aria-hidden="true">›</span></button>
    </div>
    <div class="lib-chips" role="group" aria-label="Show lessons from">${chip("all", "All")}${GROUPS.map(g => chip(g.id, LIB_SHORT[g.id] || g.name)).join("")}</div>
    ${shown.map(g => {
      const cats = CATEGORIES.filter(c => c.group === g.id).sort(byName);
      const tot = cats.reduce((t, c) => { const p = prog(c); return { n: t.n + p.n, r: t.r + p.r }; }, { n: 0, r: 0 });
      return `<section class="lib-group grp-${g.family}">
        <div class="lib-ghead"><h2>${esc(g.name)}</h2><span>${cats.length} lesson${cats.length > 1 ? "s" : ""}${tot.n ? ` · ${tot.r ? `${tot.r} of ${tot.n} sections read` : "none read yet"}` : ""}</span></div>
        <div class="lib-grid">${cats.map(c => card(c, g)).join("")}</div>
      </section>`; }).join("")}`;
}

// Browse categories: the category table, each group sorted A–Z by name.
// Sort options considered (only A–Z is built; a future sort switch could add the others):
//  - Alphabetical (A–Z): shipped. The simplest and most predictable to scan.
//  - Weakest first: by the user's own accuracy (db.catStats ok ÷ n, ascending). Needs a deliberate rule for
//    categories never attempted (first, as most in need of attention, or last) before it's built.
//  - By difficulty: not defined at category level yet. `lv` (1–3) exists per written question, not per category,
//    so this first needs an aggregation rule (e.g. the average lv of a category's written questions, or its share of
//    lv-3 questions). Decide that rule rather than invent one when this is revisited.
const byName = (a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" });
// Browse: each group folds; the ones you open stay open until the page is reloaded.
const browseOpen = new Set();
function renderBrowseTab() {
  const lv = Object.fromEntries(CATEGORIES.map(c => [c.id, catLevel(c.id)]));
  return `
    <div class="section-head cl-head">
      <h2>Practise one topic</h2>
      <p class="practice-summary">${practiceSummary()} · <button class="link" type="button" data-settings>Change in Settings</button></p>
    </div>
    <div class="cl">
      ${GROUPS.map(g => {
        const cats = CATEGORIES.filter(c => c.group === g.id).sort(byName), tried = cats.filter(c => lv[c.id].n).length;
        return `<details class="cl-fold grp-${g.family}" data-fold="${g.id}"${browseOpen.has(g.id) ? " open" : ""}>
          <summary class="cl-ghead"><span class="cl-gmain"><span class="cl-gname">${esc(g.name)}</span><span class="cl-glist">${cats.map(c => esc(c.name)).join(" · ")}</span></span>
            <span class="cl-gcount">${cats.length} topics${tried ? ` · ${tried} practised` : ""}</span></summary>
          <div class="cl-rows">${cats.map(c => catRow(c, lv[c.id])).join("")}</div>
        </details>`; }).join("")}
    </div>`;
}

// What a category "Practise" button will start, in words (shown on Categories; changed in the settings panel).
const practiceSummary = () => `${onlyNew() ? "Up to 10 questions" : "10 questions"} · ${db.roundModes.practice === "learning" ? "no time limit" : onlyNew() ? "1 minute each" : "10 minutes"} · ${calcPref("practice", db.roundModes.practice === "learning") ? "calculator on" : "no calculator"}`;

/* Progress map, at the top of the Progress tab: a streak strip, then every category as a tile coloured by its level.
   Saves nothing of its own: it's worked out from the answer log, sprints, paper LBOs and lesson sections read.
   A category's level comes from its last 20 answers (first tries, not mistakes practice), so it rises as you improve:
   Not started (no answers), Started (under 10 answers: too few to rate), Building (under 60% right),
   Solid (60% or more), Strong (80% or more over at least 20 answers).
   The rules live in Levels (bank.js), shared with the weak-spots report and interviews. */
const MAP_LEVELS = Levels.NAMES;
const RATE_AT = Levels.RATE_AT; // answers needed before a category is rated
const LEVEL_WINDOW = Levels.WINDOW;
const levelOf = (n, pct) => Levels.of(n, pct);
// One way to describe a level, wherever its badge or name sits beside it: "4 of 6 right · 4 more to rate",
// "95% of last 20", or "89% of last 18 · 2 more for Strong" when only the 20-answer rule holds it at Solid; "" before
// any answers. Map tiles use the short form in progressMap().
const heldBack = L => L.lvl === 3 && L.pct >= 80 && L.n < LEVEL_WINDOW;
const levelDetail = L => !L.n ? "" : L.lvl === 1 ? `${L.ok} of ${L.n} right · ${RATE_AT - L.n} more to rate`
  : `${L.pct}% of last ${L.n}${heldBack(L) ? ` · ${LEVEL_WINDOW - L.n} more for Strong` : ""}`;
// The level as it stood at a moment: answers logged up to `until` (or before it, with incl false); now by default.
function catLevel(cat, until = Infinity, incl = true) {
  const recent = db.log.filter(e => isAnswer(e) && e.cat === cat && e.mode !== RETRY && !(incl ? e.at > until : e.at >= until))
    .slice(-LEVEL_WINDOW).map(e => !!e.ok);
  const n = recent.length, ok = recent.filter(Boolean).length, pct = n ? Math.round(ok / n * 100) : null;
  return { recent, n, ok, pct, lvl: levelOf(n, pct) };
}
// How many right answers in a row would lift a category to the next level (the last 20 keep sliding along).
function rightToNext(recent, lvl) {
  const w = recent.slice();
  for (let k = 1; k <= LEVEL_WINDOW; k++) {
    w.push(true); if (w.length > LEVEL_WINDOW) w.shift();
    const n = w.length, pct = Math.round(w.filter(Boolean).length / n * 100);
    if (levelOf(n, pct) > lvl) return k;
  }
  return null;
}
// Days with any practice: answers, sprints, paper LBOs or a lesson section opened (by this device's calendar).
function activityDays() {
  const days = new Set(), add = t => { if (typeof t === "number") days.add(todayKey(t)); };
  db.log.forEach(e => isAnswer(e) && add(e.at));
  db.sprints.forEach(s => add(s.at));
  db.paperLbos.forEach(p => add(p.at));
  Object.values(db.lessonRead).forEach(o => Object.values(o || {}).forEach(add));
  return days;
}
// Days in a row up to today; today not done yet doesn't break it until the day is over.
function dayStreak(days) {
  const d = new Date();
  if (!days.has(todayKey(d.getTime()))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (days.has(todayKey(d.getTime()))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
/* Progress visuals above the map, all worked out from what's already saved (nothing new is stored):
   - the last 12 weeks, one square per day, darker the more answers that day (a lesson, sprint or paper LBO alone counts
     as a light day);
   - the 20 categories in one bar, by map level;
   - milestones: earned ones in colour, the rest locked in grey with how far along you are. */
const PV_WEEKS = 12;
/* Number pop-ups on the Progress visuals: pointing at (or tapping) anything with data-tip shows its text in a small
   bubble above it (first line in bold). Moving off, tapping elsewhere, Esc or changing screen hides it. */
const pvTip = document.createElement("div");
pvTip.className = "pv-tip"; pvTip.hidden = true; pvTip.setAttribute("aria-hidden", "true");
document.body.appendChild(pvTip);
let pvTipOn = null, pvTipTap = false;
function pvShow(el, tap) {
  if (pvTipOn) pvTipOn.classList.remove("tip-on");
  pvTipOn = el; pvTipTap = !!tap; el.classList.add("tip-on");
  const [head, ...rest] = el.dataset.tip.split("\n");
  pvTip.textContent = "";
  const b = document.createElement("b"); b.textContent = head; pvTip.append(b);
  rest.forEach(t => { const s = document.createElement("span"); s.textContent = t; pvTip.append(s); });
  pvTip.hidden = false;
  const r = el.getBoundingClientRect(), w = pvTip.offsetWidth, h = pvTip.offsetHeight;
  const x = Math.max(8, Math.min(r.left + r.width / 2 - w / 2, document.documentElement.clientWidth - w - 8));
  const y = r.top - h - 8 < 8 ? r.bottom + 8 : r.top - h - 8;
  pvTip.style.left = `${x + scrollX}px`; pvTip.style.top = `${y + scrollY}px`;
}
function pvHide() {
  if (pvTipOn) pvTipOn.classList.remove("tip-on");
  pvTipOn = null; pvTipTap = false; pvTip.hidden = true;
}
const tipTarget = e => { const t = e.target.closest && e.target.closest("[data-tip]"); return t && app.contains(t) ? t : null; };
document.addEventListener("pointerover", e => { if (e.pointerType === "mouse") { const t = tipTarget(e); if (t && t !== pvTipOn) pvShow(t); } });
document.addEventListener("pointerout", e => { if (e.pointerType === "mouse" && pvTipOn && !pvTipTap && !(e.relatedTarget && pvTipOn.contains(e.relatedTarget)) && tipTarget(e) === pvTipOn) pvHide(); });
document.addEventListener("click", e => { const t = tipTarget(e); if (!t) return pvHide(); if (t === pvTipOn && pvTipTap) pvHide(); else pvShow(t, true); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && pvTipOn) pvHide(); });
addEventListener("resize", () => pvTipOn && pvHide());
function longestStreak(days) {
  let best = 0, run = 0, prev = null;
  [...days].sort().forEach(k => {
    const t = new Date(k + "T12:00:00").getTime();
    run = prev != null && Math.round((t - prev) / 864e5) === 1 ? run + 1 : 1;
    best = Math.max(best, run); prev = t;
  });
  return best;
}
// What you did on each day: answers (and how many right), lesson sections opened, sprints and paper LBOs.
/* Daily goal: a target you choose in Settings (Off, 10, 20 or 40 a day). A question answered counts 1, a mental maths
   sprint 5, a paper LBO 10, an Out loud answer checked 3 and a lesson section read 2. Counted from what's already saved;
   a day runs midnight to midnight, like the streak. Shown as a ring on Practice and Progress. */
const GOAL_CHOICES = [0, 10, 20, 40];
const GOAL_PTS = { answers: 1, sprints: 5, papers: 10, loud: 3, read: 2 };
const GOAL_RULE = "A question answered counts 1, a mental maths sprint 5, a paper LBO 10, an Out loud answer checked 3 and a lesson section read 2.";
function goalDays() {
  const out = {}, add = (t, k) => { if (typeof t !== "number") return; const d = (out[todayKey(t)] ||= { pts: 0, answers: 0, sprints: 0, papers: 0, loud: 0, read: 0 }); d[k]++; d.pts += GOAL_PTS[k]; };
  db.log.forEach(e => isAnswer(e) && add(e.at, "answers"));
  db.sprints.forEach(r => add(r.at, "sprints"));
  db.paperLbos.forEach(r => add(r.at, "papers"));
  db.outLoudLog.forEach(r => add(r.at, "loud"));
  Object.values(db.lessonRead).forEach(o => Object.values(o || {}).forEach(t => add(t, "read")));
  return out;
}
const goalToday = () => goalDays()[todayKey()] || { pts: 0 };
// What made up a day's count, e.g. "8 answers + 1 sprint".
function goalWhat(d) {
  const pl = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  const parts = [d.answers && pl(d.answers, "answer", "answers"), d.sprints && pl(d.sprints, "sprint", "sprints"), d.papers && pl(d.papers, "paper LBO", "paper LBOs"),
    d.loud && pl(d.loud, "Out loud answer", "Out loud answers"), d.read && pl(d.read, "lesson section", "lesson sections")].filter(Boolean);
  return parts.length ? parts.join(" + ") : "Nothing yet";
}
function goalRing(pts, goal, size) {
  const R = 15, C = 2 * Math.PI * R, f = Math.min(1, pts / goal);
  return `<svg class="goal-ring${pts >= goal ? " done" : ""}" viewBox="0 0 36 36" width="${size}" height="${size}" aria-hidden="true"><circle cx="18" cy="18" r="${R}" class="goal-bg"/>${f ? `<circle cx="18" cy="18" r="${R}" class="goal-fg" stroke-dasharray="${(C * f).toFixed(2)} ${C.toFixed(2)}" transform="rotate(-90 18 18)"/>` : ""}${pts >= goal ? `<path d="m12.5 18.5 3.5 3.5 7-7.5" class="goal-tick"/>` : ""}</svg>`;
}
const goalTip = (t, g) => `Today: ${t.pts} of ${g}\n${goalWhat(t)}\n${GOAL_RULE}`;
// The slim line above "Up next" on Practice.
function goalLine() {
  const g = db.dailyGoal; if (!g) return "";
  const t = goalToday(), done = t.pts >= g;
  return `<div class="goal-line${done ? " done" : ""}">
      <span class="goal-main" data-tip="${esc(goalTip(t, g))}">${goalRing(t.pts, g, 28)}<span>${done ? `<b>Daily goal reached</b> · ${t.pts} of ${g} today` : `<b>${t.pts} of ${g} today</b> · ${g - t.pts} to go`}</span></span>
      <button class="link" type="button" data-settings>Change</button>
    </div>`;
}
function dayInfo() {
  const info = {}, get = t => (info[todayKey(t)] ||= { n: 0, ok: 0, read: 0, sprints: 0, papers: 0 });
  db.log.forEach(e => { if (isAnswer(e) && typeof e.at === "number") { const d = get(e.at); d.n++; if (e.ok) d.ok++; } });
  Object.values(db.lessonRead).forEach(o => Object.values(o || {}).forEach(t => { if (typeof t === "number") get(t).read++; }));
  db.sprints.forEach(r => { if (typeof r.at === "number") get(r.at).sprints++; });
  db.paperLbos.forEach(r => { if (typeof r.at === "number") get(r.at).papers++; });
  return info;
}
// The pop-up text for a day: the date, then its answers, then anything else done that day.
function dayTip(date, d) {
  const head = date.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  if (!d) return `${head}\nNo practice`;
  const pl = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  const lines = [d.n ? `${pl(d.n, "answer", "answers")} · ${d.ok} right (${Math.round(d.ok / d.n * 100)}%)` : ""];
  const extra = [d.read && pl(d.read, "lesson section read", "lesson sections read"), d.sprints && pl(d.sprints, "sprint", "sprints"), d.papers && pl(d.papers, "paper LBO", "paper LBOs")].filter(Boolean);
  if (extra.length) lines.push((d.n ? "+ " : "") + extra.join(", "));
  return [head, ...lines.filter(Boolean)].join("\n");
}
function activityGrid(days) {
  const info = dayInfo(), gd = db.dailyGoal ? goalDays() : {}, met = k => !!db.dailyGoal && !!gd[k] && gd[k].pts >= db.dailyGoal;
  const shade = n => n >= 50 ? 4 : n >= 25 ? 3 : n >= 10 ? 2 : 1;
  const today = new Date(); today.setHours(12, 0, 0, 0);
  const start = new Date(today); start.setDate(start.getDate() - ((today.getDay() + 6) % 7) - (PV_WEEKS - 1) * 7); // a Monday
  const cells = [];
  let on = 0;
  for (let i = 0; i < PV_WEEKS * 7; i++) {
    const d = new Date(start); d.setDate(start.getDate() + i);
    const k = todayKey(d.getTime()), n = info[k] ? info[k].n : 0;
    if (d > today) { cells.push(`<i class="pv-cell future"></i>`); continue; }
    const lvl = n ? shade(n) : days.has(k) ? 1 : 0;
    if (lvl) on++;
    cells.push(`<i class="pv-cell s${lvl}${met(k) ? " goal" : ""}" data-tip="${esc(dayTip(d, days.has(k) || n ? info[k] : null) + (met(k) ? "\nGoal met" : ""))}"></i>`);
  }
  const months = []; // a month label over the first week that starts in it
  for (let w = 0; w < PV_WEEKS; w++) {
    const d = new Date(start); d.setDate(start.getDate() + w * 7);
    const prev = new Date(d); prev.setDate(d.getDate() - 7);
    months.push(w === 0 || prev.getMonth() !== d.getMonth() ? d.toLocaleDateString("en-GB", { month: "short" }) : "");
  }
  const best = longestStreak(days);
  return `<section class="card pv-card">
      <div class="pv-head"><h2>Last 12 weeks</h2><span class="muted">${on} day${on === 1 ? "" : "s"} practised${best > 1 ? ` · longest streak ${best} days` : ""}</span></div>
      <div class="pv-heat" role="img" aria-label="Practised on ${on} of the last ${PV_WEEKS * 7} days">
        <div class="pv-months" aria-hidden="true">${months.map(m => `<span>${m}</span>`).join("")}</div>
        <div class="pv-wd" aria-hidden="true"><span>M</span><span></span><span>W</span><span></span><span>F</span><span></span><span></span></div>
        <div class="pv-grid">${cells.join("")}</div>
      </div>
      <p class="pv-scale" aria-hidden="true">Less <i class="pv-cell s0"></i><i class="pv-cell s1"></i><i class="pv-cell s2"></i><i class="pv-cell s3"></i><i class="pv-cell s4"></i> More${db.dailyGoal ? `<span class="pv-goalkey"><i class="pv-cell s2 goal"></i> Goal met</span>` : ""}</p>
    </section>`;
}
function levelsBar(levels) {
  const n = [0, 0, 0, 0, 0];
  Object.values(levels).forEach(L => n[L.lvl]++);
  const order = [4, 3, 2, 1, 0];
  const tip = i => { const names = CATEGORIES.filter(c => levels[c.id].lvl === i).map(c => c.name).sort((a, b) => a.localeCompare(b));
    return esc(`${n[i]} ${MAP_LEVELS[i].toLowerCase()}${names.length ? `\n${names.join(", ")}` : ""}`); };
  return `<section class="card pv-card">
      <div class="pv-head"><h2>Your ${CATEGORIES.length} topics</h2><span class="muted">${n[4] + n[3]} solid or strong</span></div>
      <div class="pv-levels" role="img" aria-label="${order.map(i => `${n[i]} ${MAP_LEVELS[i].toLowerCase()}`).join(", ")}">${order.filter(i => n[i]).map(i => `<i class="lv-${i}" style="flex:${n[i]}" data-tip="${tip(i)}"></i>`).join("")}</div>
      <ul class="pv-lkey">${order.map(i => `<li${n[i] ? ` data-tip="${tip(i)}"` : ""}><i class="lv-${i}"></i><b>${n[i]}</b> ${MAP_LEVELS[i].toLowerCase()}</li>`).join("")}</ul>
    </section>`;
}
const MS_ICONS = {
  flag: `<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>`,
  target: `<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="0.6"/>`,
  stack: `<path d="m12 3 9 5-9 5-9-5 9-5z"/><path d="m3 13 9 5 9-5"/>`,
  flame: `<path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.4 2.5-5.4 3.6-8.3.8 1.7 1.5 2.5 2.7 3.1C12.2 6.9 13.2 4.6 15 3c.4 3.1 3.5 5.6 3.5 10.6 0 4.6-2.8 7.4-6.5 7.4z"/>`,
  calendar: `<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>`,
  star: `<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9L12 3.5z"/>`,
  grid: `<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>`,
  book: `<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5"/>`,
  trophy: `<path d="M8 4h8v5a4 4 0 0 1-8 0V4z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7"/>`,
};
// The 12 milestones as [name, icon, earned, hint], from saved progress.
function msList(days, levels) {
  const answers = db.log.filter(isAnswer).length, best = longestStreak(days);
  const strong = Object.values(levels).filter(L => L.lvl === 4).length, solid = Object.values(levels).filter(L => L.lvl >= 3).length;
  const lessonDone = CATEGORIES.some(c => { const t = secTitles(Lessons.all[c.id]); return t.length && t.every(x => isRead(c.id, x)); });
  const testBest = (db.totals.mixed && db.totals.mixed.best) || 0, sprintTop = db.sprints.reduce((m, r) => Math.max(m, r.ok || 0), 0);
  return [
    ["First round", MS_ICONS.flag, roundsPlayed(db) >= 1, "Finish a round"],
    ["100 answers", MS_ICONS.target, answers >= 100, `${answers} of 100`],
    ["500 answers", MS_ICONS.stack, answers >= 500, `${answers} of 500`],
    ["7-day streak", MS_ICONS.flame, best >= 7, `Best so far: ${best} day${best === 1 ? "" : "s"}`],
    ["30 days practised", MS_ICONS.calendar, days.size >= 30, `${days.size} of 30`],
    ["First Strong topic", MS_ICONS.star, strong >= 1, "80%+ over 20 answers"],
    ["5 topics Solid", MS_ICONS.grid, solid >= 5, `${solid} of 5`],
    ["A lesson fully read", MS_ICONS.book, lessonDone, "Every section of one lesson"],
    ["Full test 80%+", MS_ICONS.trophy, testBest >= 80, testBest ? `Best so far: ${testBest}%` : "Not taken yet"],
    ["Sprint: 15 right", WAY_ICONS.sprint, sprintTop >= 15, sprintTop ? `Best so far: ${sprintTop}` : "Try a sprint"],
    ["First paper LBO", WAY_ICONS.paper, db.paperLbos.length >= 1, "Finish one"],
    ["First answer out loud", WAY_ICONS.outloud, db.outLoudLog.length >= 1, "Check one answer"],
  ];
}
const msEarned = () => new Set(msList(activityDays(), Object.fromEntries(CATEGORIES.map(c => [c.id, catLevel(c.id)]))).filter(m => m[2]).map(m => m[0]));
/* Interview prep trends: the mental maths sprint and the paper LBO, from the records the site already keeps (the
   last 30 of each). A small line chart in the category page's style: one dot per attempt, oldest on the left, with a
   pop-up for each dot. Shown as two cards on the Progress tab, and the paper LBO chart on the Paper LBO page too. */
const PREP_N = 15; // attempts shown on a trend chart
const shortDay = t => new Date(t).toLocaleDateString(undefined, { day: "numeric", month: "short" });
const longDay = t => new Date(t).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "long" });
// pts: [{ at, y (0–100, height), tip, cls }]; guides: [[height, label html]]; what: the x-axis middle label.
function trendPlot(pts, guides, what) {
  const x = i => 3 + i * 82 / (pts.length - 1); // the right edge is kept for the guide labels
  return `<div class="ct-chart">
      <div class="ct-plot">
        ${guides.map(([at, label]) => `<span class="ct-guide" style="bottom:${at}%"><i>${label}</i></span>`).join("")}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts.map((p, i) => `${x(i).toFixed(2)},${(100 - p.y).toFixed(2)}`).join(" ")}" vector-effect="non-scaling-stroke"/></svg>
        ${pts.map((p, i) => `<i class="ct-pt${p.cls ? ` ${p.cls}` : ""}" style="left:${x(i)}%;bottom:${p.y}%" data-tip="${esc(p.tip)}"></i>`).join("")}
      </div>
      <div class="ct-x"><span>${shortDay(pts[0].at)}</span><span>${pts.length} ${what}</span><span>${shortDay(pts[pts.length - 1].at)}</span></div>
    </div>`;
}
const prepStats = cells => `<div class="prep-stats">${cells.map(([label, value, sub]) => `<div><span class="pm-label">${label}</span><b>${value}</b>${sub ? `<span class="pm-label">${sub}</span>` : ""}</div>`).join("")}</div>`;
function sprintTrend() {
  const runs = db.sprints.slice(-PREP_N), best = sprintBest();
  if (runs.length < 2) return `<p class="muted prep-wait">After two sprints, your trend shows here.</p>`;
  const max = Math.max(10, Math.ceil(Math.max(...runs.map(r => r.ok)) / 5) * 5);
  return trendPlot(runs.map(r => ({ at: r.at, y: r.ok / max * 100,
    tip: `${longDay(r.at)}\n${r.ok} right of ${r.answered} answered${r.answered ? `\n${Math.round(r.ok / r.answered * 100)}% accuracy` : ""}${r.ok === best ? "\nYour best" : ""}` })),
    [[best / max * 100, `Best ${best}`]], "sprints");
}
function paperTrend() {
  const runs = db.paperLbos.slice(-PREP_N);
  if (runs.length < 2) return `<p class="muted prep-wait">After two paper LBOs, your trend shows here.</p>`;
  const over = r => { const p = paperById(r.v); return !!p && r.ms > p.minutes * 60000; };
  return trendPlot(runs.map(r => { const p = paperById(r.v);
    return { at: r.at, y: r.right / r.n * 100, cls: over(r) ? "over" : "",
      tip: `${longDay(r.at)}\n${p ? p.name : r.v}: ${r.right} of ${r.n} right\n${paperTime(r.ms)}${over(r) ? `, over the ${p.minutes} minutes` : p ? ` of ${p.minutes} minutes` : ""}` }; }),
    [[50, "50%"]], "paper LBOs")
    + (runs.some(over) ? `<p class="sp-legend prep-legend"><span class="sp-item"><span class="prep-key over"></span>Over the time limit</span></p>` : "");
}
function prepRow() {
  const sp = db.sprints, pl = db.paperLbos, lastS = sp[sp.length - 1], lastP = pl[pl.length - 1];
  const inTime = pl.filter(r => { const p = paperById(r.v); return p && r.ms <= p.minutes * 60000; }).length;
  const sprint = sp.length ? `${prepStats([["Best", sprintBest(), "sums right"], ["Last", lastS.ok, shortDay(lastS.at)], ["Sprints", sp.length, sp.length === 30 ? "last 30 kept" : "done"]])}${sprintTrend()}`
    : `<p class="muted prep-wait">Not tried yet. Two minutes of quick sums without a calculator, as interviewers ask them.</p>`;
  const paperCard = pl.length ? `${prepStats([["Last", `${lastP.right} of ${lastP.n}`, paperTime(lastP.ms)], ["Cases tried", `${new Set(pl.map(r => r.v)).size} of ${Bank.papers.length}`, ""], ["In time", `${inTime} of ${pl.length}`, "attempts"]])}${paperTrend()}`
    : `<p class="muted prep-wait">Not tried yet. A whole buyout on paper, against the clock, as in a private equity interview.</p>`;
  return `<div class="ct-row prep-row">
      <section class="card pv-card prep-card">
        <div class="pv-head"><h2>Mental maths sprint</h2><button class="link" type="button" data-sprint-overview>${sp.length ? "Open" : "Try it"} ›</button></div>
        ${sprint}
      </section>
      <section class="card pv-card prep-card">
        <div class="pv-head"><h2>Paper LBO</h2><button class="link" type="button" data-paper-open>${pl.length ? "Open" : "Try it"} ›</button></div>
        ${paperCard}
      </section>
    </div>`;
}
function milestones(days, levels) {
  const list = msList(days, levels), got = list.filter(m => m[2]).length;
  const icon = d => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  return `<section class="card pv-card pv-ms">
      <div class="pv-head"><h2>Milestones</h2><span class="muted">${got} of ${list.length}</span></div>
      <ul class="pv-badges">${list.map(([name, ic, ok, hint]) => `<li class="pv-badge${ok ? " on" : ""}">
          <span class="pv-medal">${icon(ic)}</span><span class="pv-bname">${name}</span><span class="pv-bhint">${ok ? "Earned" : hint}</span></li>`).join("")}</ul>
    </section>`;
}
function progressMap() {
  const days = activityDays(), streak = dayStreak(days);
  const week = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return d; });
  const weekOn = week.filter(d => days.has(todayKey(d.getTime()))).length;
  const since = Date.now() - 7 * 864e5, recent = db.log.filter(e => isAnswer(e) && e.at >= since), recentOk = recent.filter(e => e.ok).length;
  const levels = Object.fromEntries(CATEGORIES.map(c => [c.id, catLevel(c.id)]));
  const tile = c => {
    const L = levels[c.id], q = hasQuestions(c.id);
    const sub = !q && !L.n ? "Lesson only" : L.lvl === 1 ? levelDetail(L) : !L.n ? "Not started" : heldBack(L) ? `${L.pct}% · ${LEVEL_WINDOW - L.n} more for Strong` : `${L.pct}% · ${MAP_LEVELS[L.lvl]}`;
    return `<button type="button" class="pm-tile lv-${L.lvl}" data-cat-page="${c.id}">
      <span class="pm-name">${esc(c.name)}</span><span class="pm-sub">${sub}</span></button>`;
  };
  return `
    <section class="pm-strip pv-sum${db.dailyGoal ? " has-goal" : ""}" aria-label="Today, your streak, this week and the full test">
      ${(() => { const g = db.dailyGoal; if (!g) return ""; const t = goalToday(), done = t.pts >= g;
        return `<div class="pm-stat pm-goal${done ? " done" : ""}" data-tip="${esc(goalTip(t, g))}"><span class="pm-label">Today</span>
          <span class="pm-goal-row">${goalRing(t.pts, g, 36)}<b>${t.pts} of ${g}</b></span><span class="pm-label">${done ? "Goal reached" : `${g - t.pts} to go`}</span></div>`; })()}
      <div class="pm-stat"><span class="pm-label">Day streak</span><b>${streak} day${streak === 1 ? "" : "s"}</b>
        <span class="pm-dots" role="img" aria-label="Practised on ${weekOn} of the last 7 days">${(() => { const info = dayInfo(); return week.map(d => { const k = todayKey(d.getTime()); return `<i class="${days.has(k) ? "on" : ""}" data-tip="${esc(dayTip(d, days.has(k) ? info[k] : null))}"></i>`; }).join(""); })()}</span></div>
      <div class="pm-stat"><span class="pm-label">Answers, last 7 days</span><b>${recent.length}</b>
        <span class="pm-label">${recent.length ? `${recentOk} right` : "Practise to fill this in"}</span></div>
      ${(() => { // the full test's record (it had its own card before the map)
        const t = db.totals.mixed, hist = db.history.mixed || [], last = hist[hist.length - 1];
        return `<div class="pm-stat pm-full"><span class="pm-label">Full test${last ? ", last round" : ""}</span><b>${last ? `${last.pct}%` : "–"}</b>
          <span class="pm-label">${t ? `Best ${t.best}% · ${t.rounds} round${t.rounds > 1 ? "s" : ""}` : "Not taken yet"}</span>
          ${last ? `<button class="link pm-link" type="button" data-review="mixed">Review last round</button>` : ""}</div>`;
      })()}
    </section>
    <div class="pv-row">${activityGrid(days)}${levelsBar(levels)}</div>
    <section class="card settings-card pm-card">
      <div class="pm-head"><h2>Your map</h2>${db.log.some(isAnswer) ? `<button class="link" type="button" data-report>Weak-spots report ›</button>` : ""}</div>
      <p class="muted pm-intro">Each topic's level comes from your last 20 answers in it. Tap one to see its page: your trend, what's next and where you slip.</p>
      ${GROUPS.map(g => {
        const cats = CATEGORIES.filter(c => c.group === g.id).sort(byName);
        return `<div class="pm-group">
          <h3 class="pm-gname">${esc(g.name)}</h3>
          <div class="pm-row">${cats.map(tile).join("")}</div>
        </div>`;
      }).join("")}
      <p class="pm-legend">${MAP_LEVELS.map((l, i) => `<span><i class="lv-${i}"></i>${l}${["", " · under 10 answers", " · under 60%", " · 60–79%", " · 80%+ over 20 answers"][i]}</span>`).join("")}</p>
    </section>
    ${prepRow()}
    ${milestones(days, levels)}`;
}
// How a finished round moved its categories on the map, from just before it to just after (its answers are logged with
// the round's time, so an old round shows what it changed then). Mistakes practice doesn't count towards levels.
function levelChanges(r, mode) {
  if (mode === RETRY || !db.log.some(e => isAnswer(e) && e.at === r.at)) return [];
  return [...new Set(r.items.map(it => it.cat))]
    .map(cat => ({ cat, from: catLevel(cat, r.at, false).lvl, to: catLevel(cat, r.at, true).lvl }))
    .filter(c => c.from !== c.to);
}
/* Results summary: a score ring, then what the round changed. Levels come from the answer log (so an old round shows
   what it changed then); the streak, a new best and milestones are compared with a snapshot taken just before the round
   was scored (roundBefore), so they show only right after finishing. Nothing is saved. */
function roundBefore(mode) {
  const days = activityDays(), h = db.history[mode] || [], t = db.totals[mode];
  return { ms: [...msEarned()], streak: dayStreak(days), today: days.has(todayKey()), best: t && t.rounds ? t.best : null, last: h.length ? h[h.length - 1].pct : null, goal: goalToday().pts };
}
function scoreRing(r) {
  const R = 40, c = 2 * Math.PI * R, len = c * r.pct / 100, tone = r.pct >= 60 ? "good" : "amber"; // the map's colours: Building (amber) under 60%
  return `<svg class="rs-ring ${tone}" viewBox="0 0 100 100" width="104" height="104" role="img" aria-label="${r.correct} of ${r.total} right, ${r.pct}%">
      <circle cx="50" cy="50" r="${R}" class="rs-ring-bg"/>
      ${r.pct > 0 ? `<circle cx="50" cy="50" r="${R}" class="rs-ring-fg" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${(c - len).toFixed(1)}" data-c="${c.toFixed(1)}" transform="rotate(-90 50 50)"/>` : ""}
      <text x="50" y="50" text-anchor="middle" class="rs-ring-n">${r.correct}<tspan class="rs-ring-of">/${r.total}</tspan></text>
      <text x="50" y="66" text-anchor="middle" class="rs-ring-l">${r.pct}%</text>
    </svg>`;
}
const RS_ICONS = {
  up: `<path d="M4 17 10 11l4 4 6-7"/><path d="M15 8h5v5"/>`,
  down: `<path d="M4 7l6 6 4-4 6 7"/><path d="M15 16h5v-5"/>`,
  map: `<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><path d="m14.5 17 2 2 3.5-3.5"/>`,
  better: `<path d="M7 17 17 7"/><path d="M9 7h8v8"/>`,
};
function roundSummary(r, mode, before) {
  const icon = d => `<span class="rs-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg></span>`;
  const badge = l => `<span class="pm-badge lv-${l}">${MAP_LEVELS[l]}</span>`;
  const rows = [];
  const row = (kind, ic, html) => rows.push(`<li class="rs-row ${kind}" style="--i:${rows.length}">${icon(ic)}<span class="rs-txt">${html}</span></li>`);
  // Levels: up, first level, new on the map, then (quietly) any that slipped.
  const ch = levelChanges(r, mode), nm = c => esc(catById(c.cat).name);
  const up = ch.filter(c => c.from >= 2 && c.to > c.from), rated = ch.filter(c => c.from <= 1 && c.to >= 2);
  const fresh = ch.filter(c => c.from === 0 && c.to === 1), down = ch.filter(c => c.to < c.from);
  up.forEach(c => row("good", RS_ICONS.up, `<b>Level up</b> · ${nm(c)} <span class="rs-lv">${badge(c.from)}<span aria-hidden="true">→</span><span class="sr-only">to</span>${badge(c.to)}</span>`));
  rated.forEach(c => row("good", MS_ICONS.star, `<b>First level</b> · ${nm(c)} <span class="rs-lv">${badge(c.to)}</span>`));
  if (fresh.length === 1) fresh.forEach(c => row("good", RS_ICONS.map, `<b>On your map</b> · ${nm(c)}: ${RATE_AT - catLevel(c.cat, r.at, true).n} more answers to get its first level`));
  else if (fresh.length) { // several new topics: one line, not one per topic
    const names = fresh.slice(0, 3).map(nm).join(", ") + (fresh.length > 3 ? ` and ${fresh.length - 3} more` : "");
    row("good", RS_ICONS.map, `<b>On your map</b> · ${fresh.length} new topics: ${names}. Each gets its first level at ${RATE_AT} answers.`);
  }
  if (before) {
    const now = activityDays(), streak = dayStreak(now);
    const g = db.dailyGoal, pts = goalToday().pts;
    if (g && before.goal != null && before.goal < g && pts >= g) row("good", MS_ICONS.target, `<b>Daily goal reached</b> · ${pts} of ${g} today`);
    if (!before.today && now.has(todayKey())) row("warm", MS_ICONS.flame, streak > 1 ? `<b>Day streak: ${streak} days</b> · your first practice today` : `<b>Day streak started</b> · come back tomorrow to keep it going`);
    if (mode === "mixed" || catById(mode)) {
      if (before.best != null && r.pct > before.best) row("good", MS_ICONS.trophy, `<b>New best: ${r.pct}%</b> · was ${before.best}%`);
      else if (before.last != null && r.pct > before.last) row("good", RS_ICONS.better, `<b>+${r.pct - before.last} points</b> on your last round (${before.last}%)`);
    }
    const had = new Set(before.ms);
    msList(now, Object.fromEntries(CATEGORIES.map(c => [c.id, catLevel(c.id)]))).filter(m => m[2] && !had.has(m[0]))
      .forEach(m => row("good medal", m[1], `<b>Milestone</b> · ${esc(m[0])}`));
  }
  down.forEach(c => row("quiet", RS_ICONS.down, `${nm(c)} slipped <span class="rs-lv">${badge(c.from)}<span aria-hidden="true">→</span><span class="sr-only">to</span>${badge(c.to)}</span>`));
  // Nothing moved: how close the nearest next level is, among this round's categories (right after finishing only).
  const nextOnly = !rows.length && !!before && mode !== RETRY;
  if (nextOnly) {
    const next = [...new Set(r.items.map(it => it.cat))].map(cat => {
      const L = catLevel(cat);
      if (L.lvl === 1) return { cat, k: RATE_AT - L.n, first: true };
      const k = L.lvl >= 2 && L.lvl < 4 ? rightToNext(L.recent, L.lvl) : null;
      return k ? { cat, k, to: L.lvl + 1 } : null;
    }).filter(Boolean).sort((a, b) => a.k - b.k)[0];
    if (next) row("quiet", MS_ICONS.target, next.first
      ? `<b>${next.k} more answer${next.k > 1 ? "s" : ""}</b> in ${esc(catById(next.cat).name)} to get its first level`
      : `<b>${next.k} more right answer${next.k > 1 ? "s" : ""} in a row</b> lifts ${esc(catById(next.cat).name)} to ${MAP_LEVELS[next.to]}`);
  }
  if (!rows.length) return "";
  const first = (up[0] || rated[0] || fresh[0] || down[0] || {}).cat;
  return `<div class="rs-changes">
      <h2 class="rs-head">${nextOnly ? "Next step" : "What this round changed"}</h2>
      <ul class="rs-rows">${rows.join("")}</ul>
      ${first ? `<button class="link" type="button" data-see-map="${first}">See your map</button>` : ""}
    </div>`;
}

/* Category page: one category's level, last 20 answers, trend, questions seen, difficulty split and frequent slips.
   Opened from a map tile, the Categories list or a results page; Back returns there. Worked out from the answer log
   and lessons read (mistakes practice isn't counted, as on the map). Nothing is saved. */
function wireCatPages(back) {
  app.querySelectorAll("[data-cat-page]").forEach(b => b.onclick = () => go({ name: "category", cat: b.dataset.catPage, back }));
}
// What would lift a category to its next level, in one sentence.
function levelNext(cat, L) {
  const q = hasQuestions(cat), l = Lessons.all[cat], hasLesson = l && l.status !== "stub";
  const k = L.lvl >= 2 && L.lvl < 4 ? rightToNext(L.recent, L.lvl) : null;
  return !q ? "No practice questions in this topic yet: read the lesson for now."
    : L.lvl === 0 ? `Practise a round to get your first level${hasLesson ? ", or read the lesson first" : ""}.`
    : L.lvl === 1 ? `${RATE_AT - L.n} more answer${RATE_AT - L.n > 1 ? "s" : ""} to get its first level (Building, Solid or Strong, from how many are right).`
    : L.lvl === 4 ? "Keep it there: a run of wrong answers brings it down, and Review brings these questions back."
    : k ? `${k} more right answer${k > 1 ? "s" : ""} in a row to reach ${MAP_LEVELS[L.lvl + 1]}.` : `Keep practising to reach ${MAP_LEVELS[L.lvl + 1]}.`;
}
const CT_ROUNDS = 15; // rounds shown on the trend chart
const roundKind = m => m === "mixed" ? "Full test" : m === DUE ? "Review" : m === PLAN ? "Interview plan" : "Topic practice";
function renderCategory() {
  const c = catById(view.cat), back = view.back || { name: "home" };
  if (!c) { go({ name: "home" }, "replace"); return; }
  const g = groupById(c.group), L = catLevel(c.id), q = hasQuestions(c.id), l = Lessons.all[c.id], hasLesson = l && l.status !== "stub";
  const secs = hasLesson ? secTitles(l) : [], read = secs.filter(t => isRead(c.id, t)).length;
  const all = db.log.filter(e => isAnswer(e) && e.cat === c.id && e.mode !== RETRY), okAll = all.filter(e => e.ok).length;
  const w = written(c.id), wIds = new Set(w.map(x => x.id)), seen = new Set(all.filter(e => wIds.has(e.qid)).map(e => e.qid)).size;
  const pct = (a, b) => Math.round(a / b * 100), bar = (p, cls = "") => `<span class="bar${cls}" aria-hidden="true"><i style="width:${p}%"></i></span>`;
  const short = t => new Date(t).toLocaleDateString(undefined, { day: "numeric", month: "short" });

  // Rounds that included this category, oldest first, with the last-20 score just after each.
  const byAt = new Map();
  all.forEach(e => { const r = byAt.get(e.at) || { at: e.at, mode: e.mode, n: 0, ok: 0 }; r.n++; if (e.ok) r.ok++; byAt.set(e.at, r); });
  const rounds = [...byAt.values()].sort((a, b) => a.at - b.at).slice(-CT_ROUNDS).map(r => ({ ...r, after: catLevel(c.id, r.at, true) }));
  const trend = rounds.length < 2 ? `<p class="muted">After two rounds with this topic, your trend shows here.</p>` : (() => {
    const x = i => 3 + i * 82 / (rounds.length - 1), y = r => r.after.pct; // the right edge is kept for the Solid/Strong labels
    return `<div class="ct-chart">
        <div class="ct-plot">
          <span class="ct-guide" style="bottom:80%"><i>80%<span> Strong</span></i></span>
          <span class="ct-guide" style="bottom:60%"><i>60%<span> Solid</span></i></span>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="${rounds.map((r, i) => `${x(i).toFixed(2)},${(100 - y(r)).toFixed(2)}`).join(" ")}" vector-effect="non-scaling-stroke"/></svg>
          ${rounds.map((r, i) => `<i class="ct-pt" style="left:${x(i)}%;bottom:${y(r)}%" data-tip="${esc(`${new Date(r.at).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "long" })}\n${roundKind(r.mode)}: ${r.ok} of ${r.n} right here\nLast ${r.after.n}: ${r.after.pct}% right`)}"></i>`).join("")}
        </div>
        <div class="ct-x"><span>${short(rounds[0].at)}</span><span>${rounds.length} rounds</span><span>${short(rounds[rounds.length - 1].at)}</span></div>
      </div>`;
  })();

  // Difficulty: written questions carry a level (calculations get new numbers each round, so they're left out).
  const lvOf = new Map([...w, ...(Bank.formats[c.id] || [])].map(x => [x.id, x.lv]));
  const diff = [1, 2, 3].map(k => { const es = all.filter(e => lvOf.get(e.qid) === k); return { k, n: es.length, ok: es.filter(e => e.ok).length }; });
  const traps = Object.entries(all.reduce((m, e) => { if (!e.ok && e.trap) m[e.trap] = (m[e.trap] || 0) + 1; return m; }, {})).sort((a, b) => b[1] - a[1]).slice(0, 3);
  const trapText = k => { const t = TRAPS[k] || k; return t[0].toUpperCase() + t.slice(1); };

  meta.innerHTML = `<button class="link" id="backLink" type="button">Back</button>`;
  app.innerHTML = `
    <header class="lesson-head cat-head grp-${g.family}">
      <p class="lh-kicker">${esc(g.name)}<span class="pm-badge lv-${L.lvl}">${MAP_LEVELS[L.lvl]}</span></p>
      <h1>${esc(c.name)}</h1>
      <p class="lh-desc">${esc(c.desc)}</p>
      <div class="lh-tools">${q ? actionButtons(c.id, "Practise", true) : ""}${hasLesson ? `<button class="btn" type="button" data-learn="${c.id}">Read the lesson</button>` : ""}</div>
    </header>
    <section class="pm-strip ct-stats grp-${g.family}" aria-label="This topic at a glance">
      <div class="pm-stat"><span class="pm-label">Level</span><b>${MAP_LEVELS[L.lvl]}</b>
        <span class="pm-label">${levelDetail(L) || "No answers yet"}</span></div>
      <div class="pm-stat"><span class="pm-label">Questions seen</span><b>${w.length ? `${seen} of ${w.length}` : "–"}</b>
        ${w.length ? bar(pct(seen, w.length)) : ""}<span class="pm-label">${w.length ? `written${gens(c.id).length ? ", plus calculations" : ""}` : gens(c.id).length ? "Calculations only" : "No questions yet"}</span></div>
      <div class="pm-stat"><span class="pm-label">Answers so far</span><b>${all.length}</b>
        <span class="pm-label">${all.length ? `${okAll} right · ${pct(okAll, all.length)}%` : "Practise to fill this in"}</span></div>
      <div class="pm-stat"><span class="pm-label">Lesson</span><b>${secs.length ? `${read} of ${secs.length}` : hasLesson ? "One page" : "–"}</b>
        ${secs.length ? bar(pct(read, secs.length)) : ""}<span class="pm-label">${secs.length ? "sections read" : hasLesson ? "No sections to tick" : "Not written yet"}</span></div>
    </section>
    ${!all.length ? `<section class="card ct-card"><p class="ct-empty">${q ? "Practise a round to see your level and trend here." : "No practice questions in this topic yet: read the lesson for now."}</p></section>` : `
    <section class="card ct-card grp-${g.family}">
      <div class="pv-head"><h2>Your last ${LEVEL_WINDOW} answers</h2><span class="muted">${L.ok} right</span></div>
      <p class="muted ct-intro">These decide the level, oldest on the left.</p>
      <div class="ct-dots" role="img" aria-label="${L.ok} right out of your last ${L.n} answers">${L.recent.map(ok => `<i class="${ok ? "ok" : "no"}"></i>`).join("")}${Array.from({ length: LEVEL_WINDOW - L.n }, () => `<i class="todo"></i>`).join("")}</div>
      <p class="ct-next">${levelNext(c.id, L)}</p>
    </section>
    <section class="card ct-card grp-${g.family}">
      <div class="pv-head"><h2>Over time</h2><span class="muted">Last ${LEVEL_WINDOW} score after each round</span></div>
      ${trend}
    </section>
    <div class="ct-row">
      <section class="card ct-card grp-${g.family}">
        <div class="pv-head"><h2>By difficulty</h2><span class="muted">Written questions</span></div>
        ${diff.some(d => d.n) ? `<ul class="ct-diff">${diff.map(d => `<li><span>${LEVELS[d.k]}</span>${d.n ? `${bar(pct(d.ok, d.n))}<b>${pct(d.ok, d.n)}%</b><span class="muted">${d.ok}/${d.n}</span>` : `<span class="bar ct-none" aria-hidden="true"></span><b class="muted">–</b><span class="muted">0</span>`}</li>`).join("")}</ul>`
          : `<p class="muted">Only calculations answered so far.</p>`}
      </section>
      <section class="card ct-card">
        <div class="pv-head"><h2>Most frequent slips</h2></div>
        ${traps.length ? `<ol class="ct-slips">${traps.map(([k, n]) => `<li><span>${esc(trapText(k))}</span><b>${n}×</b></li>`).join("")}</ol>`
          : `<p class="muted">No tagged slips yet. When a wrong option matches a typical mistake (a flipped ratio, a missed step…), it's counted here.</p>`}
        <button class="link ct-report" type="button" data-report>Weak-spots report ›</button>
      </section>
    </div>`}`;
  const self = { ...view };
  document.getElementById("backLink").onclick = () => go(back);
  app.querySelectorAll("[data-new]").forEach(b => b.onclick = () => newRound(b.dataset.new));
  app.querySelectorAll("[data-resume]").forEach(b => b.onclick = () => go({ name: "quiz", mode: b.dataset.resume }));
  app.querySelectorAll("[data-learn]").forEach(b => b.onclick = () => go({ name: "lesson", cat: b.dataset.learn, back: self }));
  app.querySelectorAll("[data-report]").forEach(b => b.onclick = () => go({ name: "report", back: self }));
}

// Progress: the map above. Settings open in a side panel (the gear at the top right).
function renderProgressTab() {
  return progressMap(); // the strip (with the full test's record) and the map, whose header links to the weak-spots report
}

/* Settings: a side panel over the current page, opened from the gear at the top right (hidden during timed rounds),
   from "Change in Settings" on Categories and from the footer. Clicking outside it, Esc or ✕ closes it and leaves you
   on the page underneath as it was. Changes save straight away; if one affects the home page (the Practice review row,
   the Categories summary), the home page redraws when the panel closes. */
let settingsOpen = false, settingsBefore = "", settingsFocus = null;
const settingsSnapshot = () => JSON.stringify([db.dailyGoal, db.newFormats, db.formatsOnly, db.roundModes, db.calcPrefs, db.askConfidence, db.srsEnabled, db.srsExcluded, db.lastBackupAt]);
const settingsRoot = document.createElement("div");
settingsRoot.id = "settingsRoot";
document.body.appendChild(settingsRoot);
function openSettings() {
  if (settingsOpen) return closeSettings();
  if (view.name === "quiz" || (view.name === "sprint" && !view.overview && !view.result)) return;
  glHide();
  settingsOpen = true; settingsBefore = settingsSnapshot(); settingsFocus = document.activeElement;
  panelOpened(); // Back closes it
  settingsRoot.innerHTML = `
    <div class="set-scrim" id="setScrim"></div>
    <aside class="set-panel" role="dialog" aria-modal="true" aria-labelledby="setTitle">
      <div class="set-head">
        <div><h2 id="setTitle">Settings</h2><p>Changes are saved straight away.</p></div>
        <button class="set-close" id="setClose" type="button" aria-label="Close settings" title="Close (Esc)"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      </div>
      <div class="set-body" id="setBody"></div>
    </aside>`;
  document.body.classList.add("set-locked");
  if (settingsBtn) settingsBtn.setAttribute("aria-expanded", "true");
  document.getElementById("setScrim").onclick = () => closeSettings();
  document.getElementById("setClose").onclick = () => closeSettings();
  renderSettings();
  requestAnimationFrame(() => settingsRoot.classList.add("open")); // slide in
  document.getElementById("setClose").focus();
}
function closeSettings(how = "user") {
  if (!settingsOpen) return;
  settingsOpen = false;
  panelClosed(how);
  settingsRoot.classList.remove("open");
  settingsRoot.innerHTML = "";
  document.body.classList.remove("set-locked");
  if (settingsBtn) settingsBtn.setAttribute("aria-expanded", "false");
  if (settingsSnapshot() !== settingsBefore && view.name === "home") { const y = scrollY; render(); scrollTo(0, y); }
  if (settingsFocus && settingsFocus !== document.body && settingsFocus.isConnected) settingsFocus.focus(); else if (settingsBtn && !settingsBtn.hidden) settingsBtn.focus();
  settingsFocus = null;
}
// Keep Tab inside the open panel (unless a confirmation box is on top of it).
document.addEventListener("keydown", e => {
  if (!settingsOpen || e.key !== "Tab" || modalRoot.innerHTML) return;
  const f = [...settingsRoot.querySelectorAll("button, input, [href], [tabindex]:not([tabindex='-1'])")].filter(el => !el.disabled && el.offsetParent !== null);
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});
// Draws (and redraws after each change) the panel's contents, keeping its scroll position.
function renderSettings() {
  const body = document.getElementById("setBody");
  if (!body) return;
  const y = body.scrollTop;
  body.innerHTML = `
    <section class="card settings-card">
      <h2>Questions</h2>
      <section class="style-bar" aria-labelledby="styleLabel">
        <div class="style-row">
          <span class="style-label" id="styleLabel">Question style</span>
          <div class="seg" role="group" aria-labelledby="styleLabel">
            ${STYLES.map(([v, l]) => `<button type="button" data-style="${v}" aria-pressed="${styleOf() === v}">${l}</button>`).join("")}
          </div>
        </div>
        <p class="style-note">${esc(STYLES.find(s => s[0] === styleOf())[2])} Applies to every round.</p>
      </section>
      <section class="style-bar" aria-labelledby="practiceLabel">
        <div class="style-row">
          <span class="style-label" id="practiceLabel">Topic practice</span>
          <div class="seg" role="group" aria-labelledby="practiceLabel">
            ${[["timed", "Timed"], ["learning", "Learning"]].map(([v, l]) => `<button type="button" data-practice-mode="${v}" aria-pressed="${db.roundModes.practice === v}">${l}</button>`).join("")}
          </div>
          <label class="switch small"><input type="checkbox" role="switch" id="practiceCalc" ${calcPref("practice", db.roundModes.practice === "learning") ? "checked" : ""}><span>Calculator</span></label>
        </div>
        <p class="style-note">${practiceSummary()}. Applies when you practise one topic; the full test has its own settings on its setup screen.</p>
      </section>
      <section class="style-bar">
        <label class="switch small"><input type="checkbox" role="switch" id="askConf" ${db.askConfidence ? "checked" : ""}><span>Ask how sure I am before showing the answer</span></label>
        <p class="style-note">Sure, Think so or Guess on each question (not walk-throughs or case studies). Your weak spots then show the answers you were sure of but got wrong. Applies from your next round.</p>
      </section>
    </section>
    <section class="card settings-card">
      <h2>Daily goal</h2>
      <section class="style-bar" aria-labelledby="goalLabel">
        <div class="style-row">
          <span class="style-label" id="goalLabel">A day</span>
          <div class="seg" role="group" aria-labelledby="goalLabel">
            ${GOAL_CHOICES.map(v => `<button type="button" data-goal="${v}" aria-pressed="${db.dailyGoal === v}">${v ? v : "Off"}</button>`).join("")}
          </div>
        </div>
        <p class="style-note">${GOAL_RULE} ${db.dailyGoal ? "Shown as a ring on Practice and Progress." : "Off: no ring is shown."}</p>
      </section>
    </section>
    ${srsPanel()}
    <section class="card settings-card">
      <h2>Your data</h2>
      <p class="muted">Your progress is stored only in this browser. ${db.lastBackupAt ? `Last backup: ${esc(dateLabel(db.lastBackupAt))}.` : "You haven't downloaded a backup yet."}</p>
      <div class="data-actions">
        <button class="btn" type="button" data-backup>Download backup</button>
        <button class="btn" type="button" data-import>Import backup</button>
        <button class="btn" type="button" data-reset>Reset my progress</button>
      </div>
    </section>`;
  body.scrollTop = y;
  body.querySelectorAll("[data-goal]").forEach(b => b.onclick = () => {
    db.dailyGoal = +b.dataset.goal; persist(); renderSettings(); document.querySelector(`#setBody [data-goal="${b.dataset.goal}"]`).focus();
  });
  body.querySelectorAll("[data-style]").forEach(b => b.onclick = () => {
    const st = b.dataset.style;
    db.newFormats = st !== "classic"; db.formatsOnly = st === "new"; // additive: newFormats keeps its meaning
    persist(); renderSettings(); document.querySelector(`#setBody [data-style="${st}"]`).focus();
  });
  const practiceCalc = document.getElementById("practiceCalc");
  practiceCalc.onchange = () => {
    db.calcPrefs[calcKey("practice", db.roundModes.practice === "learning")] = practiceCalc.checked;
    persist(); renderSettings(); document.getElementById("practiceCalc").focus();
  };
  const askConf = document.getElementById("askConf");
  askConf.onchange = () => { db.askConfidence = askConf.checked; persist(); renderSettings(); document.getElementById("askConf").focus(); };
  body.querySelectorAll("[data-practice-mode]").forEach(b => b.onclick = () => {
    db.roundModes.practice = b.dataset.practiceMode; persist(); renderSettings();
    document.querySelector(`#setBody [data-practice-mode="${b.dataset.practiceMode}"]`).focus();
  });
  wireSrsPanel();
  body.querySelectorAll("[data-backup]").forEach(b => b.onclick = exportBackup);
  body.querySelectorAll("[data-import]").forEach(b => b.onclick = () => importFile && importFile.click());
  body.querySelectorAll("[data-reset]").forEach(b => b.onclick = resetProgress);
}

// Every home handler in one place. Each is wired only if its control is on screen, so moving markup between tabs
// can never leave a button without its handler.
function wireHome() {
  app.querySelectorAll("[data-home-tab]").forEach(b => b.onclick = () => {
    homeTab = b.dataset.homeTab; renderHome();
    document.querySelector(`[data-home-tab="${homeTab}"]`).focus();
  });
  app.querySelectorAll("[data-settings]").forEach(b => b.onclick = openSettings);
  wireCatPages({ name: "home" });
  app.querySelectorAll("[data-fold]").forEach(d => d.ontoggle = () => { if (d.open) browseOpen.add(d.dataset.fold); else browseOpen.delete(d.dataset.fold); });
  app.querySelectorAll("[data-cal-month]").forEach(b => b.onclick = () => {
    const now = new Date(), cur = calMonth || new Date(now.getFullYear(), now.getMonth(), 1), k = +b.dataset.calMonth;
    calMonth = k ? new Date(cur.getFullYear(), cur.getMonth() + k, 1) : null;
    renderHome(); app.querySelector(`[data-cal-month="${k}"]`)?.focus();
  });
  app.querySelectorAll("[data-cal-add]").forEach(b => b.onclick = () => go({ name: "interviewEdit", date: b.dataset.calAdd, back: { name: "home" } }));
  app.querySelectorAll("[data-lib-filter]").forEach(b => b.onclick = () => {
    lessonsFilter = b.dataset.libFilter; renderHome();
    app.querySelector(`[data-lib-filter="${lessonsFilter}"]`)?.focus();
  });
  app.querySelectorAll("[data-glossary]").forEach(b => b.onclick = () => go({ name: "glossary", back: { name: "home" } }));
  app.querySelectorAll("[data-formulas]").forEach(b => b.onclick = () => go({ name: "formulas", back: { name: "home" } }));
  app.querySelectorAll("[data-lesson]").forEach(b => b.onclick = () => go({ name: "lesson", cat: b.dataset.lesson, back: { name: "home" } }));
  app.querySelectorAll("[data-drill]").forEach(b => b.onclick = () => go({ name: "drill", back: { name: "home" } }));
  app.querySelectorAll("[data-vocal-open]").forEach(b => b.onclick = () => go({ name: "vocal", back: { name: "home" } }));
  app.querySelectorAll("[data-paper-open]").forEach(b => b.onclick = () => go({ name: "paper", back: { name: "home" } }));
  wireIv({ name: "home" });
  // "Start round" starts the full test with your last choices; "Choose topics & mode" (data-setup) opens its setup page.
  app.querySelectorAll("[data-new]").forEach(b => b.onclick = () => newRound(b.dataset.new));
  app.querySelectorAll("[data-setup]").forEach(b => b.onclick = () => go({ name: "setup" }));
  app.querySelectorAll("[data-sprint-overview]").forEach(b => b.onclick = () => go({ name: "sprint", overview: true }));
  app.querySelectorAll("[data-backup]").forEach(b => b.onclick = exportBackup);
  app.querySelectorAll("[data-report]").forEach(b => b.onclick = () => go({ name: "report", back: { name: "home" } }));
  app.querySelectorAll("[data-learn]").forEach(b => b.onclick = () => go({ name: "lesson", cat: b.dataset.learn, back: { name: "home" } }));
  app.querySelectorAll("[data-snooze]").forEach(b => b.onclick = () => { db.backupNudgeDismissedAt = Date.now(); persist(); renderHome(); });
  app.querySelectorAll("[data-resume]").forEach(b => b.onclick = () => go({ name: "quiz", mode: b.dataset.resume }));
  app.querySelectorAll("[data-discard]").forEach(b => b.onclick = () => confirmModal(b.dataset.discard === DUE ? "Discard this review?" : "Discard this practice?",
    b.dataset.discard === DUE ? "Your review round in progress will be deleted. The questions stay due." : "Your mistakes practice in progress will be deleted.", "Discard",
    () => { delete db.attempts[b.dataset.discard]; persist(); renderHome(); }));
  app.querySelectorAll("[data-review]").forEach(b => b.onclick = () => {
    const h = db.history[b.dataset.review];
    reviewFilter = "all";
    go({ name: "results", mode: b.dataset.review, result: h[h.length - 1] });
  });
}

/* Review card (settings panel): spaced repetition, called Review on the site */
let srsCatsOpen = false;
const dueCount = cat => reviewPool(cat).filter(q => isDue(q)).length + dueGens(cat).length;
function srsPanel() {
  const due = CATEGORIES.filter(c => srsOn(c.id)).reduce((s, c) => s + dueCount(c.id), 0);
  const off = CATEGORIES.filter(c => db.srsExcluded.includes(c.id)).length;
  const status = !db.srsEnabled
    ? "Off. Rounds pick questions as they always have. Your schedule is still kept up to date, so you can switch it back on at any time."
    : !Object.keys(db.schedule).length
      ? "Questions get scheduled as you answer them: wrong ones and lucky guesses come back the next day, right ones after 2, 4, 8… days (sooner if you weren't sure)."
      : `${due ? `<b>${due}</b> question${due > 1 ? "s" : ""} due for review` : "Nothing due right now"}${off ? ` · off for ${off} topic${off > 1 ? "s" : ""}` : ""}. Due questions come first in your rounds: wrong answers and lucky guesses come back the next day, right ones after 2, 4, 8… days (sooner if you weren't sure).`;
  return `<section class="card srs" id="srs">
      <div class="srs-head">
        <div><h2>Review</h2><p class="srs-what">Questions come back before you forget them.</p><p class="muted">${status}</p></div>
        <label class="switch"><input type="checkbox" role="switch" id="srsToggle" ${db.srsEnabled ? "checked" : ""}><span>${db.srsEnabled ? "On" : "Off"}</span></label>
      </div>
      <button class="link" type="button" id="srsCatsBtn" aria-expanded="${srsCatsOpen}" aria-controls="srsCats">${srsCatsOpen ? "Hide topics" : "Choose topics"}</button>
      <div class="check-grid srs-cats" id="srsCats" ${srsCatsOpen ? "" : "hidden"}>
        ${CATEGORIES.filter(c => written(c.id).length).map(c => { const n = dueCount(c.id); return `
          <label class="check" for="srs-${c.id}">
            <input type="checkbox" id="srs-${c.id}" value="${c.id}" ${db.srsExcluded.includes(c.id) ? "" : "checked"}>
            <span><b>${esc(c.name)}</b><small>${n ? `${n} due` : "Nothing due"}</small></span>
          </label>`; }).join("")}
      </div>
    </section>`;
}
function wireSrsPanel() {
  const refresh = () => { document.getElementById("srs").outerHTML = srsPanel(); wireSrsPanel(); };
  document.getElementById("srsToggle").onchange = e => { db.srsEnabled = e.target.checked; persist(); refresh(); document.getElementById("srsToggle").focus(); };
  document.getElementById("srsCatsBtn").onclick = () => { srsCatsOpen = !srsCatsOpen; refresh(); document.getElementById("srsCatsBtn").focus(); };
  document.querySelectorAll("#srsCats input").forEach(b => b.onchange = () => {
    db.srsExcluded = b.checked ? db.srsExcluded.filter(id => id !== b.value) : [...db.srsExcluded, b.value];
    persist(); refresh(); document.getElementById("srs-" + b.value).focus();
  });
}

/* Quiz */
function renderQuiz() {
  clearInterval(tick);
  const at = db.attempts[view.mode];
  if (!at) return go({ name: "home" }, "replace");
  // Coming back to a paused round: its clock picks up where it stopped.
  if (!view.live) { resumeRound(at); persist(); }
  // Coming back to a round whose deadline passed while away (only rounds saved before pausing existed): tell the
  // user before scoring it. A live countdown (view.live) still auto-submits in update() below.
  if (!view.live && at.deadline - Date.now() <= 0) return renderExpired(at);
  // Entering the round: start timing the current question from now. A visit left open by a closed tab is
  // discarded rather than counted, so time spent away from the site never shows up as time on a question.
  if (!view.live) startVisit(at);
  view.live = true;
  const info = modeInfo(view.mode), n = at.items.length, it = at.items[at.cur];
  const answered = at.answers.filter(a => !isBlank(a)).length;
  // Learning mode: once a question is answered it locks and shows the answer and explanation.
  const ans = at.answers[at.cur], revealed = isRevealed(at, at.cur);
  const optClass = i => !revealed ? "" : i === it.a ? " reveal-right" : i === ans ? " reveal-wrong" : "";

  meta.innerHTML = `<span>${answered} of ${n} answered</span><button class="link" id="exitBtn" type="button">Save &amp; exit</button>`;
  app.innerHTML = `
    <div class="title-row">
      <div><h1>${esc(info.title)}</h1><p>${answered ? "Saved" : esc(at.sub || info.sub)}</p></div>
      ${at.learning ? `<div class="timer untimed"><span>Learning mode</span><strong>No time limit</strong></div>`
        : `<div class="timer" id="timer" role="timer"><span>Time left</span><strong id="clock">${fmt(at.deadline - Date.now())}</strong></div>`}
    </div>
    <section class="card question" aria-labelledby="qtext">
      ${it.againOf != null ? `<p class="again-note">You missed this one earlier: try again. Only your first try counts toward your score. <button class="link" type="button" id="submitNow">Submit now</button></p>` : ""}
      <p class="label">${esc(catById(it.cat).name)} · Question ${at.cur + 1} of ${n}${it.again ? ` · Try ${it.again} of ${AGAIN_MAX}` : ""}${it.lv ? ` · ${LEVELS[it.lv]}` : ""}${it.type === "case" ? ` · Case study, ${it.steps.length} steps` : ""}</p>
      <p class="prompt" id="qtext">${esc(it.q)}</p>
      ${it.table ? qTable(it.table) : ""}
      ${it.type === "numeric" ? typedArea(at, it, ans, revealed) : it.type === "order" ? orderArea(at, it, ans, revealed) : it.type === "grid" ? gridArea(at, it, ans, revealed) : it.type === "walk" ? walkArea(at, it, ans, revealed) : it.type === "case" ? caseArea(at, it, ans) : it.type === "reason" ? reasonArea(at, it, ans, revealed) : it.type === "spot" ? spotArea(at, it, ans, revealed) : `
      <div class="options" role="radiogroup" aria-labelledby="qtext">
        ${it.o.map((o, i) => `<button type="button" class="opt${optClass(i)}" role="radio" aria-checked="${ans === i}" data-opt="${i}" ${revealed ? "disabled" : ""}><span class="radio"></span><span>${esc(o)}</span></button>`).join("")}
      </div>
      ${revealed ? `<div class="feedback ${ans === it.a ? "ok" : "no"}" id="feedback" role="status" tabindex="-1">
        <p class="feedback-title">${ans === it.a ? "Correct" : `Not quite. The answer is: ${esc(it.o[it.a])}`}</p>
        ${ans !== it.a && it.x[ans] ? `<p>${esc(it.x[ans])}</p>` : ""}
        <p>${rich(it.why)}</p>
        ${askFor("q", at.cur, it, ans, confOf(at, at.cur))}
      </div>` : ""}`}
      ${confNeeded(at, at.cur) && !revealed ? confBar(at, at.cur) : ""}
      ${confNeeded(at, at.cur) && revealed ? `<p class="conf-note">You said: <b>${esc(confLabel(confOf(at, at.cur)))}</b>.${confOf(at, at.cur) === "sure" && !grade(it, ans).ok ? " A confident mistake: worth reviewing first, because it's the one you'd repeat in an interview." : ""}</p>` : ""}
      <div class="actions q-actions">
        <div class="q-nav">
          <button class="btn" id="prevBtn" type="button" ${at.cur === 0 ? "disabled" : ""}>Previous</button>
          <button class="btn primary" id="nextBtn" type="button" ${at.cur === n - 1 ? "disabled" : ""}>Next</button>
          <button class="btn mark ${at.marked[at.cur] ? "on" : ""}" id="markBtn" type="button" aria-pressed="${at.marked[at.cur]}" aria-label="${at.marked[at.cur] ? "Flagged: tap to remove the flag" : "Flag this question to come back to it"}">${at.marked[at.cur] ? "Flagged" : "Flag"}</button>
        </div>
        ${at.calc ? `<button class="btn" id="calcBtn" type="button" aria-controls="calcPanel" aria-expanded="${CalcUI.isOpen()}">Calculator</button>` : ""}
        <span class="spacer"></span>
        <button class="btn" id="submitBtn" type="button">Submit answers</button>
      </div>
      <p class="shortcuts">Keyboard: ${isTwoPart(it) ? `<kbd>1</kbd>–<kbd>${partLists(it)[0].length}</kbd> ${it.type === "spot" ? "line" : "answer"} · <kbd>A</kbd>–<kbd>${"ABCD"[partLists(it)[1].length - 1]}</kbd> ${it.type === "spot" ? "fix" : "reason"}` :`<kbd>1</kbd>–<kbd>4</kbd> answer`}${confNeeded(at, at.cur) ? ` · <kbd>S</kbd> <kbd>T</kbd> <kbd>G</kbd> how sure` : ""} · <kbd>←</kbd> <kbd>→</kbd> previous / next · <kbd>F</kbd> flag</p>
    </section>
    <section class="tray" aria-label="Question navigator">
      <p>Go to a question · filled = answered · amber ring = flagged · outline = current</p>
      <div class="qgrid">
        ${at.items.map((_, i) => {
          const cls = ["q", !isBlank(at.answers[i]) && "answered", at.marked[i] && "flag", i === at.cur && "current"].filter(Boolean).join(" ");
          return `<button type="button" class="${cls}" data-go="${i}" aria-label="Question ${i + 1}${!isBlank(at.answers[i]) ? ", answered" : ""}${at.marked[i] ? ", marked" : ""}" ${i === at.cur ? 'aria-current="step"' : ""}>${i + 1}</button>`;
        }).join("")}
      </div>
    </section>`;

  app.querySelectorAll("[data-opt]").forEach(b => b.onclick = () => choose(+b.dataset.opt));
  app.querySelectorAll("[data-conf]").forEach(b => b.onclick = () => setConf(b.dataset.conf));
  app.querySelectorAll("[data-go]").forEach(b => b.onclick = () => move(+b.dataset.go));
  document.getElementById("prevBtn").onclick = () => move(at.cur - 1);
  document.getElementById("nextBtn").onclick = () => move(at.cur + 1);
  document.getElementById("markBtn").onclick = toggleMark;
  const submitNow = document.getElementById("submitNow");
  if (submitNow) submitNow.onclick = () => confirmModal("Submit now?", "The questions you still haven't got right won't come back this round. Your score counts first tries only.", "Submit", () => submit(false));
  if (it.type === "numeric" && !revealed) wireTyped(at, it);
  if (it.type === "order" && !revealed) wireOrder(at, it);
  if (it.type === "grid" && !revealed) wireGrid(at, it);
  if (it.type === "walk" && !revealed) wireWalk(at, it);
  if (it.type === "case") wireCase(at, it);
  if (isTwoPart(it) && !revealed) app.querySelectorAll("[data-part]").forEach(b => b.onclick = () => reasonPick(+b.dataset.part, +b.dataset.pick));
  // Calculator: only in rounds that allow it (decided when the round started).
  const calcBtn = document.getElementById("calcBtn");
  if (calcBtn) calcBtn.onclick = () => { CalcUI.toggle(); calcBtn.setAttribute("aria-expanded", CalcUI.isOpen()); };
  else CalcUI.hide();
  document.getElementById("submitBtn").onclick = askSubmit;
  document.getElementById("exitBtn").onclick = () => go({ name: "home" });

  if (at.learning) return; // no countdown in Learning mode
  const update = () => {
    if (at.pausedAt != null) return; // the page is hidden: the clock waits
    const left = at.deadline - Date.now(), clock = document.getElementById("clock");
    if (!clock) return;
    clock.textContent = fmt(left);
    document.getElementById("timer").classList.toggle("low", left < 120000);
    if (left <= 0) { clearInterval(tick); submit(true); }
  };
  update();
  tick = setInterval(update, 500);
}

/* Typed-answer questions on the quiz screen */
function typedHint(it, raw) {
  if (isBlank(raw)) return it.unit === "%" ? "12.5, 12.5% and 0.125 all count as 12.5%." : it.unit === "US$m" ? "In US$ millions: 1.2, 1.2m and 1,200,000 all count as US$1.2m."
    : it.unit === "US$" ? "In US dollars: 350,000, 350k and US$350,000 all count the same." : it.unit === "years" ? "In years, for example 6 or 6.5." : "Type a number.";
  return Typed.readings(raw, it.unit).length ? "" : "That doesn't read as a number yet.";
}
function typedArea(at, it, ans, revealed) {
  const g = revealed ? grade(it, ans) : null, right = Typed.show(it.answer, it.unit, it.dp);
  return `<div class="typed">
      <div class="typed-row">
        <input id="typedInput" class="typed-input" type="text" inputmode="decimal" autocomplete="off" autocorrect="off" spellcheck="false"
          aria-labelledby="qtext" aria-describedby="typedHint" value="${esc(ans ?? "")}" ${revealed ? "disabled" : ""}>
        ${it.unit ? `<span class="typed-unit" aria-hidden="true">${esc(it.unit)}</span>` : ""}
        ${at.learning && !revealed ? `<button class="btn primary" id="checkBtn" type="button">Check</button>` : ""}
      </div>
      <p class="typed-hint" id="typedHint" aria-live="polite">${revealed ? "" : esc(typedHint(it, ans))}</p>
    </div>
    ${revealed ? `<div class="feedback ${g.ok ? "ok" : "no"}" id="feedback" role="status" tabindex="-1">
      <p class="feedback-title">${g.ok ? `Correct: ${esc(right)}` : `Not quite. The answer is ${esc(right)}${g.value != null ? `; you gave ${esc(Typed.show(g.value, it.unit))}` : ""}.`}</p>
      ${g.ok ? "" : `<p>${esc(causeText(g))}</p>`}
      <p>${rich(it.why)}</p>
      ${askFor("q", at.cur, it, ans, confOf(at, at.cur))}
    </div>` : ""}`;
}
function wireTyped(at, it) {
  const input = document.getElementById("typedInput"), hint = document.getElementById("typedHint");
  const i = at.cur;
  const save = () => {
    ensureTiming(at);
    at.answers[i] = input.value.trim() === "" ? null : input.value;
    at.answeredAt[i] = at.answers[i] === null ? null : Date.now();
    persist();
    hint.textContent = typedHint(it, input.value);
    // Update the answered count and navigator without redrawing (which would lose the cursor).
    const n = at.answers.filter(a => !isBlank(a)).length, span = meta.querySelector("span");
    if (span) span.textContent = `${n} of ${at.items.length} answered`;
    document.querySelector(`[data-go="${i}"]`)?.classList.toggle("answered", !isBlank(at.answers[i]));
  };
  const check = () => {
    if (isBlank(at.answers[i])) { hint.textContent = "Type an answer first."; input.focus(); return; }
    (at.checked ||= [])[i] = true; persist(); renderQuiz();
    document.getElementById("feedback")?.focus({ preventScroll: true });
  };
  input.oninput = save;
  input.onkeydown = e => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    if (at.learning) check(); else move(at.cur + 1);
  };
  const btn = document.getElementById("checkBtn");
  if (btn) btn.onclick = check;
}

/* Case studies on the quiz screen: one step open at a time. "Check step" locks it, shows the right answer and the
   working, and opens the next step, which quotes the right figures so one slip doesn't spoil the rest. Works the same
   in Timed and Learning mode. Steps typed but not checked are still marked when the round is submitted. */
const caseDoneOf = (at, i) => (at.caseDone && at.caseDone[i]) || 0;
function caseArea(at, it, ans) {
  const done = caseDoneOf(at, at.cur), n = it.steps.length, vals = Array.isArray(ans) ? ans : [];
  const step = (s, k) => {
    if (k > done || k >= n) return "";
    const checked = k < done, g = checked ? Typed.grade(s, vals[k] ?? "", Typed.caseContext(it, k)) : null, right = Typed.show(s.answer, s.unit, s.dp);
    return `<li class="case-step${checked ? (g.ok ? " ok" : " no") : " open"}">
        <p class="case-q" id="caseQ${k}"><span class="case-num">Step ${k + 1} of ${n}</span>${esc(s.q)}</p>
        <div class="typed-row">
          <input ${checked ? "" : 'id="caseInput"'} class="typed-input" type="text" inputmode="decimal" autocomplete="off" autocorrect="off" spellcheck="false"
            aria-labelledby="caseQ${k}" ${checked ? "" : 'aria-describedby="caseHint"'} value="${esc(vals[k] ?? "")}" ${checked ? "disabled" : ""}>
          ${s.unit ? `<span class="typed-unit" aria-hidden="true">${esc(s.unit)}</span>` : ""}
          ${checked ? "" : `<button class="btn primary" id="caseCheck" type="button">Check step</button>`}
        </div>
        ${checked ? `<div class="feedback ${g.ok ? "ok" : "no"}" role="status">
          <p class="feedback-title">${g.ok ? `Correct: ${esc(right)}` : `Not quite. The answer is ${esc(right)}${g.value != null ? `; you gave ${esc(Typed.show(g.value, s.unit))}` : ""}.`}</p>
          ${g.ok ? "" : `<p>${esc(causeText(g))}</p>`}
          <p>${rich(s.why)}</p>
          ${isBlank(vals[k]) ? "" : askHtml(askKey("q", at.cur, it, k), work => AskClaude.message(it, vals, { cat: catById(it.cat).name, step: k, outcome: g.ok ? "right" : "wrong", notes: g.ok ? [] : [causeText(g)], work }), g.ok ? "right" : "wrong")}
        </div>` : `<p class="typed-hint" id="caseHint" aria-live="polite">${esc(typedHint(s, vals[k]))}</p>`}
      </li>`;
  };
  const right = done >= n ? grade(it, ans).right : 0;
  return `<div class="case">
      ${done < n ? `<p class="case-note">Check each step to see the answer and open the next one. Later steps use the right figures, so one slip doesn't spoil the rest.</p>` : ""}
      <ol class="case-steps">${it.steps.map(step).join("")}</ol>
      ${done >= n ? `<div class="feedback ${right === n ? "ok" : "no"}" id="caseSum" role="status" tabindex="-1">
        <p class="feedback-title">${right === n ? `All ${n} steps right` : `${right} of ${n} steps right`}</p>
        <p>${rich(it.why)}</p>
      </div>` : ""}
    </div>`;
}
function wireCase(at, it) {
  const input = document.getElementById("caseInput"), hint = document.getElementById("caseHint");
  if (!input) return;
  const i = at.cur, k = caseDoneOf(at, i), s = it.steps[k];
  const save = () => {
    ensureTiming(at);
    const a = Array.isArray(at.answers[i]) ? at.answers[i].slice() : Array(it.steps.length).fill(null);
    a[k] = input.value.trim() === "" ? null : input.value;
    at.answers[i] = a.some(v => !isBlank(v)) ? a : null;
    at.answeredAt[i] = at.answers[i] === null ? null : Date.now();
    persist();
    hint.textContent = typedHint(s, input.value);
    const n = at.answers.filter(x => !isBlank(x)).length, span = meta.querySelector("span");
    if (span) span.textContent = `${n} of ${at.items.length} answered`;
    document.querySelector(`[data-go="${i}"]`)?.classList.toggle("answered", !isBlank(at.answers[i]));
  };
  const check = () => {
    if (input.value.trim() === "") { hint.textContent = "Type an answer first."; input.focus(); return; }
    if (!Typed.readings(input.value, s.unit).length) { hint.textContent = "That doesn't read as a number yet."; input.focus(); return; }
    (at.caseDone ||= [])[i] = k + 1; persist(); renderQuiz();
    const next = document.getElementById("caseInput") || document.getElementById("caseSum");
    next?.focus();
  };
  input.oninput = save;
  input.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); check(); } };
  document.getElementById("caseCheck").onclick = check;
}

/* Ordering questions on the quiz screen: ▲ ▼ buttons move a step; the first move (or "Use this order") answers it. */
function orderArea(at, it, ans, revealed) {
  const arr = isBlank(ans) ? it.start : ans, n = arr.length, g = revealed ? grade(it, ans) : null;
  return `<ol class="order-list" aria-label="Steps in your order">
      ${arr.map((step, pos) => `<li class="order-item${revealed ? (step === pos ? " right" : " wrong") : ""}">
        <span class="order-num" aria-hidden="true">${pos + 1}</span><span class="order-text">${esc(it.answer[step])}</span>
        ${revealed ? `<span class="order-mark" aria-label="${step === pos ? "right place" : "wrong place"}">${step === pos ? "✓" : "✗"}</span>` : `<span class="order-moves">
          <button type="button" class="order-btn" data-move="${pos}" data-dir="-1" aria-label="Move up: ${esc(it.answer[step])}" ${pos === 0 ? "disabled" : ""}>▲</button>
          <button type="button" class="order-btn" data-move="${pos}" data-dir="1" aria-label="Move down: ${esc(it.answer[step])}" ${pos === n - 1 ? "disabled" : ""}>▼</button>
        </span>`}
      </li>`).join("")}
    </ol>
    ${revealed ? `<div class="feedback ${g.ok ? "ok" : "no"}" id="feedback" role="status" tabindex="-1">
      <p class="feedback-title">${g.ok ? "Correct order" : `Not quite: ${g.placed} of ${n} steps are in the right place.`}</p>
      ${g.ok ? "" : `<p>The right order is:</p><ol class="order-correct">${it.answer.map(a => `<li>${esc(a)}</li>`).join("")}</ol>`}
      <p>${rich(it.why)}</p>
      ${askFor("q", at.cur, it, ans, confOf(at, at.cur))}
    </div>` : `<div class="order-foot">
      <p class="typed-hint" id="orderHint">${isBlank(ans) ? "Use ▲ ▼ to put the steps in order. Not answered yet." : "Your order is saved."}</p>
      ${isBlank(ans) ? `<button class="btn" id="orderKeep" type="button">Use this order</button>` : ""}
      ${at.learning ? `<button class="btn primary" id="checkBtn" type="button">Check</button>` : ""}
    </div>`}`;
}
function wireOrder(at, it) {
  const i = at.cur;
  const commit = arr => { ensureTiming(at); at.answers[i] = arr; at.answeredAt[i] = Date.now(); persist(); renderQuiz(); };
  app.querySelectorAll("[data-move]").forEach(b => b.onclick = () => {
    const pos = +b.dataset.move, dir = +b.dataset.dir, arr = (isBlank(at.answers[i]) ? it.start : at.answers[i]).slice();
    [arr[pos], arr[pos + dir]] = [arr[pos + dir], arr[pos]];
    commit(arr);
    // Keep focus on the step that moved, so it can be moved again with the keyboard.
    const to = pos + dir, same = app.querySelector(`[data-move="${to}"][data-dir="${dir}"]`);
    (same && !same.disabled ? same : app.querySelector(`[data-move="${to}"][data-dir="${-dir}"]`))?.focus();
  });
  const keep = document.getElementById("orderKeep");
  if (keep) keep.onclick = () => commit(it.start.slice());
  const check = document.getElementById("checkBtn");
  if (check) check.onclick = () => {
    if (isBlank(at.answers[i])) { ensureTiming(at); at.answers[i] = it.start.slice(); at.answeredAt[i] = Date.now(); }
    (at.checked ||= [])[i] = true; persist(); renderQuiz();
    document.getElementById("feedback")?.focus({ preventScroll: true });
  };
}

/* Classification grids on the quiz screen: pick one column per row. The first pick answers the question. */
function gridArea(at, it, ans, revealed) {
  const picks = Array.isArray(ans) ? ans : [], n = it.rows.length, g = revealed ? grade(it, ans) : null;
  const done = picks.filter(p => p !== null && p !== undefined).length;
  return `<div class="grid-q">
      ${it.rowOrder.map(k => {
        const row = it.rows[k], pick = picks[k] ?? null, okRow = pick === row.answer;
        return `<div class="grid-row${revealed ? (okRow ? " right" : " wrong") : ""}" role="radiogroup" aria-label="${esc(row.text)}">
          <span class="grid-text">${esc(row.text)}</span>
          <span class="grid-choices">${it.columns.map((c, ci) => `<button type="button" class="grid-choice${revealed && ci === row.answer ? " correct" : ""}" role="radio" aria-checked="${pick === ci}" data-row="${k}" data-col="${ci}" ${revealed ? "disabled" : ""}>${esc(c)}</button>`).join("")}</span>
          ${revealed ? `<span class="grid-note"><b aria-label="${okRow ? "right" : "wrong"}">${okRow ? "✓" : "✗"}</b> ${okRow ? "" : `${esc(it.columns[row.answer])}. `}${esc(row.note || "")}</span>` : ""}
        </div>`;
      }).join("")}
    </div>
    ${revealed ? `<div class="feedback ${g.ok ? "ok" : "no"}" id="feedback" role="status" tabindex="-1">
      <p class="feedback-title">${g.ok ? `All ${n} right` : `Not quite: ${g.right} of ${n} right.`}</p>
      <p>${rich(it.why)}</p>
      ${askFor("q", at.cur, it, ans, confOf(at, at.cur))}
    </div>` : `<div class="order-foot">
      <p class="typed-hint" id="gridHint">${done} of ${n} rows answered${done && done < n ? ". Rows left empty count as wrong." : "."}</p>
      ${at.learning ? `<button class="btn primary" id="checkBtn" type="button">Check</button>` : ""}
    </div>`}`;
}
function wireGrid(at, it) {
  const i = at.cur;
  app.querySelectorAll("[data-row]").forEach(b => b.onclick = () => {
    const row = +b.dataset.row, col = +b.dataset.col;
    const picks = Array.isArray(at.answers[i]) ? at.answers[i].slice() : Array(it.rows.length).fill(null);
    picks[row] = col;
    ensureTiming(at); at.answers[i] = picks; at.answeredAt[i] = Date.now(); persist(); renderQuiz();
    app.querySelector(`[data-row="${row}"][data-col="${col}"]`)?.focus();
  });
  const check = document.getElementById("checkBtn");
  if (check) check.onclick = () => {
    if (isBlank(at.answers[i])) { document.getElementById("gridHint").textContent = "Pick an answer in at least one row first."; return; }
    (at.checked ||= [])[i] = true; persist(); renderQuiz();
    document.getElementById("feedback")?.focus({ preventScroll: true });
  };
}

/* Answer + reason on the quiz screen: pick the answer (part 0), then the reason it's true (part 1). Right only if both
   are; Learning mode shows the result once both are picked. */
function reasonArea(at, it, ans, revealed) {
  const p = Array.isArray(ans) ? ans : [null, null], g = revealed ? grade(it, ans) : null;
  const group = (part, label, list, ok, pick) => `
      <p class="label part-label" id="part${part}">${label}</p>
      <div class="options" role="radiogroup" aria-labelledby="part${part}">
        ${list.map((o, j) => `<button type="button" class="opt${!revealed ? "" : j === ok ? " reveal-right" : j === pick ? " reveal-wrong" : ""}" role="radio" aria-checked="${pick === j}" data-part="${part}" data-pick="${j}" ${revealed ? "disabled" : ""}><span class="radio"></span><span>${esc(o)}</span></button>`).join("")}
      </div>`;
  const title = !revealed ? "" : g.ok ? "Correct: right answer, right reason"
    : g.answerOk ? `Right answer, wrong reason. The reason is: ${esc(it.rsn[it.rsnOk])}`
    : `Not quite. The answer is: ${esc(it.ans[it.ansOk])}.${g.reasonOk ? " Your reason is right." : ` The reason: ${esc(it.rsn[it.rsnOk])}.`}`;
  return `${revealed ? "" : `<p class="typed-hint">Pick the answer, then the reason it's true. It only counts if both are right.</p>`}
      ${group(0, "Answer", it.ans, it.ansOk, p[0])}
      ${group(1, "Because", it.rsn, it.rsnOk, p[1])}
      ${revealed ? `<div class="feedback ${g.ok ? "ok" : "no"}" id="feedback" role="status" tabindex="-1">
        <p class="feedback-title">${title}</p>
        ${!g.answerOk && it.ansX[p[0]] ? `<p>${esc(it.ansX[p[0]])}</p>` : ""}
        ${!g.reasonOk && it.rsnX[p[1]] ? `<p>${esc(it.rsnX[p[1]])}</p>` : ""}
        <p>${rich(it.why)}</p>
        ${askFor("q", at.cur, it, ans, confOf(at, at.cur))}
      </div>` : ""}`;
}
/* Spot the error on the quiz screen: tap the line with the mistake (part 0), then pick the fix (part 1). The lines are
   shown in their worked order, numbered; right only if both the line and the fix are right. */
function spotArea(at, it, ans, revealed) {
  const p = Array.isArray(ans) ? ans : [null, null], g = revealed ? grade(it, ans) : null;
  const cls = (j, ok, pick) => !revealed ? "" : j === ok ? " reveal-right" : j === pick ? " reveal-wrong" : "";
  const title = !revealed ? "" : g.ok ? `Correct: the mistake is in line ${it.wrong + 1}, and that's the fix`
    : g.lineOk ? `Right line, wrong fix. The fix is: ${esc(it.fix[it.fixOk])}`
    : `Not quite. The mistake is in line ${it.wrong + 1}.${g.fixOk ? " Your fix is right." : ` The fix: ${esc(it.fix[it.fixOk])}.`}`;
  return `${revealed ? "" : `<p class="typed-hint">Tap the line with the mistake, then pick the fix. It only counts if both are right.</p>`}
      <p class="label part-label" id="part0">Which line is wrong?</p>
      <div class="options spot-lines" role="radiogroup" aria-labelledby="part0">
        ${it.lines.map((l, j) => `<button type="button" class="opt spot-line${cls(j, it.wrong, p[0])}" role="radio" aria-checked="${p[0] === j}" data-part="0" data-pick="${j}" ${revealed ? "disabled" : ""}><span class="spot-num" aria-label="Line ${j + 1}">${j + 1}</span><span>${esc(l)}</span></button>`).join("")}
      </div>
      <p class="label part-label" id="part1">The fix</p>
      <div class="options" role="radiogroup" aria-labelledby="part1">
        ${it.fix.map((o, j) => `<button type="button" class="opt${cls(j, it.fixOk, p[1])}" role="radio" aria-checked="${p[1] === j}" data-part="1" data-pick="${j}" ${revealed ? "disabled" : ""}><span class="radio"></span><span>${esc(o)}</span></button>`).join("")}
      </div>
      ${revealed ? `<div class="feedback ${g.ok ? "ok" : "no"}" id="feedback" role="status" tabindex="-1">
        <p class="feedback-title">${title}</p>
        ${!g.lineOk && it.lineNotes[p[0]] ? `<p>Line ${p[0] + 1}: ${esc(it.lineNotes[p[0]])}</p>` : ""}
        ${!g.fixOk && it.fixX[p[1]] ? `<p>${esc(it.fixX[p[1]])}</p>` : ""}
        <p>${rich(it.why)}</p>
        ${askFor("q", at.cur, it, ans, confOf(at, at.cur))}
      </div>` : ""}`;
}
// Picks one part of a two-part question (answer + reason, or spot the error).
function reasonPick(part, j) {
  const at = db.attempts[view.mode], i = at.cur, it = at.items[i];
  if (!isTwoPart(it) || isRevealed(at, i) || j < 0 || j >= partLists(it)[part].length) return;
  const p = Array.isArray(at.answers[i]) ? at.answers[i].slice() : [null, null];
  p[part] = j;
  ensureTiming(at); at.answers[i] = p; at.answeredAt[i] = Date.now(); persist(); renderQuiz();
  if (isRevealed(at, i)) document.getElementById("feedback")?.focus({ preventScroll: true });
  else app.querySelector(`[data-part="${part}"][data-pick="${j}"]`)?.focus();
}

/* Walk-through cards on the quiz screen: answer out loud, reveal the model answer, then grade yourself.
   The self-grade is the answer; Learning mode locks it and shows the summary. */
const WALK_GRADES = [["got", "Got it"], ["partly", "Partly"], ["missed", "Missed"]];
const walkLabel = g => (WALK_GRADES.find(w => w[0] === g) || [, ""])[1];
function walkArea(at, it, ans, revealed) {
  const shown = revealed || !!(at.walkShown && at.walkShown[at.cur]);
  if (!shown) return `<div class="walk">
      <p class="typed-hint">Answer out loud, as you would in an interview, then reveal the model answer and grade yourself.</p>
      <div class="order-foot"><button class="btn primary" id="walkShow" type="button">Show model answer</button></div>
    </div>`;
  return `<div class="walk">
      <p class="label" id="walkModel" tabindex="-1">A strong answer covers</p>
      <ul class="walk-points">${it.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
      ${revealed ? `<div class="feedback ${ans === "got" ? "ok" : "no"}" id="feedback" role="status" tabindex="-1">
        <p class="feedback-title">You marked: ${esc(walkLabel(ans))}</p>
        <p>${rich(it.why)}</p>
      </div>` : `<p class="note-block">${rich(it.why)}</p>
      <div class="walk-grade" role="radiogroup" aria-label="How did you do?">
        <span class="walk-ask">How did you do?</span>
        ${WALK_GRADES.map(([k, l], n) => `<button type="button" class="grid-choice" role="radio" aria-checked="${ans === k}" data-walk="${k}" aria-keyshortcuts="${n + 1}">${l}</button>`).join("")}
      </div>
      <p class="typed-hint">Got it = you covered the main points in a sensible order. Partly and Missed bring the card back sooner.</p>`}
    </div>`;
}
function walkPick(at, k) {
  ensureTiming(at); at.answers[at.cur] = k; at.answeredAt[at.cur] = Date.now(); persist(); renderQuiz();
  if (at.learning) document.getElementById("feedback")?.focus({ preventScroll: true });
  else app.querySelector(`[data-walk="${k}"]`)?.focus();
}
function wireWalk(at, it) {
  const show = document.getElementById("walkShow");
  if (show) show.onclick = () => {
    ensureTiming(at); (at.walkShown ||= [])[at.cur] = true; persist(); renderQuiz();
    document.getElementById("walkModel")?.focus({ preventScroll: true });
  };
  app.querySelectorAll("[data-walk]").forEach(b => b.onclick = () => walkPick(at, b.dataset.walk));
}

function renderExpired(at) {
  const info = modeInfo(view.mode), done = at.answers.filter(a => !isBlank(a)).length;
  at.viewStart = null; at.viewIdx = null; // a visit left open while away isn't time spent on the question
  meta.innerHTML = `<button class="link" id="exitBtn" type="button">Home</button>`;
  app.innerHTML = `
    <div class="title-row">
      <div><h1>${esc(info.title)}</h1><p>${esc(at.sub || info.sub)}</p></div>
      <div class="timer low" role="timer"><span>Time left</span><strong>00:00</strong></div>
    </div>
    <section class="card">
      <p class="prompt">Time ran out while you were away.</p>
      <p class="muted">You'd answered ${done} of ${at.items.length} questions. Unanswered questions score zero.</p>
      <div class="actions"><button class="btn primary" id="seeBtn" type="button">See your results</button></div>
    </section>`;
  const finish = () => submit(true);
  document.getElementById("seeBtn").onclick = finish;
  document.getElementById("exitBtn").onclick = () => go({ name: "home" });
  confirmModal("Time's up", "Time ran out while you were away. Your round will be scored with the answers you'd saved.", "See your results", finish);
}

/* A table attached to a question (e.g. a sensitivity table), with the base case highlighted. */
function qTable(t) {
  const isBase = (r, c) => Array.isArray(t.base) && t.base[0] === r && t.base[1] === c;
  return `${t.caption ? `<p class="q-table-cap">${esc(t.caption)}</p>` : ""}<div class="table-wrap q-table"><table class="report-table sens-table">
      <thead><tr><th scope="col">${esc(t.corner || "")}</th>${t.cols.map(c => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead>
      <tbody>${t.rows.map((row, r) => `<tr><th scope="row">${esc(row.head)}</th>${row.cells.map((cell, c) => `<td${isBase(r, c) ? ' class="base" title="Base case"' : ""}>${esc(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
    </table></div>`;
}

/* Confidence ratings on the quiz screen */
function confBar(at, i) {
  const c = confOf(at, i), waiting = !!at.learning && !isBlank(at.answers[i]) && (!needsCheck(at.items[i]) || !!(at.checked && at.checked[i]));
  return `<div class="conf${waiting ? " waiting" : ""}">
      <span class="conf-label" id="confLabel">How sure are you?</span>
      <span class="conf-choices" role="radiogroup" aria-labelledby="confLabel">
        ${CONF.map(([k, l]) => `<button type="button" class="grid-choice" role="radio" aria-checked="${c === k}" data-conf="${k}" aria-keyshortcuts="${k[0].toUpperCase()}">${l}</button>`).join("")}
      </span>
      ${waiting ? `<span class="conf-hint" role="status">Pick one to see the answer.</span>` : ""}
    </div>`;
}
function setConf(k) {
  const at = db.attempts[view.mode];
  if (!at || !confNeeded(at, at.cur) || isRevealed(at, at.cur)) return;
  (at.conf ||= [])[at.cur] = k;
  persist(); renderQuiz();
  const fb = document.getElementById("feedback");
  if (isRevealed(at, at.cur) && fb) fb.focus({ preventScroll: true });
  else app.querySelector(`[data-conf="${k}"]`)?.focus();
}

function choose(i) {
  const at = db.attempts[view.mode];
  const cur = at.items[at.cur];
  if (cur.type === "walk") { // 1–3 = Got it / Partly / Missed, once the model answer is showing
    if (i > 2 || !(at.walkShown && at.walkShown[at.cur]) || (at.learning && at.answers[at.cur] !== null)) return;
    return walkPick(at, WALK_GRADES[i][0]);
  }
  if (isTwoPart(cur)) return reasonPick(0, i); // numbers pick the answer or line; A–D pick the reason or fix
  if (cur.type) return; // typed and ordering questions aren't answered with 1–4
  if (i > 3) return; // multiple choice has 4 options
  if (at.learning && isRevealed(at, at.cur)) return; // Learning mode: the answer locks once it's revealed
  ensureTiming(at); at.answers[at.cur] = i; at.answeredAt[at.cur] = Date.now(); persist(); renderQuiz();
  if (at.learning) document.getElementById("feedback")?.focus({ preventScroll: true });
}
function move(pos) { const at = db.attempts[view.mode]; if (pos < 0 || pos >= at.items.length) return; endVisit(at); at.cur = pos; startVisit(at); persist(); renderQuiz(); }
function toggleMark() { const at = db.attempts[view.mode]; at.marked[at.cur] = !at.marked[at.cur]; persist(); renderQuiz(); }

/* Learning mode: questions missed (wrong or skipped) come back at the end of the round, in a new order, up to 3 tries
   each; only the first try counts toward the score, stats and spaced review. Getting an answer right more than once,
   spread out, is what makes it last (Karpicke & Roediger, 2008; Rawson & Dunlosky, 2011). A second try is a copy
   appended to the round with againOf (the original's position) and again (its try number). Typed answers and case
   studies keep their numbers, and walk-through cards are self-rated, so those aren't asked again. */
const AGAIN_MAX = 3;
const canReask = it => !["numeric", "case", "walk"].includes(it.type);
function queueAgain(at) {
  const n0 = at.items.length, latest = new Map();
  at.items.forEach((it, i) => latest.set(it.againOf ?? i, i)); // each original's latest try
  const add = [];
  for (const [orig, i] of latest) {
    const it = at.items[i];
    if (!canReask(it) || (it.again || 1) >= AGAIN_MAX) continue;
    if (!isBlank(at.answers[i]) && grade(it, at.answers[i]).ok) continue;
    add.push({ ...reaskItem(at.items[orig]), againOf: orig, again: (it.again || 1) + 1 });
  }
  if (!add.length) return false;
  for (const k of Object.keys(at)) if (k !== "items" && Array.isArray(at[k]) && at[k].length === n0)
    at[k].push(...add.map(() => k === "marked" ? false : k === "spentMs" ? 0 : null));
  at.items.push(...shuffle(add));
  return true;
}
// At submit: drop the second tries (so everything after scores first tries only) and count the questions put right.
function stripAgain(at) {
  const n0 = at.items.findIndex(it => it.againOf != null);
  if (n0 < 0) return null;
  const fixed = new Set();
  at.items.forEach((it, i) => { if (i >= n0 && !isBlank(at.answers[i]) && grade(it, at.answers[i]).ok) fixed.add(it.againOf); });
  for (const k of Object.keys(at)) if (Array.isArray(at[k]) && at[k].length > n0) at[k] = at[k].slice(0, n0);
  return fixed.size;
}

function askSubmit() {
  const at = db.attempts[view.mode];
  if (at.learning) { const first = at.items.length; if (queueAgain(at)) return move(first); }
  const blank = at.answers.filter(a => isBlank(a)).length, flagged = at.marked.filter(Boolean).length;
  const bits = [];
  if (blank) bits.push(`${blank} unanswered question${blank > 1 ? "s" : ""}`);
  if (flagged) bits.push(`${flagged} flagged`);
  confirmModal("Submit your answers?", bits.length ? `You have ${bits.join(" and ")}. Unanswered questions score zero.` : "All questions are answered. You can't change answers after submitting.", "Submit answers", () => submit(false));
}

function submit(timedOut) {
  const mode = view.mode, at = db.attempts[mode];
  const before = roundBefore(mode); // for the results summary: what this round changes (kept in memory only)
  endVisit(at);
  const laterRight = stripAgain(at);
  const submittedAt = Date.now();
  // "Under time pressure" = answer last chosen in the final 10% of the round's time.
  const pressureFrom = at.deadline - (at.deadline - at.start) * 0.1;
  let correct = 0;
  at.items.forEach((it, i) => {
    const g = grade(it, at.answers[i]), ok = g.ok;
    if (ok) correct++;
    // Answer log: answered questions only (skips aren't logged). Calculation questions are logged with qid null and,
    // since schema 21, gkey (their generator's key; case studies have none).
    // i = position in the round, so later notes (e.g. "I read it wrong") can point at this entry via (at, i).
    if (!isBlank(at.answers[i])) {
      const entry = { qid: it.id || null, ...(it.gkey ? { gkey: it.gkey } : {}), cat: it.cat, ok, at: submittedAt, usedMs: at.spentMs[i], answeredAt: at.answeredAt[i], mode, i,
        timePressure: at.answeredAt[i] != null && at.answeredAt[i] >= pressureFrom };
      const firstWrong = it.type === "case" ? g.steps.find(s => !s.ok && !s.blank) : null;
      const trap = it.type === "numeric" ? g.trap : it.type === "case" ? (firstWrong && firstWrong.trap) || null : !ok && it.trap ? it.trap[at.answers[i]] : null;
      if (it.type === "numeric") { entry.type = "numeric"; entry.given = g.value; if (!ok && g.cause) entry.cause = g.cause; }
      if (it.type === "order") { entry.type = "order"; entry.given = at.answers[i].slice(); }
      if (it.type === "grid") { entry.type = "grid"; entry.given = at.answers[i].slice(); entry.rowsRight = g.right; }
      if (it.type === "walk") { entry.type = "walk"; entry.given = at.answers[i]; }
      if (it.type === "reason") { entry.type = "reason"; entry.given = at.answers[i].slice(); if (g.answerOk && !g.reasonOk) entry.cause = "wrong-reason"; }
      if (it.type === "spot") { entry.type = "spot"; entry.given = at.answers[i].slice(); if (g.lineOk && !g.fixOk) entry.cause = "wrong-fix"; }
      if (it.type === "case") { entry.type = "case"; entry.given = g.steps.map(s => s.value ?? null); entry.stepsRight = g.right; if (firstWrong && firstWrong.cause) entry.cause = firstWrong.cause; }
      if (trap) entry.trap = trap;
      if (confOf(at, i) && isRated(it)) entry.confidence = confOf(at, i);
      if (at.learning) entry.learning = true;
      if (at.calc) entry.calc = true;
      db.log.push(entry);
    }
    // Retry rounds only re-ask known misses, so they'd skew category accuracy; leave it to normal rounds.
    if (mode !== RETRY) { const st = (db.catStats[it.cat] ||= { n: 0, ok: 0 }); st.n++; if (ok) st.ok++; }
    // Per-question record (written questions only; calculations get new numbers each time). Retries count here.
    if (it.id) { const qs = (db.qStats[it.id] ||= { n: 0, wrong: 0, last: null }); qs.n++; if (!ok) qs.wrong++; qs.last = ok ? "ok" : "wrong"; }
    // Spaced repetition schedule follows the answer log (answered written and calculation questions), whether or not it's switched on.
    if (schedKey(it) && !isBlank(at.answers[i])) scheduleAnswer(db.schedule, schedKey(it), ok, submittedAt, confOf(at, i) && isRated(it) ? confOf(at, i) : null);
  });
  const pct = Math.round(correct / at.items.length * 100);
  const result = { at: submittedAt, mode, items: at.items, answers: at.answers, marked: at.marked, ...(at.conf ? { conf: at.conf } : {}), correct, total: at.items.length, pct,
    usedMs: Math.min(Date.now(), at.deadline) - at.start, timedOut, ...(at.learning ? { learning: true } : {}), ...(at.calc ? { calc: true } : {}), ...(laterRight != null ? { laterRight } : {}), ...(at.ivId ? { ivId: at.ivId } : {}) };
  if (mode === PLAN && at.ivId && ivById(at.ivId)) { const iv = ivById(at.ivId); if (!iv.today || iv.today.day !== todayKey()) iv.today = { day: todayKey(), done: {} }; iv.today.done.questions = true; }
  db.history[mode] = [...(db.history[mode] || []), result].slice(-5);
  const t = (db.totals[mode] ||= { rounds: 0, sum: 0, best: 0 });
  t.rounds++; t.sum += pct; t.best = Math.max(t.best, pct);
  delete db.attempts[mode];
  persist();
  reviewFilter = "all";
  go({ name: "results", mode, result, before }, "replace"); // Back from the results skips the finished round
}

/* Diagnosis: everything below reads db.log. Notes are appended, never edited. */
const isAnswer = e => !e.kind;
const noteKey = (ref, i) => ref + ":" + i;
function causeNotes() { // latest "cause" note per answer, keyed by (round submit time, position)
  const m = new Map();
  for (const e of db.log) if (e.kind === "cause") m.set(noteKey(e.ref, e.i), e.cause);
  return m;
}
function addCause(ref, i, cause) { db.log.push({ kind: "cause", cause, ref, i, at: Date.now() }); persist(); }

const REPORT_WINDOW = 400; // the report looks at your most recent answers, so it reflects current form
const pctOf = (ok, n) => n ? Math.round(ok / n * 100) : null;
function diagnose() {
  const notes = causeNotes();
  const answers = db.log.filter(isAnswer).slice(-REPORT_WINDOW);
  const cats = {}, cat = id => (cats[id] ||= { n: 0, ok: 0, tpN: 0, tpOk: 0, tpWrong: 0, misread: 0 });
  const all = { n: 0, ok: 0 }, tp = { n: 0, ok: 0 }, calm = { n: 0, ok: 0 }, traps = {};
  let tagged = 0, misreads = 0, slips = 0, gaps = 0, wrongReasons = 0;
  const conf = { sure: { n: 0, ok: 0 }, think: { n: 0, ok: 0 }, guess: { n: 0, ok: 0 } }, sureWrongBy = {}, confBy = {};
  for (const e of answers) {
    // Confidence: how often each rating was right (mistakes practice left out, as for accuracy).
    if (e.mode !== RETRY && conf[e.confidence]) {
      conf[e.confidence].n++; if (e.ok) conf[e.confidence].ok++; else if (e.confidence === "sure") sureWrongBy[e.cat] = (sureWrongBy[e.cat] || 0) + 1;
      const b = ((confBy[e.cat] ||= { sure: { n: 0, ok: 0 }, think: { n: 0, ok: 0 }, guess: { n: 0, ok: 0 } })[e.confidence]); b.n++; if (e.ok) b.ok++;
    }
    // Mistakes practice re-asks known misses, so it's left out of accuracy (as in category accuracy on the home page).
    if (e.mode !== RETRY) {
      const c = cat(e.cat);
      c.n++; all.n++; if (e.ok) { c.ok++; all.ok++; }
      if (e.timePressure === true) { c.tpN++; tp.n++; if (e.ok) { c.tpOk++; tp.ok++; } else c.tpWrong++; }
      else if (e.timePressure === false) { calm.n++; if (e.ok) calm.ok++; }
    }
    if (!e.ok && e.trap) { tagged++; traps[e.trap] = (traps[e.trap] || 0) + 1; }
    if (!e.ok && e.cause === "calculation-slip") slips++; // typed answers: close but outside the tolerance
    if (!e.ok && e.cause === "concept-gap") gaps++;       // typed answers: far off
    if (!e.ok && e.cause === "wrong-reason") wrongReasons++; // answer + reason: right answer, wrong reason
    if (!e.ok && e.i != null && notes.get(noteKey(e.at, e.i)) === "misread") { misreads++; cat(e.cat).misread++; }
  }
  const name = id => catById(id)?.name || id;
  const found = []; // [severity, sentence]
  const tpAcc = pctOf(tp.ok, tp.n), calmAcc = pctOf(calm.ok, calm.n);
  if (tp.n >= 5 && calm.n >= 10 && calmAcc - tpAcc >= 15) {
    const worst = Object.entries(cats).filter(([, c]) => c.tpWrong >= 2).sort((a, b) => b[1].tpWrong - a[1].tpWrong)[0];
    found.push([calmAcc - tpAcc, `Under time pressure (the last 10% of a round) you get ${tpAcc}% right, against ${calmAcc}% otherwise.${worst ? ` It shows most in ${name(worst[0])}.` : ""}`]);
  }
  const overall = pctOf(all.ok, all.n);
  const weakest = Object.entries(cats).filter(([, c]) => c.n >= 10).map(([id, c]) => [id, c, pctOf(c.ok, c.n)]).sort((a, b) => a[2] - b[2])[0];
  if (weakest && overall - weakest[2] >= 10)
    found.push([overall - weakest[2], `Your weakest topic is ${name(weakest[0])}: ${weakest[2]}% right over ${weakest[1].n} answers, against ${overall}% overall.`]);
  const topTrap = Object.entries(traps).sort((a, b) => b[1] - a[1])[0];
  if (tagged >= 5 && topTrap && topTrap[1] / tagged >= 0.3)
    found.push([topTrap[1] / tagged * 50, `Your most common slip is ${TRAPS[topTrap[0]] || topTrap[0]}: ${topTrap[1]} of your ${tagged} tagged mistakes.`]);
  if (misreads >= 3) {
    const most = Object.entries(cats).filter(([, c]) => c.misread >= 2).sort((a, b) => b[1].misread - a[1].misread)[0];
    found.push([misreads * 5, `You've marked ${misreads} wrong answers as misread.${most ? ` Most were in ${name(most[0])}.` : ""} Take a second to reread the question before the options.`]);
  }
  const typedWrong = slips + gaps;
  if (typedWrong >= 4 && slips / typedWrong >= 0.6)
    found.push([slips / typedWrong * 40, `${slips} of your ${typedWrong} wrong typed answers were close (within 10%): mostly calculation slips, so double-check the final arithmetic.`]);
  else if (typedWrong >= 4 && gaps / typedWrong >= 0.6)
    found.push([gaps / typedWrong * 40, `${gaps} of your ${typedWrong} wrong typed answers were far off, which points to the method rather than the arithmetic.`]);
  if (wrongReasons >= 3)
    found.push([wrongReasons * 6, `${wrongReasons} times you picked the right answer for the wrong reason. Interviewers test the reasoning, so reread the explanations for those questions.`]);
  const sureWrong = conf.sure.n - conf.sure.ok;
  if (conf.sure.n >= 5 && sureWrong >= 3) {
    const most = Object.entries(sureWrongBy).sort((a, b) => b[1] - a[1])[0];
    found.push([sureWrong / conf.sure.n * 80, `You were sure but wrong on ${sureWrong} of your ${conf.sure.n} "Sure" answers${most && most[1] >= 2 ? `, most often in ${name(most[0])}` : ""}. Review those first: a confident mistake is the one you'd repeat in an interview.`]);
  }
  const unsure = { n: conf.think.n + conf.guess.n, ok: conf.think.ok + conf.guess.ok };
  if (unsure.n >= CALIB_MIN && unsure.ok / unsure.n >= CALIB_UNDER)
    found.push([unsure.ok / unsure.n * 30, `When you weren't sure ("Think so" or "Guess") you were still right ${pctOf(unsure.ok, unsure.n)}% of the time. You know more than you think: in an interview, commit to your first method and say it with confidence.`]);
  const insights = found.sort((a, b) => b[0] - a[0]).slice(0, 3).map(f => f[1]);
  const empty = answers.length < 10
    ? `Patterns appear once you've answered a few more questions (${answers.length} logged so far).`
    : `No clear weak spots in your last ${answers.length} answers. This updates after every round.`;
  return { insights, empty, cats, traps, tagged, answers: answers.length, tp, calm, slips, gaps, conf, sureWrongBy, confBy };
}

/* Calibration: does how sure you feel match how often you're right? From a set of { sure, think, guess } counts.
   Overconfident: "Sure" right less than 75% of the time. Underconfident: "Think so" and "Guess" together right 75% or
   more. Well judged: "Sure" right 85% or more (and not underconfident). Each needs CALIB_MIN rated answers to judge. */
const CALIB_MIN = 5, CALIB_OVER = 0.75, CALIB_GOOD = 0.85, CALIB_UNDER = 0.75;
function calibration(c) {
  const unsure = { n: c.think.n + c.guess.n, ok: c.think.ok + c.guess.ok };
  if (c.sure.n >= CALIB_MIN && c.sure.ok / c.sure.n < CALIB_OVER) return { key: "over", label: "Overconfident", tone: "rd-work" };
  if (unsure.n >= CALIB_MIN && unsure.ok / unsure.n >= CALIB_UNDER) return { key: "under", label: "You know more than you think", tone: "rd-nearly" };
  if (c.sure.n >= CALIB_MIN && c.sure.ok / c.sure.n >= CALIB_GOOD) return { key: "good", label: "Well judged", tone: "rd-ready" };
  if (c.sure.n + unsure.n < CALIB_MIN) return { key: "few", label: "Too few yet", tone: "rd-none" };
  return { key: "ok", label: "About right", tone: "rd-none" };
}
// One plain sentence for the overall calibration (null below CALIB_MIN rated answers). onReport: the per-topic table
// is right below it; elsewhere the sentence points to the weak-spots report instead.
function calibrationLine(c, onReport = true) {
  const v = calibration(c), sure = pctOf(c.sure.ok, c.sure.n), unsure = pctOf(c.think.ok + c.guess.ok, c.think.n + c.guess.n);
  if (v.key === "few") return null;
  if (v.key === "over") return `When you say "Sure" you're right ${sure}% of the time, so some confident answers are wrong. ${onReport ? "Slow down on the topics marked Overconfident below: those are the mistakes you'd repeat in an interview." : "The weak-spots report shows which topics."}`;
  if (v.key === "under") return `When you're unsure you're still right ${unsure}% of the time: you know more than you think. Trust your first method.`;
  if (v.key === "good") return `Your confidence is well judged: "Sure" is right ${sure}% of the time${unsure != null ? `, against ${unsure}% when you're unsure` : ""}.`;
  return `"Sure" is right ${sure ?? "–"}% of the time${unsure != null ? ` and unsure answers ${unsure}%` : ""}. Aim for "Sure" to be right at least ${CALIB_GOOD * 100}% of the time.`;
}

// Every category's map level (as catLevel, in one pass over the log) plus its Watch out notes (Levels.watch in
// bank.js): its written questions due now count when spaced repetition is on for it.
function levelsByCat() {
  const by = {};
  for (const e of db.log) if (isAnswer(e) && e.mode !== RETRY) (by[e.cat] ||= []).push(e);
  return Object.fromEntries(CATEGORIES.map(c => {
    const last = (by[c.id] || []).slice(-LEVEL_WINDOW), n = last.length, ok = last.filter(e => e.ok).length, pct = n ? Math.round(ok / n * 100) : null;
    return [c.id, { n, ok, pct, lvl: levelOf(n, pct), watch: Levels.watch(last, srsOn(c.id) ? dueCount(c.id) : 0) }];
  }));
}
const levelBadge = lvl => `<span class="pm-badge lv-${lvl}">${MAP_LEVELS[lvl]}</span>`;
// Weakest first: Building, Started, Solid, Strong, then Not started.
const LEVEL_RANK = [4, 1, 0, 2, 3];
// One line for the results page: how many categories sit at each level, as on the map.
function levelsLine() {
  const n = [0, 0, 0, 0, 0];
  Object.values(levelsByCat()).forEach(L => n[L.lvl]++);
  return [4, 3, 2, 1].filter(i => n[i]).map(i => `<b>${n[i]}</b> ${MAP_LEVELS[i].toLowerCase()}`).join(" · ");
}

function insightsBox(withLink) {
  const d = diagnose();
  return `<section class="card insights" id="insights">
      <div class="insights-head"><h2>Your recurring issues</h2>${withLink ? `<button class="link" type="button" data-report>See full report</button>` : ""}</div>
      ${d.insights.length ? `<ul>${d.insights.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : `<p class="muted">${esc(d.empty)}</p>`}
      ${withLink && levelsLine() ? `<p class="levels-line">Your map: ${levelsLine()} <span class="muted">· from your last ${LEVEL_WINDOW} answers in each topic</span></p>` : ""}
    </section>`;
}

function renderReport() {
  const d = diagnose(), back = view.back || { name: "home" };
  meta.innerHTML = `<button class="link" id="backLink" type="button">Back</button>`;
  // Every category, weakest map level first, then lowest recent accuracy; the older columns cover the last 400 answers.
  const lv = levelsByCat(), rank = id => LEVEL_RANK[lv[id].lvl];
  const rows = CATEGORIES.map(c => [c.id, d.cats[c.id] || { n: 0, ok: 0, tpN: 0, tpOk: 0, misread: 0 }])
    .sort((a, b) => rank(a[0]) - rank(b[0]) || (lv[a[0]].pct ?? 101) - (lv[b[0]].pct ?? 101) || b[1].n - a[1].n);
  const anyData = rows.some(([, c]) => c.n);
  const traps = Object.entries(d.traps).sort((a, b) => b[1] - a[1]);
  app.innerHTML = `
    <header class="page-head"><p class="lh-kicker">Progress</p><h1>Your weak spots</h1><p>Based on your last ${d.answers} answers · mistakes practice isn't counted in accuracy</p></header>
    ${insightsBox(false)}
    <div class="section-head"><h2>By topic</h2><p>Map level from your last ${LEVEL_WINDOW} answers in each topic · weakest first</p></div>
    ${anyData ? `<div class="table-wrap"><table class="report-table levels-table">
      <thead><tr><th scope="col">Topic</th><th scope="col">Level</th><th scope="col">Last ${LEVEL_WINDOW}</th><th scope="col">Watch out</th><th scope="col">Answers</th><th scope="col">Right</th><th scope="col">Under time pressure</th><th scope="col">Misread</th></tr></thead>
      <tbody>${rows.map(([id, c]) => { const L = lv[id]; return `<tr><th scope="row">${esc(catById(id)?.name || id)}</th>
        <td>${levelBadge(L.lvl)}</td>
        <td class="lv-detail">${L.n ? esc(levelDetail(L)) : `<span class="muted">–</span>`}</td>
        <td class="lv-watch">${L.watch.length ? esc(L.watch.join(" · ")) : `<span class="muted">–</span>`}</td>
        <td>${c.n || `<span class="muted">–</span>`}</td><td>${c.n ? `${pctOf(c.ok, c.n)}%` : `<span class="muted">–</span>`}</td>
        <td>${c.tpN ? `${pctOf(c.tpOk, c.tpN)}% <span class="muted">of ${c.tpN}</span>` : `<span class="muted">–</span>`}</td><td>${c.misread || `<span class="muted">–</span>`}</td></tr>`; }).join("")}</tbody>
    </table></div>
    <p class="muted report-note">Levels, as on the map: Started under ${RATE_AT} answers · Building under 60% right · Solid 60–79% · Strong 80%+ over ${LEVEL_WINDOW} answers. Watch out flags 2 or more confident mistakes ("Sure" but wrong) and 5 or more questions due for review. Answers and Right cover your last ${REPORT_WINDOW} answers overall.</p>` : `<div class="card"><p class="muted">Play a round to see your results by topic.</p></div>`}
    <div class="section-head"><h2>Mistake types</h2><p>${d.tagged ? `${d.tagged} tagged mistakes` : ""}</p></div>
    ${traps.length ? `<div class="table-wrap"><table class="report-table">
      <thead><tr><th scope="col">Mistake</th><th scope="col">Times</th></tr></thead>
      <tbody>${traps.map(([k, v]) => `<tr><th scope="row">${esc(TRAPS[k] ? TRAPS[k][0].toUpperCase() + TRAPS[k].slice(1) : k)}</th><td>${v}</td></tr>`).join("")}</tbody>
    </table></div>` : `<div class="card"><p class="muted">No tagged mistakes yet. When you pick a wrong option, the kind of slip it represents (a sign error, a flipped ratio, a missed step…) is counted here.</p></div>`}
    ${(() => { const rated = CONF.reduce((s, [k]) => s + d.conf[k].n, 0); return rated ? `<div class="section-head"><h2>How sure you were</h2><p>${rated} rated answers · a good sense of confidence means "Sure" is right far more often than "Guess"</p></div>
    <div class="table-wrap"><table class="report-table">
      <thead><tr><th scope="col">You said</th><th scope="col">Answers</th><th scope="col">Right</th></tr></thead>
      <tbody>${CONF.map(([k, l]) => `<tr><th scope="row">${l}</th><td>${d.conf[k].n}</td><td>${d.conf[k].n ? `${pctOf(d.conf[k].ok, d.conf[k].n)}%` : `<span class="muted">–</span>`}</td></tr>`).join("")}</tbody>
    </table></div>
    ${calibrationLine(d.conf) ? `<p class="report-note">${esc(calibrationLine(d.conf))}</p>` : ""}
    ${(() => {
      const cell = b => b.n ? `${pctOf(b.ok, b.n)}%<span class="calib-n">${b.n} answer${b.n > 1 ? "s" : ""}</span>` : `<span class="muted">–</span>`;
      const order = { over: 0, under: 1, ok: 2, good: 3, few: 4 };
      const list = Object.entries(d.confBy).map(([c, b]) => [c, b, calibration(b)]).filter(r => r[2].key !== "few").sort((a, b) => order[a[2].key] - order[b[2].key]);
      return list.length ? `<h3 class="report-sub">By topic</h3><p class="muted report-note">How often each rating was right, with how many answers it's based on. Topics with fewer than ${CALIB_MIN} rated answers are left out.</p>
    <div class="table-wrap"><table class="report-table calib-table">
      <thead><tr><th scope="col">Topic</th>${CONF.map(([, l]) => `<th scope="col">${l}</th>`).join("")}</tr></thead>
      <tbody>${list.map(([c, b, v]) => `<tr><th scope="row">${esc(catById(c)?.name || c)}<br><span class="pill ${v.tone}">${v.label}</span></th>${CONF.map(([k]) => `<td>${cell(b[k])}</td>`).join("")}</tr>`).join("")}</tbody>
    </table></div>` : "";
    })()}` : ""; })()}
    ${d.slips + d.gaps ? `<div class="section-head"><h2>Typed answers</h2><p>Wrong typed answers, by how far off they were</p></div>
    <div class="table-wrap"><table class="report-table">
      <thead><tr><th scope="col">Kind of miss</th><th scope="col">Times</th></tr></thead>
      <tbody><tr><th scope="row">Close (within 10%): calculation slip</th><td>${d.slips}</td></tr><tr><th scope="row">Further off: concept gap</th><td>${d.gaps}</td></tr></tbody>
    </table></div>` : ""}
    <div class="result-actions"><button class="btn lg" id="backBtn" type="button">Back</button></div>`;
  document.getElementById("backLink").onclick = document.getElementById("backBtn").onclick = () => go(back);
}

/* Mental maths sprint: 2 minutes of quick sums (site/js/sprint.js), typed and checked one after another.
   The sprint in progress lives only in memory; the finished result is saved to db.sprints. */
let sprint = null; // { end, items: [{ kind, ok, skipped, ms }], cur, curStart, lock, done }
const SPRINT_KEEP = 50;
const sprintBest = () => db.sprints.reduce((b, s) => Math.max(b, s.ok || 0), 0);
const sprintAnswer = it => (it.unit === "US$m" ? "US$" : "") + it.answer.toLocaleString("en-US", { maximumFractionDigits: 3 }).replace("-", "−")
  + ({ "%": "%", x: "x", "US$m": "m" }[it.unit] || "");
// Phone number pads have no minus key, so sums whose answer can be negative get the full keyboard.
const sprintInputMode = it => it.kind === "pctChange" ? "text" : "decimal";

function startSprint() {
  const now = Date.now();
  sprint = { end: now + Sprint.MS, items: [], cur: Sprint.make(null), curStart: now, lock: false, done: false };
  go({ name: "sprint" });
}

function renderSprint() {
  if (view.result) return renderSprintResults();
  if (view.overview) return renderSprintOverview();
  if (!sprint) return go({ name: "home" }, "replace");
  const it = sprint.cur, right = sprint.items.filter(i => i.ok).length;
  meta.innerHTML = `<button class="link" id="sprintStop" type="button">Stop sprint</button>`;
  app.innerHTML = `
    <div class="title-row">
      <div><h1>Mental maths sprint</h1><p>No calculator · press Enter to answer</p></div>
      <div class="timer" id="timer" role="timer"><span>Time left</span><strong id="clock">${fmt(sprint.end - Date.now())}</strong></div>
    </div>
    <section class="card question sprint" aria-labelledby="sprintQ">
      <p class="label" id="sprintLabel">${esc(Sprint.label(it.kind))} · Sum ${sprint.items.length + 1}</p>
      <p class="prompt" id="sprintQ">${esc(it.q)}</p>
      <div class="typed-row">
        <input id="sprintInput" class="typed-input" type="text" inputmode="${sprintInputMode(it)}" autocomplete="off" autocorrect="off" spellcheck="false" aria-labelledby="sprintQ" aria-describedby="sprintFb">
        <button class="btn primary" id="sprintGo" type="button">Answer</button>
        <button class="btn" id="sprintSkip" type="button">Skip</button>
      </div>
      <p class="typed-hint sprint-fb" id="sprintFb" aria-live="polite"></p>
      <p class="sprint-score">Right so far: <b id="sprintRight">${right}</b></p>
    </section>`;
  const input = document.getElementById("sprintInput"), fb = document.getElementById("sprintFb");
  const next = () => {
    if (!sprint || sprint.done) return;
    if (Date.now() >= sprint.end) return finishSprint();
    sprint.cur = Sprint.make(sprint.cur.kind); sprint.curStart = Date.now(); sprint.lock = false;
    const n = sprint.cur;
    document.getElementById("sprintLabel").textContent = `${Sprint.label(n.kind)} · Sum ${sprint.items.length + 1}`;
    document.getElementById("sprintQ").textContent = n.q;
    input.setAttribute("inputmode", sprintInputMode(n));
    input.value = ""; fb.textContent = ""; fb.className = "typed-hint sprint-fb";
    input.focus();
  };
  const submitSum = skipped => {
    if (!sprint || sprint.lock || sprint.done) return;
    const cur = sprint.cur, raw = input.value.trim();
    if (!skipped && !raw) { fb.textContent = "Type an answer, or press Skip."; input.focus(); return; }
    if (!skipped && !Typed.readings(raw, cur.unit).length) { fb.textContent = "That doesn't read as a number."; input.focus(); return; }
    const ok = !skipped && Typed.grade(cur, raw).ok;
    sprint.items.push({ kind: cur.kind, ok, skipped, ms: Date.now() - sprint.curStart, q: cur.q, given: skipped ? null : raw, answer: sprintAnswer(cur) });
    sprint.lock = true;
    fb.className = "typed-hint sprint-fb " + (ok ? "ok" : "no");
    fb.textContent = ok ? "✓ Right" : `✗ ${skipped ? "Skipped" : "Not quite"}. The answer is ${sprintAnswer(cur)}.`;
    document.getElementById("sprintRight").textContent = sprint.items.filter(i => i.ok).length;
    setTimeout(next, ok ? 350 : 1500); // a wrong answer stays up a little longer so you can read it
    input.focus();
  };
  input.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); submitSum(false); } };
  document.getElementById("sprintGo").onclick = () => submitSum(false);
  document.getElementById("sprintSkip").onclick = () => submitSum(true);
  document.getElementById("sprintStop").onclick = () => confirmModal("Stop this sprint?", "It won't be saved.", "Stop sprint", () => go({ name: "home" }));
  input.focus();
  const update = () => {
    const left = sprint ? sprint.end - Date.now() : 0, clock = document.getElementById("clock");
    if (!sprint || !clock) return clearInterval(tick);
    clock.textContent = fmt(left);
    document.getElementById("timer").classList.toggle("low", left < 20000);
    if (left <= 0 && !sprint.lock) finishSprint(); // a sum being marked finishes first, then next() ends the sprint
  };
  tick = setInterval(update, 250);
}

function finishSprint() {
  if (!sprint || sprint.done) return;
  sprint.done = true;
  clearInterval(tick);
  const items = sprint.items, kinds = {};
  for (const i of items) { const k = (kinds[i.kind] ||= { n: 0, ok: 0 }); k.n++; if (i.ok) k.ok++; }
  const result = { at: Date.now(), ok: items.filter(i => i.ok).length, n: items.length, answered: items.filter(i => !i.skipped).length, ms: Sprint.MS, kinds };
  const prevBest = sprintBest();
  if (result.n) { db.sprints = [...db.sprints, result].slice(-SPRINT_KEEP); persist(); } // a sprint with no sums attempted isn't saved
  // The per-kind details use this sprint's questions, which aren't saved (only the counts in db.sprints are).
  go({ name: "sprint", result, prevBest, sums: items }, "replace");
}

// Accuracy by kind over a list of sprints: { kind: { n, ok } }.
const sprintKindTotals = runs => { const t = {}; for (const s of runs) for (const [k, v] of Object.entries(s.kinds || {})) { const x = (t[k] ||= { n: 0, ok: 0 }); x.n += v.n; x.ok += v.ok; } return t; };
const sprintPct = v => v && v.n ? Math.round(v.ok / v.n * 100) : null;
const sprintTipHtml = k => `<div class="mblock mb-how"><span class="mb-label">How to get faster</span>
    <p class="mb-text">${Sprint.tip(k).split("\n").map(line => `<span class="mb-line">${rich(line)}</span>`).join("")}</p></div>`;
// One collapsible row: kind name, a coloured badge and a short note on the right; the body opens below.
const sprintKindRow = (k, [cls, txt], side, body) => `<details class="sp-kind">
    <summary><span class="sp-kname">${esc(Sprint.label(k))}</span><span class="sp-kstats"><span class="sp-badge ${cls}">${txt}</span>${side}</span></summary>
    <div class="sp-kbody">${body}</div>
  </details>`;

/* Sprint intro: how a sprint works, a Start button, then your progress and the tricks for each kind of sum. Opened
   from the Practice row and from Progress, so nobody lands in a running clock without knowing the rules. */
function renderSprintOverview() {
  const runs = db.sprints, recent = runs.slice(-10), long = sprintKindTotals(recent);
  const answered = recent.reduce((s, r) => s + r.answered, 0), right = recent.reduce((s, r) => s + r.ok, 0);
  const kinds = Object.keys(Sprint.KINDS).sort((a, b) => (sprintPct(long[a]) ?? 101) - (sprintPct(long[b]) ?? 101));
  const badge = k => { const p = sprintPct(long[k]); return p == null ? ["none", "Not tried yet"] : [p >= 80 ? "good" : p >= 50 ? "mid" : "bad", `${p}%`]; };
  meta.innerHTML = `<button class="link" id="sprintHome" type="button">Back</button>`;
  app.innerHTML = `
    <header class="page-head"><p class="lh-kicker">Interview prep</p><h1>Mental maths sprint</h1><p>Quick sums against the clock, without a calculator.</p></header>
    <section class="card sprint-intro">
      <h2 class="sprint-h first">How it works</h2>
      <ul class="sprint-rules">
        <li>You have <b>2 minutes</b> to answer as many sums as you can, in your head or on paper.</li>
        <li>Type the number and press <b>Enter</b>. You see straight away if it's right, and the answer if it isn't.</li>
        <li>Stuck? Press <b>Skip</b> and move on to the next sum.</li>
        <li>Your score is the number you get right. Sprints are kept apart from your rounds and weak-spots report.</li>
      </ul>
      <div class="sprint-go"><button class="btn primary lg" id="sprintStart" type="button">Start sprint</button>${runs.length ? `<span class="muted">Your best: <b>${sprintBest()}</b> right</span>` : ""}</div>
    </section>
    ${runs.length ? `<section class="card sprint-result">
      <ul class="facts">
        <li>Sprints done <b>${runs.length}</b></li>
        <li>Personal best <b>${sprintBest()}</b> right</li>
        <li>Accuracy over your last ${recent.length} <b>${answered ? Math.round(right / answered * 100) : 0}%</b></li>
        <li>On average <b>${(answered / recent.length).toFixed(1)}</b> sums answered per sprint</li>
      </ul>
    </section>` : ""}
    <section class="card">
      <h2 class="sprint-h first">By kind of sum</h2>
      <p class="muted sp-hint">${runs.length ? `Your accuracy over your last ${recent.length} sprint${recent.length > 1 ? "s" : ""}, weakest first.` : "Eight kinds of sum come up, the ones interviewers like to ask."} Open a kind for a trick to get faster.</p>
      <div class="sp-kind-list">${kinds.map(k => sprintKindRow(k, badge(k),
          long[k] ? `<span class="sp-k10">${long[k].ok} of ${long[k].n}</span>` : "",
          sprintTipHtml(k))).join("")}</div>
      ${runs.length ? `<p class="muted sp-hint">Your individual sums are shown on each sprint's results page.</p>` : ""}
    </section>
    ${runs.length >= 2 ? `<section class="card"><h2 class="sprint-h first">Your progress</h2>${sprintChart(runs.slice(-20))}</section>` : ""}
    <div class="result-actions">
      <button class="btn lg" id="sprintBack" type="button">Back</button>
    </div>`;
  document.getElementById("sprintStart").onclick = startSprint;
  document.getElementById("sprintHome").onclick = document.getElementById("sprintBack").onclick = () => go(view.back || { name: "home" });
  wireSprintChart(runs.slice(-20));
}

let sprintChartOutside = null;
// The hover label for one sprint in the progress chart.
const sprintTipText = (r, k) => {
  const skipped = r.n - r.answered, date = new Date(r.at).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  return `Sprint ${k + 1} · ${date}: ${r.ok} right · ${r.answered - r.ok} wrong${skipped ? ` · ${skipped} skipped` : ""} · accuracy ${r.answered ? Math.round(r.ok / r.answered * 100) + "%" : "–"}`;
};
// Show a sprint's numbers while the mouse is over its column (or it has keyboard focus, or was tapped); hide them after.
function wireSprintChart(runs) {
  const wrap = app.querySelector(".sp-chart-wrap");
  if (!wrap) return;
  const tip = wrap.querySelector(".sp-tip"), hits = [...wrap.querySelectorAll(".sp-hit")];
  const show = el => {
    const k = +el.dataset.k, r = runs[k], skipped = r.n - r.answered;
    hits.forEach(h => h.classList.toggle("on", h === el));
    tip.innerHTML = `<span><b>Sprint ${k + 1}</b> · ${esc(new Date(r.at).toLocaleDateString("en-GB", { day: "numeric", month: "short" }))}</span>
      <span><i class="sp-key right"></i>${r.ok} right · <i class="sp-key wrong"></i>${r.answered - r.ok} wrong${skipped ? ` · ${skipped} skipped` : ""}</span>
      <span>Accuracy ${r.answered ? Math.round(r.ok / r.answered * 100) + "%" : "–"}</span>`;
    tip.hidden = false;
    // Centre the label above the column, kept inside the chart's box.
    const box = wrap.getBoundingClientRect(), col = el.getBoundingClientRect();
    const left = Math.min(Math.max(col.left + col.width / 2 - box.left - tip.offsetWidth / 2, 0), box.width - tip.offsetWidth);
    tip.style.left = left + "px";
    tip.style.top = Math.max(0, col.top - box.top - tip.offsetHeight - 6) + "px";
  };
  const hide = () => { tip.hidden = true; hits.forEach(h => h.classList.remove("on")); };
  hits.forEach(h => {
    h.addEventListener("mouseenter", () => show(h));
    h.addEventListener("mouseleave", hide);
    h.addEventListener("focus", () => show(h));
    h.addEventListener("blur", hide);
    h.addEventListener("click", e => { e.stopPropagation(); tip.hidden || !h.classList.contains("on") ? show(h) : hide(); }); // tap on phones
  });
  // Tapping anywhere else hides the label. One listener at a time: each new chart replaces the previous one's.
  if (sprintChartOutside) document.removeEventListener("click", sprintChartOutside);
  sprintChartOutside = e => { if (!wrap.contains(e.target)) hide(); };
  document.addEventListener("click", sprintChartOutside);
}

// Progress chart: one bar per sprint (sums answered: right in green, wrong in red) and a line for accuracy.
function sprintChart(runs) {
  const W = 340, H = 190, L = 30, R = 34, T = 12, B = 26, n = runs.length;
  const maxY = Math.max(5, Math.ceil(Math.max(...runs.map(r => r.answered)) / 5) * 5);
  const plotW = W - L - R, plotH = H - T - B, slot = plotW / n, bw = Math.min(14, slot * 0.6);
  const y = v => T + plotH - v / maxY * plotH, yAcc = a => T + plotH - a * plotH, x = k => L + slot * (k + 0.5);
  const acc = runs.map(r => r.answered ? r.ok / r.answered : null); // null: nothing answered, so no accuracy point
  const label = k => k === 0 || k === n - 1 || (k + 1) % 5 === 0;
  return `<div class="sp-chart-wrap"><svg class="w-chart sp-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(`Last ${n} sprints. Latest: ${runs[n - 1].ok} right of ${runs[n - 1].answered} answered${acc[n - 1] == null ? "" : `, ${Math.round(acc[n - 1] * 100)}% accuracy`}.`)}">
      <line x1="${L}" x2="${W - R}" y1="${T + plotH}" y2="${T + plotH}" class="w-axis"/>
      <text x="${L - 5}" y="${T + 4}" text-anchor="end" class="w-lbl">${maxY}</text><text x="${L - 5}" y="${T + plotH}" text-anchor="end" class="w-lbl">0</text>
      <text x="${W - R + 5}" y="${T + 4}" class="w-lbl">100%</text><text x="${W - R + 5}" y="${T + plotH}" class="w-lbl">0%</text>
      ${runs.map((r, k) => `<rect x="${L + slot * k}" y="${T}" width="${slot}" height="${plotH}" class="sp-hit" data-k="${k}" tabindex="0" role="button" aria-label="${esc(sprintTipText(r, k))}"/>`).join("")}
      ${runs.map((r, k) => { const wrong = r.answered - r.ok;
        return `<rect x="${x(k) - bw / 2}" y="${y(r.ok)}" width="${bw}" height="${Math.max(0, T + plotH - y(r.ok))}" class="w-bar total"/>
          <rect x="${x(k) - bw / 2}" y="${y(r.answered)}" width="${bw}" height="${Math.max(0, y(r.ok) - y(r.answered))}" class="w-bar neg"/>
          ${label(k) ? `<text x="${x(k)}" y="${H - 8}" text-anchor="middle" class="w-lbl">${k + 1}</text>` : ""}`; }).join("")}
      ${acc.reduce((segs, a, k) => { if (a == null) segs.push([]); else segs[segs.length - 1].push(`${x(k).toFixed(1)},${yAcc(a).toFixed(1)}`); return segs; }, [[]]).filter(s => s.length > 1).map(s => `<polyline points="${s.join(" ")}" class="sp-acc"/>`).join("")}
      ${acc.map((a, k) => a == null ? "" : `<circle cx="${x(k)}" cy="${yAcc(a)}" r="2.8" class="sp-acc-dot"/>`).join("")}
    </svg><div class="sp-tip" role="status" hidden></div></div>
    <p class="sp-legend"><span class="sp-item"><span class="sp-key right"></span>Right</span><span class="sp-item"><span class="sp-key wrong"></span>Wrong</span><span class="sp-item"><span class="sp-key acc"></span>Accuracy (right axis)</span></p>
    <p class="sp-legend sub">Bars show sums answered per sprint, oldest to newest. Point at (or tap) a bar for its numbers.</p>`;
}

function renderSprintResults() {
  const r = view.result, best = Math.max(view.prevBest, r.ok), newBest = r.ok > view.prevBest && db.sprints.length > 1;
  const acc = r.answered ? Math.round(r.ok / r.answered * 100) : 0, per = r.n ? (r.ms / 1000 / r.n).toFixed(1) : "–";
  // Accuracy by kind over the last 10 sprints (this one included), shown next to this sprint's result.
  const recent = db.sprints.slice(-10), long = {};
  for (const s of recent) for (const [k, v] of Object.entries(s.kinds || {})) { const t = (long[k] ||= { n: 0, ok: 0 }); t.n += v.n; t.ok += v.ok; }
  const pct = v => v && v.n ? Math.round(v.ok / v.n * 100) : null;
  // Worst in this sprint first (kinds not in this sprint last), then by accuracy over the last 10 sprints.
  const now = k => r.kinds[k] ? r.kinds[k].ok / r.kinds[k].n : 2;
  const kinds = Object.keys({ ...long, ...r.kinds }).sort((a, b) => now(a) - now(b) || (pct(long[a]) ?? 101) - (pct(long[b]) ?? 101) || (r.kinds[b]?.n || 0) - (r.kinds[a]?.n || 0));
  const sums = view.sums || [];
  const badge = v => !v ? ["none", "Not in this sprint"] : v.ok === v.n ? ["good", `${v.ok} of ${v.n}`] : v.ok / v.n >= 0.5 ? ["mid", `${v.ok} of ${v.n}`] : ["bad", `${v.ok} of ${v.n}`];
  const sumRow = m => `<li class="${m.ok ? "ok" : "no"}">
      <span class="sp-mark" aria-label="${m.ok ? "right" : "wrong"}">${m.ok ? "✓" : "✗"}</span>
      <span><span class="sp-q">${esc(m.q)}</span>
      <span class="sp-a">${m.given == null ? "Skipped" : `You: <b class="${m.ok ? "ok" : "no"}">${esc(m.given)}</b>`}${m.ok ? "" : ` · Answer: <b class="ok">${esc(m.answer)}</b>`}</span></span>
    </li>`;
  meta.innerHTML = `<button class="link" id="sprintHome" type="button">Back</button>`;
  app.innerHTML = `
    <header class="page-head"><p class="lh-kicker">Interview prep</p><h1>Mental maths sprint</h1><p>Results of this sprint.</p></header>
    <section class="card sprint-result">
      <p class="sprint-big"><b>${r.ok}</b> right${newBest ? ` <span class="pill ok">New personal best</span>` : ""}</p>
      <ul class="facts">
        <li>Answered <b>${r.answered}</b>${r.n > r.answered ? ` (+${r.n - r.answered} skipped)` : ""}</li>
        <li>Accuracy <b>${acc}%</b></li>
        <li><b>${per}</b> seconds per sum</li>
        <li>Personal best <b>${best}</b></li>
      </ul>
    </section>
    <section class="card">
      <h2 class="sprint-h first">By kind of sum</h2>
      <p class="muted sp-hint">Weakest first. Open a kind to see your sums and a trick to get faster.</p>
      <div class="sp-kind-list">${kinds.map(k => { const mine = sums.filter(m => m.kind === k);
        return sprintKindRow(k, badge(r.kinds[k]), `<span class="sp-k10">Last ${recent.length}: <b>${pct(long[k]) != null ? pct(long[k]) + "%" : "–"}</b></span>`,
          (mine.length ? `<ul class="sp-sums">${mine.map(sumRow).join("")}</ul>` : `<p class="muted">None in this sprint.</p>`) + sprintTipHtml(k)); }).join("")}</div>
      <p class="muted sp-hint">Sprints are kept separate from your rounds and weak-spots report.</p>
    </section>
    <section class="card">
      <h2 class="sprint-h first">Your progress</h2>
      ${db.sprints.length >= 2 ? sprintChart(db.sprints.slice(-20)) : `<p class="muted">Your progress chart appears after your second sprint.</p>`}
    </section>
    <div class="result-actions">
      <button class="btn primary lg" id="sprintAgain" type="button">Sprint again</button>
      <button class="btn lg" id="sprintBack" type="button">Back</button>
    </div>`;
  document.getElementById("sprintAgain").onclick = startSprint;
  document.getElementById("sprintHome").onclick = document.getElementById("sprintBack").onclick = () => go({ name: "sprint", overview: true }); // back to the sprint page
  wireSprintChart(db.sprints.slice(-20));
}

// A lesson's method: plain paragraphs stay paragraphs; typed blocks (Lessons.BLOCKS) become blocks with an icon on
// their label, and { section } items start a named section. Blocks read in one column, in the order they're written;
// formulas show one per line ("\n" for more lines). Only Formula and Watch out carry a colour (see styles.css).
// Line icons for the block labels, drawn in the label's colour.
const MB_ICONS = {
  idea: `<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.2h5c0-.9.4-1.7 1.1-2.2A6 6 0 0 0 12 3z"/>`,
  formula: `<path d="M14 4h-2a2 2 0 0 0-2 1.8L8.6 18.2A2 2 0 0 1 6.6 20H5"/><path d="M7 10h6M15 13l5 6M20 13l-5 6"/>`,
  how: `<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>`,
  read: `<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>`,
  example: `<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/>`,
  watch: `<path d="M12 3.5 2.5 20h19L12 3.5z"/><path d="M12 10v4.5M12 17.5v.01"/>`,
  practice: `<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7M3 13h18"/>`,
  check: `<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.4c-.6.3-1 .8-1 1.5v.6M12 17v.01"/>`,
  summary: `<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>`
};
const mbIcon = k => MB_ICONS[k] ? `<svg class="mb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${MB_ICONS[k]}</svg>` : "";
// A line that opens with a short label ("Churn: the share of...") shows the label in bold, so a block can be skimmed by
// its labels. Only in the reading blocks below, only for labels of up to 7 words, and never for lines with sums in them.
const LEAD_KINDS = new Set(["how", "read", "example", "watch", "practice"]);
const LEAD = /^([A-Z][^:=.÷×+−]{0,45}?):\s+(?=\S)/;
const leadLine = line => {
  const m = LEAD.exec(line);
  return m && m[1].split(/\s+/).length <= 7 ? `<b class="mb-lead">${rich(m[1])}:</b> ${rich(line.slice(m[0].length))}` : rich(line);
};
// Two more shapes in those blocks: a line that is only a short label ("Steady cash flows:") stands alone in bold, and a
// line starting "• " is a bullet, e.g. the answer to the label above it.
const LABEL_ONLY = /^([A-Z][^:=.÷×+−]{0,60}):$/;
const textLine = (kind, line) => {
  if (!LEAD_KINDS.has(kind)) return `<span class="mb-line">${rich(line)}</span>`;
  if (line.startsWith("• ")) return `<span class="mb-line mb-bullet">${rich(line.slice(2))}</span>`;
  const m = LABEL_ONLY.exec(line);
  if (m && m[1].split(/\s+/).length <= 7) return `<span class="mb-line"><b class="mb-lead">${rich(m[1])}:</b></span>`;
  return `<span class="mb-line">${leadLine(line)}</span>`;
};
/* "New" badges: a lesson section carries the date it was added ("added") and a lesson the date its category last got
   new questions ("newQuestions"), both YYYY-MM-DD. For 14 days from that date a small "New" pill shows on the section's
   header and on the lesson's card, but only for someone who had practised before that date (their first logged answer
   is older): to a first-time visitor everything is new, so they see none. Nothing is saved: the badge simply goes away
   after two weeks. */
const NEW_DAYS = 14;
const isRecent = d => { const t = d ? Date.parse(d + "T00:00:00") : NaN; return !isNaN(t) && Date.now() >= t && Date.now() - t < NEW_DAYS * 864e5 && db.log.length > 0 && db.log[0].at < t; };
const newPill = what => `<span class="pill new-pill" title="${esc(what)}, added in the last ${NEW_DAYS} days">New</span>`;
const lessonNews = l => [(l.method || []).some(b => b && b.section && isRecent(b.added)) && "new sections", isRecent(l.newQuestions) && "new questions"].filter(Boolean);
/* Read ticks (schema 19): opening a section of a lesson shown as sections marks it read in db.lessonRead, keyed by the
   section's title. A tick then shows on its header, and the lesson's card counts "3 of 6 read". */
const secTitles = l => { const t = ((l && l.method) || []).filter(b => b && b.section).map(b => b.section.replace(/^\d+\.\s*/, "")); return t.length >= 2 ? t : []; };
const isRead = (cat, title) => !!(cat && db.lessonRead[cat] && db.lessonRead[cat][title]);
const READ_TICK = `<svg class="mb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
function markRead(cat, title, d) {
  if (!cat || !title || isRead(cat, title)) return;
  (db.lessonRead[cat] ||= {})[title] = Date.now();
  persist();
  const tick = d && d.querySelector(".mb-sec-read");
  if (tick) tick.hidden = false;
}
function methodHtml(items, cat) {
  const block = b => `<div class="mblock mb-${esc(b.kind)}">
      <span class="mb-label">${mbIcon(b.kind)}${esc(Lessons.BLOCKS[b.kind] || b.kind)}${b.title ? ` · ${esc(b.title)}` : ""}</span>
      ${b.kind === "formula" ? `<div class="mb-eq">${b.text.split("\n").map(line => fsRow(line, true)).join("")}</div>`
        : b.numbered ? `<ol class="mb-text mb-ol">${b.text.split("\n").map(line => `<li class="mb-line">${LEAD_KINDS.has(b.kind) ? leadLine(line) : rich(line)}</li>`).join("")}</ol>` // parts in a set order, e.g. a document's sections
        : `<p class="mb-text">${b.text.split("\n").map(line => textLine(b.kind, line)).join("")}</p>`}
      ${b.note ? `<p class="mb-note">${b.note.split("\n").map(line => `<span class="mb-line">${rich(line)}</span>`).join("")}</p>` : ""}
    </div>`;
  const item = b => typeof b === "string" ? `<p>${rich(b)}</p>`
    : b && b.check ? `<div class="mblock mb-check" data-check="${esc(b.check)}"></div>` // filled by mountCheck()
    : block(b);
  const sections = items.filter(b => b && b.section).length;
  // One section or none: the blocks read straight down, with a heading if there is one.
  if (sections < 2) return items.map(b => b && b.section ? `<h3 class="mb-section">${esc(b.section)}${isRecent(b.added) ? newPill("New section") : ""}</h3>` : item(b)).join("");
  // Two or more: an accordion. Each section is a numbered line that opens and closes; all start closed, so the page
  // opens on the lesson's map (the summary, then one line per section).
  // Section titles may carry their own "1." numbering, which is dropped in favour of the accordion's.
  const groups = [];
  for (const b of items) {
    if (b && b.section) groups.push({ title: b.section.replace(/^\d+\.\s*/, ""), added: b.added, items: [] });
    else (groups[groups.length - 1] || groups[groups.push({ title: "", items: [] }) - 1]).items.push(b);
  }
  return `<div class="mb-secs">
    <div class="mb-secs-tools"><span class="label">${groups.length} sections</span><button class="link" type="button" data-sec-all>Open all</button></div>
    ${groups.map((g, i) => `<details class="mb-sec" data-sec-title="${esc(g.title)}">
      <summary class="mb-sec-head"><span class="mb-sec-num" aria-hidden="true">${i + 1}</span><span class="mb-sec-title">${esc(g.title)}${isRecent(g.added) ? newPill("New section") : ""}</span><span class="mb-sec-read" role="img" aria-label="Read" title="You've opened this section"${isRead(cat, g.title) ? "" : " hidden"}>${READ_TICK}</span>${g.items.some(b => b && b.check) ? `<span class="mb-sec-meta">${mbIcon("check")}<span class="mb-sec-meta-text">Quick check</span></span>` : ""}</summary>
      <div class="mb-sec-body">${g.items.map(item).join("")}
        <p class="mb-sec-back"><button class="link" type="button" data-sec-back>Back to sections</button></p>
      </div>
    </details>`).join("")}
  </div>`;
}

/* Lesson sections as an accordion: "Open all / Close all" follows what's open, and "Back to sections" closes the
   section it's in and returns to its line in the list. A lesson always opens with every section closed; opening a
   section marks it read (markRead), which is the only thing saved. */
function wireSections(cat) {
  const box = app.querySelector(".mb-secs");
  if (!box) return;
  const secs = [...box.querySelectorAll("details.mb-sec")], all = box.querySelector("[data-sec-all]");
  const sync = () => { all.textContent = secs.every(d => d.open) ? "Close all" : "Open all"; };
  secs.forEach(d => d.addEventListener("toggle", () => { sync(); if (d.open) markRead(cat, d.dataset.secTitle, d); }));
  all.onclick = () => { const open = !secs.every(d => d.open); secs.forEach(d => { d.open = open; }); sync(); };
  box.querySelectorAll("[data-sec-back]").forEach(b => b.onclick = () => {
    const d = b.closest("details"), head = d.querySelector("summary");
    d.open = false; sync();
    head.scrollIntoView({ block: "nearest" }); head.focus();
  });
  sync();
}

/* Worked example, one step at a time: each click reveals the next step, then the answer, so you can try each step
   before seeing it. "Show everything" reveals it all at once; "Start again" hides it again. Nothing is saved. */
function wireStepper(box) {
  if (!box) return;
  const steps = [...box.querySelectorAll(".lesson-steps li")], answer = box.querySelector(".lesson-answer");
  const next = box.querySelector("[data-step-next]"), all = box.querySelector("[data-step-all]"), reset = box.querySelector("[data-step-reset]");
  let shown = 0; // steps revealed; steps.length + 1 once the answer is showing too
  const draw = () => {
    steps.forEach((li, k) => { li.hidden = k >= shown; });
    answer.hidden = shown <= steps.length;
    const done = shown > steps.length;
    next.hidden = all.hidden = done; reset.hidden = shown === 0;
    next.textContent = shown < steps.length ? `Show step ${shown + 1} of ${steps.length}` : "Show the answer";
  };
  next.onclick = () => { shown++; draw(); (shown > steps.length ? answer : steps[shown - 1])?.scrollIntoView({ block: "nearest" }); (next.hidden ? reset : next).focus(); };
  all.onclick = () => { shown = steps.length + 1; draw(); reset.focus(); };
  reset.onclick = () => { shown = 0; draw(); next.focus(); };
  draw();
}

/* Quick check at the end of a lesson section: one question from the bank (multiple choice or answer + reason), answered
   on the page with instant feedback. Practice only: nothing is saved, and it doesn't count towards progress, accuracy
   or spaced repetition. "Try again" reshuffles the options. */
// opts (all optional): label (default "Quick check"); brief: true shows only whether the pick was right and the
// right answer, with no explanation or "Try again" (used by the warm-up, before the lesson is read); onDone: called once
// when the question is answered, with whether it was right.
function mountCheck(el, cat, opts = {}) {
  const src = [...(Bank.written[cat] || []), ...(Bank.formats[cat] || [])].find(q => q.id === el.dataset.check);
  if (!src || (src.type && src.type !== "mcq" && src.type !== "reason")) { el.remove(); return; }
  let it, pick, reported = false;
  const fresh = () => { it = materialize(src, cat); pick = it.type === "reason" ? [null, null] : null; };
  const done = () => it.type === "reason" ? pick[0] != null && pick[1] != null : pick != null;
  const group = (label, list, ok, p, part, end) => `
      ${label ? `<p class="label part-label">${label}</p>` : ""}
      <div class="options" role="radiogroup" aria-label="${label || "Answer"}">
        ${list.map((o, j) => `<button type="button" class="opt${!end ? "" : j === ok ? " reveal-right" : j === p ? " reveal-wrong" : ""}" role="radio" aria-checked="${p === j}" data-part="${part}" data-pick="${j}" ${end ? "disabled" : ""}><span class="radio"></span><span>${esc(o)}</span></button>`).join("")}
      </div>`;
  const feedback = () => {
    const g = grade(it, pick);
    if (opts.brief) return `<div class="feedback ${g.ok ? "ok" : "no"}" role="status" tabindex="-1"><p class="feedback-title">${g.ok ? "Correct" : `Not quite. The answer is: ${esc(it.o[it.a])}`}</p><p>The lesson below explains why.</p></div>`;
    if (it.type === "reason") {
      const title = g.ok ? "Correct: right answer, right reason" : g.answerOk ? `Right answer, wrong reason. The reason is: ${esc(it.rsn[it.rsnOk])}`
        : `Not quite. The answer is: ${esc(it.ans[it.ansOk])}.${g.reasonOk ? " Your reason is right." : ` The reason: ${esc(it.rsn[it.rsnOk])}.`}`;
      return `<div class="feedback ${g.ok ? "ok" : "no"}" role="status" tabindex="-1"><p class="feedback-title">${title}</p>
        ${!g.answerOk && it.ansX[pick[0]] ? `<p>${esc(it.ansX[pick[0]])}</p>` : ""}${!g.reasonOk && it.rsnX[pick[1]] ? `<p>${esc(it.rsnX[pick[1]])}</p>` : ""}<p>${rich(it.why)}</p></div>`;
    }
    return `<div class="feedback ${g.ok ? "ok" : "no"}" role="status" tabindex="-1"><p class="feedback-title">${g.ok ? "Correct" : `Not quite. The answer is: ${esc(it.o[it.a])}`}</p>
      ${!g.ok && it.x[pick] ? `<p>${esc(it.x[pick])}</p>` : ""}<p>${rich(it.why)}</p></div>`;
  };
  const draw = focusFeedback => {
    const end = done();
    el.innerHTML = `<span class="mb-label">${mbIcon("check")}${esc(opts.label || "Quick check")}</span>
      <p class="mb-text check-q">${esc(it.q)}</p>
      ${it.table ? qTable(it.table) : ""}
      ${it.type === "reason" ? group("Answer", it.ans, it.ansOk, pick[0], 0, end) + group("Because", it.rsn, it.rsnOk, pick[1], 1, end) : group("", it.o, it.a, pick, 0, end)}
      ${end ? `${feedback()}${opts.brief ? "" : `<p class="check-again"><button class="link" type="button" data-again>Try again</button></p>`}`
        : `<p class="typed-hint">${it.type === "reason" ? "Pick the answer, then the reason. " : ""}Practice only: this isn't saved.</p>`}`;
    el.querySelectorAll("[data-pick]").forEach(b => b.onclick = () => {
      const part = +b.dataset.part, j = +b.dataset.pick;
      if (it.type === "reason") pick[part] = j; else pick = j;
      draw(done());
      if (done() && opts.onDone && !reported) { reported = true; opts.onDone(grade(it, pick).ok); }
      if (!done()) el.querySelector(`[data-part="${part}"][data-pick="${j}"]`)?.focus();
    });
    const again = el.querySelector("[data-again]");
    if (again) again.onclick = () => { fresh(); draw(false); el.querySelector("[data-pick]")?.focus(); };
    if (focusFeedback) el.querySelector(".feedback")?.focus({ preventScroll: true });
  };
  fresh(); draw(false);
}

/* Warm-up before a lesson: answering a few questions on a topic before studying it makes the lesson stick better,
   even when the guesses are wrong (the pretesting effect: Richland, Kornell & Kao, 2009). 3 multiple-choice questions
   from the category, never the lesson's own quick checks; ones never answered first, then easier levels. Not saved or
   scored. Shown as a card on a lesson not started yet, and as a one-line link once it has been. */
function warmupPicks(cat, l) {
  const checks = new Set((l.method || []).filter(b => b && b.check).map(b => b.check));
  const seen = new Set(db.log.filter(e => e.qid).map(e => e.qid));
  const pool = (Bank.written[cat] || []).filter(q => q.id && (!q.type || q.type === "mcq") && !checks.has(q.id));
  return shuffle(pool).sort((a, b) => (seen.has(a.id) - seen.has(b.id)) || ((a.lv || 2) - (b.lv || 2))).slice(0, 3).map(q => q.id);
}
function mountWarmup(el, cat, ids, started) {
  const intro = () => {
    el.className = started ? "warmup warmup-mini" : "warmup";
    el.innerHTML = started
      ? `<p><button class="link" type="button" data-warm-go>Warm-up questions</button> · ${ids.length} questions on this topic before you re-read</p>`
      : `<span class="mb-label">${mbIcon("check")}Warm-up</span>
        <p class="mb-text">${ids.length} questions before you read, about a minute. Guess if you don't know: trying first makes the lesson stick, even when you're wrong.</p>
        <p class="warmup-actions"><button class="btn" type="button" data-warm-go>Start warm-up</button><button class="link" type="button" data-warm-skip>Skip</button></p>`;
    el.querySelector("[data-warm-go]").onclick = run;
    const skip = el.querySelector("[data-warm-skip]");
    if (skip) skip.onclick = () => el.remove();
  };
  const run = () => {
    let n = 0, right = 0;
    el.className = "warmup warmup-on";
    el.innerHTML = ids.map((id, i) => `<div class="mblock mb-check" data-check="${esc(id)}" data-n="${i + 1}"></div>`).join("") + `<p class="warmup-score" aria-live="polite"></p>`;
    el.querySelectorAll("[data-check]").forEach(box => mountCheck(box, cat, {
      label: `Warm-up · ${box.dataset.n} of ${ids.length}`, brief: true,
      onDone: ok => { n++; if (ok) right++; if (n === ids.length) el.querySelector(".warmup-score").textContent = `${right} of ${ids.length} right. Now read on: the sections below explain each answer.`; }
    }));
    el.querySelector("[data-pick]")?.focus();
  };
  intro();
}

/* Lessons page: every lesson as a card, grouped like the home page. */
/* Formula sheet: every Formula block from every lesson on one page, grouped like the Lessons tab, built from the lessons so
   it never needs updating by hand. Laid out for scanning, after comparing other sheets and the research on reading formulas:
   - one column of rows, each "=" lined up, with what's being calculated on the left in the accent colour;
   - long right-hand sides wrap only before a top-level + or − (never inside brackets or a fraction), and carry on under
     the right-hand side, as typesetting guides recommend;
   - each formula's note from its lesson just below it (the "where" line), which "Formulas only" hides;
   - no glossary underlines on this page, so fraction bars are the only lines inside formulas;
   - a "Find a formula" box and one chip per group to jump to.
   Prints (and the deploy's PDF) as formulas only, in landscape columns (see @media print in styles.css). */
let fsQuery = "", fsNotes = true; // this visit only, nothing saved
// Split at the first top-level relation (=, ≈, ≥) outside brackets ( ) [ ] and fractions: [left, sign, right], or null.
function fsSplit(line) {
  let depth = 0;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === "(" || ch === "[" || (ch === "{" && line[i + 1] === "{")) depth++;
    else if (ch === ")" || ch === "]" || (ch === "}" && line[i + 1] === "}")) depth--;
    else if (!depth && " =≈≥".includes(ch) && ch !== " " && line[i - 1] === " " && line[i + 1] === " ")
      return [line.slice(0, i - 1), ch, line.slice(i + 2)];
  }
  return null;
}
// A right-hand side as pieces that may wrap only between them: a new piece starts at each top-level " + " or " − ".
// Short pieces (up to 40 characters as shown) never break inside; longer ones may, but never inside their brackets or fractions.
// gl: mark glossary terms too (lessons; the formula sheet and panel leave them plain).
// Split before each top-level operator in ops (outside brackets and fractions), keeping the operator with what follows.
function fsSplitAt(s, ops) {
  const parts = [];
  let depth = 0, start = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === "(" || ch === "[" || (ch === "{" && s[i + 1] === "{")) depth++;
    else if (ch === ")" || ch === "]" || (ch === "}" && s[i + 1] === "}")) depth--;
    else if (!depth && ops.includes(ch) && s[i - 1] === " " && s[i + 1] === " " && i > 1) { parts.push(s.slice(start, i - 1)); start = i; }
  }
  parts.push(s.slice(start));
  return parts;
}
function fsRhs(s, gl = false) {
  const parts = fsSplitAt(s, "+−");
  const eq = t => mathify(gl ? glossify(esc(t)) : esc(t)).replace(/<sup>([^<\/]+)\/([^<\/]+)<\/sup>/g,
    '<sup class="sup-frac"><span class="frac"><span class="frac-n">$1</span><span class="frac-d">$2</span></span></sup>');
  const keep = t => t.replace(/\[[^\]]*\]|\([^()]*(?:\([^()]*\)[^()]*)*\)/g, m => `\u0000${m}\u0001`); // mark top-level bracket groups
  const shown = t => t.replace(/\{\{(.+?) \/\/ (.+?)\}\}/g, (m, a, b) => a.length > b.length ? a : b).length; // a fraction is as wide as its longer line
  const kept = p => eq(keep(p)).replace(/\u0000/g, '<span class="nw">').replace(/\u0001/g, "</span>");
  // In lessons a longer piece is kept whole too when it fits on a line (it drops to its own line); if it doesn't, it
  // breaks before a top-level × or ÷ first, and never inside its brackets.
  const long = p => `<span class="nw">${fsSplitAt(p, "×÷").map(q => shown(q) <= 40 ? `<span class="nw">${eq(q)}</span>` : kept(q)).join(" ")}</span>`;
  return parts.map(p => shown(p) <= 40 ? `<span class="nw">${eq(p)}</span>` : gl ? long(p) : kept(p)).join(" ");
}
function fsRow(line, gl = false) {
  const sp = fsSplit(line), t = x => mathify(gl ? glossify(esc(x)) : esc(x));
  if (sp) return `<div class="fs-row"><span class="fs-lhs">${t(sp[0])}</span><span class="fs-rel">${sp[1]}</span><span class="fs-rhs">${fsRhs(sp[2], gl)}</span></div>`;
  const m = /^([A-Z][^:]{0,40}):\s+(.*)$/.exec(line); // "Scheme: …" style lines, or a relation such as ≈ already handled above
  return `<div class="fs-row fs-full">${m ? `<b>${esc(m[1])}:</b> ${t(m[2])}` : fsRhs(line, gl)}</div>`;
}

// Search text: lower case, letters and numbers only, single spaces.
const fsWords = t => t.toLowerCase().replace(/[^a-z0-9%β]+/g, " ").trim();

function renderFormulas() {
  const back = view.back || { name: "lessons" };
  const lessonHtml = c => {
    const l = Lessons.all[c.id];
    if (!l || !Array.isArray(l.method)) return "";
    let sec = "";
    const items = [];
    for (const b of l.method) {
      if (b && b.section) sec = b.section.replace(/^\d+\.\s*/, "");
      else if (b && b.kind === "formula") {
        const name = b.title || sec;
        const find = " " + fsWords([c.name, name, b.text, b.note || ""].join(" ")) + " ";
        items.push(`<div class="fs-item" data-find="${esc(find)}">
          ${name ? `<h4 class="fs-name">${esc(name)}</h4>` : ""}
          <div class="fs-rows">${b.text.split("\n").map(l => fsRow(l)).join("")}</div>
          ${b.note ? `<p class="fs-note">${mathify(esc(b.note))}</p>` : ""}
        </div>`);
      }
    }
    return items.length ? `<section class="fs-cat">
        <h3 class="fs-cat-head"><button class="fs-cat-link" type="button" data-lesson="${c.id}" title="Open the ${esc(c.name)} lesson">${esc(c.name)}</button><span class="fs-count">${items.length} formula${items.length > 1 ? "s" : ""}</span></h3>
        ${items.join("")}
      </section>` : "";
  };
  meta.innerHTML = `<button class="link" id="backLink" type="button">Back</button>`;
  const groups = GROUPS.map(g => {
    const body = CATEGORIES.filter(c => c.group === g.id).sort(byName).map(lessonHtml).join("");
    return body ? `<section class="fs-group-wrap" id="fs-${g.id}"><h2 class="lesson-group fs-group">${esc(g.name)}</h2>${body}</section>` : "";
  }).join("");
  const count = (groups.match(/class="fs-item"/g) || []).length;
  const usedGroups = GROUPS.filter(g => groups.includes(`id="fs-${g.id}"`));
  app.innerHTML = `
    <div class="fs-page${fsNotes ? "" : " fs-bare"}">
      <div class="page-head fs-head">
        <p class="lh-kicker no-print">Reference</p>
        <h1>Formula sheet</h1>
        <p>${count} formulas from the lessons, each with what its terms mean.</p>
        <div class="lh-tools no-print"><button class="btn" id="drillBtn" type="button">${lhIcon(WAY_ICONS.due)}Recall drill${(() => { const n = formulaDue().length; return n ? ` · ${n} due` : ""; })()}</button><a class="btn" href="formula-sheet.pdf" target="_blank" rel="noopener">${lhIcon(`<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5"/><path d="M5 19h14"/>`)}Open as PDF</a></div>
      </div>
      <div class="fs-tools no-print">
        <input type="search" class="fs-search" id="fsSearch" placeholder="Find a formula: WACC, beta, TERP…" aria-label="Find a formula" value="${esc(fsQuery)}">
        <label class="switch small"><input type="checkbox" role="switch" id="fsNotes" ${fsNotes ? "" : "checked"}><span>Formulas only</span></label>
      </div>
      <nav class="fs-chips no-print" aria-label="Jump to a group">${usedGroups.map(g => `<button type="button" class="fs-chip" data-jump="${g.id}">${esc(g.name)}</button>`).join("")}</nav>
      <div class="formula-sheet">${groups}</div>
      <p class="muted fs-empty" id="fsEmpty" hidden>No formula matches. Try a shorter word, such as "beta" or "yield".</p>
    </div>`;
  const search = document.getElementById("fsSearch"), empty = document.getElementById("fsEmpty");
  const filter = () => {
    const words = fsWords(fsQuery).split(" ").filter(Boolean);
    let shown = 0;
    // Each word must match from the start of a word: "terp" finds TERP, not "enterprise".
    app.querySelectorAll(".fs-item").forEach(it => { const ok = words.every(w => it.dataset.find.includes(" " + w)); it.hidden = !ok; if (ok) shown++; });
    app.querySelectorAll(".fs-cat").forEach(s => s.hidden = !s.querySelector(".fs-item:not([hidden])"));
    app.querySelectorAll(".fs-group-wrap").forEach(s => s.hidden = !s.querySelector(".fs-cat:not([hidden])"));
    app.querySelectorAll("[data-jump]").forEach(b => b.hidden = document.getElementById("fs-" + b.dataset.jump).hidden);
    empty.hidden = shown > 0;
  };
  search.oninput = () => { fsQuery = search.value; filter(); };
  if (fsQuery) filter();
  document.getElementById("fsNotes").onchange = e => { fsNotes = !e.target.checked; app.querySelector(".fs-page").classList.toggle("fs-bare", !fsNotes); };
  app.querySelectorAll("[data-jump]").forEach(b => b.onclick = () => document.getElementById("fs-" + b.dataset.jump).scrollIntoView({ behavior: "smooth", block: "start" }));
  document.getElementById("backLink").onclick = () => go(back);
  document.getElementById("drillBtn").onclick = () => go({ name: "drill", back: { name: "formulas", back } });
  app.querySelectorAll("[data-lesson]").forEach(b => b.onclick = () => go({ name: "lesson", cat: b.dataset.lesson, back: { name: "formulas", back } }));
}

/* Formula recall drill, from the formula sheet and the home page's Due for review tile. Each card shows a formula's
   name, its lesson and the left-hand side of each line; you say the rest from memory, tap Show, then mark it Got it
   or Not yet (self-graded, like walk-through cards). Retrieval with spaced repetition: scheduled by the same rule as
   questions (Not yet: tomorrow; Got it: 2 days, then doubling up to 60 once it's due) in db.formulaSchedule.
   Order: due cards first (most overdue), then ones never drilled, alternating between lessons; 10 at a time.
   The set in progress isn't saved, but every card already marked is scheduled. */
const DRILL_SET = 10;
/* Paper LBO trainer: a whole leveraged buyout on one screen against the clock, worked on paper with no calculator, then
   typed in and checked at once. The cases are in generators-paper.js (Bank.papers). Results go to db.paperLbos (last 30);
   the case itself isn't saved, so leaving the screen part-way drops it. Paper LBOs don't touch the answer log, spaced
   repetition or category accuracy. */
let paper = null; // { id, item, start, vals: [typed answers], done: false | { ms, right } }
const PAPER_KEEP = 30, PAPER_MIN = 15; // results kept; minutes a paper LBO takes in an interview plan (reading the answers included)
const paperById = id => Bank.papers.find(p => p.id === id);
const paperToday = () => db.paperLbos.some(r => todayKey(r.at) === todayKey());
// Amounts as written on the assumption sheet (US$1,572m, US$292.5m); multiples and percentages as usual.
const paperShow = (v, unit, dp) => unit === "US$m" ? R.m(+v.toFixed(dp ?? 1)).replace("US$-", "−US$") : Typed.show(v, unit, dp);
const paperTime = ms => { const t = Math.round(ms / 1000); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`; };
function startPaper(id, from) {
  // Surprise me: a case not done yet if any, else the one done longest ago.
  if (!id) {
    const last = v => Math.max(0, ...db.paperLbos.filter(r => r.v === v).map(r => r.at));
    const fresh = Bank.papers.filter(p => !last(p.id));
    id = (fresh.length ? R.pick(fresh) : [...Bank.papers].sort((a, b) => last(a.id) - last(b.id))[0]).id;
  }
  const p = paperById(id);
  paper = { id, item: p.make(), start: Date.now(), vals: [], done: false };
  go({ name: "paper", run: true, back: from && from.back, ivId: from && from.ivId });
}
function renderPaper() {
  if (view.run && paper) return paper.done ? renderPaperResult() : renderPaperRun();
  const back = view.back || { name: "home" };
  meta.innerHTML = `<button class="link" id="backLink" type="button">Back</button>`;
  const runs = db.paperLbos, lastOf = id => runs.filter(r => r.v === id).slice(-1)[0];
  const row = p => { const l = lastOf(p.id); return `<button class="iv-row" type="button" data-paper="${p.id}">
      <span class="iv-row-main"><b>${esc(p.name)}</b><span class="muted">${esc(p.blurb)}</span></span>
      <span class="iv-row-side"><span>${p.minutes} min</span>${l ? `<span class="muted">Last: ${l.right} of ${l.n}</span>` : ""}</span>
    </button>`; };
  const day = t => new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  app.innerHTML = `
    <div class="page-head">
      <p class="lh-kicker">Interview prep</p>
      <h1>Paper LBO</h1>
      <p>A whole leveraged buyout (LBO) on one screen, against the clock, as in a private equity interview. Work it out on paper without a calculator, then type your answers in and check them all at once. Rounding is fine: amounts within about 1% count.</p>
    </div>
    <section class="card">
      <div class="iv-ready-head"><h2>Choose a case</h2><button class="btn primary" type="button" data-paper="">Surprise me</button></div>
      <div class="iv-list">${Bank.papers.map(row).join("")}</div>
    </section>
    <section class="card paper-tips iv-sec">
      <h2>How to do it fast</h2>
      <ul>
        <li>Copy the assumptions onto your paper first, as a small table with today and year 5.</li>
        <li>Round to easy numbers as you go. The answer only needs to be close.</li>
        <li>For the internal rate of return (IRR) over 5 years, use rules of thumb: 2x ≈ 15%, 2.5x ≈ 20%, 3x ≈ 25%.</li>
        <li>Say each step out loud as you write it, as you would to an interviewer.</li>
      </ul>
    </section>
    ${runs.length >= 2 ? `<section class="card iv-sec prep-card">
      <div class="pv-head"><h2>Your progress</h2><span class="muted">Share of steps right</span></div>
      ${paperTrend()}
    </section>` : ""}
    ${runs.length ? `<section class="card iv-sec">
      <h2>Your last paper LBOs</h2>
      <table class="report-table paper-hist"><thead><tr><th>Date</th><th>Case</th><th>Right</th><th>Time</th></tr></thead><tbody>
        ${runs.slice(-8).reverse().map(r => { const p = paperById(r.v), over = p && r.ms > p.minutes * 60000; return `<tr><td>${day(r.at)}</td><td>${esc(p ? p.name : r.v)}</td><td>${r.right} of ${r.n}</td><td>${paperTime(r.ms)}${over ? ` <span class="muted">(over)</span>` : ""}</td></tr>`; }).join("")}
      </tbody></table>
    </section>` : ""}`;
  document.getElementById("backLink").onclick = () => go(back);
  app.querySelectorAll("[data-paper]").forEach(b => b.onclick = () => startPaper(b.dataset.paper || null, { back, ivId: view.ivId }));
}
function renderPaperRun() {
  const it = paper.item, limit = it.minutes * 60000;
  meta.innerHTML = `<button class="link" id="paperStop" type="button">Stop</button>`;
  const ask = s => s.q.split(" Type your answer")[0], how = s => (s.q.split(" Type your answer ")[1] || "").replace(/\.$/, "");
  app.innerHTML = `
    <div class="title-row">
      <div><h1>Paper LBO · ${esc(it.name)}</h1><p>On paper, no calculator · ${it.minutes} minutes</p></div>
      <div class="timer" id="timer" role="timer"><span id="clockLabel">Time left</span><strong id="clock">${fmt(limit)}</strong></div>
    </div>
    <section class="card paper-case">
      <p>${rich(it.q.split(` ${it.sheet[0][0]}:`)[0])}</p>
      <dl class="paper-sheet">${it.sheet.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${rich(v)}</dd></div>`).join("")}</dl>
    </section>
    <form class="card paper-form" id="paperForm" novalidate>
      <ol class="case-steps">${it.steps.map((s, k) => `<li class="case-step">
        <label class="case-q" for="pIn${k}"><span class="case-num">Step ${k + 1} of ${it.steps.length}</span>${esc(ask(s))}</label>
        <div class="typed-row">
          <input id="pIn${k}" class="typed-input" type="text" inputmode="decimal" autocomplete="off" autocorrect="off" spellcheck="false" ${how(s) && how(s) !== "in US$m" ? `aria-describedby="pHow${k}" ` : ""}value="${esc(paper.vals[k] ?? "")}">
          ${s.unit ? `<span class="typed-unit" aria-hidden="true">${esc(s.unit)}</span>` : ""}
        </div>
        ${how(s) && how(s) !== "in US$m" ? `<p class="typed-hint" id="pHow${k}">${esc(how(s)[0].toUpperCase() + how(s).slice(1))}</p>` : ""}
      </li>`).join("")}</ol>
      <div class="tile-actions"><button class="btn primary" type="submit">Check my answers</button><span class="muted" id="paperNote" aria-live="polite"></span></div>
    </form>`;
  it.steps.forEach((_, k) => { document.getElementById("pIn" + k).oninput = e => { paper.vals[k] = e.target.value; }; });
  const finish = () => {
    clearInterval(tick);
    const ms = Date.now() - paper.start;
    const right = it.steps.filter((s, k) => Typed.grade(s, paper.vals[k] ?? "", Typed.caseContext(it, k)).ok).length;
    paper.done = { ms, right };
    db.paperLbos = [...db.paperLbos, { at: Date.now(), v: paper.id, ms, right, n: it.steps.length }].slice(-PAPER_KEEP);
    const iv = view.ivId && ivById(view.ivId);
    if (iv) ivMarkDone(iv, "paper"); else persist();
    window.scrollTo(0, 0);
    renderPaper();
  };
  document.getElementById("paperForm").onsubmit = e => {
    e.preventDefault();
    const blank = it.steps.filter((_, k) => isBlank(paper.vals[k]) || !String(paper.vals[k]).trim()).length;
    if (!blank) return finish();
    confirmModal(`${blank} step${blank > 1 ? "s are" : " is"} blank`, "Blank steps count as wrong. Check your answers anyway?", "Check anyway", finish);
  };
  document.getElementById("paperStop").onclick = () => confirmModal("Stop this paper LBO?", "It won't be saved.", "Stop", () => { paper = null; go({ name: "paper", back: view.back, ivId: view.ivId }); });
  const update = () => {
    const clock = document.getElementById("clock");
    if (!paper || paper.done || !clock) return clearInterval(tick);
    const left = limit - (Date.now() - paper.start);
    clock.textContent = left >= 0 ? fmt(left) : "+" + fmt(-left);
    document.getElementById("clockLabel").textContent = left >= 0 ? "Time left" : "Over time";
    document.getElementById("timer").classList.toggle("low", left < 60000);
  };
  clearInterval(tick);
  tick = setInterval(update, 250);
  document.getElementById("pIn0").focus({ preventScroll: true });
}
function renderPaperResult() {
  const it = paper.item, { ms, right } = paper.done, n = it.steps.length, limit = it.minutes * 60000;
  const iv = view.ivId && ivById(view.ivId);
  meta.innerHTML = `<button class="link" id="backLink" type="button">Back</button>`;
  const prev = db.paperLbos.filter(r => r.v === paper.id).slice(0, -1).slice(-1)[0];
  const step = (s, k) => {
    const v = paper.vals[k] ?? "", g = Typed.grade(s, v, Typed.caseContext(it, k)), ans = paperShow(s.answer, s.unit, s.dp);
    return `<li class="case-step ${g.ok ? "ok" : "no"}">
      <p class="case-q"><span class="case-num">Step ${k + 1} of ${n}</span>${esc(s.q.split(" Type your answer")[0])}</p>
      <div class="feedback ${g.ok ? "ok" : "no"}">
        <p class="feedback-title">${g.ok ? `Right: ${esc(ans)}` : isBlank(v) || !String(v).trim() ? `Blank. The answer is ${esc(ans)}.` : `Not quite. The answer is ${esc(ans)}${g.value != null ? `; you gave ${esc(paperShow(g.value, s.unit))}` : ""}.`}</p>
        ${g.ok || isBlank(v) || !String(v).trim() ? "" : `<p>${esc(causeText(g))}</p>`}
        <p>${rich(s.why)}</p>
      </div>
    </li>`;
  };
  app.innerHTML = `
    <div class="page-head">
      <p class="lh-kicker">Paper LBO · Results</p>
      <h1>${esc(it.name)}: ${right} of ${n} right</h1>
      <p>Time: <b>${paperTime(ms)}</b>${ms > limit ? `, ${paperTime(ms - limit)} over the ${it.minutes} minutes` : ` of ${it.minutes} minutes`}.${prev ? ` Last time: ${prev.right} of ${prev.n} in ${paperTime(prev.ms)}.` : ""}</p>
    </div>
    <section class="card paper-case">
      <dl class="paper-sheet">${it.sheet.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${rich(v)}</dd></div>`).join("")}</dl>
    </section>
    <section class="card">
      <ol class="case-steps">${it.steps.map(step).join("")}</ol>
      <div class="feedback ${right === n ? "ok" : "no"}"><p class="feedback-title">${right === n ? "Every step right" : "The big picture"}</p><p>${rich(it.why)}</p></div>
      <div class="tile-actions">
        ${iv ? `<button class="btn primary" type="button" id="paperPlan">Back to your plan</button>` : ""}
        <button class="btn${iv ? "" : " primary"}" type="button" id="paperAgain">Same case, new numbers</button>
        <button class="btn" type="button" id="paperOther">Choose another</button>
      </div>
    </section>`;
  const back = view.back || { name: "home" };
  document.getElementById("backLink").onclick = () => go(back);
  document.getElementById("paperAgain").onclick = () => startPaper(paper.id, { back, ivId: view.ivId });
  document.getElementById("paperOther").onclick = () => go({ name: "paper", back, ivId: view.ivId });
  const pb = document.getElementById("paperPlan");
  if (pb) pb.onclick = () => go({ name: "interview", id: iv.id, back: { name: "home" } });
  document.querySelector(".page-head h1").setAttribute("tabindex", "-1");
  document.querySelector(".page-head h1").focus({ preventScroll: true });
}

/* Out loud: open interview questions answered aloud, optionally recorded, then checked against their key points. The
   prompts are the walk-through cards from the question bank plus questions/outloud.js (mostly fit and motivation).
   Self-checks go to db.outLoudLog and their own spaced repetition, db.outLoudSchedule (right = at least 80% of the key
   points), apart from rounds: they don't touch the answer log or accuracy. Recordings never leave the device: they're
   kept in this browser's IndexedDB (database "rehearse-audio"), the last 3 per prompt, and aren't in backups. */
const AUDIO_DB = "rehearse-audio", OL_KEEP = 3, OL_LOG_KEEP = 300, OL_MIN = 3, OL_OK = 0.8, OL_SET = 5;
let vocal = null; // { pid, phase: "ready" | "rec" | "review" | "saved", start, ms, rec, stream, chunks, blob, url, checks, takes, err, result }
const olGroupName = g => g === "fit" ? "Fit and motivation" : (catById(g) || {}).name || g;
function olPrompts() {
  const walks = [];
  for (const src of [Bank.written, Bank.formats || {}]) for (const [cat, list] of Object.entries(src)) for (const q of list)
    if (q.type === "walk") walks.push({ id: q.id, group: cat, lv: q.lv || 1, q: q.q, points: q.points, tip: q.why, secs: 90, walk: true });
  const order = g => g === "fit" ? -1 : CATEGORIES.findIndex(c => c.id === g);
  return [...Bank.outLoud, ...walks].map(p => Bank.terms && Bank.terms[p.id] ? { ...p, terms: Bank.terms[p.id] } : p).sort((a, b) => order(a.group) - order(b.group));
}
const olById = id => olPrompts().find(p => p.id === id);
// Due ones (most overdue first), then new ones (fit first when preferFit), then the rest (soonest due first). New ones
// are mixed in an order that stays the same all day (a hash of the id and the date), so a plan shows what it opens.
const olMix = id => [...id + todayKey()].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7);
function olQueue(list, preferFit = false, now = Date.now()) {
  const s = db.outLoudSchedule;
  const due = list.filter(p => s[p.id] && s[p.id].dueAt <= now).sort((a, b) => s[a.id].dueAt - s[b.id].dueAt);
  const fresh = list.filter(p => !s[p.id]).sort((a, b) => (preferFit ? (b.group === "fit") - (a.group === "fit") : 0) || olMix(a.id) - olMix(b.id));
  const later = list.filter(p => s[p.id] && s[p.id].dueAt > now).sort((a, b) => s[a.id].dueAt - s[b.id].dueAt);
  return [...due, ...fresh, ...later];
}
const olIvPool = iv => olPrompts().filter(p => p.group === "fit" || ivCats(iv).includes(p.group));
const olWhen = id => { const s = db.outLoudSchedule[id]; if (!s) return ""; const d = Math.round((s.dueAt - startOfDay(Date.now())) / 864e5); return d <= 0 ? "due now" : d === 1 ? "tomorrow" : `in ${d} days`; };
const OL_NOTE_MAX = 2000;
const olNote = id => typeof db.outLoudNotes[id] === "string" ? db.outLoudNotes[id] : "";
let olNoteTimer = null;
function olSetNote(id, text) {
  text = text.slice(0, OL_NOTE_MAX);
  if (text.trim()) db.outLoudNotes[id] = text; else delete db.outLoudNotes[id];
  clearTimeout(olNoteTimer); olNoteTimer = setTimeout(persist, 400);
}
// "My answer": your own version, folded before you answer, hidden while you answer, open afterwards.
function olNoteBox(p, open, inBox = false) {
  const t = olNote(p.id);
  const hint = p.group === "fit" ? "The facts, stories and numbers you want to use, as bullet points. Keep it short enough to say in time."
    : "The steps in order, in your own words, as bullet points.";
  return `<details class="${inBox ? "" : "card "}ol-notes"${open ? " open" : ""}>
      <summary><span>${t ? "My answer" : "Write my own answer"}</span>${t ? `<span class="muted">your notes</span>` : ""}</summary>
      <label class="sr-only" for="olNote">My answer</label>
      <textarea class="iv-textarea" id="olNote" rows="6" maxlength="${OL_NOTE_MAX}" placeholder="${esc(hint)}">${esc(t)}</textarea>
      <p class="muted ol-note">Saved as you type, with your progress (and in backups). It shows here after each answer, never while you're answering.</p>
    </details>`;
}
const olLast = id => { for (let k = db.outLoudLog.length - 1; k >= 0; k--) if (db.outLoudLog[k].pid === id) return db.outLoudLog[k]; return null; };

// Recordings, in IndexedDB: { key, pid, at, ms, type, blob }.
let audioDb = null;
const idbDone = r => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
function audioOpen() {
  if (audioDb) return Promise.resolve(audioDb);
  return new Promise((res, rej) => {
    if (!window.indexedDB) return rej(new Error("no IndexedDB"));
    const r = indexedDB.open(AUDIO_DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore("takes", { keyPath: "key", autoIncrement: true }).createIndex("pid", "pid");
    r.onsuccess = () => { audioDb = r.result; res(audioDb); };
    r.onerror = () => rej(r.error);
  });
}
const takesStore = (mode = "readonly") => audioOpen().then(d => d.transaction("takes", mode).objectStore("takes"));
const takesOf = pid => takesStore().then(st => idbDone(st.index("pid").getAll(pid))).then(list => list.sort((a, b) => b.at - a.at));
async function saveTake(pid, blob, ms, text) {
  await idbDone((await takesStore("readwrite")).add({ pid, at: Date.now(), ms, type: blob.type, blob, ...(text ? { text } : {}) }));
  for (const t of (await takesOf(pid)).slice(OL_KEEP)) await idbDone((await takesStore("readwrite")).delete(t.key));
}
const deleteTake = async key => idbDone((await takesStore("readwrite")).delete(key));

// Stop recording and free the microphone and any players' memory (leaving the page, or moving to another prompt).
function olCleanup() {
  if (olNoteTimer) { clearTimeout(olNoteTimer); olNoteTimer = null; persist(); } // save notes typed just before leaving
  if (!vocal) return;
  olUnlisten(vocal, true);
  try { if (vocal.rec && vocal.rec.state !== "inactive") { vocal.rec.onstop = null; vocal.rec.stop(); } } catch {}
  if (vocal.stream) vocal.stream.getTracks().forEach(t => t.stop());
  if (vocal.url) URL.revokeObjectURL(vocal.url);
  (vocal.takeUrls || []).forEach(u => URL.revokeObjectURL(u));
  vocal = null;
}
/* "Write down what I say": the browser's own speech-to-text (SpeechRecognition; Chrome, Edge and Safari), listening for
   US English while you answer. In Chrome the sound goes through Google's servers, in Safari through Apple's; the text
   comes back to this page only. Chrome stops listening after a pause, so it's restarted until you press Stop. */
const olSR = () => window.SpeechRecognition || window.webkitSpeechRecognition || null;
const olText = v => [...(v.final || []), v.interim || ""].join(" ").replace(/\s+/g, " ").trim();
function olListen(v) {
  const SR = olSR();
  if (!SR || !db.outLoudTranscript) return;
  v.final = []; v.interim = ""; v.listening = true; v.trErr = null; v.heard = true;
  const start = () => {
    const r = new SR();
    r.lang = "en-US"; r.continuous = true; r.interimResults = true;
    r.onresult = e => {
      if (vocal !== v) return;
      let interim = "";
      for (let k = e.resultIndex; k < e.results.length; k++) {
        const t = e.results[k][0].transcript.trim();
        if (e.results[k].isFinal) { if (t) v.final.push(t); } else interim += " " + t;
      }
      v.interim = interim.trim();
      const live = document.getElementById("olLiveText");
      if (live) live.textContent = olText(v) || "Listening…";
    };
    r.onerror = e => {
      if (vocal !== v) return;
      if (e.error === "no-speech" || e.error === "aborted") return; // a pause: onend restarts it
      if (e.error === "audio-capture" && v.rec && !v.recSkipped) return olSkipRecording(v); // can't share the microphone
      v.listening = false;
      v.trErr = e.error === "not-allowed" || e.error === "service-not-allowed" ? "Speech-to-text is blocked in this browser, so nothing was written down."
        : e.error === "network" ? "Speech-to-text needs an internet connection, so nothing was written down."
        : "Speech-to-text stopped working, so the rest wasn't written down.";
      const live = document.getElementById("olLiveText");
      if (live) live.textContent = v.trErr;
    };
    r.onend = () => {
      if (vocal !== v) return;
      if (v.interim) { v.final.push(v.interim); v.interim = ""; }
      if (v.listening && v.phase === "rec" && (v.restarts = (v.restarts || 0) + 1) < 60) { try { start(); return; } catch {} }
      v.sr = null;
      if (v.phase === "review") renderVocal(); // the last words arrive after Stop
    };
    v.sr = r;
    r.start();
  };
  try { start(); } catch { v.listening = false; v.trErr = "Speech-to-text couldn't start in this browser."; }
}
function olUnlisten(v, drop = false) {
  v.listening = false;
  if (!v.sr) return;
  try { if (drop) { v.sr.onend = v.sr.onresult = v.sr.onerror = null; v.sr.abort(); v.sr = null; } else v.sr.stop(); } catch {}
}
// Some phones can't record and write down at the same time: keep the words and drop the recording.
function olSkipRecording(v) {
  try { v.rec.onstop = null; v.rec.stop(); } catch {}
  if (v.stream) v.stream.getTracks().forEach(t => t.stop());
  Object.assign(v, { rec: null, stream: null, chunks: [], recSkipped: true });
  if (v.sr) { v.sr.onend = null; try { v.sr.abort(); } catch {} v.sr = null; }
  const keep = v.final || [];
  olListen(v); v.final = keep;
  renderVocal();
}
async function olRecord() {
  const v = vocal;
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) { v.err = "This browser can't record. You can still answer out loud without recording."; return renderVocal(); }
  try { v.stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
  catch (e) { v.err = e && e.name === "NotAllowedError" ? "Microphone access is blocked. Allow it for this site in your browser's settings, or answer without recording." : "The microphone couldn't be opened. You can still answer without recording."; return renderVocal(); }
  if (vocal !== v) { v.stream.getTracks().forEach(t => t.stop()); return; } // left the page while the browser was asking
  const type = ["audio/webm;codecs=opus", "audio/mp4", "audio/webm"].find(t => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t));
  const rec = new MediaRecorder(v.stream, type ? { mimeType: type } : undefined);
  v.chunks = [];
  rec.ondataavailable = e => { if (e.data && e.data.size) v.chunks.push(e.data); };
  rec.onstop = () => {
    if (vocal !== v) return;
    v.blob = new Blob(v.chunks, { type: rec.mimeType || type || "audio/webm" });
    v.url = URL.createObjectURL(v.blob);
    v.stream.getTracks().forEach(t => t.stop()); v.stream = null;
    v.phase = "review"; renderVocal();
  };
  v.rec = rec; v.err = null; v.phase = "rec"; v.start = Date.now();
  rec.start();
  olListen(v);
  renderVocal();
}
function olStop() {
  vocal.ms = Date.now() - vocal.start;
  olUnlisten(vocal);
  if (vocal.rec && vocal.rec.state !== "inactive") vocal.rec.stop(); // onstop moves on to the review
  else { vocal.phase = "review"; renderVocal(); }
}
function olSave() {
  const p = olById(vocal.pid), got = vocal.checks.filter(Boolean).length, n = p.points.length, at = Date.now();
  const text = vocal.heard ? olText(vocal) : "", a = text ? SpeechCheck.analyse(text, vocal.ms) : null;
  scheduleAnswer(db.outLoudSchedule, p.id, got / n >= OL_OK, at);
  db.outLoudLog = [...db.outLoudLog, { pid: p.id, at, got, n, ms: vocal.ms || 0, rec: !!vocal.blob, ...(view.ivId ? { iv: view.ivId } : {}),
    ...(a ? { words: a.words, fill: a.fillTotal, ...(a.wpm ? { wpm: a.wpm } : {}) } : {}) }].slice(-OL_LOG_KEEP);
  const queue = view.queue || [], last = !queue.length || queue.indexOf(p.id) === queue.length - 1, iv = view.ivId && ivById(view.ivId);
  if (iv && last) ivMarkDone(iv, "vocal"); else persist();
  vocal.result = { got, n };
  vocal.phase = "saved";
  if (vocal.blob) saveTake(p.id, vocal.blob, vocal.ms || 0, text).then(() => olTakes(p.id)).catch(() => { if (vocal && vocal.pid === p.id) { vocal.saveErr = true; renderVocal(); } });
  renderVocal();
}
// Load this prompt's saved recordings, then redraw.
function olTakes(pid) {
  takesOf(pid).then(list => {
    if (!vocal || vocal.pid !== pid) return;
    (vocal.takeUrls || []).forEach(u => URL.revokeObjectURL(u));
    vocal.takes = list; vocal.takeUrls = list.map(t => URL.createObjectURL(t.blob));
    if (vocal.phase !== "rec") renderVocal(); // not while the clock is running: it would restart the screen
  }).catch(() => { if (vocal && vocal.pid === pid) { vocal.takes = []; vocal.noStore = true; } });
}

// "What we heard": the transcript with filler phrases marked, and the checks on it.
function olHeard(v, p) {
  if (!v.heard) return "";
  const text = olText(v), head = `<p class="label">What we heard</p>`;
  if (!text) return `<div class="ol-heard">${head}<p class="muted">${v.trErr ? esc(v.trErr) : "No words came through. Check that the browser is using the right microphone, or speak a little closer to it."}</p></div>`;
  const a = SpeechCheck.analyse(text, v.ms, p.terms);
  let marked = "", at = 0;
  for (const m of a.marks) { marked += esc(text.slice(at, m.at)) + `<mark class="ol-fill">${esc(text.slice(m.at, m.end))}</mark>`; at = m.end; }
  marked += esc(text.slice(at));
  const aimFor = `aim for ${SpeechCheck.PACE.slow + 10} to ${SpeechCheck.PACE.fast - 10}`;
  const pace = a.wpm == null ? `${a.words} word${a.words === 1 ? "" : "s"}: too short to judge your pace.`
    : `${a.words} words, ${a.wpm} a minute: ${a.pace === "good" ? "a good pace." : a.pace === "slow" ? `a bit slow; ${aimFor}.` : `fast; slow down a little and ${aimFor}.`}`;
  const fill = a.fillTotal ? `Filler phrases: ${a.fill.map(f => `“${esc(f.phrase)}” ×${f.count}`).join(", ")}.` : "No filler phrases heard.";
  const story = /^tell me about a time/i.test(p.q)
    ? `<li class="${a.we > a.i ? "ol-warn" : ""}">“I” ${a.i} time${a.i === 1 ? "" : "s"}, “we” ${a.we} time${a.we === 1 ? "" : "s"}. ${a.we > a.i ? "Say what you did yourself: use “I” for your own part." : "Good: your own part comes through."}</li>` : "";
  const terms = a.terms ? `<li>Key terms heard: ${a.terms.hit.length ? a.terms.hit.map(t => `<span class="ol-term ok">✓ ${esc(t)}</span>`).join(" ") : "none"}${a.terms.miss.length ? `<br>Not heard: ${a.terms.miss.map(t => `<span class="ol-term">${esc(t)}</span>`).join(" ")}` : ""}</li>` : "";
  return `<div class="ol-heard">${head}
      <ul class="ol-stats"><li class="${a.pace && a.pace !== "good" ? "ol-warn" : ""}">${pace}</li><li class="${a.fillTotal >= 5 ? "ol-warn" : ""}">${fill}</li>${story}${terms}</ul>
      <details class="ol-transcript" open><summary>Transcript</summary><p>${marked}</p></details>
      <p class="muted ol-note">${v.recSkipped ? "This browser couldn't record and write down at the same time, so only the words were kept. " : ""}${v.trErr ? esc(v.trErr) + " " : ""}Speech-to-text makes mistakes${a.terms ? ", can mishear acronyms" : ""} and usually leaves out “um” and “uh”, so treat these as hints, not a score.</p>
    </div>`;
}

function renderVocal() {
  if (!view.pid) return renderVocalList();
  const p = olById(view.pid);
  if (!p) return go({ name: "vocal" }, "replace");
  if (!vocal || vocal.pid !== p.id) { olCleanup(); vocal = { pid: p.id, phase: "ready", checks: [], takes: null }; olTakes(p.id); }
  const v = vocal, back = view.back || { name: "vocal" }, queue = view.queue || [], qi = queue.indexOf(p.id);
  const aim = `${Math.floor(p.secs / 60)}:${String(p.secs % 60).padStart(2, "0")}`;
  meta.innerHTML = `<button class="link" id="backLink" type="button">${v.phase === "rec" ? "Stop and leave" : "Back"}</button>`;
  clearInterval(tick);
  let box;
  if (v.phase === "ready") box = `
      ${olSR() ? `<label class="ol-switch"><input type="checkbox" id="olTr"${db.outLoudTranscript ? " checked" : ""}><span><b>Write down what I say</b><span class="muted">Your browser turns your speech into text, so you can check your pace, filler words and more. In Chrome this goes through Google's servers, in Safari through Apple's. The text stays on this device.</span></span></label>`
        : `<p class="muted ol-note">This browser can't turn speech into text, so there's no transcript. Chrome, Edge and Safari can.</p>`}
      <div class="tile-actions"><button class="btn primary" type="button" id="olRec">Record my answer</button><button class="btn" type="button" id="olNoRec">Answer without recording</button></div>
      ${v.err ? `<p class="ol-err" role="alert">${esc(v.err)}</p>` : ""}
      <p class="muted ol-note">Recordings stay in this browser only, the last ${OL_KEEP} for each question. They aren't sent anywhere or included in backups.</p>`;
  else if (v.phase === "rec") box = `
      <div class="ol-live"><span class="ol-dot${v.rec ? "" : " off"}" aria-hidden="true"></span><span>${v.rec ? "Recording" : "Answering"}</span><strong id="olClock" class="ol-clock">0:00</strong><span class="muted">aim for ${aim}</span></div>
      ${v.heard ? `<p class="ol-live-text" id="olLiveText">${esc(v.trErr || olText(v) || "Listening…")}</p>` : ""}
      ${v.recSkipped ? `<p class="muted ol-note">This browser can't record and write down at the same time, so it's only writing down.</p>` : ""}
      <div class="tile-actions"><button class="btn primary" type="button" id="olStop">${v.rec ? "Stop" : "Done"}</button></div>`;
  else {
    const n = p.points.length, got = v.checks.filter(Boolean).length, saved = v.phase === "saved";
    box = `${v.url ? `<div class="ol-take"><p class="label">Your answer · ${paperTime(v.ms || 0)}</p><audio controls preload="metadata" src="${v.url}"></audio></div>` : v.ms ? `<p class="muted">You took ${paperTime(v.ms)} (aim for ${aim}).</p>` : ""}
      ${olHeard(v, p)}
      <fieldset class="ol-points"${saved ? " disabled" : ""}>
        <legend>Which key points did you cover?</legend>
        ${p.points.map((t, k) => `<label class="ol-point"><input type="checkbox" data-ol-pt="${k}"${v.checks[k] ? " checked" : ""}><span>${rich(t)}</span></label>`).join("")}
      </fieldset>
      ${olNoteBox(p, true, true)}
      <div class="mblock mb-how"><span class="mb-label">How to shape it</span><p class="mb-text">${rich(p.tip)}</p></div>
      ${saved ? `<div class="feedback ${v.result.got / v.result.n >= OL_OK ? "ok" : "no"}" role="status" id="olResult" tabindex="-1">
          <p class="feedback-title">You covered ${v.result.got} of ${v.result.n}</p>
          <p>${v.result.got / v.result.n >= OL_OK ? "Good. It" : "It"} comes back ${olWhen(p.id)}.${v.saveErr ? " The recording couldn't be saved in this browser." : ""}${(v.ms || 0) > p.secs * 1000 * 1.25 ? ` You took ${paperTime(v.ms)}; aim for about ${aim}.` : ""}</p>
        </div>
        <div class="tile-actions">${qi >= 0 && qi < queue.length - 1 ? `<button class="btn primary" type="button" id="olNext">Next question · ${qi + 2} of ${queue.length}</button>` : view.ivId ? `<button class="btn primary" type="button" id="olPlan">Back to your plan</button>` : `<button class="btn primary" type="button" id="olAnother">Next question</button>`}<button class="btn" type="button" id="olAgain">Try again</button></div>`
      : `<div class="tile-actions"><button class="btn primary" type="button" id="olSave">Save · ${got} of ${n}</button><button class="link" type="button" id="olRedo">Answer again</button></div>`}`;
  }
  const notes = v.phase === "ready" ? olNoteBox(p, false) : "";
  const ae = document.activeElement, keep = ae && ae.id === "olNote" ? [ae.selectionStart, ae.selectionEnd, ae.scrollTop] : null; // a redraw while typing
  const takes = (v.takes || []).map((t, k) => `<li><span class="muted">${new Date(t.at).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })} · ${paperTime(t.ms)}</span><audio controls preload="metadata" src="${v.takeUrls[k]}"></audio><button class="link danger-link" type="button" data-ol-del="${t.key}">Delete</button>${t.text ? `<details class="ol-take-text"><summary>Transcript</summary><p>${esc(t.text)}</p></details>` : ""}</li>`).join("");
  app.innerHTML = `
    <div class="page-head ol-head">
      <p class="lh-kicker">${esc(olGroupName(p.group))}${qi >= 0 ? ` · ${qi + 1} of ${queue.length}` : ""}</p>
      <h1>${esc(p.q)}</h1>
      <p>Answer out loud as you would in the interview, in about ${aim}. Then check yourself against the key points.</p>
    </div>
    <section class="card ol-box">${box}</section>
    ${notes}
    ${takes ? `<section class="card iv-sec"><h2>Your last recordings</h2><ul class="ol-takes">${takes}</ul></section>` : ""}`;
  document.getElementById("backLink").onclick = () => go(back);
  const on = (id, f) => { const b = document.getElementById(id); if (b) b.onclick = f; };
  on("olRec", () => { const b = document.getElementById("olRec"); b.disabled = true; b.textContent = "Opening the microphone…"; olRecord(); });
  on("olNoRec", () => { v.phase = "rec"; v.rec = null; v.start = Date.now(); olListen(v); renderVocal(); });
  on("olStop", olStop);
  const trSw = document.getElementById("olTr");
  if (trSw) trSw.onchange = () => { db.outLoudTranscript = trSw.checked; persist(); };
  on("olSave", olSave);
  on("olRedo", () => { if (v.url) URL.revokeObjectURL(v.url); olUnlisten(v, true); Object.assign(v, { phase: "ready", url: null, blob: null, ms: 0, checks: [], final: [], interim: "", heard: false, trErr: null, recSkipped: false, restarts: 0 }); renderVocal(); });
  on("olAgain", () => { olCleanup(); renderVocal(); });
  on("olNext", () => go({ ...view, pid: queue[qi + 1] }, "replace"));
  on("olPlan", () => go({ name: "interview", id: view.ivId, back: { name: "home" } }));
  on("olAnother", () => { const next = olQueue(olPrompts().filter(x => x.id !== p.id))[0]; go({ ...view, pid: next.id }, "replace"); });
  app.querySelectorAll("[data-ol-pt]").forEach(c => c.onchange = () => {
    v.checks[+c.dataset.olPt] = c.checked;
    const b = document.getElementById("olSave");
    if (b) b.textContent = `Save · ${v.checks.filter(Boolean).length} of ${p.points.length}`;
  });
  const note = document.getElementById("olNote");
  if (note) {
    note.oninput = () => olSetNote(p.id, note.value);
    note.onblur = () => { clearTimeout(olNoteTimer); persist(); };
    if (keep) { note.focus({ preventScroll: true }); note.setSelectionRange(keep[0], keep[1]); note.scrollTop = keep[2]; }
  }
  app.querySelectorAll("[data-ol-del]").forEach(b => b.onclick = () => confirmModal("Delete this recording?", "It can't be recovered.", "Delete", () => deleteTake(+b.dataset.olDel).then(() => olTakes(p.id))));
  if (v.phase === "rec") {
    const clock = document.getElementById("olClock"), upd = () => {
      if (!vocal || vocal.phase !== "rec" || !document.body.contains(clock)) return clearInterval(tick);
      const ms = Date.now() - v.start;
      clock.textContent = paperTime(ms);
      clock.classList.toggle("over", ms > p.secs * 1000);
    };
    upd(); tick = setInterval(upd, 250);
    document.getElementById("olStop").focus({ preventScroll: true });
  }
  if (v.phase === "saved") document.getElementById("olResult")?.focus({ preventScroll: true });
}

function renderVocalList() {
  const back = view.back || { name: "home" }, all = olPrompts(), iv = view.ivId && ivById(view.ivId);
  const filter = view.filter || (iv ? "iv" : "all");
  const groups = ["fit", ...CATEGORIES.map(c => c.id)].filter(g => all.some(p => p.group === g));
  const list = filter === "all" ? all : filter === "iv" && iv ? olIvPool(iv) : filter === "due" ? olQueue(all).filter(p => !db.outLoudSchedule[p.id] || db.outLoudSchedule[p.id].dueAt <= Date.now()) : all.filter(p => p.group === filter);
  const s = db.outLoudSchedule, now = Date.now();
  const tag = p => !s[p.id] ? "Not tried" : s[p.id].dueAt <= now ? "Due" : null;
  const row = p => { const l = olLast(p.id), t = tag(p); return `<button class="iv-row" type="button" data-ol-open="${p.id}">
      <span class="iv-row-main"><b>${esc(p.q)}</b><span class="muted">${esc(olGroupName(p.group))}${olNote(p.id) ? ` · <span class="ol-has-note">your notes</span>` : ""}</span></span>
      <span class="iv-row-side">${t ? `<span class="drill-tag drill-${tagClass(t)}">${t}</span>` : ""}${l ? `<span class="muted">${l.got} of ${l.n}${s[p.id] && s[p.id].dueAt > now ? ` · ${olWhen(p.id)}` : ""}</span>` : ""}</span>
    </button>`; };
  const nDue = all.filter(p => s[p.id] && s[p.id].dueAt <= now).length;
  meta.innerHTML = `<button class="link" id="backLink" type="button">Back</button>`;
  app.innerHTML = `
    <div class="page-head">
      <p class="lh-kicker">Interview prep</p>
      <h1>Out loud</h1>
      <p>Interviews are spoken. Answer each question aloud, as you would on the day, record yourself if you like, then tick the key points you covered. Questions where you miss points come back sooner.</p>
    </div>
    <section class="card">
      <div class="drill-pick ol-pick">
        <label class="style-label" for="olFilter">Show</label>
        <select id="olFilter" class="drill-select">
          ${iv ? `<option value="iv"${filter === "iv" ? " selected" : ""}>Topics for ${esc(ivName(iv))}</option>` : ""}
          <option value="all"${filter === "all" ? " selected" : ""}>All questions · ${all.length}</option>
          <option value="due"${filter === "due" ? " selected" : ""}>Due and new</option>
          ${groups.map(g => `<option value="${g}"${filter === g ? " selected" : ""}>${esc(olGroupName(g))}</option>`).join("")}
        </select>
        ${list.length ? `<button class="btn primary" type="button" id="olGo">Start · ${Math.min(OL_SET, list.length)} question${Math.min(OL_SET, list.length) === 1 ? "" : "s"}</button>` : ""}
      </div>
      <p class="muted ol-sub">${nDue ? `${nDue} due for another go. ` : ""}Start takes due ones first, then ones you haven't tried.</p>
      ${list.length ? `<div class="iv-list">${list.map(row).join("")}</div>` : `<p class="muted">Nothing here yet.</p>`}
    </section>`;
  document.getElementById("backLink").onclick = () => go(back);
  document.getElementById("olFilter").onchange = e => go({ ...view, filter: e.target.value }, "replace");
  const start = (pid, queue) => go({ name: "vocal", pid, queue, ivId: view.ivId, back: { ...view } });
  const gb = document.getElementById("olGo");
  if (gb) gb.onclick = () => { const q = olQueue(list, iv && iv.stage === "fit").slice(0, OL_SET).map(p => p.id); start(q[0], q); };
  app.querySelectorAll("[data-ol-open]").forEach(b => b.onclick = () => start(b.dataset.olOpen, null));
}

const tagClass = t => t === "Not tried" ? "new" : t.toLowerCase(); // a card's or prompt's tag → its colour class
let drill = null; // { cat: "all" | category id, anyway, set: [cards], i, shown, got, missed, done: Set of keys drilled this visit }

// Every formula block in the lessons, in lesson order: { key, cat, catName, name, lines }.
// Formulas named on 2026-12-01 were keyed by their section title before; keep those keys so their drill schedule
// (db.formulaSchedule) carries on. New key → old key.
const FORMULA_OLD_KEY = {
  "acc|Cash effect of depreciation": "acc|The depreciation test",
  "bt|Probability of at least one": "bt|Puzzles and probability",
  "bt|Market size, bottom-up": "bt|Market sizing",
  "cm|Conversion ratio and premium": "cm|Convertible bonds",
  "cm|Pre-money, post-money and stake": "cm|Before an IPO: venture rounds",
  "credit|Price change from duration": "credit|Duration and convexity",
  "credit|Current yield": "credit|Measuring a bond's yield",
  "hds|Blended cost of the capital stack": "hds|The capital stack",
  "lbo|Debt capacity and credit ratios": "lbo|How lenders size and price the debt",
  "mna|Synergies needed to break even": "mna|If it's dilutive: the synergies needed",
  "mna|Exchange ratio and ownership": "mna|Paying in shares: the exchange ratio",
  "mna|Goodwill": "mna|After completion: goodwill",
  "mna|Equity price from the headline price": "mna|Signing and completion: the purchase agreement",
  "rev|Value, exit value and yield shifts": "rev|Valuing a property",
  "rx|Liquidation value": "rx|Chapter 11 in the US",
  "rx|Voting thresholds: schemes and plans": "rx|UK and Europe: schemes and restructuring plans",
  "val|Treasury stock method": "val|Diluted shares",
  "val|Dividend discount model (Gordon growth)": "val|Choosing the method",
};
function formulaCards() {
  const out = [];
  for (const c of CATEGORIES) {
    const l = Lessons.all[c.id];
    if (!l || !Array.isArray(l.method)) continue;
    let sec = "";
    for (const b of l.method) {
      if (b && b.section) sec = b.section.replace(/^\d+\.\s*/, "");
      else if (b && b.kind === "formula") { const name = b.title || sec; const k = `${c.id}|${name}`; out.push({ key: FORMULA_OLD_KEY[k] || k, cat: c.id, catName: c.name, name, lines: b.text.split("\n") }); }
    }
  }
  return out;
}
const formulaDue = (now = Date.now()) => formulaCards().filter(f => db.formulaSchedule[f.key] && db.formulaSchedule[f.key].dueAt <= now);

// What a line shows before Show: up to its first " = ", " ≈ ", " ≥ " or " ≤ " outside a {{fraction}}, else up to its
// first ": ". [left, sign, rest]; a line with neither is hidden whole (left "").
function splitFormula(line) {
  for (const m of line.matchAll(/ ([=≈≥≤]) /g)) {
    const before = line.slice(0, m.index);
    if ((before.match(/\{\{/g) || []).length === (before.match(/\}\}/g) || []).length) return [before, m[1], line.slice(m.index + m[0].length)];
  }
  const c = line.indexOf(": ");
  return c > 0 ? [line.slice(0, c), ":", line.slice(c + 2)] : ["", "", line];
}

// The drill's queue for one lesson or all: due, then never drilled (alternating lessons, random within one), and with
// "anyway" the rest, soonest due first. Cards already drilled on this visit are left out.
// cat: "all", a category id, or "iv:<interview id>" for that interview's topics.
const drillHas = (cat, fcat) => cat === "all" || fcat === cat || (cat.startsWith("iv:") && !!ivById(cat.slice(3)) && ivCats(ivById(cat.slice(3))).includes(fcat));
function drillQueue(cat, done, anyway) {
  const now = Date.now(), fs = db.formulaSchedule;
  const cards = formulaCards().filter(f => drillHas(cat, f.cat) && !done.has(f.key));
  const due = cards.filter(f => fs[f.key] && fs[f.key].dueAt <= now).sort((a, b) => fs[a.key].dueAt - fs[b.key].dueAt);
  const by = new Map();
  for (const f of shuffle(cards.filter(f => !fs[f.key]))) { if (!by.has(f.cat)) by.set(f.cat, []); by.get(f.cat).push(f); }
  const lists = shuffle([...by.values()]), fresh = [];
  while (lists.some(l => l.length)) for (const l of lists) if (l.length) fresh.push(l.shift());
  const later = anyway ? cards.filter(f => fs[f.key] && fs[f.key].dueAt > now).sort((a, b) => fs[a.key].dueAt - fs[b.key].dueAt) : [];
  return [...due, ...fresh, ...later];
}
function newDrill(cat, anyway = false, done = new Set(), max = DRILL_SET) {
  return { cat, anyway, set: drillQueue(cat, done, anyway).slice(0, max), i: 0, shown: false, got: 0, missed: 0, done };
}

function renderDrill() {
  const back = view.back || { name: "formulas" };
  drill ||= newDrill(view.cat || "all", !!view.anyway, new Set(), view.max || DRILL_SET);
  const d = drill, fs = db.formulaSchedule, all = formulaCards();
  const cats = CATEGORIES.filter(c => all.some(f => f.cat === c.id));
  const dayName = t => new Date(t).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  meta.innerHTML = `<button class="link" id="backLink" type="button">Back</button>`;
  let body;
  if (!d.set.length) {
    const pool = all.filter(f => drillHas(d.cat, f.cat)), next = pool.map(f => fs[f.key] && fs[f.key].dueAt).filter(Boolean).sort((a, b) => a - b)[0];
    body = `<section class="card drill-card">
        <h2 class="drill-name">Nothing to recall right now</h2>
        <p class="muted">${d.done.size ? "You've been through every card that was due or new here." : `All ${pool.length} formula${pool.length > 1 ? "s" : ""} here ${pool.length > 1 ? "are" : "is"} scheduled.`}${next ? ` The next one comes back on ${dayName(next)}.` : ""} Recalling before then still helps, but won't push a card further away.</p>
        <div class="tile-actions"><button class="btn" id="anywayBtn" type="button">Drill anyway</button></div>
      </section>`;
  } else if (d.i < d.set.length) {
    const f = d.set[d.i], st = fs[f.key], tag = !st ? "Not tried" : st.dueAt <= Date.now() ? "Due" : "Early";
    glOnce = new Set();
    const lines = f.lines.map(line => {
      if (d.shown) return `<span class="fs-line">${rich(line)}</span>`;
      const [left, sign, rest] = splitFormula(line);
      return `<span class="fs-line">${left ? mathify(esc(left)) + (sign === ":" ? ":" : ` ${sign}`) + " " : ""}<span class="drill-blank" aria-label="hidden">?</span></span>`;
    }).join("");
    glOnce = null;
    body = `<section class="card drill-card" aria-live="polite">
        <div class="drill-top"><span>Card ${d.i + 1} of ${d.set.length}</span><span class="drill-tag drill-${tagClass(tag)}">${tag}</span></div>
        <p class="drill-cat">${esc(f.catName)}</p>
        <h2 class="drill-name">${esc(f.name || "Formula")}</h2>
        <p class="fs-eq drill-eq">${lines}</p>
        <div class="tile-actions drill-actions">${d.shown
          ? `<button class="btn primary" id="gotBtn" type="button">Got it</button><button class="btn" id="notBtn" type="button">Not yet</button>`
          : `<button class="btn primary" id="showBtn" type="button">Show</button>`}</div>
        ${d.shown ? "" : `<p class="muted drill-hint">Say the hidden part out loud or write it down first, then check.</p>`}
      </section>`;
  } else {
    const more = drillQueue(d.cat, d.done, d.anyway).length;
    body = `<section class="card drill-card">
        <h2 class="drill-name">Set done: ${d.got} of ${d.set.length}</h2>
        <p class="muted">${d.missed ? (d.missed === 1 ? "The one you didn't have comes back tomorrow. " : `The ${d.missed} you didn't have come back tomorrow. `) : ""}${d.got ? (d.got === 1 ? "The one you had comes back in a few days, then less and less often." : "The ones you had come back in a few days, then less and less often.") : ""}</p>
        <div class="tile-actions">${more ? `<button class="btn primary" id="moreBtn" type="button">${Math.min(more, DRILL_SET)} more</button>` : ""}<button class="btn" id="sheetBtn" type="button">Formula sheet</button></div>
      </section>`;
  }
  app.innerHTML = `
    <div class="page-head">
      <p class="lh-kicker">Reference</p>
      <h1>Formula recall</h1>
      <p>Recall each formula from memory before you check it. Ones you don't have come back tomorrow; ones you do come back after a few days, then less and less often.</p>
    </div>
    <div class="drill-pick">
      <label class="style-label" for="drillCat">Lessons</label>
      <select id="drillCat" class="drill-select">
        ${d.cat.startsWith("iv:") && ivById(d.cat.slice(3)) ? `<option value="${esc(d.cat)}" selected>Topics for ${esc(ivName(ivById(d.cat.slice(3))))}</option>` : ""}
        <option value="all"${d.cat === "all" ? " selected" : ""}>All lessons</option>
        ${cats.map(c => `<option value="${c.id}"${d.cat === c.id ? " selected" : ""}>${esc(c.name)}</option>`).join("")}
      </select>
    </div>
    ${body}`;
  document.getElementById("backLink").onclick = () => go(back);
  document.getElementById("drillCat").onchange = e => { drill = newDrill(e.target.value); render(); };
  const on = (id, fn) => { const b = document.getElementById(id); if (b) b.onclick = fn; };
  const mark = ok => {
    const f = d.set[d.i];
    scheduleAnswer(db.formulaSchedule, f.key, ok, Date.now(), null);
    persist();
    d.done.add(f.key); ok ? d.got++ : d.missed++; d.i++; d.shown = false;
    if (d.i === d.set.length && d.cat.startsWith("iv:")) ivMarkDone(ivById(d.cat.slice(3)), "formulas"); // today's plan: formulas done
    render(); focusFirst();
  };
  on("showBtn", () => { d.shown = true; render(); focusFirst(); });
  on("gotBtn", () => mark(true));
  on("notBtn", () => mark(false));
  on("anywayBtn", () => { drill = newDrill(d.cat, true, d.done); render(); focusFirst(); });
  on("moreBtn", () => { drill = newDrill(d.cat, d.anyway, d.done); render(); focusFirst(); });
  on("sheetBtn", () => go(back.name === "formulas" ? back : { name: "formulas", back }));
}
// Keyboard: after each step the main button has focus, so Enter/Space works through a set.
const focusFirst = () => { const b = app.querySelector(".drill-card .btn"); if (b) b.focus({ preventScroll: true }); };

/* Interviews: each one is a lens on your shared progress. Answers count everywhere (knowing WACC for one interview
   means knowing it for all); what an interview adds is its own focus topics, its date and a readiness score on those
   topics, so preparing for one never changes another's plan or your overall stats. Saved in db.interviews (schema 23).
   Firm names and notes stay in this browser, like the rest of your progress, and are included in backups. */
// Roles: default focus topics, 2 = key, 1 = useful. Kept short on purpose; "Other" is a broad mix.
const IV_ROLES = [
  ["mna", "M&A / industry coverage", "Investment banking", { val: 2, mna: 2, acc: 2, cf: 1, lbo: 1, maths: 1 }],
  ["sponsor", "Sponsor coverage (financial sponsors)", "Investment banking", { lbo: 2, val: 2, credit: 2, acc: 1, mna: 1, maths: 1 }],
  ["levfin", "Leveraged finance", "Investment banking", { credit: 2, lbo: 2, acc: 2, cf: 1, val: 1, maths: 1 }],
  ["ecm", "Equity capital markets (ECM)", "Investment banking", { cm: 2, val: 2, acc: 1, econ: 1, maths: 1 }],
  ["dcm", "Debt capital markets (DCM)", "Investment banking", { cm: 2, credit: 2, econ: 1, acc: 1, maths: 1 }],
  ["fig", "Financial institutions (FIG)", "Investment banking", { fig: 2, val: 2, acc: 1, mna: 1, credit: 1 }],
  ["relh", "Real estate, lodging and hospitality", "Investment banking", { rev: 2, hk: 2, hom: 2, pf: 1, liv: 1, hds: 1, val: 1 }],
  ["rx", "Restructuring", "Investment banking", { rx: 2, credit: 2, acc: 1, val: 1, lbo: 1 }],
  ["buyout", "Private equity: buyout", "Private equity and nearby", { lbo: 2, val: 2, acc: 2, credit: 1, mna: 1, maths: 1 }],
  ["growth", "Private equity: growth equity", "Private equity and nearby", { val: 2, acc: 2, lbo: 1, mna: 1, maths: 1 }],
  ["repe", "Real estate private equity", "Private equity and nearby", { rev: 2, pf: 2, lbo: 1, hds: 1, liv: 1, hk: 1 }],
  ["pcredit", "Private credit / direct lending", "Private equity and nearby", { credit: 2, lbo: 2, acc: 2, rx: 1, cf: 1 }],
  ["other", "Other / not sure", "Private equity and nearby", { val: 1, acc: 1, mna: 1, lbo: 1, maths: 1 }]
];
// Stages: topics a stage adds on top of the role's (raised to at least this weight).
const IV_STAGES = [
  ["fit", "Fit / HR", {}],
  ["technical", "Technical", { maths: 1 }],
  ["superday", "Superday / assessment centre", { maths: 1, bt: 1 }],
  ["case", "Case study", { val: 2, mna: 1 }],
  ["modelling", "Modelling test", { acc: 2, val: 2, lbo: 1 }],
  ["paperlbo", "Paper LBO", { lbo: 2, maths: 2 }],
  ["other", "Other", {}]
];
const IV_FORMATS = [["video", "Video"], ["phone", "Phone"], ["inperson", "In person"], ["online", "Online test"]];
const IV_MINUTES = [15, 30, 45, 60];
const ivRole = id => IV_ROLES.find(r => r[0] === id) || IV_ROLES[IV_ROLES.length - 1];
const ivStage = id => IV_STAGES.find(s => s[0] === id) || IV_STAGES[IV_STAGES.length - 1];
const ivFormat = id => (IV_FORMATS.find(f => f[0] === id) || IV_FORMATS[0])[1];
function ivDefaultFocus(role, stage) {
  const f = { ...ivRole(role)[3] };
  for (const [c, w] of Object.entries(ivStage(stage)[2])) f[c] = Math.max(f[c] || 0, w);
  return f;
}
// Topic words in a pasted job ad or recruiter note → the categories they point to. Plain matching, nothing leaves the
// page. Each entry: [pattern, categories].
const IV_WORDS = [
  [/\b(lbos?|leveraged buy-?outs?|buy-?outs?|private equity|financial sponsors?|sponsors?|paper lbo|continuation (?:funds?|vehicles?)|secondaries|gp-led|lp-led)\b/i, ["lbo"]],
  [/\b(valuations?|dcf|discounted cash flows?|multiples|comparables?|comps|precedents?|fairness opinions?)\b/i, ["val"]],
  [/\b(m&a|mergers?|acquisitions?|sell-side|buy-side|due diligence|auctions?|divestitures?|carve-outs?)\b/i, ["mna"]],
  [/\b(information memorand\w*|investment memos?|info memos?|ims?|cims?|investment committees?|ic memos?|equity story)\b/i, ["memo"]],
  [/\b(share purchase agreements?|sale and purchase agreements?|warranties|indemnit(?:y|ies)|w&i|management packages?|management equity|sweet equity|shareholders' agreements?|drag-along|tag-along|merger control|antitrust)\b/i, ["terms"]],
  [/\b(restructuring|distressed|insolvency|chapter 11|liability management|turnaround)\b/i, ["rx"]],
  [/\b(accounting|financial statements?|three[- ]statements?|3[- ]statements?|ifrs|gaap|balance sheets?|cash flow statements?)\b/i, ["acc"]],
  [/\b(wacc|cost of capital|capital structure|corporate finance|dividend policy)\b/i, ["cf"]],
  [/\b(credit|leveraged finance|lev ?fin|high[- ]yield|covenants?|term loans?|direct lending|private credit|bonds?|intercreditors?|leveraged loans?|loan agreements?|facilit(?:y|ies) agreements?)\b/i, ["credit"]],
  [/\b(ecm|dcm|ipos?|capital markets|rights issues?|block trades?|bond issu\w*|equity offerings?)\b/i, ["cm"]],
  [/\b(fig|financial institutions?|banks|insurers?|insurance|asset managers?|asset management)\b/i, ["fig"]],
  [/\b(hotels?|hospitality|lodging|revpar|adr|occupancy|leisure)\b/i, ["hk", "hom"]],
  [/\b(real estate|property|properties|reits?|cap rates?|noi|ltv|loan-to-value)\b/i, ["rev", "pf"]],
  [/\b(student accommodation|pbsa|build-to-rent|btr|co-living|living sectors?|residential)\b/i, ["liv"]],
  [/\b(brain ?teasers?|mental (?:maths?|arithmetic)|numerical tests?|aptitude tests?)\b/i, ["bt", "maths"]],
  [/\b(modell?ing tests?|financial modell?ing|excel)\b/i, ["acc", "val"]]
];
function ivSuggest(text) {
  const found = {};
  for (const [re, cats] of IV_WORDS) {
    const hits = (String(text || "").match(new RegExp(re.source, "gi")) || []).length;
    if (hits) for (const c of cats) found[c] = (found[c] || 0) + hits;
  }
  return found; // category → number of mentions
}

// Dates are kept as "YYYY-MM-DD" (and an optional "HH:MM"), so a date never shifts with time zones.
const ivDate = iv => { const [y, m, d] = iv.date.split("-").map(Number); const [h, mi] = (iv.time || "00:00").split(":").map(Number); return new Date(y, m - 1, d, h, mi); };
const ivDaysLeft = (iv, now = Date.now()) => Math.round((startOfDay(ivDate(iv).getTime()) - startOfDay(now)) / 864e5);
// Phases by days left: build (more than 14), consolidate (3 to 14), final (1 to 2), day (0), past (below 0).
const IV_PHASES = [
  ["build", "Build", "Learn and fill gaps. Read the lessons for your weakest key topics, then practise them in Learning mode."],
  ["consolidate", "Consolidate", "Mostly review and timed rounds on your topics, like the real thing. New material only where a key topic is still weak."],
  ["final", "Final", "Light recall only: the formula drill, saying answers out loud, one short timed round. Nothing new, and sleep well."]
];
const ivPhase = iv => { const d = ivDaysLeft(iv); return d < 0 ? "past" : d === 0 ? "day" : d <= 2 ? "final" : d <= 14 ? "consolidate" : "build"; };
const ivWhen = d => d === 0 ? "today" : d === 1 ? "tomorrow" : d > 1 ? `in ${d} days` : d === -1 ? "yesterday" : `${-d} days ago`;
const ivName = iv => iv.firm || ivRole(iv.role)[1];
const ivSorted = () => [...db.interviews].sort((a, b) => ivDate(a) - ivDate(b));
const ivUpcoming = () => ivSorted().filter(iv => ivDaysLeft(iv) >= 0);
// Readiness for one interview: its focus topics weighted 2 (key) or 1 (useful); a topic counts 1 when Strong,
// 0.5 when Solid, 0 below that. Uses the same map levels as everywhere else.
// Interview topics, weakest first: Building, then Not started or Started, Solid, Strong.
const IV_NEED_RANK = [1, 1, 0, 2, 3];
function ivReadiness(iv, ready = levelsByCat()) {
  const topics = Object.entries(iv.focus || {}).filter(([c, w]) => w > 0 && catById(c));
  const score = [0, 0, 0, 0.5, 1];
  const total = topics.reduce((s, [, w]) => s + w, 0);
  const pct = total ? Math.round(topics.reduce((s, [c, w]) => s + w * score[ready[c].lvl], 0) / total * 100) : null;
  return { pct, topics: topics.map(([c, w]) => ({ cat: c, w, r: ready[c] })) };
}
const ivDateText = iv => ivDate(iv).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) + (iv.time ? `, ${iv.time}` : "");
const safeLink = u => /^https?:\/\/[^\s"<>]+$/i.test(u || "") ? u : "";

// Today's session for an interview, in one line, and whether its button should show (shared by the Practice card and
// the Interviews tab).
function ivTodayBits(iv) {
  const p = ivPlan(iv), at = db.attempts[PLAN], mine = !!(at && at.ivId === iv.id), left = planLeft(p);
  const parts = p ? [p.nQ && `${p.nQ} question${p.nQ === 1 ? "" : "s"}`, p.nF && `${p.nF} formula${p.nF === 1 ? "" : "s"}`, p.read && "1 lesson"].filter(Boolean) : [];
  const today = !p ? "" : mine ? `<p class="iv-today-line">Today's session in progress: <b>${at.answers.filter(a => !isBlank(a)).length}</b> of ${at.items.length} answered.</p>`
    : !parts.length ? `<p class="iv-today-line">Nothing due today for this interview.</p>`
    : !left ? `<p class="iv-today-line"><span class="iv-check on" aria-hidden="true">✓</span> Today's session is done.</p>`
    : `<p class="iv-today-line">Today: ${parts.join(", ")} · about ${p.minutes} minutes</p>`;
  return { today, go1: mine || !!left, mine };
}
// Home: the next interview, or an invitation to add one.
function interviewCard() {
  const next = ivUpcoming()[0];
  if (!next) return `<section class="card iv-home">
      <div class="iv-home-row"><div><h2>Preparing for an interview?</h2><p class="muted">Add its date and role for a plan tailored to it: its key topics, how ready you are on them, and what to focus on as the day gets closer.</p></div>
      <div class="tile-actions"><button class="btn" type="button" data-iv-new>Add an interview</button>${db.interviews.length ? `<button class="link" type="button" data-iv-list>Past interviews</button>` : ""}</div></div>
    </section>`;
  const d = ivDaysLeft(next), r = ivReadiness(next), ph = ivPhase(next);
  const { today, go1, mine } = ivTodayBits(next);
  return `<section class="card iv-home">
      <div class="iv-home-row">
        <div>
          <p class="label">Next interview · <span class="iv-when">${ivWhen(d)}</span></p>
          <h2>${esc(ivName(next))}${next.firm ? ` <span class="muted iv-role">· ${esc(ivRole(next.role)[1])}</span>` : ""}</h2>
          <p class="muted">${esc(ivStage(next.stage)[1])} · ${ph === "day" ? "Interview day" : `${(IV_PHASES.find(p => p[0] === ph) || [, ""])[1]} phase`}</p>
          ${r.pct != null ? `<div class="iv-meter" role="img" aria-label="${r.pct}% ready"><i style="width:${r.pct}%"></i></div><p class="iv-meter-label"><b>${r.pct}%</b> ready</p>` : ""}
          ${today}
        </div>
        <div class="tile-actions">${go1 ? `<button class="btn primary" type="button" data-iv-today="${next.id}">${mine ? "Resume today's session" : "Start today's session"}</button>` : ""}<button class="btn${go1 ? "" : " primary"}" type="button" data-iv-open="${next.id}">Open plan</button></div>
      </div>
    </section>`;
}

/* Home > Interviews: the next interview as a countdown (days to go, readiness ring, the four phases), a month calendar
   (interviews, days you practised, the days left before the next one; a free day from today on adds an interview on
   it) and the list. Works from db.interviews and the practice history; the month shown lasts for this visit only. */
let calMonth = null; // first day of the month on the calendar (null: this month)
const IV_TRACK = [["build", "Build"], ["consolidate", "Consolidate"], ["final", "Final"], ["day", "Day"]];
// How far through the current phase (0–1): Build runs from when the interview was added to 14 days before,
// Consolidate from 14 days to 3, Final the last 2 days.
function ivPhaseFill(iv, d) {
  if (d <= 0) return 1;
  if (d <= 2) return (3 - d) / 2;
  if (d <= 14) return (14 - d) / 12;
  const added = iv.createdAt ? Math.round((startOfDay(ivDate(iv).getTime()) - startOfDay(iv.createdAt)) / 864e5) : 0;
  return added > 14 ? Math.max(0, Math.min(1, (added - d) / (added - 14))) : 0;
}
function ivRing(pct) {
  const r = 34, c = 2 * Math.PI * r, v = pct == null ? 0 : pct;
  return `<svg class="ivt-ring" viewBox="0 0 84 84" width="84" height="84" role="img" aria-label="${pct == null ? "No readiness yet" : `${pct}% ready`}">
      <circle cx="42" cy="42" r="${r}" class="ivt-ring-bg"/>
      ${v > 0 ? `<circle cx="42" cy="42" r="${r}" class="ivt-ring-fg" stroke-dasharray="${(c * v / 100).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 42 42)"/>` : ""}
      <text x="42" y="${pct == null ? 47 : 44}" text-anchor="middle" class="ivt-ring-n">${pct == null ? "–" : `${pct}%`}</text>
      ${pct == null ? "" : `<text x="42" y="58" text-anchor="middle" class="ivt-ring-l">ready</text>`}
    </svg>`;
}
function ivCountdown(next) {
  const d = ivDaysLeft(next), r = ivReadiness(next), ph = ivPhase(next), idx = IV_TRACK.findIndex(t => t[0] === ph), fill = ivPhaseFill(next, d);
  const { today, go1, mine } = ivTodayBits(next);
  return `<section class="card ivt-hero">
      ${ivRing(r.pct)}
      <div class="ivt-main">
        <p class="label">Next interview · ${esc(ivRole(next.role)[1])} · ${esc(ivStage(next.stage)[1])}</p>
        <h2>${esc(ivName(next))}</h2>
        <p class="ivt-days">${d === 0 ? "<b>Today</b>" : d === 1 ? "<b>Tomorrow</b>" : `<b>${d}</b> days to go`}<span class="muted"> · ${esc(ivDateText(next))}</span></p>
        <ol class="ivt-track" aria-label="Preparation phases">${IV_TRACK.map(([k, l], i) => {
          const w = i < idx ? 100 : i === idx ? Math.round(fill * 100) : 0;
          return `<li class="${i < idx ? "done" : i === idx ? "now" : ""}"${i === idx ? ` aria-current="step"` : ""}><span class="ivt-bar"><i style="width:${w}%"></i></span>${l}</li>`; }).join("")}</ol>
        ${today}
      </div>
      <div class="ivt-act">${go1 ? `<button class="btn primary" type="button" data-iv-today="${next.id}">${mine ? "Resume today's session" : "Start today's session"}</button>` : ""}<button class="btn${go1 ? "" : " primary"}" type="button" data-iv-open="${next.id}">Open plan</button></div>
    </section>`;
}
function ivCalendar(next) {
  const now = new Date(), first = calMonth || new Date(now.getFullYear(), now.getMonth(), 1);
  const y = first.getFullYear(), m = first.getMonth(), days = new Date(y, m + 1, 0).getDate(), lead = (first.getDay() + 6) % 7; // Monday first
  const practised = activityDays(), tKey = todayKey(), nextKey = next ? next.date : null;
  const byDay = {};
  db.interviews.forEach(iv => (byDay[iv.date] ||= []).push(iv));
  const cells = [];
  for (let i = 0; i < lead; i++) cells.push(`<span class="ivc-day empty" aria-hidden="true"></span>`);
  for (let dd = 1; dd <= days; dd++) {
    const key = `${y}-${String(m + 1).padStart(2, "0")}-${String(dd).padStart(2, "0")}`, ivs = byDay[key] || [];
    const label = new Date(y, m, dd).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
    const cls = ["ivc-day", key === tKey && "today", key < tKey && "past", ivs.length && "iv", nextKey && key > tKey && key < nextKey && "window"].filter(Boolean).join(" ");
    const dot = practised.has(key) ? `<i class="ivc-dot" aria-hidden="true"></i>` : "";
    const say = [label, key === tKey && "today", ivs.length && ivs.map(iv => `${ivName(iv)} interview`).join(", "), practised.has(key) && "practised"].filter(Boolean).join(", ");
    cells.push(ivs.length ? `<button type="button" class="${cls}" data-iv-open="${ivs[0].id}" aria-label="${esc(say)}">${dd}${dot}</button>`
      : key >= tKey ? `<button type="button" class="${cls} free" data-cal-add="${key}" aria-label="${esc(say)}: add an interview">${dd}${dot}</button>`
      : `<span class="${cls}" aria-label="${esc(say)}">${dd}${dot}</span>`);
  }
  const title = first.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  return `<section class="card ivc">
      <div class="ivc-head"><h2>${title}</h2>
        <div class="ivc-nav"><button type="button" class="icon-btn" data-cal-month="-1" aria-label="Previous month">‹</button><button type="button" class="link" data-cal-month="0">Today</button><button type="button" class="icon-btn" data-cal-month="1" aria-label="Next month">›</button></div></div>
      <div class="ivc-grid ivc-wd" aria-hidden="true">${["M", "T", "W", "T", "F", "S", "S"].map(w => `<span>${w}</span>`).join("")}</div>
      <div class="ivc-grid">${cells.join("")}</div>
      <p class="ivc-legend"><span><i class="ivc-key iv"></i>Interview</span><span><i class="ivc-key dot"></i>Practised</span>${next ? `<span><i class="ivc-key window"></i>Days to prepare</span>` : ""}<span class="muted">Tap a free day to add an interview</span></p>
    </section>`;
}
function renderInterviewsTab() {
  const ready = levelsByCat(), up = ivUpcoming(), past = ivSorted().filter(iv => ivDaysLeft(iv) < 0).reverse(), next = up[0];
  const row = iv => { const r = ivReadiness(iv, ready), d = ivDaysLeft(iv); return `<button class="iv-row" type="button" data-iv-open="${iv.id}">
      <span class="iv-row-main"><b>${esc(ivName(iv))}</b><span class="muted">${ivDate(iv).toLocaleDateString("en-GB", { day: "numeric", month: "short" })} · ${esc(ivStage(iv.stage)[1])}</span></span>
      <span class="iv-row-side"><span>${ivWhen(d)}</span>${d >= 0 && r.pct != null ? `<span class="muted">${r.pct}% ready</span>` : ""}</span>
    </button>`; };
  return `
    ${next ? ivCountdown(next) : `<section class="card ivt-hero ivt-empty">
      <div class="ivt-main"><h2>Preparing for an interview?</h2><p class="muted">Add its date and role for a plan built around it: its key topics, how ready you are on them, and what to do each day as it gets closer. Or tap a day on the calendar.</p></div>
      <div class="ivt-act"><button class="btn primary" type="button" data-iv-new>Add an interview</button></div>
    </section>`}
    <div class="ivt-cols">
      ${ivCalendar(next)}
      <section class="ivt-list">
        <div class="ivt-list-head"><h2>Coming up</h2>${next ? `<button class="btn" type="button" data-iv-new>Add an interview</button>` : ""}</div>
        ${up.length ? `<div class="iv-list">${up.map(row).join("")}</div>` : `<p class="muted">No interviews coming up.</p>`}
        ${past.length ? `<h2 class="ivt-past">Past</h2><div class="iv-list">${past.map(row).join("")}</div>` : ""}
        <p class="muted ivt-note">Each interview gets its own plan; your answers count for all of them. Saved only in this browser and included in backups.</p>
      </section>
    </div>`;
}

function renderInterview() {
  const iv = db.interviews.find(x => x.id === view.id), back = view.back || { name: "home" };
  meta.innerHTML = `<button class="link" id="backLink" type="button">Back</button>`;
  if (!iv) { app.innerHTML = `<div class="page-head"><p class="lh-kicker">Interviews</p><h1>Interview not found</h1><p>It may have been deleted.</p></div>`; document.getElementById("backLink").onclick = () => go(back); return; }
  const d = ivDaysLeft(iv), ph = ivPhase(iv), r = ivReadiness(iv);
  const phaseIdx = IV_PHASES.findIndex(p => p[0] === ph);
  const topics = [...r.topics].sort((a, b) => b.w - a.w || IV_NEED_RANK[a.r.lvl] - IV_NEED_RANK[b.r.lvl]);
  const link = safeLink(iv.link);
  const guide = ph === "past" ? (iv.outcome ? "" : "How did it go? Note what they asked under Edit: it helps with the next one.")
    : ph === "day" ? "Interview day. At most a 10-minute warm-up: the formula recall below. You're ready."
    : IV_PHASES[phaseIdx][2];
  app.innerHTML = `
    <div class="page-head iv-head">
      <p class="lh-kicker">${esc(ivRole(iv.role)[1])} · ${esc(ivStage(iv.stage)[1])}</p>
      <h1>${esc(ivName(iv))}</h1>
      <p>${esc(ivDateText(iv))} · ${esc(ivFormat(iv.format))} · <b>${ivWhen(d)}</b></p>
    </div>
    ${d >= 0 ? `<section class="card iv-phase">
      <ol class="iv-steps">${IV_PHASES.map(([k, l], i) => `<li class="${i < phaseIdx || ph === "day" ? "done" : i === phaseIdx ? "now" : ""}"${i === phaseIdx ? ` aria-current="step"` : ""}><span>${l}</span><span class="muted">${k === "build" ? "more than 14 days" : k === "consolidate" ? "14 to 3 days" : "last 2 days"}</span></li>`).join("")}</ol>
      <p>${esc(guide)}</p>
    </section>` : guide ? `<section class="card iv-phase"><p>${esc(guide)}</p></section>` : ""}
    ${planCard(iv)}
    <section class="card">
      <div class="iv-ready-head"><h2>Your topics</h2>${r.pct != null ? `<p><b>${r.pct}%</b> ready <span class="muted">· key topics count double</span></p>` : ""}</div>
      ${topics.length ? `<div class="table-wrap"><table class="report-table iv-table">
        <thead><tr><th scope="col">Topic</th><th scope="col">Level</th><th scope="col"><span class="sr-only">Practise</span></th></tr></thead>
        <tbody>${topics.map(t => `<tr><th scope="row">${esc(catById(t.cat).name)}${t.w === 2 ? ` <span class="iv-key">Key</span>` : ""}</th>
          <td>${levelBadge(t.r.lvl)}<span class="calib-n">${levelDetail(t.r) || "No answers yet"}</span></td>
          <td><button class="link" type="button" data-new="${t.cat}">Practise</button></td></tr>`).join("")}</tbody>
      </table></div>` : `<p class="muted">No topics chosen yet. Use Edit to pick them.</p>`}
    </section>
    ${iv.outcome ? `<section class="card iv-sec"><h2>How it went</h2><p class="iv-text">${esc(iv.outcome)}</p></section>` : ""}
    ${iv.notes || link ? `<section class="card iv-sec"><h2>Job ad and notes</h2>${iv.notes ? `<p class="iv-text">${esc(iv.notes)}</p>` : ""}${link ? `<p><a class="link" href="${esc(link)}" target="_blank" rel="noopener noreferrer">Open saved link</a></p>` : ""}</section>` : ""}
    <div class="tile-actions"><button class="btn" type="button" id="ivEdit">Edit</button><button class="link danger-link" type="button" id="ivDelete">Delete interview</button></div>`;
  document.getElementById("backLink").onclick = () => go(back);
  document.getElementById("ivEdit").onclick = () => go({ name: "interviewEdit", id: iv.id, back: { ...view } });
  document.getElementById("ivDelete").onclick = () => confirmModal("Delete this interview?", `${ivName(iv)} on ${ivDateText(iv)} and its notes will be removed. Your answers and progress stay as they are.`, "Delete", () => {
    db.interviews = db.interviews.filter(x => x.id !== iv.id); persist(); go(back.name === "interview" ? { name: "home" } : back);
  });
  app.querySelectorAll("[data-new]").forEach(b => b.onclick = () => newRound(b.dataset.new));
  wirePlan(iv, view);
}

// Add or edit an interview. The form keeps its own draft (ivDraft), so a re-render (e.g. the theme switch) keeps
// what was typed. Picking a role or stage resets the topics to its defaults, unless you've changed them yourself.
let ivDraft = null;
function renderInterviewEdit() {
  const existing = view.id ? db.interviews.find(x => x.id === view.id) : null, back = view.back || { name: "home" };
  const draftFor = view.id || `new${view.date || ""}`; // a date picked on the calendar starts a fresh form with it
  if (!ivDraft || ivDraft.for !== draftFor) {
    const base = existing || { firm: "", role: "mna", stage: "technical", format: "video", date: view.date || "", time: "", minutes: 30, notes: "", link: "", outcome: "" };
    ivDraft = { for: draftFor, ...JSON.parse(JSON.stringify(base)), focus: { ...(existing ? existing.focus : ivDefaultFocus(base.role, base.stage)) }, edited: !!existing, note: "" };
  }
  const f = ivDraft, past = f.date && ivDaysLeft(f) < 0;
  const opts = (list, cur) => list.map(([v, l]) => `<option value="${v}"${v === cur ? " selected" : ""}>${esc(l)}</option>`).join("");
  const roleGroups = [...new Set(IV_ROLES.map(r => r[2]))].map(g => `<optgroup label="${esc(g)}">${opts(IV_ROLES.filter(r => r[2] === g), f.role)}</optgroup>`).join("");
  meta.innerHTML = `<button class="link" id="backLink" type="button">Cancel</button>`;
  app.innerHTML = `
    <div class="page-head"><p class="lh-kicker">Interviews</p><h1>${existing ? "Edit interview" : "Add an interview"}</h1><p>Saved only in this browser, like your progress, and included in backups.</p></div>
    <form class="card iv-form" id="ivForm" novalidate>
      <div class="iv-field"><label for="ivFirm">Firm</label><input class="typed-input iv-wide" id="ivFirm" maxlength="80" autocomplete="off" placeholder="Name of the bank or fund" value="${esc(f.firm)}"></div>
      <div class="iv-grid">
        <div class="iv-field"><label for="ivRole">Role</label><select class="drill-select" id="ivRole">${roleGroups}</select></div>
        <div class="iv-field"><label for="ivStage">Stage</label><select class="drill-select" id="ivStage">${opts(IV_STAGES, f.stage)}</select></div>
        <div class="iv-field"><label for="ivDate">Date</label><input class="typed-input" type="date" id="ivDate" value="${esc(f.date)}" required aria-describedby="ivDateErr"><span class="iv-err" id="ivDateErr" role="alert"></span></div>
        <div class="iv-field"><label for="ivTime">Time <span class="muted">(optional)</span></label><input class="typed-input" type="time" id="ivTime" value="${esc(f.time)}"></div>
        <div class="iv-field"><label for="ivFormat">Format</label><select class="drill-select" id="ivFormat">${opts(IV_FORMATS, f.format)}</select></div>
        <div class="iv-field"><label for="ivMinutes">Time per day</label><select class="drill-select" id="ivMinutes">${IV_MINUTES.map(m => `<option value="${m}"${m === +f.minutes ? " selected" : ""}>${m} minutes</option>`).join("")}</select></div>
      </div>
      <p class="style-note">Time per day: how long you want to prepare each day. The daily session is sized to fit it.</p>
      <div class="iv-field"><label for="ivNotes">Job ad or recruiter notes <span class="muted">(optional)</span></label>
        <textarea class="iv-textarea" id="ivNotes" rows="5" maxlength="5000" placeholder="Paste the job description, or what the recruiter said the interview covers.">${esc(f.notes)}</textarea>
        <div class="tile-actions"><button class="btn" type="button" id="ivSuggest">Suggest topics from this text</button><span class="muted" id="ivSuggestNote" aria-live="polite">${esc(f.note)}</span></div>
      </div>
      <div class="iv-field"><label for="ivLink">Link <span class="muted">(optional, for your reference: the site can't read it)</span></label><input class="typed-input iv-wide" type="url" id="ivLink" maxlength="500" placeholder="https://" value="${esc(f.link)}"></div>
      <fieldset class="iv-field iv-topics"><legend>Topics</legend>
        <p class="style-note">Tap a topic to switch between off, <b>Useful</b> and <b>Key</b> (counts double). Set from the role and stage until you change them. <button class="link" type="button" id="ivReset">Reset to the role's topics</button></p>
        ${GROUPS.map(g => `<p class="iv-group">${esc(g.name)}</p><div class="iv-chips">${CATEGORIES.filter(c => c.group === g.id).map(c => `<button type="button" class="iv-chip" data-iv-cat="${c.id}" data-w="${f.focus[c.id] || 0}" aria-pressed="${(f.focus[c.id] || 0) > 0}">${esc(c.name)}<span class="iv-chip-w"></span></button>`).join("")}</div>`).join("")}
      </fieldset>
      ${past || existing && existing.outcome ? `<div class="iv-field"><label for="ivOutcome">How it went</label><textarea class="iv-textarea" id="ivOutcome" rows="3" maxlength="3000" placeholder="What they asked, what went well, what to work on.">${esc(f.outcome)}</textarea></div>` : ""}
      <div class="tile-actions"><button class="btn primary" type="submit">${existing ? "Save changes" : "Create plan"}</button><button class="link" type="button" id="ivCancel">Cancel</button></div>
    </form>`;
  const $ = id => document.getElementById(id);
  const chipLabel = b => { const w = +b.dataset.w; b.querySelector(".iv-chip-w").textContent = w === 2 ? "Key" : w === 1 ? "Useful" : ""; b.setAttribute("aria-pressed", w > 0); };
  const paintChips = () => app.querySelectorAll("[data-iv-cat]").forEach(b => { b.dataset.w = f.focus[b.dataset.ivCat] || 0; chipLabel(b); });
  paintChips();
  const read = () => { Object.assign(f, { firm: $("ivFirm").value.trim(), role: $("ivRole").value, stage: $("ivStage").value, date: $("ivDate").value, time: $("ivTime").value, format: $("ivFormat").value, minutes: +$("ivMinutes").value, notes: $("ivNotes").value, link: $("ivLink").value.trim() }); if ($("ivOutcome")) f.outcome = $("ivOutcome").value; };
  app.querySelectorAll("input, textarea, select").forEach(el => el.addEventListener("input", read));
  const roleChanged = () => { read(); if (!f.edited) { f.focus = ivDefaultFocus(f.role, f.stage); paintChips(); } };
  $("ivRole").onchange = roleChanged; $("ivStage").onchange = roleChanged;
  $("ivReset").onclick = () => { read(); f.focus = ivDefaultFocus(f.role, f.stage); f.edited = false; paintChips(); };
  app.querySelectorAll("[data-iv-cat]").forEach(b => b.onclick = () => { const c = b.dataset.ivCat; f.focus[c] = ((f.focus[c] || 0) + 1) % 3; if (!f.focus[c]) delete f.focus[c]; f.edited = true; b.dataset.w = f.focus[c] || 0; chipLabel(b); });
  $("ivSuggest").onclick = () => {
    read();
    const found = Object.entries(ivSuggest(f.notes)).sort((a, b) => b[1] - a[1]);
    const added = found.filter(([c]) => !(f.focus[c] > 0)).map(([c, n]) => { f.focus[c] = n >= 2 ? 2 : 1; return c; });
    const raised = found.filter(([c, n]) => n >= 2 && f.focus[c] === 1 && !added.includes(c)).map(([c]) => { f.focus[c] = 2; return c; });
    if (added.length || raised.length) f.edited = true;
    f.note = !f.notes.trim() ? "Paste some text first." : !found.length ? "No topic words found. Pick the topics below yourself."
      : added.length || raised.length ? `Added ${[...added, ...raised].map(c => catById(c).name).join(", ")}. Check them below.` : "Every topic in your text is already on.";
    $("ivSuggestNote").textContent = f.note; paintChips();
  };
  const leave = () => { ivDraft = null; go(back); };
  $("backLink").onclick = leave; $("ivCancel").onclick = leave;
  $("ivDate").addEventListener("input", () => { $("ivDateErr").textContent = ""; });
  $("ivForm").onsubmit = e => {
    e.preventDefault(); read();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(f.date)) { $("ivDateErr").textContent = "Enter the interview date."; $("ivDate").focus(); return; }
    const rec = { firm: f.firm, role: f.role, stage: f.stage, format: f.format, date: f.date, time: f.time, minutes: f.minutes,
      focus: Object.fromEntries(Object.entries(f.focus).filter(([c, w]) => w > 0 && catById(c))), notes: f.notes.trim(), link: f.link, outcome: (f.outcome || "").trim(), updatedAt: Date.now() };
    let id = view.id;
    if (existing) Object.assign(existing, rec);
    else { id = "iv-" + Date.now().toString(36); db.interviews.push({ id, createdAt: Date.now(), ...rec }); }
    persist(); ivDraft = null;
    go({ name: "interview", id, back: existing ? back.back || { name: "home" } : back }, "replace"); // Back skips the form
  };
}

// Interview buttons wherever they appear (home card, list).
function wireIv(from) {
  app.querySelectorAll("[data-iv-new]").forEach(b => b.onclick = () => go({ name: "interviewEdit", back: { ...from } }));
  app.querySelectorAll("[data-iv-today]").forEach(b => b.onclick = () => startPlanNext(ivById(b.dataset.ivToday), from));
  app.querySelectorAll("[data-iv-list]").forEach(b => b.onclick = () => { // the Interviews tab
    homeTab = "interviews";
    if (view.name === "home") { renderHome(); scrollTo(0, 0); document.querySelector(`[data-home-tab="interviews"]`)?.focus({ preventScroll: true }); } else go({ name: "home" });
  });
  app.querySelectorAll("[data-iv-open]").forEach(b => b.onclick = () => go({ name: "interview", id: b.dataset.ivOpen, back: { ...from } }));
}

/* Today's session for an interview, sized to its time per day. Up to three parts:
   - Questions (about 1.5 minutes each in Learning mode, 1 minute timed): reviews first, then new questions from the
     interview's topics, key and weak topics most often. Reviews are the ones due, plus seen ones from its topics that
     would otherwise only come back after the interview (not reviewed for half the days left, at most 7 days).
   - Formula cards (about 30 seconds each) from its topics: due and new ones; in the last days, all of them.
   - While building, one lesson to read: the weakest key topic whose lesson still has unread sections (10 minutes).
   - Out loud (3 minutes each): one question answered aloud (two in the final days), from its topics and fit questions,
     due ones first. It counts as done once that many out-loud answers from its pool were checked today.
   - A paper LBO (15 minutes): for a paper LBO round in every phase but the day itself, and for buyout and sponsor
     coverage roles once past building, if there are at least 30 minutes a day. Any paper LBO finished today counts.
     Under 45 minutes a day, days with a paper LBO have no reading and the other way round.
   Build: Learning mode, half the questions reviews. Consolidate: timed, mostly reviews. Final: timed, reviews only.
   Interview day: formulas only. Nothing here changes the shared schedule; answering updates it as usual.
   Parts done today are kept on the interview (today: { day, done }), so the plan can tick them off. With four parts the
   home card's button goes through them in this order: questions, formulas, out loud, paper LBO, reading. */
const PLAN_CFG = {
  build: { perQ: 1.5, review: 0.5, f: 5, read: true, learning: true },
  consolidate: { perQ: 1, review: 0.7, f: 6 },
  final: { perQ: 1, review: 1, f: 12, all: true, maxQ: 15 },
  day: { perQ: 1, review: 1, f: 8, all: true, maxQ: 0 }
};
const PLAN_MAX_Q = 40, READ_MIN = 10;
const todayKey = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const ivDone = iv => iv.today && iv.today.day === todayKey() ? iv.today.done : {};
function ivMarkDone(iv, part) {
  if (!iv) return;
  if (!iv.today || iv.today.day !== todayKey()) iv.today = { day: todayKey(), done: {} };
  iv.today.done[part] = true;
  persist();
}
const ivById = id => db.interviews.find(x => x.id === id);
const ivCats = iv => Object.keys(iv.focus || {}).filter(c => iv.focus[c] > 0 && catById(c));

// Reviews for this interview, due ones first (most overdue first), then ones pulled forward (least recently seen first).
function ivReviewList(iv, now = Date.now()) {
  const ivAt = startOfDay(ivDate(iv).getTime()), gap = Math.max(1, Math.min(7, Math.floor(Math.max(0, ivDaysLeft(iv, now)) / 2))) * 864e5;
  const when = s => !s ? null : s.dueAt <= now ? s.dueAt : s.dueAt > ivAt && now - (s.dueAt - s.intervalDays * 864e5) >= gap ? 1e15 + s.dueAt - s.intervalDays * 864e5 : null;
  const out = [];
  for (const cat of ivCats(iv)) {
    for (const q of reviewPool(cat)) { const t = when(db.schedule[q.id]); if (t != null) out.push({ t, cat, q }); }
    for (const fn of gens(cat)) { const t = fn.key ? when(db.schedule["gen:" + fn.key]) : null; if (t != null) out.push({ t, cat, fn }); }
  }
  return out.sort((a, b) => a.t - b.t);
}
// The lesson to read while building: key topics before useful ones, weakest first, with unread sections left.
function ivLessonToRead(iv, ready = levelsByCat()) {
  const cats = ivCats(iv).sort((a, b) => iv.focus[b] - iv.focus[a] || IV_NEED_RANK[ready[a].lvl] - IV_NEED_RANK[ready[b].lvl]);
  for (const cat of cats) {
    const l = Lessons.all[cat], titles = secTitles(l);
    if (!l || l.status === "stub" || !titles.length) continue;
    const read = titles.filter(t => isRead(cat, t)).length;
    if (read < titles.length) return { cat, read, total: titles.length };
  }
  return null;
}
function ivPlan(iv) {
  const ph = ivPhase(iv);
  if (ph === "past") return null;
  const cfg = PLAN_CFG[ph], done = { ...ivDone(iv) };
  let read = cfg.read ? ivLessonToRead(iv) : null;
  const nF = Math.min(cfg.f, drillQueue("iv:" + iv.id, new Set(), !!cfg.all).length);
  const reviews = ivReviewList(iv);
  let paperLbo = ph !== "day" && (iv.stage === "paperlbo" || (["buyout", "sponsor"].includes(iv.role) && ph !== "build" && (iv.minutes || 30) >= 30));
  // Under 45 minutes a day, a paper LBO and a lesson to read would leave almost no time for questions: one each day, in turn.
  if (paperLbo && read && (iv.minutes || 30) < 45) { if (Math.round(startOfDay(Date.now()) / 864e5) % 2) read = null; else paperLbo = false; }
  if (paperLbo && paperToday()) done.paper = true;
  const pool = olIvPool(iv), nV = Math.min(ph === "final" ? 2 : 1, pool.length), today = todayKey();
  const olIds = olQueue(pool, iv.stage === "fit").slice(0, nV).map(x => x.id);
  if (nV && db.outLoudLog.filter(e => todayKey(e.at) === today && pool.some(x => x.id === e.pid)).length >= nV) done.vocal = true;
  const spare = Math.max(0, (iv.minutes || 30) - nF * 0.5 - (read ? READ_MIN : 0) - (paperLbo ? PAPER_MIN : 0) - nV * OL_MIN);
  let nQ = Math.min(PLAN_MAX_Q, cfg.maxQ ?? PLAN_MAX_Q, Math.floor(spare / cfg.perQ));
  if (cfg.review === 1) nQ = Math.min(nQ, reviews.length); // final days: nothing new
  const nReview = Math.min(reviews.length, Math.round(nQ * cfg.review), nQ);
  return { ph, nQ, nReview, nNew: nQ - nReview, nF, read, paper: paperLbo, nV, vocal: olIds, all: !!cfg.all, learning: !!cfg.learning, done,
    minutes: Math.round(nQ * cfg.perQ + nF * 0.5 + (read ? READ_MIN : 0) + (paperLbo ? PAPER_MIN : 0) + nV * OL_MIN) };
}

// Build and start the questions part. New questions: each slot goes to a topic picked at random, weighted by
// key (2) or useful (1) times how much it needs work (Building or too few answers 3, Solid 2, Strong 1),
// never asking a topic for more distinct questions than it has.
function startPlan(ivId) {
  const iv = ivById(ivId), p = iv && ivPlan(iv);
  if (!p || !p.nQ) return confirmModal("No questions today", "There's nothing to review for this interview right now, and its last days are for review only. Do the formula recall instead.", "OK", () => {}, null);
  const used = new Set(), count = {};
  used.walkLeft = Math.floor(p.nQ / WALK_EVERY); used.caseLeft = Math.floor(p.nQ / CASE_EVERY);
  const items = [];
  for (const r of ivReviewList(iv).slice(0, p.nReview)) {
    count[r.cat] = (count[r.cat] || 0) + 1;
    if (r.q) { used.add(r.q.id); if (r.q.type === "walk") used.walkLeft--; items.push(materialize(r.q, r.cat)); }
    else { used.add(r.fn); const t = typedTwin(r.cat, r.fn); if (t) used.add(t); items.push(dueGenItem(r.fn, r.cat)); }
  }
  const ready = levelsByCat(), need = [3, 3, 3, 2, 1];
  for (let k = 0; k < p.nNew; k++) {
    const open = ivCats(iv).filter(c => (count[c] || 0) < capacity(c)).map(c => [c, iv.focus[c] * need[ready[c].lvl]]);
    if (!open.length) break;
    let r = Math.random() * open.reduce((s, [, w]) => s + w, 0), cat = open[open.length - 1][0];
    for (const [c, w] of open) if ((r -= w) < 0) { cat = c; break; }
    count[cat] = (count[cat] || 0) + 1;
    items.push(draw(cat, used));
  }
  const phase = (IV_PHASES.find(x => x[0] === p.ph) || [, "Interview day"])[1];
  beginAttempt(PLAN, shuffle(items), `${ivName(iv)} · ${phase} · ${p.nReview} review${p.nReview === 1 ? "" : "s"}, ${items.length - p.nReview} new` + (p.learning ? " · Learning mode" : ""), p.learning, calcPref("practice", p.learning));
  db.attempts[PLAN].ivId = iv.id;
  persist();
}
// Open the formula part: a recall drill on the interview's topics, as many cards as the plan says.
const startPlanFormulas = (iv, p, from) => go({ name: "drill", cat: "iv:" + iv.id, anyway: p.all, max: p.nF, back: { ...from } });
// The next part not done yet (questions, then formulas, then reading), for the home card's one button.
function startPlanNext(iv, from) {
  const p = ivPlan(iv), at = db.attempts[PLAN];
  if (!p) return;
  if (at && at.ivId === iv.id) return go({ name: "quiz", mode: PLAN });
  if (p.nQ && !p.done.questions) return startPlan(iv.id);
  if (p.nF && !p.done.formulas) return startPlanFormulas(iv, p, from);
  if (p.nV && !p.done.vocal) return startPlanVocal(iv, p, from);
  if (p.paper && !p.done.paper) return go({ name: "paper", ivId: iv.id, back: { ...from } });
  if (p.read && !p.done.read) { ivMarkDone(iv, "read"); return go({ name: "lesson", cat: p.read.cat, back: { ...from } }); }
  go({ name: "interview", id: iv.id, back: { ...from } });
}
const planLeft = p => p ? [p.nQ && !p.done.questions, p.nF && !p.done.formulas, p.nV && !p.done.vocal, p.paper && !p.done.paper, p.read && !p.done.read].filter(Boolean).length : 0;
const startPlanVocal = (iv, p, from) => go({ name: "vocal", pid: p.vocal[0], queue: p.vocal, ivId: iv.id, back: { ...from } });

// The "Today's session" card on an interview's page.
function planCard(iv) {
  const p = ivPlan(iv);
  if (!p) return "";
  const at = db.attempts[PLAN], mine = at && at.ivId === iv.id, other = at && !mine ? ivById(at.ivId) : null;
  const tick = d => `<span class="iv-check${d ? " on" : ""}" aria-hidden="true">${d ? "✓" : ""}</span>`;
  const task = (done, title, sub, action) => `<li class="${done ? "done" : ""}">${tick(done)}<div><b>${title}</b><span class="muted">${sub}</span></div><div class="iv-task-act">${done ? `<span class="muted">Done</span>` : action}</div></li>`;
  const rows = [];
  if (p.nQ || mine) {
    const qDone = !!p.done.questions && !mine;
    const sub = `${p.nReview} review${p.nReview === 1 ? "" : "s"}${p.nNew ? `, ${p.nNew} new from your weakest topics` : ""} · ${p.learning ? "Learning mode" : "timed"}`;
    const action = mine ? `<button class="btn primary" type="button" data-resume="${PLAN}">Resume · ${at.answers.filter(a => !isBlank(a)).length}/${at.items.length}</button><button class="link" type="button" data-plan-discard>Discard</button>`
      : other ? `<span class="muted">Finish or discard your session for ${esc(ivName(other))} first.</span>`
      : `<button class="btn primary" type="button" data-plan-q>Start</button>`;
    const nQ = mine ? at.items.length : p.nQ;
    rows.push(task(qDone, `${nQ} question${nQ === 1 ? "" : "s"}`, sub, action));
  }
  if (p.nF) rows.push(task(!!p.done.formulas, `${p.nF} formula${p.nF === 1 ? "" : "s"}`, p.all ? "Recall every formula from your topics" : "Formula recall from your topics", `<button class="btn" type="button" data-plan-f>Start</button>`));
  if (p.nV) rows.push(task(!!p.done.vocal, p.nV === 1 ? "1 answer out loud" : `${p.nV} answers out loud`, p.done.vocal ? "Answered and checked today" : `${p.nV > 1 ? "Starting with " : ""}“${esc(olById(p.vocal[0]).q)}” · about ${p.nV * OL_MIN} minutes`, `<button class="btn" type="button" data-plan-vocal>Start</button>`));
  if (p.paper) rows.push(task(!!p.done.paper, "Paper LBO", `One timed case on paper, no calculator · about ${PAPER_MIN} minutes`, `<button class="btn" type="button" data-plan-paper>Start</button>`));
  if (p.read) rows.push(task(!!p.done.read, `Read: ${esc(catById(p.read.cat).name)}`, `${p.read.read} of ${p.read.total} sections read · about ${READ_MIN} minutes`, `<button class="btn" type="button" data-plan-read>Open</button>`));
  const allDone = rows.length && !planLeft(p) && !mine;
  return `<section class="card iv-today">
      <div class="iv-ready-head"><h2>Today's session</h2>${rows.length ? `<p class="muted">about ${p.minutes} minutes</p>` : ""}</div>
      ${rows.length ? `<ul class="iv-tasks">${rows.join("")}</ul>` : `<p class="muted">Nothing to do today: no reviews are due and every formula is recalled. Rest, or practise a topic below.</p>`}
      ${allDone ? `<p class="iv-alldone">Today's session is done. The next one is ready tomorrow.</p>` : ""}
    </section>`;
}
function wirePlan(iv, from) {
  const p = ivPlan(iv);
  app.querySelectorAll("[data-plan-q]").forEach(b => b.onclick = () => startPlan(iv.id));
  app.querySelectorAll("[data-plan-f]").forEach(b => b.onclick = () => startPlanFormulas(iv, p, from));
  app.querySelectorAll("[data-plan-vocal]").forEach(b => b.onclick = () => startPlanVocal(iv, p, from));
  app.querySelectorAll("[data-plan-paper]").forEach(b => b.onclick = () => go({ name: "paper", ivId: iv.id, back: { ...from } }));
  app.querySelectorAll("[data-plan-read]").forEach(b => b.onclick = () => { ivMarkDone(iv, "read"); go({ name: "lesson", cat: p.read.cat, back: { ...from } }); });
  app.querySelectorAll("[data-plan-discard]").forEach(b => b.onclick = () => confirmModal("Discard today's session?", "Your session in progress will be deleted. You can start a new one.", "Discard", () => { delete db.attempts[PLAN]; persist(); render(); }));
  app.querySelectorAll("[data-resume]").forEach(b => b.onclick = () => go({ name: "quiz", mode: b.dataset.resume }));
}

/* Glossary page: every term A–Z, searchable, each linked to its lesson. */
function renderGlossary() {
  const back = view.back || { name: "home" };
  const entries = [...GL].sort((a, b) => a.term.localeCompare(b.term, "en", { sensitivity: "base" }));
  meta.innerHTML = `<button class="link" id="backLink" type="button">Back</button>`;
  app.innerHTML = `
    <div class="page-head">
      <p class="lh-kicker">Reference</p>
      <h1>Glossary</h1>
      <p>${GL.length} acronyms and short terms used in the lessons and questions. In lessons and answer explanations, terms with a dotted underline show their definition when you point at or tap them.</p>
    </div>
    <div class="gl-search">
      <label class="style-label" for="glSearch">Search</label>
      <input id="glSearch" class="typed-input" type="search" placeholder="e.g. RevPAR or margin" autocomplete="off" spellcheck="false">
      <span class="muted" id="glCount" aria-live="polite"></span>
    </div>
    <div class="gl-list" id="glList"></div>`;
  const input = document.getElementById("glSearch"), list = document.getElementById("glList"), count = document.getElementById("glCount");
  const draw = () => {
    const q = input.value.trim().toLowerCase();
    const hits = entries.filter(g => !q || `${g.term} ${g.full} ${g.def}`.toLowerCase().includes(q));
    count.textContent = q ? `${hits.length} term${hits.length === 1 ? "" : "s"} found` : ""; // the total is in the header
    let letter = "";
    list.innerHTML = hits.length ? hits.map(g => {
      const L = g.term[0].toUpperCase(), head = L !== letter ? `<h2 class="gl-letter">${esc(L)}</h2>` : "";
      letter = L;
      return `${head}<div class="gl-entry"><p class="gl-name"><b>${esc(g.term)}</b> <span>${esc(g.full)}</span></p>
        <p class="gl-def">${esc(g.def)} <button class="link" type="button" data-gl-lesson="${esc(g.cat)}">${esc(catById(g.cat).name)} lesson</button></p></div>`;
    }).join("") : `<p class="muted">No term matches “${esc(input.value.trim())}”.</p>`;
    list.querySelectorAll("[data-gl-lesson]").forEach(b => b.onclick = () => go({ name: "lesson", cat: b.dataset.glLesson, back: { name: "glossary", back } }));
  };
  input.oninput = draw;
  if (view.q) input.value = view.q; // opened from a search result: show that term
  draw();
  document.getElementById("backLink").onclick = () => go(back);
}

/* Site search: lessons (summaries, sections, worked examples), formulas and the glossary. Questions are left out,
   so a search can't give an answer away. A document also matches the full names of the acronyms it uses, so
   "free cash flow" finds FCFF and "weighted average cost of capital" finds WACC. Built once, on first use. */
const fold = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
const plainF = s => String(s).replace(/\{\{(.+?)\s\/\/\s(.+?)\}\}/g, "($1) ÷ ($2)").replace(/\^\(([^()]+)\)/g, "^$1");
let searchDocs = null;
function buildSearch() {
  const docs = [];
  const termRe = GL.length ? new RegExp(`(?<![A-Za-z0-9&-])(${GL.map(g => g.term).sort((a, b) => b.length - a.length).map(reEsc).join("|")})s?(?![A-Za-z0-9])`, "g") : null;
  const expand = t => termRe ? [...new Set([...t.matchAll(termRe)].map(m => m[1]))].map(k => GL_RAW.get(k).full).join(" ") : "";
  const add = (type, title, sub, text, to) => docs.push({ type, title, sub, text, to,
    key: fold(`${title} ${sub} ${text} ${expand(`${title} ${text}`)}`), vkey: fold(`${title} ${sub} ${text}`), tkey: fold(title), skey: fold(sub) });
  for (const c of CATEGORIES) {
    const l = Lessons.all[c.id];
    if (!l) continue;
    const accordion = secTitles(l).length > 0;
    const at = n => ({ name: "lesson", cat: c.id, ...(accordion && n >= 0 ? { openSec: n } : {}) });
    if (Array.isArray(l.summary) && l.summary.length) add("lesson", c.name, "In 30 seconds", l.summary.join(" "), at(-1));
    let sec = "", n = -1, buf = [];
    const flush = () => { if (buf.length) add("lesson", c.name, sec || "Method", buf.join(" "), at(n)); buf = []; };
    for (const b of l.method || []) {
      if (b && b.section) { flush(); sec = b.section.replace(/^\d+\.\s*/, ""); n++; }
      else if (b && b.text) {
        buf.push((b.title ? b.title + ": " : "") + [plainF(b.text), b.note && plainF(b.note)].filter(Boolean).join(" "));
        if (b.kind === "formula") add("formula", b.title || sec || c.name, c.name, plainF(b.text), at(n));
      }
    }
    flush();
    const ex = l.example;
    if (ex && ex.question) add("lesson", c.name, "Worked example", plainF([ex.question, ...(ex.working || []), ex.answer].filter(Boolean).join(" ")), { name: "lesson", cat: c.id });
  }
  for (const g of GL) add("glossary", g.term, g.full, g.def, { name: "glossary", q: g.term });
  return docs;
}
// Every word typed must start a word somewhere in the document (so "val" finds "valuation" but "ev" doesn't find
// "every"); matches in the title count most, then the exact phrase, then words seen in the text itself.
function searchSite(q) {
  searchDocs ||= buildSearch();
  const words = fold(q).split(/[^a-z0-9&%$.\/-]+/).filter(Boolean);
  if (!words.length) return [];
  const res = words.map(w => new RegExp(`(?:^|[^a-z0-9])${reEsc(w)}`));
  const exact = fold(q.trim());
  return searchDocs.map(d => {
    if (!res.every(r => r.test(d.key))) return null;
    const score = res.filter(r => r.test(d.tkey)).length * 3 + res.filter(r => r.test(d.skey)).length * 2 + res.filter(r => r.test(d.vkey)).length
      + (words.length > 1 && d.vkey.includes(exact) ? 4 : 0) + (d.type === "glossary" && d.tkey === exact ? 20 : 0);
    return { d, score };
  }).filter(Boolean).sort((a, b) => b.score - a.score).map(h => h.d);
}
// A short extract around the first match, with the matching words in bold.
function searchSnippet(text, q) {
  const words = fold(q).split(/[^a-z0-9&%$.\/-]+/).filter(Boolean);
  const f = fold(text);
  let i = -1;
  for (const w of words) { const m = new RegExp(`(?:^|[^a-z0-9])${reEsc(w)}`).exec(f); if (m) { i = m.index; break; } }
  let a = Math.max(0, i - 60), b = Math.min(text.length, Math.max(i, 0) + 140);
  if (a > 0) a = text.indexOf(" ", a) + 1;
  if (b < text.length) b = text.lastIndexOf(" ", b);
  let h = esc(text.slice(a, b));
  for (const w of words.sort((x, y) => y.length - x.length)) h = h.replace(new RegExp(`(^|[^A-Za-z0-9>])(${reEsc(esc(w))}[A-Za-z0-9]*)`, "gi"), "$1<b>$2</b>");
  return (a > 0 ? "… " : "") + h + (b < text.length ? " …" : "");
}
/* Search: a pop-up in the middle of the screen, over whatever page you're on, opened from Search at the top or "/"
   (hidden during timed rounds). Finds lessons, formulas and the glossary, never practice questions. Clicking a result
   goes there; clicking outside, Esc or ✕ closes it and leaves the page as it was. ↑/↓ move through the results and
   Enter opens one (in the box, Enter opens the first). The last search stays in the box for this visit only. */
let searchOpen = false, srQuery = "", srFocus = null, srHits = [];
const SR_EXAMPLES = ["WACC", "Free cash flow", "Accretion", "Net debt"];
const searchRoot = document.createElement("div");
searchRoot.id = "searchRoot";
document.body.appendChild(searchRoot);
function openSearch() {
  if (searchOpen) return document.getElementById("siteSearch")?.focus();
  if (view.name === "quiz" || (view.name === "sprint" && !view.overview && !view.result)) return;
  if (settingsOpen) closeSettings("handover");
  if (fxOpen) closeLessonFormulas(false, "handover");
  glHide();
  searchOpen = true; srFocus = document.activeElement;
  panelOpened(); // Back closes it
  searchRoot.innerHTML = `
    <div class="sr-scrim" id="srScrim"></div>
    <div class="sr-pop" role="dialog" aria-modal="true" aria-label="Search lessons, formulas and the glossary">
      <div class="sr-head">
        <svg class="sr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>
        <input id="siteSearch" class="sr-input" type="search" placeholder="Search lessons, formulas, glossary" aria-label="Search lessons, formulas and the glossary" autocomplete="off" spellcheck="false" enterkeyhint="go">
        <button class="set-close" id="srClose" type="button" aria-label="Close search" title="Close (Esc)"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      </div>
      <p class="sr-count" id="srCount" aria-live="polite"></p>
      <div class="sr-body" id="srList"></div>
    </div>`;
  document.body.classList.add("set-locked"); // the page behind doesn't scroll (shared with the settings panel)
  if (searchBtn) searchBtn.setAttribute("aria-expanded", "true");
  document.getElementById("srScrim").onclick = () => closeSearch();
  document.getElementById("srClose").onclick = () => closeSearch();
  const input = document.getElementById("siteSearch");
  input.value = srQuery;
  input.oninput = drawSearch;
  drawSearch();
  requestAnimationFrame(() => searchRoot.classList.add("open")); // fade in
  input.focus();
  input.select(); // a last search is selected, so typing replaces it
}
function closeSearch(restoreFocus = true, how = "user") {
  if (!searchOpen) return;
  searchOpen = false; srHits = [];
  panelClosed(how);
  searchRoot.classList.remove("open");
  searchRoot.innerHTML = "";
  document.body.classList.remove("set-locked");
  if (searchBtn) searchBtn.setAttribute("aria-expanded", "false");
  if (restoreFocus) {
    if (srFocus && srFocus !== document.body && srFocus.isConnected) srFocus.focus();
    else if (searchBtn && !searchBtn.hidden) searchBtn.focus();
  }
  srFocus = null;
}
// Goes to a result; Back on that page returns to the page you searched from.
function openHit(d) { const back = { ...view }; closeSearch(false, "nav"); go({ ...d.to, back }); }
function drawSearch() {
  const input = document.getElementById("siteSearch"), list = document.getElementById("srList"), count = document.getElementById("srCount");
  if (!input) return;
  srQuery = input.value;
  const q = srQuery.trim();
  const hits = srHits = q ? searchSite(q) : [];
  count.textContent = q ? `${hits.length} result${hits.length === 1 ? "" : "s"}` : "";
  list.scrollTop = 0;
  if (!q) {
    list.innerHTML = `<div class="sr-start">
        <p class="muted">Lessons, formulas and the glossary. Practice questions aren't searched, so nothing gives an answer away.</p>
        <div class="sr-try"><span class="muted">Try</span>${SR_EXAMPLES.map(w => `<button type="button" class="fs-chip sr-chip" data-try="${esc(w)}">${esc(w)}</button>`).join("")}</div>
      </div>`;
    list.querySelectorAll("[data-try]").forEach(b => b.onclick = () => { input.value = b.dataset.try; drawSearch(); input.focus(); });
    return;
  }
  if (!hits.length) { list.innerHTML = `<p class="muted sr-none">Nothing matches “${esc(q)}”. Try fewer words, or the full name of an acronym.</p>`; return; }
  const MAX = 25;
  list.innerHTML = [["lesson", "Lessons"], ["formula", "Formulas"], ["glossary", "Glossary"]].map(([type, name]) => {
    const g = hits.filter(d => d.type === type);
    if (!g.length) return "";
    return `<section class="sr-group"><h2 class="gl-letter">${name} <span class="muted">${g.length}</span></h2>
      ${g.slice(0, MAX).map(d => `<button type="button" class="sr-hit" data-i="${hits.indexOf(d)}">
        <span class="sr-title">${esc(d.title)}<span class="muted"> · ${esc(d.sub)}</span></span>
        <span class="sr-snip">${searchSnippet(d.text, q)}</span></button>`).join("")}
      ${g.length > MAX ? `<p class="muted sr-more">${g.length - MAX} more: add a word to narrow the search.</p>` : ""}
    </section>`;
  }).join("");
  list.querySelectorAll("[data-i]").forEach(b => b.onclick = () => openHit(srHits[+b.dataset.i]));
}
// Keys inside the pop-up: ↑/↓ between the box and the results, Enter in the box opens the first result, Tab stays inside.
document.addEventListener("keydown", e => {
  if (!searchOpen || modalRoot.innerHTML) return;
  const input = document.getElementById("siteSearch");
  if (!input) return;
  const items = [...searchRoot.querySelectorAll(".sr-hit, .sr-chip")];
  const at = document.activeElement;
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    const i = items.indexOf(at);
    if (at !== input && i < 0) return;
    e.preventDefault();
    const n = at === input ? (e.key === "ArrowDown" ? 0 : -1) : i + (e.key === "ArrowDown" ? 1 : -1);
    if (n < 0) input.focus();
    else if (n < items.length) items[n].focus();
  } else if (e.key === "Enter" && at === input && srHits.length) {
    e.preventDefault();
    openHit(srHits[0]);
  } else if (e.key === "Tab") {
    const f = [input, document.getElementById("srClose"), ...items].filter(el => el && el.offsetParent !== null);
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && at === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && at === last) { e.preventDefault(); first.focus(); }
  }
});

/* Lessons: one page per category (content in site/lessons/<category>.js) */
const LESSON_STATUS = { stub: "Not written yet", draft: "Draft", reviewed: "Reviewed" };
// Only an unwritten lesson shows its status; draft and reviewed lessons show no tag (the status stays in the data).
const lessonStatusPill = l => l.status === "stub" ? `<span class="pill lesson-status stub">${esc(LESSON_STATUS.stub)}</span>` : "";
// A small icon for the buttons in a page header (lessons, the formula sheet).
const lhIcon = d => `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
function renderLesson() {
  const c = catById(view.cat), l = Lessons.all[view.cat] || { status: "stub" }, back = view.back || { name: "home" };
  const missing = `<p class="muted">This lesson hasn't been written yet.</p>`;
  // A lesson cites one source { text, url? } or a list of them; links are shown only for plain web addresses.
  const srcs = (Array.isArray(l.source) ? l.source : l.source ? [l.source] : []).filter(x => x && x.text);
  const srcHtml = x => /^https?:\/\//i.test(x.url || "") ? `<a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.text)}</a>` : esc(x.text);
  const ex = l.example;
  // "widget" is the lesson's main "Try it"; an optional "widgets" list adds more below it.
  const tries = [l.widget, ...(Array.isArray(l.widgets) ? l.widgets : [])].filter(w => w && Widgets.registry[w.type]);
  meta.innerHTML = `<button class="link" id="backLink" type="button">Back</button>`;
  // Warm-up: a full card until the lesson is started (a section ticked as read, or for a lesson without sections, any
  // answer in its category), then a one-line link.
  const warmIds = l.method && l.method.length ? warmupPicks(view.cat, l) : [];
  const started = Object.keys(db.lessonRead[view.cat] || {}).length > 0 || (!secTitles(l).length && db.log.some(e => e.cat === view.cat));
  glOnce = new Set(); // mark each glossary term once on this page
  // Header: the group (in its colour), the title, what the lesson covers, sections read so far, then the lesson's tools.
  const g = groupById(c.group), nFx = lessonFormulas(view.cat).reduce((t, b) => t + b.items.length, 0);
  app.innerHTML = `
    <header class="lesson-head grp-${g.family}">
      <p class="lh-kicker">${esc(g.name)}${lessonStatusPill(l)}</p>
      <h1>${esc(c.name)}</h1>
      <p class="lh-desc">${esc(c.desc)}</p>
      ${secTitles(l).length ? `<div class="lh-prog" id="lhProg"></div>` : ""}
      <div class="lh-tools">
        ${nFx ? `<button class="btn" type="button" data-lesson-fx aria-haspopup="dialog">${lhIcon(WAY_ICONS.formula)}Formulas (${nFx})</button>` : ""}
        <button class="btn" type="button" data-glossary>${lhIcon(`<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5"/><path d="M8.5 7.5h7M8.5 11h5"/>`)}Glossary</button>
        ${hasQuestions(view.cat) ? `<button class="btn" type="button" data-lesson-practise>${lhIcon(WAY_ICONS.test)}Practise</button>` : ""}
      </div>
    </header>
    <section class="card lesson">
      ${warmIds.length ? `<div id="warmup"></div>` : ""}
      ${Array.isArray(l.summary) && l.summary.length ? `<div class="lesson-summary">
        <span class="mb-label">${mbIcon("summary")}In 30 seconds</span>
        <ul>${l.summary.map(s => `<li>${rich(s)}</li>`).join("")}</ul>
      </div>` : ""}
      <h2>Method</h2>
      ${l.method && l.method.length ? methodHtml(l.method, view.cat) : missing}
      <h2>Worked example</h2>
      ${ex ? `<p class="prompt">${rich(ex.question)}</p>
        <div class="stepper" id="stepper">
          <p class="typed-hint">Try each step yourself before you reveal it.</p>
          ${ex.working && ex.working.length ? `<ol class="lesson-steps" aria-live="polite">${ex.working.map(w => `<li hidden>${rich(w)}</li>`).join("")}</ol>` : ""}
          <p class="lesson-answer" hidden><b>Answer:</b> ${rich(ex.answer)}</p>
          <div class="stepper-actions">
            <button class="btn" type="button" data-step-next></button>
            <button class="link" type="button" data-step-all>Show everything</button>
            <button class="link" type="button" data-step-reset hidden>Start again</button>
          </div>
        </div>` : missing}
      ${tries.length ? `<h2>Try it</h2>${tries.map((_, i) => `<div class="lesson-widget" id="lessonWidget${i}"></div>`).join("")}` : ""}
      <h2>${srcs.length > 1 ? "Sources" : "Source"}</h2>
      ${srcs.length ? srcs.map(x => `<p class="lesson-source">${srcHtml(x)}</p>`).join("") : missing}
    </section>
    <div class="result-actions">
      ${hasQuestions(view.cat) ? `<button class="btn primary lg" id="practiseBtn" type="button">Practise this topic</button>` : ""}
      <button class="btn lg" id="backBtn" type="button">Back</button>
    </div>`;
  glOnce = null;
  document.getElementById("backLink").onclick = document.getElementById("backBtn").onclick = () => go(back);
  const pb = document.getElementById("practiseBtn");
  if (pb) pb.onclick = () => newRound(view.cat);
  app.querySelectorAll("[data-lesson-practise]").forEach(b => b.onclick = () => newRound(view.cat));
  // Sections read, kept current as sections are opened (opening one marks it read).
  const prog = document.getElementById("lhProg");
  const drawProg = () => {
    const st = secTitles(l), r = st.filter(t => isRead(view.cat, t)).length;
    prog.innerHTML = `<span><b>${r}</b> of ${st.length} sections read</span><span class="bar"><i style="width:${Math.round(r / st.length * 100)}%"></i></span>`;
  };
  if (prog) { drawProg(); app.querySelectorAll("details.mb-sec").forEach(d => d.addEventListener("toggle", () => d.open && setTimeout(drawProg))); } // after markRead has run
  app.querySelectorAll("[data-glossary]").forEach(b => b.onclick = () => go({ name: "glossary", back: { ...view } }));
  app.querySelectorAll("[data-lesson-fx]").forEach(b => b.onclick = () => openLessonFormulas(view.cat));
  tries.forEach((w, i) => Widgets.mount(document.getElementById("lessonWidget" + i), w.type, w.values || {}));
  app.querySelectorAll("[data-check]").forEach(el => mountCheck(el, view.cat));
  const warmEl = document.getElementById("warmup");
  if (warmEl) mountWarmup(warmEl, view.cat, warmIds, started);
  wireStepper(document.getElementById("stepper"));
  wireSections(view.cat);
  // Arriving from "Read this in the lesson" for a question that is this lesson's quick check: open its section and show it.
  if (view.openSec != null) {
    const d = app.querySelectorAll("details.mb-sec")[view.openSec];
    delete view.openSec;
    if (d) { d.open = true; d.dispatchEvent(new Event("toggle")); d.scrollIntoView({ block: "start" }); d.querySelector("summary")?.focus({ preventScroll: true }); }
  }
}

/* A lesson's formulas in a side panel (the same panel as Settings), opened from "Formulas (n)" under the lesson title.
   Laid out like the formula sheet and grouped by the section each formula sits in; "Go to section" closes the panel
   and opens that section. Clicking outside, Esc or ✕ closes it and leaves the lesson as it was. Only on lesson pages,
   never during a test. Nothing is saved. */
let fxOpen = false, fxFocus = null;
const fxRoot = document.createElement("div");
fxRoot.id = "fxRoot";
document.body.appendChild(fxRoot);
// The lesson's formula blocks as [{ sec (section number from 0, or -1 before the first), title, items: [block] }].
function lessonFormulas(cat) {
  const l = Lessons.all[cat];
  if (!l || !Array.isArray(l.method)) return [];
  const groups = [];
  let sec = -1, title = "";
  for (const b of l.method) {
    if (b && b.section) { sec++; title = b.section.replace(/^\d+\.\s*/, ""); }
    else if (b && b.kind === "formula") {
      let g = groups[groups.length - 1];
      if (!g || g.sec !== sec) groups.push(g = { sec, title, items: [] });
      g.items.push(b);
    }
  }
  return groups;
}
function openLessonFormulas(cat) {
  if (fxOpen || view.name !== "lesson") return;
  const c = catById(cat), groups = lessonFormulas(cat);
  if (!groups.length) return;
  const accordion = secTitles(Lessons.all[cat]).length >= 2; // sections shown as folding blocks, so "Go to section" can open one
  const n = groups.reduce((s, g) => s + g.items.length, 0);
  glHide();
  fxOpen = true; fxFocus = document.activeElement;
  panelOpened(); // Back closes it
  fxRoot.innerHTML = `
    <div class="set-scrim" id="fxScrim"></div>
    <aside class="set-panel" role="dialog" aria-modal="true" aria-labelledby="fxTitle">
      <div class="set-head">
        <div><h2 id="fxTitle">Formulas</h2><p>${esc(c.name)} · ${n} formula${n > 1 ? "s" : ""}</p></div>
        <button class="set-close" id="fxClose" type="button" aria-label="Close formulas" title="Close (Esc)"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      </div>
      <div class="set-body fx-body">
        ${groups.map(g => `<section class="fx-group">
          ${g.title || groups.length > 1 ? `<div class="fx-ghead"><h3>${esc(g.title || "Introduction")}</h3>${accordion && g.sec >= 0 ? `<button class="link" type="button" data-fx-sec="${g.sec}">Go to section</button>` : ""}</div>` : ""}
          ${g.items.map(b => `<div class="fs-item">
            ${b.title ? `<h4 class="fs-name">${esc(b.title)}</h4>` : ""}
            <div class="fs-rows">${b.text.split("\n").map(l => fsRow(l)).join("")}</div>
            ${b.note ? `<p class="fs-note">${mathify(esc(b.note))}</p>` : ""}
          </div>`).join("")}
        </section>`).join("")}
        <p class="fx-foot"><button class="link" type="button" id="fxSheet">Open the full formula sheet</button></p>
      </div>
    </aside>`;
  document.body.classList.add("set-locked");
  document.getElementById("fxScrim").onclick = () => closeLessonFormulas();
  document.getElementById("fxClose").onclick = () => closeLessonFormulas();
  document.getElementById("fxSheet").onclick = () => { const back = { ...view }; closeLessonFormulas(false, "nav"); go({ name: "formulas", back }); };
  fxRoot.querySelectorAll("[data-fx-sec]").forEach(b => b.onclick = () => {
    closeLessonFormulas(false);
    const d = app.querySelectorAll("details.mb-sec")[+b.dataset.fxSec];
    if (d) { if (!d.open) { d.open = true; d.dispatchEvent(new Event("toggle")); } d.scrollIntoView({ block: "start" }); d.querySelector("summary")?.focus({ preventScroll: true }); }
  });
  requestAnimationFrame(() => fxRoot.classList.add("open")); // slide in
  document.getElementById("fxClose").focus();
}
function closeLessonFormulas(restoreFocus = true, how = "user") {
  if (!fxOpen) return;
  fxOpen = false;
  panelClosed(how);
  fxRoot.classList.remove("open");
  fxRoot.innerHTML = "";
  document.body.classList.remove("set-locked");
  if (restoreFocus && fxFocus && fxFocus !== document.body && fxFocus.isConnected) fxFocus.focus();
  fxFocus = null;
}
// Keep Tab inside the open panel.
document.addEventListener("keydown", e => {
  if (!fxOpen || e.key !== "Tab") return;
  const f = [...fxRoot.querySelectorAll("button")].filter(el => el.offsetParent !== null);
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

/* The lesson section whose quick check is this question, as { n (its number from 0), title }, or null. Only lessons
   with two or more sections (shown as an accordion) count. */
function checkSection(cat, id) {
  const method = (Lessons.all[cat] && Lessons.all[cat].method) || [];
  if (!id || method.filter(b => b && b.section).length < 2) return null;
  let n = -1, title = "";
  for (const b of method) {
    if (b && b.section) { n++; title = b.section.replace(/^\d+\.\s*/, ""); }
    else if (b && b.check === id) return n < 0 ? null : { n, title };
  }
  return null;
}

/* Results */
// One main (filled) button: the plan or another review when the round came from there, otherwise mistakes practice
// when something was missed, else a new round. Home sits top right; it's repeated here only when nothing else is.
function resultButtons(mode, missed) {
  const btn = (id, label, main) => `<button class="btn ${main ? "primary " : ""}lg" id="${id}" type="button">${label}</button>`;
  const again = mode === "mixed" ? "New full test" : "New round", out = [];
  const dueN = mode === DUE ? Math.min(dueQuestions().length, DUE_MAX) : 0;
  if (mode === PLAN) { if (view.result.ivId && ivById(view.result.ivId)) out.push(btn("planBtn", "Back to your plan", true)); }
  else if (mode === DUE) { if (dueN) out.push(btn("againBtn", `Start another review · ${dueN}`, true)); }
  if (missed) out.push(btn("retryBtn", `Mistakes practice · ${missed}`, !out.length));
  if (mode !== PLAN && mode !== DUE && mode !== RETRY) out.push(btn("againBtn", again, !out.length));
  if (!out.length) out.push(btn("homeBtn", "Home", false));
  return out.join("\n        ");
}
function renderResults() {
  const r = view.result, info = modeInfo(view.mode);
  if (view.before && !view.shown) catsOpen = false; // a fresh results page starts folded
  const status = i => isBlank(r.answers[i]) ? "skip" : grade(r.items[i], r.answers[i]).ok ? "ok" : "no";
  const cats = {};
  r.items.forEach((it, i) => { const c = (cats[it.cat] ||= { n: 0, ok: 0 }); c.n++; if (status(i) === "ok") c.ok++; });
  const wrongN = r.items.filter((_, i) => status(i) === "no").length;
  const skipN = r.items.filter((_, i) => status(i) === "skip").length;
  const markN = r.marked.filter(Boolean).length;
  const shown = r.items.map((it, i) => i).filter(i => reviewFilter === "wrong" ? status(i) !== "ok" : reviewFilter === "marked" ? r.marked[i] : true);
  // "I read it wrong" is offered on wrong answers whose log entry can be pointed at (rounds submitted since this feature).
  const notes = causeNotes();
  const logged = new Set(db.log.filter(e => isAnswer(e) && e.at === r.at && e.i != null).map(e => e.i));
  const misread = i => notes.get(noteKey(r.at, i)) === "misread";

  meta.innerHTML = `<button class="link" id="backHome" type="button">Home</button>`;
  app.innerHTML = `
    <div class="title-row"><div><h1>${esc(info.title)} · Results</h1><p>${new Date(r.at).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}</p></div></div>
    <section class="card">
      <div class="score-head">
        ${scoreRing(r)}
        <div>
          <p class="muted">${r.learning ? `Learning mode · time spent ${fmt(r.usedMs)}${r.laterRight ? ` · ${r.laterRight} right on a later try` : ""}` : `${r.timedOut ? "Time ran out · " : ""}Time used ${fmt(r.usedMs)} of ${fmt(r.total * 60000)}`} · ${wrongN} wrong · ${skipN} unanswered</p>
        </div>
      </div>
      ${roundSummary(r, view.mode, view.before)}
      <div class="result-actions">${resultButtons(view.mode, wrongN + skipN)}</div>
      <div class="rnav">
        <p>Jump to a question · <span class="key"><i class="q ok"></i>correct</span> <span class="key"><i class="q no"></i>wrong</span> <span class="key"><i class="q skip"></i>unanswered</span> <span class="key"><i class="q flag"></i>flagged</span></p>
        <div class="qgrid">
          ${r.items.map((_, i) => `<button type="button" class="q ${status(i)}${r.marked[i] ? " flag" : ""}" data-jump="${i}" aria-label="Question ${i + 1}, ${{ ok: "correct", no: "wrong", skip: "unanswered" }[status(i)]}">${i + 1}</button>`).join("")}
        </div>
      </div>
      ${Object.keys(cats).length > 1 ? `<details class="cats-fold" id="catsFold"${catsOpen ? " open" : ""}>
        <summary>By topic <span class="muted">${Object.keys(cats).length} topics</span></summary>
        <ul class="cats">
        ${Object.entries(cats).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n).map(([c, v]) => `
          <li class="cat"><span><button class="link cat-link" type="button" data-cat-page="${c}">${esc(catById(c).name)}</button></span><span class="bar"><i style="width:${v.ok / v.n * 100}%"></i></span><b>${v.ok}/${v.n}</b></li>`).join("")}
        </ul>
      </details>` : ""}
    </section>
    ${db.log.some(isAnswer) ? insightsBox(true) : ""}
    <div class="filters" role="group" aria-label="Filter answers">
      ${[["all", `All ${r.total}`], ["wrong", `Wrong or skipped ${wrongN + skipN}`], ["marked", `Flagged ${markN}`]].map(([k, l]) => `<button type="button" class="filter" data-filter="${k}" aria-pressed="${reviewFilter === k}">${l}</button>`).join("")}
    </div>
    <div class="review">
      ${shown.length ? shown.map(i => reviewItem(r.items[i], i, r.answers[i], r.marked[i], logged.has(i) ? misread(i) : null, r.conf ? r.conf[i] : null)).join("") :`<div class="card"><p class="muted">Nothing to show for this filter.</p></div>`}
    </div>`;

  // The ring fills and the rows come in one after another, once: right after finishing, not on later redraws.
  if (view.before && !view.shown && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const fg = app.querySelector(".rs-ring-fg");
    if (fg && fg.animate) fg.animate([{ strokeDashoffset: fg.dataset.c }, { strokeDashoffset: fg.getAttribute("stroke-dashoffset") }], { duration: 700, easing: "cubic-bezier(.2,.7,.3,1)" });
    app.querySelector(".rs-changes")?.classList.add("rs-anim");
  }
  view.shown = true;
  const againBtn = document.getElementById("againBtn"), retryBtn = document.getElementById("retryBtn");
  if (againBtn) againBtn.onclick = () => newRound(view.mode);
  const planBtn = document.getElementById("planBtn");
  if (planBtn) planBtn.onclick = () => go({ name: "interview", id: view.result.ivId, back: { name: "home" } });
  if (retryBtn) retryBtn.onclick = () => startRetry(r.items.filter((_, i) => status(i) !== "ok"));
  const fold = document.getElementById("catsFold");
  if (fold) fold.ontoggle = () => { catsOpen = fold.open; };
  const homeBtn = document.getElementById("homeBtn");
  if (homeBtn) homeBtn.onclick = () => go({ name: "home" });
  app.querySelectorAll("[data-see-map]").forEach(b => b.onclick = () => { // the Progress tab, with that category's tile in view
    homeTab = "progress"; go({ name: "home" }, "push");
    const t = app.querySelector(`[data-cat-page="${b.dataset.seeMap}"]`);
    if (t) { t.scrollIntoView({ block: "center" }); t.focus({ preventScroll: true }); }
  });
  wireCatPages({ ...view });
  document.getElementById("backHome").onclick = () => go({ name: "home" });
  app.querySelectorAll("[data-filter]").forEach(b => b.onclick = () => { reviewFilter = b.dataset.filter; renderResults(); });
  app.querySelectorAll("[data-learn]").forEach(b => b.onclick = () =>
    go({ name: "lesson", cat: b.dataset.learn, ...(b.dataset.sec ? { openSec: +b.dataset.sec } : {}), back: { ...view, scrollTo: "r-" + b.dataset.from } }));
  if (view.scrollTo) { // back from a lesson: return to the question you came from
    const target = document.getElementById(view.scrollTo);
    delete view.scrollTo;
    if (target) { target.scrollIntoView({ block: "start" }); target.querySelector("[data-learn]")?.focus({ preventScroll: true }); }
  }
  const wireReport = () => app.querySelectorAll("[data-report]").forEach(b => b.onclick = () => go({ name: "report", back: view }));
  wireReport();
  app.querySelectorAll("[data-misread]").forEach(b => b.onclick = () => {
    const i = +b.dataset.misread, on = !misread(i);
    addCause(r.at, i, on ? "misread" : null);
    notes.set(noteKey(r.at, i), on ? "misread" : null);
    b.setAttribute("aria-pressed", on); b.textContent = on ? "Marked as misread · undo" : "I read the question wrong";
    const box = document.getElementById("insights"); // refresh the summary in place, without moving the page
    if (box) { box.outerHTML = insightsBox(true); wireReport(); }
  });
  app.querySelectorAll("[data-jump]").forEach(b => b.onclick = () => {
    const id = "r-" + b.dataset.jump;
    if (!document.getElementById(id)) { reviewFilter = "all"; renderResults(); }
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id).scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
  });
}

// misread: true/false when the "I read it wrong" button applies (logged wrong answer), null otherwise.
function reviewItem(it, i, ans, marked, misread, conf = null) {
  const learnLink = () => { const s = checkSection(it.cat, it.id);
    return `<p class="review-learn"><button class="link" type="button" data-learn="${it.cat}" data-from="${i}"${s ? ` data-sec="${s.n}"` : ""}>Read this in the lesson: ${esc(catById(it.cat).name)}${s ? ` · ${esc(s.title)}` : ""}</button></p>`; };
  const g = grade(it, ans);
  const st = isBlank(ans) ? ["skip", "Unanswered"] : it.type === "walk" ? [g.ok ? "ok" : "no", walkLabel(ans)] : g.ok ? ["ok", "Correct"] : it.type === "reason" && g.answerOk ? ["no", "Wrong reason"] : it.type === "spot" && g.lineOk ? ["no", "Wrong fix"] : ["no", "Incorrect"];
  const misreadBtn = st[0] === "no" && misread !== null && it.type !== "walk"
    ? `<button type="button" class="misread" data-misread="${i}" aria-pressed="${misread}">${misread ? "Marked as misread · undo" : "I read the question wrong"}</button>` : "";
  return `
    <article class="card item" id="r-${i}">
      <div class="item-top">
        <p class="label">${esc(catById(it.cat).name)} · Question ${i + 1}${it.lv ? ` · ${LEVELS[it.lv]}` : ""}${it.gen ? " · Calculation" : ""}${it.type === "numeric" ? " · Typed answer" : it.type === "order" ? " · Ordering" : it.type === "grid" ? " · Classification" : it.type === "walk" ? " · Walk-through (self-graded)" : it.type === "case" ? " · Case study" : it.type === "reason" ? " · Answer + reason" : it.type === "spot" ? " · Spot the error" : ""}</p>
        <span class="pills">${misreadBtn}<span class="pill ${st[0]}">${st[1]}</span>${conf && st[0] === "no" && conf === "sure" ? `<span class="pill sure-wrong">Sure but wrong</span>` : conf ? `<span class="pill conf-pill">You said: ${esc(confLabel(conf))}</span>` : ""}${marked ? `<span class="pill flagged">Marked</span>` : ""}</span>
      </div>
      <p class="prompt">${esc(it.q)}</p>
      ${it.table ? qTable(it.table) : ""}
      ${it.type === "case" ? `
      <p class="label">${g.ok ? `All ${it.steps.length} steps right` : `${g.right} of ${it.steps.length} steps right`}</p>
      <ul class="ans">${it.steps.map((s, k) => {
        const gs = g.steps[k], given = Array.isArray(ans) ? ans[k] : null, cls = gs.ok ? "right" : isBlank(given) ? "plain" : "wrong";
        return `<li class="${cls}"><span class="mark" aria-hidden="true">${gs.ok ? "✓" : isBlank(given) ? "" : "✗"}</span><div><span><b>Step ${k + 1}.</b> ${esc(s.q)}</span>
          <span>Answer: <b>${esc(Typed.show(s.answer, s.unit, s.dp))}</b>${isBlank(given) ? " <em>(not answered)</em>" : ` <em>(your answer: ${esc(given)})</em>`}</span>
          ${!gs.ok && !isBlank(given) ? `<span class="note">${esc(causeText(gs))}</span>` : ""}<span class="note">${rich(s.why)}</span></div></li>`;
      }).join("")}</ul>
      <p class="note-block">${rich(it.why)}</p>` : isTwoPart(it) ? `
      ${(it.type === "reason" ? [["Answer", it.ans, it.ansOk, it.ansX, 0], ["Because", it.rsn, it.rsnOk, it.rsnX, 1]]
        : [["Which line is wrong? (✓ marks the line with the mistake)", it.lines.map((l, k) => `Line ${k + 1}. ${l}`), it.wrong, it.lineNotes, 0], ["The fix", it.fix, it.fixOk, it.fixX, 1]]).map(([label, list, ok, notes, part]) => {
        const pick = Array.isArray(ans) ? ans[part] ?? null : null;
        return `<p class="label">${label}</p>
      <ul class="ans">${list.map((o, j) => `<li class="${j === ok ? "right" : j === pick ? "wrong" : "plain"}"><span class="mark" aria-hidden="true">${j === ok ? "✓" : j === pick ? "✗" : ""}</span><div><span>${esc(o)}${j === pick ? " <em>(your answer)</em>" : ""}</span>${notes[j] ? `<span class="note">${rich(notes[j])}</span>` : ""}</div></li>`).join("")}</ul>`;
      }).join("")}
      <p class="note-block">${rich(it.why)}</p>` : it.type === "walk" ? `
      <p class="label">A strong answer covers</p>
      <ul class="walk-points">${it.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
      <p class="note-block">${rich(it.why)}</p>` : it.type === "grid" ? `
      <p class="label">${g.ok ? `All ${it.rows.length} rows right` : `${g.right} of ${it.rows.length} rows right`}</p>
      <ul class="ans">${it.rowOrder.map(k => {
        const row = it.rows[k], pick = Array.isArray(ans) ? ans[k] ?? null : null, okRow = pick === row.answer;
        return `<li class="${okRow ? "right" : isBlank(ans) ? "plain" : "wrong"}"><span class="mark" aria-hidden="true">${okRow ? "✓" : isBlank(ans) ? "" : "✗"}</span><div><span>${esc(row.text)}: <b>${esc(it.columns[row.answer])}</b>${!okRow && pick !== null ? ` <em>(your answer: ${esc(it.columns[pick])})</em>` : ""}${!okRow && pick === null && !isBlank(ans) ? " <em>(left empty)</em>" : ""}</span>${row.note ? `<span class="note">${esc(row.note)}</span>` : ""}</div></li>`;
      }).join("")}</ul>
      <p class="note-block">${rich(it.why)}</p>` : it.type === "order" ? `
      ${isBlank(ans) ? "" : `<p class="label">Your order</p><ol class="order-list review">${ans.map((step, pos) => `<li class="order-item ${step === pos ? "right" : "wrong"}"><span class="order-num" aria-hidden="true">${pos + 1}</span><span class="order-text">${esc(it.answer[step])}</span><span class="order-mark" aria-label="${step === pos ? "right place" : "wrong place"}">${step === pos ? "✓" : "✗"}</span></li>`).join("")}</ol>`}
      ${g.ok ? "" : `<p class="label">The right order</p><ol class="order-correct">${it.answer.map(a => `<li>${esc(a)}</li>`).join("")}</ol>`}
      <p class="note-block">${rich(it.why)}</p>` : `
      <ul class="ans">
        ${it.type === "numeric" ? `
          <li class="right"><span class="mark" aria-hidden="true">✓</span><div><span>${esc(Typed.show(it.answer, it.unit, it.dp))}${g.ok ? ` <em>(your answer: ${esc(ans)})</em>` : ""}</span><span class="note">${rich(it.why)}</span></div></li>
          ${!isBlank(ans) && !g.ok ? `<li class="wrong"><span class="mark" aria-hidden="true">✗</span><div><span>${esc(ans)} <em>(your answer${g.value != null ? `, read as ${esc(Typed.show(g.value, it.unit))}` : ""})</em></span><span class="note">${esc(causeText(g))}</span></div></li>` : ""}`
        : it.o.map((o, j) => {
          const cls = j === it.a ? "right" : j === ans ? "wrong" : "plain";
          const note = j === it.a ? it.why : it.x[j];
          return `<li class="${cls}"><span class="mark" aria-hidden="true">${j === it.a ? "✓" : j === ans ? "✗" : ""}</span><div><span>${esc(o)}${j === ans ? " <em>(your answer)</em>" : ""}</span>${note ? `<span class="note">${rich(note)}</span>` : ""}</div></li>`;
        }).join("")}
      </ul>`}
      ${askFor("r", i, it, ans, conf)}
      ${st[0] !== "ok" ? learnLink() : ""}
    </article>`;
}

/* Modal */
let lastFocus = null;
// cancelLabel: text for the second button, or null for a message with a single button.
function confirmModal(title, body, okLabel, onOk, cancelLabel = "Cancel") {
  if (!modalRoot.innerHTML) lastFocus = document.activeElement;
  modalRoot.innerHTML = `
    <div class="backdrop" id="backdrop">
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="mTitle">
        <h3 id="mTitle">${esc(title)}</h3>
        <p>${esc(body)}</p>
        <div class="actions end">${cancelLabel === null ? "" : `<button class="btn" id="mCancel" type="button">${esc(cancelLabel)}</button>`}<button class="btn primary" id="mOk" type="button">${esc(okLabel)}</button></div>
      </div>
    </div>`;
  const cancel = document.getElementById("mCancel");
  if (cancel) cancel.onclick = closeModal;
  document.getElementById("backdrop").onclick = e => { if (e.target.id === "backdrop") closeModal(); };
  document.getElementById("mOk").onclick = () => { closeModal(); onOk(); };
  document.getElementById("mOk").focus();
}
function closeModal() {
  if (!modalRoot.innerHTML) return;
  modalRoot.innerHTML = "";
  // Return focus to whatever opened the modal, if it's still on the page.
  if (lastFocus && lastFocus.isConnected) lastFocus.focus();
  lastFocus = null;
}

document.addEventListener("keydown", e => {
  if (e.target.closest?.(".calc")) return; // typing or tapping in the calculator never triggers quiz shortcuts
  if (e.target.matches?.("input[type=text], textarea")) return; // nor does typing a typed answer
  if (e.key === "Escape") { // a confirmation box closes first, then the search pop-up or a side panel (a lesson's formulas, settings)
    if (modalRoot.innerHTML) return closeModal();
    if (searchOpen) { e.preventDefault(); return closeSearch(); }
    if (fxOpen) return closeLessonFormulas();
    return closeSettings();
  }
  if (view.name !== "quiz" || modalRoot.innerHTML || e.metaKey || e.ctrlKey || e.altKey) return;
  const at = db.attempts[view.mode];
  if (!at || !view.live) return;
  if (/^[1-6]$/.test(e.key)) choose(+e.key - 1); // 5–6 only for spot-the-error lines
  else if (e.key === "ArrowRight") move(at.cur + 1);
  else if (e.key === "ArrowLeft") move(at.cur - 1);
  else if (e.key.toLowerCase() === "f" || e.key.toLowerCase() === "m") toggleMark(); // F (Flag); M kept from the old "Mark"
  else if (/^[a-d]$/i.test(e.key) && isTwoPart(at.items[at.cur])) reasonPick(1, "abcd".indexOf(e.key.toLowerCase()));
  else { const k = { s: "sure", t: "think", g: "guess" }[e.key.toLowerCase()]; if (k) setConf(k); }
});

document.getElementById("homeLink").onclick = () => go({ name: "home" });

/* Light/dark toggle. Follows the device until clicked; the choice is then remembered in this browser.
   Kept under its own key so "Reset my progress" doesn't change the look. */
const THEME_KEY = "rehearse.theme";
const darkQuery = matchMedia("(prefers-color-scheme: dark)");
const themeBtn = document.getElementById("themeBtn");
const searchBtn = document.getElementById("searchBtn");
if (searchBtn) searchBtn.onclick = openSearch;
const settingsBtn = document.getElementById("settingsBtn");
if (settingsBtn) settingsBtn.onclick = openSettings;
const footSettings = document.getElementById("footSettings");
if (footSettings) footSettings.onclick = openSettings;
const footAbout = document.getElementById("footAbout");
if (footAbout) footAbout.onclick = () => { if (view.name !== "welcome") go({ name: "welcome" }); };
// "/" opens the search from anywhere except a timed round or a text box.
document.addEventListener("keydown", e => {
  if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey || view.name === "quiz" || view.name === "sprint" || settingsOpen) return;
  if (e.target.closest && e.target.closest("input, textarea, select, [contenteditable]")) return;
  e.preventDefault();
  openSearch();
});
const ICON_SUN = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`;
const ICON_MOON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>`;
const currentTheme = () => document.documentElement.dataset.theme || (darkQuery.matches ? "dark" : "light");
function syncThemeUI() {
  if (!themeBtn) return;
  const dark = currentTheme() === "dark", target = dark ? "light" : "dark";
  // The button shows what you'll switch to.
  themeBtn.innerHTML = `${dark ? ICON_SUN : ICON_MOON}<span>${dark ? "Light mode" : "Dark mode"}</span>`;
  themeBtn.setAttribute("aria-label", `Switch to ${target} mode`);
  themeBtn.title = `Switch to ${target} mode`;
  document.querySelectorAll('meta[name="theme-color"]').forEach(m => m.content = dark ? "#12161f" : "#ffffff");
}
if (themeBtn) themeBtn.onclick = () => {
  const next = currentTheme() === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem(THEME_KEY, next); } catch {}
  syncThemeUI();
};
darkQuery.addEventListener("change", syncThemeUI);
syncThemeUI();
/* Backups: download everything as a JSON file, and load such a file back. */
const roundsPlayed = d => Object.values(d.totals || {}).reduce((s, t) => s + ((t && t.rounds) || 0), 0);
const dateLabel = ts => ts ? new Date(ts).toLocaleDateString(undefined, { dateStyle: "medium" }) : "an unknown date";

function exportBackup() {
  db.lastBackupAt = Date.now();
  persist();
  const d = new Date(db.lastBackupAt), pad = n => String(n).padStart(2, "0");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(db, null, 2)], { type: "application/json" }));
  a.download = `rehearse-backup-${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}.json`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  if (view.name === "home") render(); // the reminder disappears
  if (settingsOpen) renderSettings(); // and the settings panel shows the new date
}

// Returns a plain-language reason the object isn't a usable backup, or null if it looks right.
function backupProblem(d) {
  if (!d || typeof d !== "object" || Array.isArray(d)) return "This file doesn't look like a Rehearse backup.";
  if (typeof d.schemaVersion !== "number" || d.schemaVersion < 1) return "This file doesn't look like a Rehearse backup: it has no version number.";
  if (d.schemaVersion > SCHEMA_VERSION) return "This backup was made by a newer version of the site. Refresh the page (Cmd + Shift + R) and try again.";
  const isObj = v => v && typeof v === "object" && !Array.isArray(v);
  const missing = ["attempts", "history", "totals", "seen", "catStats"].filter(k => !isObj(d[k]));
  if (missing.length) return `This file doesn't look like a Rehearse backup: ${missing.join(", ")} ${missing.length > 1 ? "are" : "is"} missing or the wrong shape.`;
  if ("qStats" in d && !isObj(d.qStats)) return "This backup is damaged: qStats is the wrong shape.";
  for (const k of ["excluded", "log", "sprints"]) if (k in d && !Array.isArray(d[k])) return `This backup is damaged: ${k} should be a list.`;
  if ("lessonRead" in d && !isObj(d.lessonRead)) return "This backup is damaged: lessonRead is the wrong shape.";
  if ("outLoudNotes" in d && !isObj(d.outLoudNotes)) return "This backup is damaged: outLoudNotes is the wrong shape.";
  return null;
}

async function importBackup(file) {
  const fail = msg => confirmModal("Couldn't import this file", `${msg} Your current progress hasn't been changed.`, "OK", () => {}, null);
  let data;
  try { data = JSON.parse(await file.text()); }
  catch { return fail("This file isn't a valid backup file (it can't be read as JSON)."); }
  const problem = backupProblem(data);
  if (problem) return fail(problem);
  confirmModal("Replace your progress with this backup?",
    `Backup from ${dateLabel(data.lastBackupAt)}: ${roundsPlayed(data)} rounds played, ${(data.log || []).length} answers logged. ` +
    `In this browser now: ${roundsPlayed(db)} rounds played, ${db.log.length} answers logged. ` +
    "Importing replaces everything saved in this browser: scores, history, rounds in progress and topic choices.",
    "Replace my progress", () => {
      clearInterval(tick);
      try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); }
      catch { return fail("This browser couldn't store the backup, probably because its storage is full."); }
      location.reload();
    });
}

// Home-page reminder: returns the message to show, or null.
function backupReminder() {
  const DAY = 864e5, now = Date.now();
  if (db.backupNudgeDismissedAt && now - db.backupNudgeDismissedAt < 14 * DAY) return null;
  if (!db.lastBackupAt) { const n = roundsPlayed(db); return n >= 3 ? `You've played ${n} rounds and haven't downloaded a backup yet.` : null; }
  const since = new Set(db.log.filter(e => !e.kind && e.at > db.lastBackupAt).map(e => e.at)).size; // one log timestamp per submitted round
  if (since >= 10) return `You've played ${since} rounds since your last backup.`;
  if (since >= 1 && now - db.lastBackupAt >= 30 * DAY) return `Your last backup is from ${dateLabel(db.lastBackupAt)}.`;
  return null;
}

// The file picker behind Settings > Import backup (a hidden input in the footer).
const importFile = document.getElementById("importFile");
if (importFile) importFile.onchange = () => { const f = importFile.files[0]; importFile.value = ""; if (f) importBackup(f); };

const resetProgress = () => confirmModal("Reset your progress?",
  "This deletes your scores, history, rounds in progress, topic choices and out-loud recordings in this browser. It can't be undone.", "Reset progress", () => {
    clearInterval(tick);
    olCleanup(); clearTimeout(olNoteTimer);
    try { localStorage.removeItem(STORE_KEY); } catch {}
    try { if (audioDb) audioDb.close(); const r = indexedDB.deleteDatabase(AUDIO_DB); r.onsuccess = r.onerror = r.onblocked = () => location.reload(); }
    catch { location.reload(); }
  });
/* Welcome: what Rehearse is, for first-time visitors (and from "About Rehearse" in the footer). Shown on the first visit
   only: no answers, lessons read or sprints yet, and not seen before (remembered under its own key, like the theme, so
   saved progress is untouched and "Reset my progress" doesn't bring it back). The numbers are counted from the site,
   so they stay right as content grows. The previews are drawn with the site's own styles, not screenshots. */
const WELCOME_KEY = "rehearse.welcome";
const WL_ICONS = {
  test: WAY_ICONS.test,
  lesson: `<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5"/><path d="M8.5 7.5h7M8.5 11h5"/>`,
  interview: WAY_ICONS.outloud,
  map: `<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><path d="m14.5 17 2 2 3.5-3.5"/>`,
};
const wlIcon = k => `<span class="wl-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${WL_ICONS[k]}</svg></span>`;
function shouldWelcome() {
  try { if (localStorage.getItem(WELCOME_KEY)) return false; } catch { return false; }
  return !db.log.length && !Object.keys(db.lessonRead).length && !db.sprints.length && !roundsPlayed(db);
}
function renderWelcome() {
  try { localStorage.setItem(WELCOME_KEY, String(Date.now())); } catch {}
  meta.innerHTML = "";
  const lessons = CATEGORIES.filter(c => Lessons.all[c.id] && Lessons.all[c.id].status !== "stub").length;
  const formulas = CATEGORIES.reduce((n, c) => n + lessonFormulas(c.id).reduce((t, g) => t + g.items.length, 0), 0);
  const calcCats = CATEGORIES.filter(c => gens(c.id).length).length;
  const tile = (name, lvl, sub) => `<div class="pm-tile lv-${lvl}"><span class="pm-name">${name}</span><span class="pm-sub">${sub}</span></div>`;
  app.innerHTML = `
    <div class="wl">
      <section class="wl-hero">
        <div class="wl-hero-text">
          <p class="wl-kicker">Interview practice · IBD &amp; PE</p>
          <h1 tabindex="-1">Prepare for investment banking and private equity interviews</h1>
          <p class="wl-lead">Technical questions, short lessons and timed tests, with a specialism in real estate and hospitality. Free, with no account.</p>
          <div class="wl-cta"><button class="btn primary lg" type="button" data-wl-start>Start practising</button><button class="link" type="button" data-wl-how>See how it works</button></div>
          <ul class="wl-facts">
            <li><b>${CATEGORIES.length}</b> topics</li>
            <li><b>${totalWritten()}</b> written questions</li>
            <li><b>${lessons}</b> lessons</li>
            <li><b>${formulas}</b> formulas</li>
          </ul>
        </div>
        <div class="wl-shot" aria-hidden="true">
          <div class="wl-q">
            <p class="wl-q-label">Valuation · Question 3 of 10</p>
            <p class="wl-q-text">Enterprise value is US$500m and net debt is US$120m, with no other claims. What is the equity value?</p>
            <div class="wl-opt"><i></i>US$620m</div>
            <div class="wl-opt ok"><i></i>US$380m</div>
            <div class="wl-opt"><i></i>US$500m</div>
            <p class="wl-q-why"><b>Right.</b> Equity value = EV − net debt.</p>
          </div>
          <div class="wl-map">
            ${tile("Valuation", 4, "85% · Strong")}${tile("LBO &amp; private equity", 3, "70% · Solid")}
            ${tile("Hotel economics &amp; KPIs", 2, "55% · Building")}${tile("Restructuring", 1, "4 of 5 right · 5 more to rate")}
          </div>
        </div>
      </section>

      <section class="wl-section">
        <h2>Everything in one place</h2>
        <div class="wl-grid">
          <div class="wl-card">${wlIcon("test")}<h3>Timed tests</h3><p>Written questions in ${CATEGORIES.length} topics, plus calculations that change every round in ${calcCats} of them. Each answer comes with an explanation.</p></div>
          <div class="wl-card">${wlIcon("lesson")}<h3>Short lessons</h3><p>A method and a worked example for every topic, a formula sheet and a glossary of ${GL.length} terms.</p></div>
          <div class="wl-card">${wlIcon("interview")}<h3>Interview prep</h3><p>A plan built around your interview date, questions to answer out loud, a mental maths sprint and a paper LBO.</p></div>
          <div class="wl-card">${wlIcon("map")}<h3>Your progress</h3><p>A map of every topic with levels, a day streak, and questions that come back just before you'd forget them.</p></div>
        </div>
      </section>

      <section class="wl-section" id="wlHow">
        <h2>How it works</h2>
        <ol class="wl-steps">
          <li><b>Take a test.</b> A full test across every topic, or ten questions in one topic.</li>
          <li><b>Read what you missed.</b> Each mistake links to the part of the lesson that explains it.</li>
          <li><b>Watch your map fill up.</b> Topics level up as you improve, and questions you got wrong come back the next day.</li>
        </ol>
      </section>

      <section class="wl-private">
        <p><b>Free, with no account.</b> Your progress is saved on your device only: nothing is sent anywhere, and you can download a backup at any time.</p>
      </section>

      <section class="wl-end">
        <h2>Ready when you are</h2>
        <button class="btn primary lg" type="button" data-wl-start>Start practising</button>
      </section>
    </div>`;
  app.querySelectorAll("[data-wl-start]").forEach(b => b.onclick = () => go({ name: "home" }, "replace"));
  app.querySelector("[data-wl-how]").onclick = () => document.getElementById("wlHow").scrollIntoView({ behavior: "smooth", block: "start" });
}

CalcUI.onClose(() => document.getElementById("calcBtn")?.setAttribute("aria-expanded", "false"));
if (view.name === "home" && shouldWelcome()) view = { name: "welcome" }; // first visit: what Rehearse is
navInit();
render();
// Offline support (sw.js): saves a copy of the site on this device once the page has loaded. Only on https or the
// local preview, where browsers allow it.
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
})();
