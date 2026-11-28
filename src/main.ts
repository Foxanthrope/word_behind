import { device } from "@shared/device";
import { loadValues } from "@shared/settings";
import { generateXpm2 } from "@busy-app/busy-lib";
import manifest from "./appmeta/manifest.json";
import { LANGS, THEMES, themeName, ui, wordsFor, type Lang } from "./words";

/**
 * Word Behind: a party word game made for the BUSY Bar's two displays.
 *
 * The guesser sits on the FRONT side and cannot see the word. The team, on the BACK side, sees it big and makes them
 * guess it without saying it. The front shows only the time and the score: START when they got it, OK to skip.
 * When the time is up, the back lists every word, found or skipped.
 *
 * Menu: wheel picks the theme, OK switches the language, START plays, BACK quits.
 */

const APP = manifest.id;
const STORE_KEY = "wordbehind";
const COUNTDOWN_S = 3;
const FEEDBACK_MS = 700;
const HINT_MS = 2500;
const MIX = -1; // every theme at once

type Mode = "menu" | "countdown" | "play" | "feedback" | "end";

interface Played {
  word: string;
  found: boolean;
}

// --- Look -----------------------------------------------------------------------------------------
const WHITE = "#FFFFFFFF";
const DIM = "#FFFFFF99";
const FAINT = "#FFFFFF40";
const GREEN = "#4CD964FF";
const RED = "#FF453AFF";
const YELLOW = "#FFCC00FF";
const PURPLE = "#BF5AF2FF";

const ICON_Q = [
  "...######...",
  "..##....##..",
  ".##......##.",
  "..........##",
  ".........##.",
  "........##..",
  ".......##...",
  "......##....",
  "......##....",
  "............",
  "......##....",
  "......##....",
];
const ICON_OK = [
  "............",
  "............",
  "..........##",
  ".........##.",
  "........##..",
  "##.....##...",
  ".##...##....",
  "..##.##.....",
  "...###......",
  "....#.......",
  "............",
  "............",
];
const ICON_NO = [
  "............",
  "............",
  "..##....##..",
  "...##..##...",
  "....####....",
  ".....##.....",
  "....####....",
  "...##..##...",
  "..##....##..",
  "............",
  "............",
  "............",
];
const ICON_STAR = [
  ".....##.....",
  ".....##.....",
  "....####....",
  "############",
  ".##########.",
  "..########..",
  "...######...",
  "...######...",
  "..###..###..",
  "..##....##..",
  ".##......##.",
  "............",
];

const iconCache: Record<string, string> = {};
function icon(name: string, grid: string[], color: string): string {
  const key = name + color;
  if (!iconCache[key]) iconCache[key] = generateXpm2({ palette: { "#": color.slice(0, 7), ".": "none" }, grid });
  return iconCache[key];
}

// --- State ------------------------------------------------------------------------------------------
interface State {
  mode: Mode;
  lang: Lang;
  theme: number; // index in THEMES, or MIX
  seconds: number; // round length
  deck: string[]; // shuffled words for this round
  next: number; // next word in deck
  word: string; // the word on the back now
  played: Played[];
  score: number;
  endAt: number;
  countdown: number;
  lastFound: boolean; // for the feedback screen
  hint: boolean; // which hint the front shows
  view: number; // first row of the end list
  best: Record<string, number>;
  newBest: boolean;
}

const state: State = {
  mode: "menu",
  lang: "en",
  theme: MIX,
  seconds: 60,
  deck: [],
  next: 0,
  word: "",
  played: [],
  score: 0,
  endAt: 0,
  countdown: COUNTDOWN_S,
  lastFound: false,
  hint: false,
  view: 0,
  best: {},
  newBest: false,
};

const themeLabel = () => (state.theme === MIX ? "MIX" : themeName(THEMES[state.theme], state.lang));
const bestKey = () => `${state.lang}:${state.theme === MIX ? "mix" : THEMES[state.theme].id}`;

// Our own random numbers, seeded with the clock: on a small device the built-in generator may start the same way
// after every boot, which would deal the same words in the same order each time the bar is switched on.
let seed = (Date.now() ^ Math.floor(Math.random() * 0x7fffffff)) >>> 0 || 1;
function random(): number {
  seed ^= seed << 13;
  seed >>>= 0;
  seed ^= seed >>> 17;
  seed ^= seed << 5;
  seed >>>= 0;
  return seed / 4294967296;
}

function shuffle<T>(a: T[]): T[] {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    const t = a[i];
    a[i] = a[j];
    a[j] = t;
  }
  return a;
}

function buildDeck(): string[] {
  if (state.theme !== MIX) return shuffle(wordsFor(THEMES[state.theme], state.lang));
  // Mix: every theme, each word once (a few words exist in two themes in some languages, like a sport and an action).
  const words: string[] = [];
  const seen: Record<string, boolean> = {};
  for (const t of THEMES)
    for (const w of wordsFor(t, state.lang))
      if (!seen[w]) {
        seen[w] = true;
        words.push(w);
      }
  return shuffle(words);
}

/** The language last read from the settings: a new choice there wins over the OK button's. */
let settingLang = "";

function save(): void {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({ l: state.lang, s: settingLang, t: state.theme, b: state.best }));
  } catch {
    // storage is a convenience
  }
}

function restore(): boolean {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return false;
    const s = JSON.parse(raw) as { l?: unknown; s?: unknown; t?: unknown; b?: unknown };
    if (typeof s.l === "string" && (LANGS as readonly string[]).indexOf(s.l) >= 0) state.lang = s.l as Lang;
    if (typeof s.s === "string") settingLang = s.s;
    if (typeof s.t === "number" && s.t >= MIX && s.t < THEMES.length) state.theme = s.t;
    if (s.b && typeof s.b === "object") state.best = s.b as Record<string, number>;
    return true;
  } catch {
    return false;
  }
}

// --- Elements ---------------------------------------------------------------------------------------
type El = Record<string, unknown> & { id: string; type: string };

/** A text above the boxes (z 1); with a width, a text too long for it scrolls. */
const text = (id: string, t: string, font: string, color: string, x: number, y: number, align: string, width?: number): El => {
  const e: El = { id, type: "text", text: t || " ", font, color, x, y, align, z_index: 1 };
  if (width) {
    e.width = width;
    e.scroll_rate = 400;
    e.scroll_start_delay = 800;
    e.scroll_repeat_delay = 1200;
  }
  return e;
};

const rect = (id: string, x: number, y: number, w: number, h: number, fill: string): El => ({
  id,
  type: "rectangle",
  x,
  y,
  width: w,
  height: h,
  fill: "solid",
  fill_colors: [fill],
  border_width: 0,
  align: "top_left",
  z_index: 0,
});

const countdownEl = (id: string, font: string, color: string, x: number, y: number, align: string): El => ({
  id,
  type: "countdown",
  timestamp: String(Math.floor(state.endAt / 1000)),
  direction: "time_left",
  show_hours: "when_non_zero",
  font,
  color,
  x,
  y,
  align,
  z_index: 1,
});

/** The guesser's display: never the word. */
function front(): El[] {
  const els: El[] = [];
  const lang = state.lang.toUpperCase();
  switch (state.mode) {
    case "menu":
      els.push({ id: "f_icon", type: "xpmbitmap", data: icon("q", ICON_Q, PURPLE), x: 2, y: 2, align: "top_left" });
      els.push(text("f_title", themeLabel(), "small", WHITE, 17, 0, "top_left", 53));
      // Two short lines in turn, each fitting the width, rather than one long line that never stops scrolling.
      els.push(text("f_sub", state.hint ? ui("lang", state.lang) : `${lang} ${state.seconds}S`, "tiny", DIM, 17, 10, "top_left", 53));
      break;
    case "countdown":
      els.push({ id: "f_icon", type: "xpmbitmap", data: icon("q", ICON_Q, YELLOW), x: 2, y: 2, align: "top_left" });
      els.push(text("f_title", String(state.countdown), "small", YELLOW, 17, 0, "top_left"));
      els.push(text("f_sub", ui("ready", state.lang), "tiny", DIM, 17, 10, "top_left", 53));
      break;
    case "play":
    case "feedback": {
      const fb = state.mode === "feedback";
      const ic = fb ? (state.lastFound ? icon("ok", ICON_OK, GREEN) : icon("no", ICON_NO, RED)) : icon("q", ICON_Q, PURPLE);
      els.push({ id: "f_icon", type: "xpmbitmap", data: ic, x: 2, y: 2, align: "top_left" });
      els.push(countdownEl("f_title", "small", WHITE, 17, 0, "top_left"));
      els.push(text("f_score", String(state.score), "small", GREEN, 58, 0, "top_left"));
      els.push(text("f_sub", state.hint ? ui("skip", state.lang) : ui("gotit", state.lang), "tiny", DIM, 17, 10, "top_left", 53));
      break;
    }
    case "end":
      els.push({ id: "f_icon", type: "xpmbitmap", data: icon("star", ICON_STAR, YELLOW), x: 2, y: 2, align: "top_left" });
      els.push(text("f_title", `${ui("score", state.lang).toUpperCase()} ${state.score}`, "small", WHITE, 17, 0, "top_left", 53));
      els.push(
        text(
          "f_sub",
          state.newBest ? ui("record", state.lang) : `${ui("best", state.lang).toUpperCase()} ${state.best[bestKey()] || 0}`,
          "tiny",
          state.newBest ? YELLOW : DIM,
          17,
          10,
          "top_left",
          53,
        ),
      );
      break;
  }
  return els;
}

/** A word too long for one line, split at the space nearest its middle; anything else as it is. */
function splitWord(w: string): string[] {
  if (w.length <= 14) return [w];
  let best = -1;
  for (let i = 0; i < w.length; i++)
    if (w.charAt(i) === " " && (best < 0 || Math.abs(i - w.length / 2) < Math.abs(best - w.length / 2))) best = i;
  return best < 0 ? [w] : [w.slice(0, best), w.slice(best + 1)];
}

/** The team's display. The right 12 px are the firmware's status bar: content stays left of x = 148. */
function back(): El[] {
  const els: El[] = [];
  const cx = 74;
  const L = state.lang;
  switch (state.mode) {
    case "menu":
      els.push(text("b_l1", "WORD BEHIND", "bold", WHITE, cx, 8, "center"));
      els.push(text("b_l2", `${themeLabel()} - ${L.toUpperCase()}`, "small", PURPLE, cx, 21, "center", 140));
      els.push(rect("b_rule", 24, 29, 100, 1, FAINT));
      els.push(text("b_l3", ui("guesser", L), "small", DIM, cx, 39, "center", 144));
      els.push(text("b_l4", ui("team", L), "small", DIM, cx, 51, "center", 144));
      els.push(text("b_l5", ui("start", L), "small", WHITE, cx, 66, "center"));
      break;
    case "countdown":
      els.push(text("b_l1", ui("ready", L), "bold", WHITE, cx, 14, "center"));
      els.push(text("b_big", String(state.countdown), "large", YELLOW, cx, 44, "center"));
      els.push(text("b_l4", ui("dontsay", L), "small", DIM, cx, 68, "center", 144));
      break;
    case "play": {
      els.push(text("b_l1", themeLabel(), "small", PURPLE, 4, 2, "top_left", 90));
      els.push(countdownEl("b_time", "small", WHITE, 120, 2, "top_left"));
      // The word, as big as it fits: both fonts are about 7 px a letter and the area is 144 px wide. A long phrase
      // goes on two lines; one very long single word scrolls, so wide letters like M and W never reach the status bar.
      const lines = splitWord(state.word);
      if (lines.length === 2) {
        const font = lines[0].length <= 14 && lines[1].length <= 14 ? "large" : "bold";
        els.push(text("b_big", lines[0], font, WHITE, cx, 31, "center", lines[0].length >= 18 ? 144 : undefined));
        els.push(text("b_big2", lines[1], font, WHITE, cx, 46, "center", lines[1].length >= 18 ? 144 : undefined));
      } else {
        const w = lines[0];
        els.push(text("b_big", w, w.length <= 14 ? "large" : "bold", WHITE, cx, 38, "center", w.length >= 18 ? 144 : undefined));
      }
      els.push(text("b_l4", ui("dontsay", L), "small", DIM, cx, 60, "center", 144));
      els.push(text("b_l5", `${ui("score", L)}: ${state.score}`, "small", GREEN, cx, 72, "center"));
      break;
    }
    case "feedback":
      els.push(text("b_l1", themeLabel(), "small", PURPLE, 4, 2, "top_left", 90));
      els.push(countdownEl("b_time", "small", WHITE, 120, 2, "top_left"));
      els.push(text("b_big", state.lastFound ? ui("correct", L) : ui("pass", L), "large", state.lastFound ? GREEN : RED, cx, 38, "center"));
      els.push(text("b_l5", `${ui("score", L)}: ${state.score}`, "small", GREEN, cx, 72, "center"));
      break;
    case "end": {
      els.push(text("b_l1", ui("timeup", L), "bold", WHITE, cx, 7, "center"));
      els.push(text("b_l2", `${state.score} ${ui("found", L)} / ${state.played.length}`, "small", DIM, cx, 19, "center"));
      els.push(rect("b_rule", 6, 26, 136, 1, FAINT));
      const n = state.played.length;
      const rows = Math.min(4, n);
      const first = Math.max(0, Math.min(state.view, n - rows));
      for (let r = 0; r < rows; r++) {
        const p = state.played[first + r];
        const y = 30 + r * 10;
        els.push(text(`b_rm${r}`, p.found ? "+" : "-", "small", p.found ? WHITE : FAINT, 6, y, "top_left"));
        els.push(text(`b_rw${r}`, p.word, "small", p.found ? WHITE : FAINT, 16, y, "top_left", 124));
      }
      if (first > 0) els.push(text("b_up", "^", "tiny", DIM, 144, 31, "center"));
      if (first + rows < n) els.push(text("b_dn", "v", "tiny", DIM, 144, 62, "center"));
      els.push(text("b_l5", ui("again", L), "tiny", FAINT, cx, 74, "center", 144));
      break;
    }
  }
  for (const e of els) e.display = "back";
  return els;
}

// --- Drawing: only what changed --------------------------------------------------------------------
const shown: Record<string, string> = {};
const shownType: Record<string, string> = {};
let drawing = false;
let pending = false;

async function draw(): Promise<void> {
  if (drawing) {
    pending = true;
    return;
  }
  drawing = true;
  try {
    do {
      pending = false;
      const els = [...front(), ...back()];
      const next: Record<string, string> = {};
      const changed: El[] = [];
      const gone: string[] = [];
      for (const e of els) {
        const json = JSON.stringify(e);
        next[e.id] = json;
        if (shownType[e.id] !== undefined && shownType[e.id] !== e.type) gone.push(e.id); // a type cannot change in place
        if (shown[e.id] !== json) changed.push(e);
      }
      for (const id in shown) if (next[id] === undefined) gone.push(id);
      if (gone.length > 0) {
        await device.DisplayClear({ application_name: APP, element_ids: gone } as never);
        for (const id of gone) {
          delete shown[id];
          delete shownType[id];
        }
      }
      if (changed.length > 0) {
        await device.DisplayDraw({ application_name: APP, priority: 50, elements: changed } as never);
        for (const e of changed) {
          shown[e.id] = next[e.id];
          shownType[e.id] = e.type;
        }
      }
    } while (pending);
  } finally {
    drawing = false;
  }
}

// --- App --------------------------------------------------------------------------------------------
function main(): void {
  const report = (err: unknown) => console.error(`${APP}: ${err instanceof Error ? err.message : String(err)}`);
  let stopped = false;
  let roundTimer: ReturnType<typeof setTimeout> | null = null;
  let stepTimer: ReturnType<typeof setTimeout> | null = null; // countdown ticks and feedback
  let hintTimer: ReturnType<typeof setInterval> | null = null;

  const redraw = () => {
    if (!stopped) void draw().catch(report);
  };
  const stopTimers = () => {
    if (roundTimer !== null) clearTimeout(roundTimer);
    if (stepTimer !== null) clearTimeout(stepTimer);
    if (hintTimer !== null) clearInterval(hintTimer);
    roundTimer = stepTimer = hintTimer = null;
  };

  const nextWord = () => {
    if (state.next >= state.deck.length) {
      state.deck = buildDeck(); // every word seen: a new shuffle
      state.next = 0;
      // never the same word twice in a row across the two shuffles
      if (state.deck.length > 1 && state.deck[0] === state.word) {
        state.deck[0] = state.deck[state.deck.length - 1];
        state.deck[state.deck.length - 1] = state.word;
      }
    }
    state.word = state.deck[state.next++];
  };

  const endRound = () => {
    stopTimers();
    state.mode = "end";
    state.view = Math.max(0, state.played.length - 4);
    const key = bestKey();
    state.newBest = state.score > 0 && state.score > (state.best[key] || 0);
    if (state.newBest) {
      state.best[key] = state.score;
      save();
    }
    redraw();
  };

  const play = () => {
    state.mode = "play";
    state.endAt = Date.now() + state.seconds * 1000;
    nextWord();
    roundTimer = setTimeout(endRound, state.seconds * 1000);
    hintTimer = setInterval(() => {
      state.hint = !state.hint;
      redraw();
    }, HINT_MS);
    redraw();
  };

  const tick = () => {
    stepTimer = null;
    state.countdown--;
    if (state.countdown <= 0) play();
    else {
      stepTimer = setTimeout(tick, 1000);
      redraw();
    }
  };

  const startRound = () => {
    stopTimers();
    state.deck = buildDeck();
    state.next = 0;
    state.played = [];
    state.score = 0;
    state.hint = false;
    state.newBest = false;
    state.countdown = COUNTDOWN_S;
    state.mode = "countdown";
    stepTimer = setTimeout(tick, 1000);
    redraw();
  };

  const answer = (found: boolean) => {
    state.played.push({ word: state.word, found });
    if (found) state.score++;
    state.lastFound = found;
    state.mode = "feedback";
    redraw();
    stepTimer = setTimeout(() => {
      stepTimer = null;
      if (state.mode !== "feedback") return;
      state.mode = "play";
      nextWord();
      redraw();
    }, FEEDBACK_MS);
  };

  const toMenu = () => {
    stopTimers();
    state.mode = "menu";
    redraw();
  };

  const quit = () => {
    stopped = true;
    stopTimers();
    clearInterval(settingsTimer);
    clearInterval(menuHintTimer);
    void device.DisplayClear({ application_name: APP } as never).catch(report);
    setTimeout(unbind, 0);
  };

  restore();
  redraw(); // the menu at once; the settings may change it a moment later
  // Settings: read at start, then every 30 s while the menu shows, so a change in the app's settings shows up
  // without restarting. A language newly chosen there replaces the one picked with OK.
  const applySettings = () =>
    loadValues()
      .then((values) => {
        if (stopped) return;
        const v = values ?? {};
        const secs = parseInt(String(v.seconds ?? "60"), 10);
        const seconds = secs >= 30 && secs <= 300 ? secs : 60;
        let changed = seconds !== state.seconds;
        state.seconds = seconds;
        const lang = typeof v.language === "string" ? v.language : "";
        if ((LANGS as readonly string[]).indexOf(lang) >= 0 && lang !== settingLang) {
          settingLang = lang;
          if (state.lang !== lang) changed = true;
          state.lang = lang as Lang;
          save();
        }
        if (changed && state.mode === "menu") redraw();
      })
      .catch(report);
  void applySettings();
  const settingsTimer = setInterval(() => {
    if (state.mode === "menu") void applySettings();
  }, 30000);
  const menuHintTimer = setInterval(() => {
    if (state.mode !== "menu") return;
    state.hint = !state.hint;
    redraw();
  }, 2500);

  const unbind = listen("input", (event) => {
    if (stopped) return;
    const isShort = "action" in event && event.action === "short";
    switch (state.mode) {
      case "menu":
        if (event.key === "encoder") {
          const n = THEMES.length + 1; // the themes, then MIX
          const pos = state.theme === MIX ? THEMES.length : state.theme;
          const p = (((pos + event.delta) % n) + n) % n; // any delta, even a fast backward spin
          state.theme = p === THEMES.length ? MIX : p;
          save();
          redraw();
        } else if (event.key === "ok" && isShort) {
          state.lang = LANGS[(LANGS.indexOf(state.lang) + 1) % LANGS.length];
          save();
          redraw();
        } else if (event.key === "start" && isShort) startRound();
        else if (event.key === "back" && isShort) quit();
        break;
      case "countdown":
        if (event.key === "back" && isShort) toMenu();
        break;
      case "play":
        if (event.key === "start" && isShort) answer(true);
        else if (event.key === "ok" && isShort) answer(false);
        else if (event.key === "back" && isShort) endRound();
        break;
      case "feedback":
        if (event.key === "back" && isShort) endRound();
        break;
      case "end":
        if (event.key === "encoder" && state.played.length > 4) {
          state.view = Math.max(0, Math.min(state.played.length - 4, state.view + event.delta));
          redraw();
        } else if (event.key === "start" && isShort) startRound();
        else if ((event.key === "back" || event.key === "ok") && isShort) toMenu();
        break;
    }
  });
}

main();
