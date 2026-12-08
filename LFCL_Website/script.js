/* ==========================================================================
   LFCL — Latur Football Champions League · Season 1          script.js (ONE file)
   1. PLAYERS   — registered squads (name, number, position, age, price, photo)
   2. RESULTS ENGINE — reads results-data.js (scores typed in results.html)
   3. WEBSITE   — animations, teams, squads, fixtures, points table, playoffs
   ========================================================================== */

/* ==========================================================================
   1. PLAYERS
   ========================================================================== */
try {
/* LFCL Season 1 — official squads (source: Crafted Sports Auction team-wise PDF).
   Edit names / ages / prices here — one player per line. Photos live in assets/players/.
   Names ending in "…" were cut short in the source PDF. No phone numbers are published on the site. */
window.LFCL_SQUADS = {
  arsenal: { name: "ARSENAL", a: "#ef2b36", b: "#ffd9a0", players: [
    { no: 2, name: "Purushottam Sanjay K…", pos: "DEF", age: 27, tier: "PRO", price: 17, photo: "assets/players/arsenal-02.jpg" },
    { no: 7, name: "Karan Jadhav", pos: "DEF", age: 26, tier: "ELITE", price: 16, photo: "assets/players/arsenal-07.jpg" },
    { no: 11, name: "Atharva Bhumkar", pos: "DEF", age: 21, tier: "PRO", price: 28, photo: "assets/players/arsenal-11.jpg" },
    { no: 29, name: "Swaraj Sachin Hande", pos: "MID", age: 16, tier: "PRO", price: 21, photo: "assets/players/arsenal-29.jpg" },
    { no: 45, name: "Sujit Tandle", pos: "FWD", age: 18, tier: "PRO", price: 10, photo: "assets/players/arsenal-45.jpg" },
    { no: 46, name: "Rameshwar (Robin) S…", pos: "GK", age: 35, tier: "GOALKEEPER", price: 70, photo: "assets/players/arsenal-46.jpg" },
    { no: 52, name: "Govind Bangad", pos: "FWD", age: 26, tier: "ELITE", price: 28, photo: "assets/players/arsenal-52.jpg" },
    { no: 62, name: "Ranjit Shailendra Dawle", pos: "DEF", age: 16, tier: "JUNIORS", price: 7, photo: "assets/players/arsenal-62.jpg" },
    { no: 71, name: "Manandro Koch", pos: "DEF", age: 17, tier: "JUNIORS", price: 18, photo: "assets/players/arsenal-71.jpg" },
    { no: 78, name: "Qureshi Ayan Yaseen", pos: "DEF", age: 19, tier: "ELITE", price: 80, photo: "assets/players/arsenal-78.jpg" }
  ] },
  united: { name: "MANCHESTER UNITED", a: "#e53935", b: "#fbe122", players: [
    { no: 10, name: "Swaraj Bhumkar", pos: "MID", age: 17, tier: "ELITE", price: 46, photo: "assets/players/united-10.jpg" },
    { no: 15, name: "Nayan Birajdar", pos: "FWD", age: 27, tier: "PRO", price: 10, photo: "assets/players/united-15.jpg" },
    { no: 16, name: "Yuvraj Jadhav", pos: "DEF", age: 31, tier: "PRO", price: 19, photo: "assets/players/united-16.jpg" },
    { no: 17, name: "Harsh Walakate", pos: "MID", age: 22, tier: "JUNIORS", price: 10, photo: "assets/players/united-17.jpg" },
    { no: 24, name: "Nishant Aradle", pos: "DEF", age: 27, tier: "PRO", price: 21, photo: "assets/players/united-24.jpg" },
    { no: 30, name: "Ojas Rathod", pos: "FWD", age: 16, tier: "PRO", price: 20, photo: "assets/players/united-30.jpg" },
    { no: 33, name: "Rehan Mahebub Patel", pos: "FWD", age: 18, tier: "ELITE", price: 50, photo: "assets/players/united-33.jpg" },
    { no: 49, name: "Yashwardhan Nile…", pos: "MID", age: 20, tier: "ELITE", price: 74, photo: "assets/players/united-49.jpg" },
    { no: 54, name: "Somesh Yuvraj Dane", pos: "DEF", age: 18, tier: "JUNIORS", price: 10, photo: "assets/players/united-54.jpg" },
    { no: 75, name: "Aadil Yakub Shaikh", pos: "GK", age: 22, tier: "GOALKEEPER", price: 29, photo: "assets/players/united-75.jpg" }
  ] },
  juve: { name: "JUVENTUS", a: "#e6e8f2", b: "#9aa3bd", players: [
    { no: 3, name: "Vishwajeet Vishwa…", pos: "FWD", age: 23, tier: "PRO", price: 16, photo: "assets/players/juve-03.jpg" },
    { no: 8, name: "Ahemadkhan Salim…", pos: "FWD", role: "LEFT WINGER", age: 23, tier: "ELITE", price: 30, photo: "assets/players/juve-08.jpg" },
    { no: 20, name: "Tattapure Jafar Gausp…", pos: "DEF", age: 29, tier: "PRO", price: 32, photo: "assets/players/juve-20.jpg" },
    { no: 21, name: "Yuvraj Shankar Jadhav", pos: "MID", age: 16, tier: "PRO", price: 11, photo: "assets/players/juve-21.jpg" },
    { no: 48, name: "Gaurav Siddram La…", pos: "FWD", age: 16, tier: "JUNIORS", price: 8, photo: "assets/players/juve-48.jpg" },
    { no: 50, name: "Murhari Prakash Rathod", pos: "FWD", age: 28, tier: "ELITE", price: 28, photo: "assets/players/juve-50.jpg" },
    { no: 57, name: "Shaikh Mohammad Sh…", pos: "MID", age: 22, tier: null, price: 12, photo: "assets/players/juve-57.jpg" },
    { no: 69, name: "Shaikh Sufiyaan Shaik…", pos: "DEF", age: 20, tier: "PRO", price: 15, photo: "assets/players/juve-69.jpg" },
    { no: 70, name: "Mitanjit", pos: "DEF", age: 16, tier: "JUNIORS", price: 18, photo: "assets/players/juve-70.jpg" },
    { no: 77, name: "Qureshi Taufeeque Ab…", pos: "GK", age: 26, tier: "GOALKEEPER", price: 42, photo: "assets/players/juve-77.jpg" }
  ] },
  barca: { name: "FC BARCELONA", a: "#4d8dff", b: "#c2185b", players: [
    { no: 5, name: "Vivek Bembade", pos: "FWD", age: 27, tier: "PRO", price: 33, photo: "assets/players/barca-05.jpg" },
    { no: 12, name: "Akash Pinate", pos: "DEF", age: 32, tier: "PRO", price: 25, photo: "assets/players/barca-12.jpg" },
    { no: 19, name: "Karpude Sheriyaar Dil…", pos: "DEF", age: 22, tier: "ELITE", price: 44, photo: "assets/players/barca-19.jpg" },
    { no: 26, name: "Ajaysinh Chowhan", pos: "DEF", age: 32, tier: "ELITE", price: 44, photo: "assets/players/barca-26.jpg" },
    { no: 38, name: "Shridhar Apsingekar", pos: "MID", age: 16, tier: "JUNIORS", price: 7, photo: "assets/players/barca-38.jpg" },
    { no: 53, name: "Pratik Bidve", pos: "FWD", age: 21, tier: "ELITE", price: 35, photo: "assets/players/barca-53.jpg" },
    { no: 59, name: "Sudev Koch", pos: "GK", age: 17, tier: "GOALKEEPER", price: 10, photo: "assets/players/barca-59.jpg" },
    { no: 67, name: "Ganesha Dinkar Mule", pos: "DEF", age: 16, tier: "JUNIORS", price: 13, photo: "assets/players/barca-67.jpg" },
    { no: 73, name: "Aditya Nilkanth Rathod", pos: "MID", age: 16, tier: "PRO", price: 54, photo: "assets/players/barca-73.jpg" },
    { no: 80, name: "Deepak Waghmare", pos: "MID", age: 31, tier: "PRO", price: 34, photo: "assets/players/barca-80.jpg" }
  ] },
  psg: { name: "PARIS SAINT-GERMAIN", a: "#3b82f6", b: "#e11d2e", players: [
    { no: 1, name: "Raman Santosh Maske", pos: "GK", age: 17, tier: "GOALKEEPER", price: 31, photo: "assets/players/psg-01.jpg" },
    { no: 4, name: "Rohit Santosh Maske", pos: "DEF", age: 23, tier: "PRO", price: 23, photo: "assets/players/psg-04.jpg" },
    { no: 37, name: "Darshan Padmakar Ma…", pos: "FWD", age: 18, tier: "JUNIORS", price: 16, photo: "assets/players/psg-37.jpg" },
    { no: 40, name: "Sangharsh Anil Pendh…", pos: "MID", age: 16, tier: "JUNIORS", price: 7, photo: "assets/players/psg-40.jpg" },
    { no: 43, name: "Onkar Sunil Khandelwal", pos: "MID", age: 16, tier: "PRO", price: 40, photo: "assets/players/psg-43.jpg" },
    { no: 64, name: "Shaikh Rahmat", pos: "MID", age: 25, tier: "ELITE", price: 43, photo: "assets/players/psg-64.jpg" },
    { no: 68, name: "Hifju Jalal Sayyed", pos: "DEF", age: 24, tier: "ELITE", price: 60, photo: "assets/players/psg-68.jpg" },
    { no: 72, name: "Sai Siddheshwar Shivne", pos: "FWD", age: 16, tier: "PRO", price: 30, photo: "assets/players/psg-72.jpg" },
    { no: 74, name: "Ayan Pathan", pos: "FWD", age: 19, tier: "PRO", price: 11, photo: "assets/players/psg-74.jpg" },
    { no: 79, name: "Qureshi Rehan Abdul…", pos: "MID", age: 18, tier: "ELITE", price: 32, photo: "assets/players/psg-79.jpg" }
  ] },
  dortmund: { name: "BORUSSIA DORTMUND", a: "#fde100", b: "#f5f5f5", players: [
    { no: 9, name: "Suryawanshi Shriniva…", pos: "MID", age: 23, tier: "PRO", price: 30, photo: "assets/players/dortmund-09.jpg" },
    { no: 22, name: "Aryan Channappa Kaja…", pos: "MID", age: 16, tier: "PRO", price: 26, photo: "assets/players/dortmund-22.jpg" },
    { no: 23, name: "Ketan Ramakant Jadhav", pos: "GK", age: 17, tier: "GOALKEEPER", price: 32, photo: "assets/players/dortmund-23.jpg" },
    { no: 27, name: "Shirish Shivaji Surayw…", pos: "DEF", age: 16, tier: "PRO", price: 33, photo: "assets/players/dortmund-27.jpg" },
    { no: 32, name: "Ali Sajid Sayyed", pos: "DEF", age: 16, tier: "JUNIORS", price: 24, photo: "assets/players/dortmund-32.jpg" },
    { no: 34, name: "Milind Ramesh Kamble", pos: "DEF", age: 33, tier: "PRO", price: 25, photo: "assets/players/dortmund-34.jpg" },
    { no: 47, name: "Ishant Bhise", pos: "DEF", age: 16, tier: "JUNIORS", price: 17, photo: "assets/players/dortmund-47.jpg" },
    { no: 51, name: "Sheikh Shahrukh Abd…", pos: "MID", age: 30, tier: "ELITE", price: 13, photo: "assets/players/dortmund-51.jpg" },
    { no: 63, name: "Navid Azam Sheikh", pos: "DEF", age: 31, tier: "ELITE", price: 33, photo: "assets/players/dortmund-63.jpg" },
    { no: 76, name: "Janak Ratikant Gh…", pos: "MID", age: 32, tier: "ELITE", price: 48, photo: "assets/players/dortmund-76.jpg" }
  ] },
  milan: { name: "AC MILAN", a: "#e8112d", b: "#f1f1f1", players: [
    { no: 6, name: "Krishna Dhoot", pos: "MID", age: 28, tier: "ELITE", price: 114, photo: "assets/players/milan-06.jpg" },
    { no: 18, name: "Akshay Paphagire", pos: "MID", age: 32, tier: "PRO", price: 10, photo: "assets/players/milan-18.jpg" },
    { no: 31, name: "Aniket Amrut Bhadke", pos: "FWD", age: 26, tier: "ELITE", price: 94, photo: "assets/players/milan-31.jpg" },
    { no: 35, name: "Darshan Natwarlal Day…", pos: "DEF", age: 21, tier: "PRO", price: 10, photo: "assets/players/milan-35.jpg" },
    { no: 36, name: "Yuvraj Thakur", pos: "FWD", age: 23, tier: "PRO", price: 10, photo: "assets/players/milan-36.jpg" },
    { no: 39, name: "Kedar Pratape", pos: "GK", age: 29, tier: "GOALKEEPER", price: 10, photo: "assets/players/milan-39.jpg" },
    { no: 41, name: "Manish Santosh Katkar", pos: "MID", age: 16, tier: "JUNIORS", price: 8, photo: "assets/players/milan-41.jpg" },
    { no: 44, name: "Krishna Karle", pos: "MID", age: 32, tier: "ELITE", price: 21, photo: "assets/players/milan-44.jpg" },
    { no: 60, name: "Chitrodash Koch", pos: "MID", age: 16, tier: "PRO", price: 14, photo: "assets/players/milan-60.jpg" },
    { no: 61, name: "Vasudev Suthar", pos: "DEF", age: 17, tier: "JUNIORS", price: 7, photo: "assets/players/milan-61.jpg" }
  ] },
  madrid: { name: "REAL MADRID", a: "#f1d48a", b: "#6aa5ff", players: [
    { no: 13, name: "Shubham Sunil Sude", pos: "DEF", age: 28, tier: "PRO", price: 51, photo: "assets/players/madrid-13.jpg" },
    { no: 14, name: "Sumesh Karanje", pos: "DEF", age: 29, tier: "ELITE", price: 36, photo: "assets/players/madrid-14.jpg" },
    { no: 25, name: "Ajinkya Umapure", pos: "GK", age: 31, tier: "GOALKEEPER", price: 22, photo: "assets/players/madrid-25.jpg" },
    { no: 28, name: "Madhur", pos: "FWD", age: 25, tier: "ELITE", price: 48, photo: "assets/players/madrid-28.jpg" },
    { no: 42, name: "Rohit Jadhav", pos: "GK", age: 28, tier: "PRO", price: 25, photo: "assets/players/madrid-42.jpg" },
    { no: 55, name: "Eeshan Patankar", pos: "DEF", age: 21, tier: "PRO", price: 30, photo: "assets/players/madrid-55.jpg" },
    { no: 56, name: "Maaz Said Ustad", pos: "DEF", age: 16, tier: "JUNIORS", price: 14, photo: "assets/players/madrid-56.jpg" },
    { no: 58, name: "Venkatesh Gangadhar…", pos: "FWD", age: 16, tier: "JUNIORS", price: 11, photo: "assets/players/madrid-58.jpg" },
    { no: 65, name: "Mujtaba Karpude", pos: "MID", age: 28, tier: "PRO", price: 25, photo: "assets/players/madrid-65.jpg" },
    { no: 66, name: "Faizan Qureshi", pos: "DEF", age: 20, tier: "ELITE", price: 12, photo: "assets/players/madrid-66.jpg" }
  ] }
};
} catch (err) { console.error("LFCL: squad-data.js failed", err); }


/* ==========================================================================
   PLAYER FULL NAMES  (merged from player-names.js)
   Each part runs in its own try-block, so one problem can never stop the others.
   ========================================================================== */
try {
/* LFCL — full player names.
   The auction PDF itself cuts 21 long names with "..". Type each full name between the quotes
   (keep the quotes and the comma). Example:   2: "First Middle Last",
   Empty "" = the site shows only the complete words from the PDF (no ".."). Key = jersey number. */
window.LFCL_FULL_NAMES = {
  2: "",   // ARSENAL — PDF shows: Purushottam Sanjay K..
  3: "",   // JUVENTUS — PDF shows: VISHWAJEET VISHWA..
  8: "",   // JUVENTUS — PDF shows: AHEMADKHAN SALIM..
  9: "",   // BORUSSIA DORTMUND — PDF shows: Suryawanshi Shriniva..
  19: "",   // BARCELONA — PDF shows: Karpude Sheriyaar Dil..
  20: "",   // JUVENTUS — PDF shows: Tattapure Jafar Gausp..
  22: "",   // BORUSSIA DORTMUND — PDF shows: Aryan channappa kaja..
  27: "",   // BORUSSIA DORTMUND — PDF shows: Shirish shivaji Surayw..
  35: "",   // AC MILAN — PDF shows: Darshan natwarlal day..
  37: "",   // PARIS SAINT-GERMAIN — PDF shows: Darshan Padmakar Ma..
  40: "",   // PARIS SAINT-GERMAIN — PDF shows: Sangharsh Anil Pendh..
  46: "",   // ARSENAL — PDF shows: Rameshwar (Robin) S..
  48: "",   // JUVENTUS — PDF shows: GAURAV SIDDRAM LA..
  49: "",   // MANCHESTER UNITED — PDF shows: YASHWARDHAN NILE..
  51: "",   // BORUSSIA DORTMUND — PDF shows: Sheikh Shahrukh Abd..
  57: "",   // JUVENTUS — PDF shows: Shaikh Mohammad Sh..
  58: "",   // REAL MADRID — PDF shows: Venkatesh Gangadhar..
  69: "",   // JUVENTUS — PDF shows: Shaikh Sufiyaan Shaik..
  76: "",   // BORUSSIA DORTMUND — PDF shows: JANAK RATIKANT GH..
  77: "",   // JUVENTUS — PDF shows: Qureshi Taufeeque Ab..
  79: "",   // PARIS SAINT-GERMAIN — PDF shows: Qureshi Rehan Abdul ..
};
} catch (err) { console.error("LFCL: player-names.js failed", err); }

/* ==========================================================================
   2. RESULTS ENGINE
   Reads the scores written by results.html (results-data.js) and shares them
   with the Fixtures cards, Match Centre, Points Table and Playoff bracket.
   Only the final score is stored: "2-1".  A level playoff may add penalties:
   "1-1 (4-3)".  No scorers, no minutes, no player of the match.
   ========================================================================== */
(function () {
  'use strict';
  /* the official LFCL fixture sheet: [match no., round, home team, away team] — do not change */
  var FIXTURES = [
    [1, 1, 'Borussia Dortmund', 'Juventus'], [2, 1, 'Arsenal', 'Real Madrid'], [3, 1, 'Man United', 'FC Barcelona'], [4, 1, 'AC Milan', 'Paris Saint-Germain'],
    [5, 2, 'FC Barcelona', 'Juventus'], [6, 2, 'Borussia Dortmund', 'Real Madrid'], [7, 2, 'Paris Saint-Germain', 'Arsenal'], [8, 2, 'AC Milan', 'Man United'],
    [9, 3, 'Borussia Dortmund', 'Man United'], [10, 3, 'Arsenal', 'AC Milan'], [11, 3, 'Juventus', 'FC Barcelona'], [12, 3, 'Real Madrid', 'Paris Saint-Germain'],
    [13, 4, 'Borussia Dortmund', 'AC Milan'], [14, 4, 'Man United', 'Paris Saint-Germain'], [15, 4, 'Arsenal', 'FC Barcelona'], [16, 4, 'Juventus', 'Real Madrid'],
    [17, 5, 'Borussia Dortmund', 'Paris Saint-Germain'], [18, 5, 'AC Milan', 'FC Barcelona'], [19, 5, 'Man United', 'Real Madrid'], [20, 5, 'Juventus', 'Arsenal'],
    [21, 6, 'Borussia Dortmund', 'FC Barcelona'], [22, 6, 'Paris Saint-Germain', 'Juventus'], [23, 6, 'AC Milan', 'Real Madrid'], [24, 6, 'Man United', 'Arsenal'],
    [25, 7, 'Real Madrid', 'AC Milan'], [26, 7, 'Juventus', 'Man United'], [27, 7, 'Borussia Dortmund', 'Arsenal'], [28, 7, 'FC Barcelona', 'Paris Saint-Germain']
  ];
  var PLAYOFFS = [[29, 'Qualifier 1'], [30, 'Eliminator'], [31, 'Qualifier 2'], [32, 'Grand Final']];

  /* "2-1"  "2:1"  "2 – 1"  "1-1 (4-3)"  ->  { hg, ag, hp, ap }   (null when it is not a valid score) */
  var RX = /^\s*(\d{1,2})\s*[-:–—]\s*(\d{1,2})\s*(?:\(\s*(\d{1,2})\s*[-:–—]\s*(\d{1,2})\s*\))?\s*$/;
  function parse(v) {
    if (Array.isArray(v)) v = v[0] + '-' + v[1];
    var m = RX.exec(String(v == null ? '' : v));
    if (!m) return null;
    return { hg: +m[1], ag: +m[2], hp: m[3] != null ? +m[3] : null, ap: m[4] != null ? +m[4] : null };
  }
  function build() {
    var raw = window.LFCL_RESULTS || {};
    var all = FIXTURES.map(function (f) { return { n: f[0], round: f[1], home: f[2], away: f[3], stage: '' }; })
      .concat(PLAYOFFS.map(function (p) { return { n: p[0], round: 0, home: '', away: '', stage: p[1] }; }));
    return all.map(function (f) {
      var s = parse(raw[f.n]);
      return { n: f.n, round: f.round, stage: f.stage, home: f.home, away: f.away, played: !!s,
        hg: s ? s.hg : null, ag: s ? s.ag : null, hp: s ? s.hp : null, ap: s ? s.ap : null };
    });
  }
  var cache = null;
  function data() { return cache || (cache = build()); }
  window.LFCL = {
    parse: parse,
    fixtures: FIXTURES.map(function (f) { return { n: f[0], round: f[1], home: f[2], away: f[3] }; }),
    playoffs: PLAYOFFS.map(function (p) { return { n: p[0], stage: p[1] }; }),
    rounds: (function () { var r = []; FIXTURES.forEach(function (f) { (r[f[1] - 1] = r[f[1] - 1] || []).push(f[2] + '|' + f[3]); }); return r; })(),
    matches: function () { return data(); },
    match: function (n) { return data().filter(function (m) { return m.n === +n; })[0] || null; },
    refresh: function () { cache = null; try { window.dispatchEvent(new CustomEvent('lfcl:results')); } catch (e) { } }
  };
})();

/* ==========================================================================
   3. WEBSITE
   ========================================================================== */
(function () {
'use strict';
/* ==========================================================================
   LFCL Season 1 — interactions & animation engine
   v8 · performance + bug-fix build

   What changed vs. v7 (short list):
   - Crest fallback is now ONE delegated handler (the old inline onerror in the
     fixtures threw "URL is not a constructor", so broken crests never recovered).
   - Owner/organiser photo click no longer opens a profile modal AND the lightbox
     at the same time; scroll-lock is reference-counted (closing one layer no
     longer unlocks page scroll while another is still open).
   - Photos inside the profile modals can open the lightbox (stopPropagation bug).
   - Quiz "Next" no longer fires the "LET THE GAME BEGIN" toast + confetti.
   - Quiz stage no longer indexes images that do not exist; stage rotation stops
     when the quiz is off-screen.
   - Fixture list matches the official LFCL fixture sheet exactly.
   - Auction countdown is pinned to 25 Nov 2026 18:30 IST for every visitor.
   - Loader can never get stuck (safety timeout) and is removed from the DOM.
   - Hover/tilt no longer inherits the reveal stagger delay (cards felt laggy).
   - Dead code (coverflow / parallax with no matching markup) removed.
   ========================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
const finePointer = matchMedia('(hover:hover) and (pointer:fine)').matches;
const fine = matchMedia('(hover:hover) and (pointer:fine) and (min-width:1100px)').matches && !reduce;
const rand = (a, b) => a + Math.random() * (b - a);
const PALETTE = ['#f7c75e', '#ffe9a8', '#ffffff', '#d9a63a', '#7fa8ff', '#2f6bff', '#fff3c4'];
const debounce = (fn, ms = 150) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };

/* ---------- reference-counted page scroll lock (modals + lightbox share it) ---------- */
const scrollLock = (() => {
  let n = 0;
  return {
    add() { if (n++ === 0) { document.body.classList.add('profile-scroll-locked'); try { window.lenis && window.lenis.stop(); } catch (e) { } } },
    remove() { if (n > 0 && --n === 0) { document.body.classList.remove('profile-scroll-locked'); try { window.lenis && window.lenis.start(); } catch (e) { } } }
  };
})();

/* ---------- club crest fallback (remote crest fails -> bundled local crest) ---------- */
(function crestFallback() {
  const recover = img => {
    if (!(img instanceof HTMLImageElement) || !img.dataset.fb) return;
    if (!img.dataset.fbTried) { img.dataset.fbTried = '1'; img.src = img.dataset.fb; }
    else img.hidden = true;
  };
  // error events do not bubble, but they can be captured on document
  document.addEventListener('error', e => recover(e.target), true);
  // images that already failed before this script ran
  $$('img[data-fb]').forEach(img => { if (img.complete && img.naturalWidth === 0 && img.currentSrc) recover(img); });
})();

/* ---------- background music (LFCL anthem, original file, looped) ---------- */
(function music() {
  const audio = $('#bgMusic'), btn = $('#musicToggle');
  const M = window.LFCLMusic = { attempt: () => Promise.resolve(true), enter: () => Promise.resolve() };
  if (!audio || !btn) return;
  const label = $('.mt-label', btn);
  const VOL = 1;
  let wantOn = true;       // visitor's intent: on until they press the button to mute
  let blocked = false;     // browser refused to autoplay with sound
  let fadeId = 0, resumeOnShow = false;

  const setUI = mode => {  // 'on' | 'off' | 'tap'
    btn.classList.toggle('is-on', mode === 'on');
    btn.classList.toggle('needs-tap', mode === 'tap');
    btn.setAttribute('aria-pressed', mode === 'on' ? 'true' : 'false');
    btn.setAttribute('aria-label', mode === 'on' ? 'Mute music' : 'Turn music on');
    label.textContent = mode === 'on' ? 'MUSIC ON' : mode === 'tap' ? 'TAP FOR MUSIC' : 'MUSIC OFF';
  };
  const fade = (to, ms, done) => {
    cancelAnimationFrame(fadeId);
    const from = audio.volume, t0 = performance.now();
    const step = now => {
      const k = Math.min(1, (now - t0) / ms);
      try { audio.volume = from + (to - from) * k; } catch (e) { /* iOS: fixed volume */ }
      if (k < 1) fadeId = requestAnimationFrame(step); else if (done) done();
    };
    fadeId = requestAnimationFrame(step);
  };
  // start playback; returns 'playing' | 'blocked' | 'error'
  const play = () => {
    audio.muted = false;
    try { audio.volume = 0; } catch (e) { /* ignore */ }
    let p;
    try { p = audio.play(); } catch (e) { p = Promise.reject(e); }
    return Promise.resolve(p).then(() => {
      blocked = false; wantOn = true; setUI('on'); fade(VOL, 1800); return 'playing';
    }, err => {
      if (err && err.name === 'NotAllowedError') { blocked = true; setUI('tap'); return 'blocked'; }
      setUI('off'); return 'error';
    });
  };

  // used by the loader: resolves false only when the browser blocked sound
  M.attempt = () => Promise.race([play(), new Promise(r => setTimeout(() => r('slow'), 2500))]).then(r => r !== 'blocked');
  M.enter = withSound => {
    if (withSound) return play();
    wantOn = false; setUI('off'); return Promise.resolve();
  };

  // top-bar toggle
  btn.addEventListener('click', () => {
    if (audio.paused) { wantOn = true; play(); return; }
    if (wantOn) {           // mute
      wantOn = false; setUI('off');
      fade(0, 400, () => { if (!wantOn) { audio.muted = true; audio.pause(); } });   // fully stop decoding while muted (saves battery); resumes from the same spot
    } else {                // unmute
      wantOn = true; audio.muted = false; setUI('on'); fade(VOL, 900);
    }
  });

  // safety net: if sound was blocked, the first real tap / key press starts it
  const unlock = e => {
    if (!blocked || !wantOn || !audio.paused) return;
    if (e.target && e.target.closest && e.target.closest('#musicToggle')) return;
    play().then(r => { if (r === 'playing') ['pointerdown', 'touchend', 'click', 'keydown'].forEach(t => removeEventListener(t, unlock, true)); });
  };
  ['pointerdown', 'touchend', 'click', 'keydown'].forEach(t => addEventListener(t, unlock, { capture: true, passive: true }));

  // pause while the tab is in the background, resume when it comes back
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { if (!audio.paused) { resumeOnShow = true; audio.pause(); } }
    else if (resumeOnShow) { resumeOnShow = false; audio.play().catch(() => { blocked = true; setUI('tap'); }); }
  });
})();

/* ---------- stadium intro  ->  merges into the home page ----------
   Floodlights ignite, the 8 team logos burst out, then the intro MERGES into the site: the logo docks into the
   navbar, the stadium photo dissolves into the hero background and the home page builds underneath.
   - The choreography only starts once its textures, logos and fonts are decoded (max 2.6 s), so it never plays half-loaded.
   - Music: the browser is asked to play it straight away (no button). If a browser blocks sound until a gesture,
     the first tap / key press anywhere starts it (see music()).  A tap also skips the intro.
   - Deep links (/#schedule) skip the intro and go straight to the section.
   Settings: PLAY_ONCE_PER_SESSION = true shows the intro only on the first visit of a browser tab. */
(function loader() {
  const PLAY_ONCE_PER_SESSION = false;
  const el = $('#loader'), root = document.documentElement;
  const MIN = reduce ? 500 : 4300;               // how long the choreography plays before it merges
  let merged = false, kicked = false, t0 = performance.now();
  let deep = null;
  try { if (location.hash.length > 1) deep = document.querySelector(location.hash); } catch (e) { /* invalid hash */ }
  let seen = false;
  try { seen = PLAY_ONCE_PER_SESSION && sessionStorage.getItem('lfcl-intro') === '1'; } catch (e) { }
  const unlock = () => { root.classList.remove('intro-lock', 'intro-calm'); document.body.classList.remove('intro-on'); try { window.lenis && window.lenis.start(); } catch (e) { } window.dispatchEvent(new Event('lfcl:merged')); };

  /* no intro: deep link, or already seen in this tab */
  if (!el || deep || seen) {
    if (el) el.remove();
    merged = true; document.body.classList.add('ready'); unlock();
    const go = () => { window.LFCLMusic.attempt(); if (deep) deep.scrollIntoView(); };
    if (document.readyState === 'complete') setTimeout(go, 350); else addEventListener('load', () => setTimeout(go, 450), { once: true });
    return;
  }
  try { sessionStorage.setItem('lfcl-intro', '1'); } catch (e) { }
  root.classList.add('intro-lock', 'intro-calm'); try { window.scrollTo(0, 0); } catch (e) { }

  /* wait (max 2.6 s) until everything the choreography needs is decoded, then let it play */
  const decode = img => (img.decode ? img.decode().catch(() => { }) : Promise.resolve());
  const ready = () => {
    const portrait = matchMedia('(max-aspect-ratio: 1/1)').matches;
    const jobs = ['assets/hero-stadium.jpg', portrait ? 'assets/intro-lights-portrait.webp' : 'assets/intro-lights.webp', 'assets/intro-flare.webp']
      .map(u => { const i = new Image(); i.src = u; return decode(i); });
    // the six club crests come from an outside server: wait for them only briefly, so a slow connection never delays the intro
    $$('img', el).forEach(i => {
      const p = i.complete ? decode(i) : new Promise(r => { i.addEventListener('load', r, { once: true }); i.addEventListener('error', r, { once: true }); });
      jobs.push(/^https?:/i.test(i.getAttribute('src') || '') ? Promise.race([p, new Promise(r => setTimeout(r, 900))]) : p);
    });
    if (document.fonts && document.fonts.ready) jobs.push(document.fonts.ready.catch(() => { }));
    return Promise.race([Promise.all(jobs), new Promise(r => setTimeout(r, 1800))]);
  };
  const begin = ready().then(() => { t0 = performance.now(); el.classList.add('go'); });

  const merge = fast => {
    if (merged) return; merged = true;
    el.classList.add('go');                      // a tap during the wait must still be able to leave
    try { window.scrollTo(0, 0); } catch (e) { }
    const D = reduce ? 0 : fast ? 700 : 1150;
    const navEl = $('nav.nav') || $('nav');
    if (navEl) navEl.classList.remove('scrolled');   // always dock into the full-size navbar logo (a restored scroll position must not shrink it)
    el.classList.add('merging'); root.classList.remove('intro-calm');   // the page underneath starts moving again
    // dock the intro logo into the navbar logo (FLIP): the hero is built underneath while it flies
    const logo = $('.ld-logo', el), tgt = $('nav .brand-logo img'), navLogo = $('nav .brand-logo');
    let flight = null;
    if (!reduce && logo && tgt && logo.animate) {
      const a = $('img', logo).getBoundingClientRect(), b = tgt.getBoundingClientRect();
      if (a.width && b.width) {
        const dx = (b.left + b.width / 2) - (a.left + a.width / 2), dy = (b.top + b.height / 2) - (a.top + a.height / 2), k = b.width / a.width;
        flight = logo.animate([{ transform: 'none', opacity: 1 }, { transform: `translate3d(${dx}px,${dy}px,0) scale(${k})`, opacity: 1 }],
          { duration: D, easing: 'cubic-bezier(.65,0,.2,1)', fill: 'forwards' });
      }
    }
    setTimeout(() => document.body.classList.add('ready'), reduce ? 0 : 170);   // hero text + crest start building now
    // hand-off: in ONE frame the real navbar logo appears exactly where the flying logo landed and the flying copy vanishes,
    // so there is never a double logo, a gap or a flash
    let handed = false;
    const handOff = () => {
      if (handed) return; handed = true;
      document.body.classList.remove('intro-on');
      if (logo) logo.style.visibility = 'hidden';
      if (navLogo && !reduce) { navLogo.classList.add('dock-pulse'); setTimeout(() => navLogo.classList.remove('dock-pulse'), 1000); }
      el.classList.add('done'); unlock();
      setTimeout(() => el.remove(), 500);           // removing it stops every intro animation for good
    };
    if (flight && flight.finished) flight.finished.then(() => requestAnimationFrame(handOff), () => handOff());
    setTimeout(handOff, D + 250);                   // safety net
  };
  const proceed = () => {
    if (kicked) return; kicked = true;
    window.LFCLMusic.attempt();                     // music starts with the lights (or on the first tap if the browser blocks sound)
    begin.then(() => setTimeout(() => merge(false), Math.max(0, MIN - (performance.now() - t0))));
  };
  el.addEventListener('click', () => merge(true));
  if (document.readyState === 'complete') setTimeout(proceed, 350);
  else addEventListener('load', () => setTimeout(proceed, 450), { once: true });
  setTimeout(proceed, 6000);                        // never stuck, even if `load` never fires
  setTimeout(() => merge(true), 14000);             // last-resort exit
})();

/* ---------- pause everything when the tab is hidden ---------- */
document.addEventListener('visibilitychange', () => document.documentElement.classList.toggle('tab-hidden', document.hidden));

/* ---------- cursor glow (desktop pointers only, one transform per frame) ---------- */
(function cursorGlow() {
  const glow = $('#cursorGlow');
  if (!glow || !finePointer || reduce) return;
  return;   // v50: pointer glow removed
  let gx = 0, gy = 0, queued = false;
  addEventListener('pointermove', e => {
    gx = e.clientX; gy = e.clientY;
    if (queued) return; queued = true;
    requestAnimationFrame(() => { queued = false; glow.style.transform = `translate3d(${gx}px,${gy}px,0) translate(-50%,-50%)`; });
  }, { passive: true });
})();

/* ---------- mobile menu ---------- */
(function menu() {
  const toggle = $('#menuToggle'), links = $('#navLinks');
  if (!toggle || !links) return;
  let openY = 0;
  const set = open => { if (open) openY = scrollY; links.classList.toggle('open', open); toggle.setAttribute('aria-expanded', String(open)); toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); };
  toggle.addEventListener('click', () => set(!links.classList.contains('open')));
  $$('.nav-links a').forEach(a => a.addEventListener('click', () => set(false)));
  document.addEventListener('click', e => { if (links.classList.contains('open') && !e.target.closest('.nav')) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && links.classList.contains('open')) { set(false); toggle.focus(); } });
  addEventListener('scroll', () => { if (links.classList.contains('open') && Math.abs(scrollY - openY) > 80) set(false); }, { passive: true });   // close the menu once the page really moves
})();

/* ---------- split-text heading animation ---------- */
function splitHeading(h) {
  return;   // v50: headings now rise as one line (smoother, ~1,000 fewer DOM nodes)
  if (h.dataset.split) return; h.dataset.split = 1;
  h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim()); // screen readers read the heading once, not letter by letter
  let n = 0;
  const walk = node => {
    [...node.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const f = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(w => {
          if (!w.trim()) { f.append(w); return; }
          const word = document.createElement('span'); word.className = 'w'; word.setAttribute('aria-hidden', 'true');
          [...w].forEach(ch => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = ch; s.style.setProperty('--d', (n++ * 28) + 'ms'); word.append(s); });
          f.append(word);
        });
        c.replaceWith(f);
      } else if (c.nodeType === 1 && c.tagName !== 'BR') walk(c);
    });
  };
  walk(h);
}
$$('main h2').forEach(splitHeading);

/* ---------- reveal on scroll ---------- */
$$('.guest-grid,.team-grid,.feature-grid,.contact-grid,.about-strip').forEach(g => [...g.children].forEach((c, i) => c.style.setProperty('--i', i)));
const revealIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target;
  el.classList.add('visible');
  revealIO.unobserve(el);
  // once the entrance has played, drop the stagger delay so hover / tilt respond instantly
  if (el.classList.contains('reveal')) setTimeout(() => el.classList.add('reveal-done'), 1300 + (+el.style.getPropertyValue('--i') || 0) * 120);
}), { threshold: .12 });
$$('.reveal,main h2').forEach(el => revealIO.observe(el));

/* ---------- animated counters (rAF, eased) ---------- */
const counterIO = new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return;
  counterIO.unobserve(en.target);
  const el = en.target, target = +el.dataset.count;
  if (reduce) { el.textContent = String(target).padStart(2, '0'); return; }
  const t0 = performance.now(), dur = 900;
  (function step(t) {
    const p = Math.min(1, (t - t0) / dur), eased = 1 - Math.pow(1 - p, 3);
    el.textContent = String(Math.round(target * eased)).padStart(2, '0');
    if (p < 1) requestAnimationFrame(step);
  })(t0);
}), { threshold: .5 });
$$('[data-count]').forEach(el => counterIO.observe(el));

/* ---------- typed rotating words (sleeps while the hero is off-screen) ---------- */
(function typed() {
  const el = $('#typed'); if (!el || reduce) return;
  const words = ['One unforgettable celebration.', 'One trophy to chase.', 'One roar from the stands.', 'One night of glory.'];
  let w = 0, i = 0, del = false, timer = 0, heroVisible = true;
  function tick() {
    timer = 0;
    if (!heroVisible || document.hidden) return;           // resume() restarts it
    const word = words[w]; i += del ? -1 : 1; el.textContent = word.slice(0, i);
    let d = del ? 28 : 60;
    if (!del && i === word.length) { del = true; d = 1700; }
    else if (del && i === 0) { del = false; w = (w + 1) % words.length; d = 380; }
    timer = setTimeout(tick, d);
  }
  const resume = () => { if (!timer && heroVisible && !document.hidden) timer = setTimeout(tick, 200); };
  const hero = $('#home');
  if (hero) new IntersectionObserver(es => { heroVisible = es[0].isIntersecting; resume(); }).observe(hero);
  document.addEventListener('visibilitychange', resume);
  tick();
})();

/* ---------- gold particle fields (hero + dark sections; desktop only) ---------- */
function initFxMain(cv) {
  if (reduce || matchMedia('(max-width:900px)').matches) return;
  const host = cv.parentElement, ctx = cv.getContext('2d');
  let W, H, parts = [], mouse = { x: -999, y: -999 }, vis = false, raf = 0;
  function size() {
    const r = host.getBoundingClientRect(); W = cv.width = r.width; H = cv.height = r.height;
    parts = Array.from({ length: Math.min(22, Math.floor(W * H / 52000)) }, mk);
  }
  function mk() {
    const kind = Math.random() < .35 ? 'star' : Math.random() < .5 ? 'dot' : 'rect';
    return { x: rand(0, W), y: rand(0, H), r: rand(1.2, 4), vx: rand(-.15, .15), vy: rand(-.5, -.08), c: PALETTE[Math.floor(rand(0, PALETTE.length))], kind, rot: rand(0, 6.28), vr: rand(-.03, .03), tw: rand(0, 6.28), a: rand(.35, .95) };
  }
  function star(x, y, r, rot) {
    ctx.beginPath();
    for (let i = 0; i < 8; i++) { const a = rot + i * Math.PI / 4, rad = i % 2 ? r * .35 : r * 1.8; ctx.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad); }
    ctx.closePath(); ctx.fill();
  }
  function frame() {
    raf = 0; if (!vis || document.hidden) return;
    ctx.clearRect(0, 0, W, H);
    for (const p of parts) {
      const dx = p.x - mouse.x, dy = p.y - mouse.y; let d = 0;
      if (Math.abs(dx) < 120 && Math.abs(dy) < 120) d = Math.hypot(dx, dy);
      if (d > 0 && d < 120) { const f = (120 - d) / 120; p.x += dx / d * f * 3.2; p.y += dy / d * f * 3.2; }
      p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.tw += .04;
      if (p.y < -12) { p.y = H + 12; p.x = rand(0, W); } if (p.x < -12) p.x = W + 12; if (p.x > W + 12) p.x = -12;
      ctx.globalAlpha = p.a * (.6 + .4 * Math.sin(p.tw)); ctx.fillStyle = p.c;
      if (p.kind === 'star') star(p.x, p.y, p.r, p.rot);
      else if (p.kind === 'dot') { ctx.beginPath(); ctx.arc(p.x, p.y, p.r * .7, 0, 6.28); ctx.fill(); }
      else { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillRect(-p.r, -p.r / 2, p.r * 2.2, p.r); ctx.restore(); }
    }
    ctx.globalAlpha = 1; raf = requestAnimationFrame(frame);
  }
  const wake = () => { if (!raf && vis && !document.hidden) raf = requestAnimationFrame(frame); };
  document.addEventListener('visibilitychange', wake);
  new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis) wake(); }).observe(host);
  addEventListener('resize', debounce(size, 200));
  if (finePointer) {
    host.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; }, { passive: true });
    host.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
  }
  size();
}

/* Particle fields run in a Web Worker on an OffscreenCanvas, so the main thread is not woken up
   60 times a second (that wake-up is what made every CSS animation on the page re-evaluate each frame). */
const FX_WORKER_SRC = `
const PALETTE=${JSON.stringify(PALETTE)};
const rand=(a,b)=>a+Math.random()*(b-a);
const raf=self.requestAnimationFrame?f=>self.requestAnimationFrame(f):f=>setTimeout(f,16);
const fields=[];
function mk(f){const kind=Math.random()<.35?'star':Math.random()<.5?'dot':'rect';
  return{x:rand(0,f.W),y:rand(0,f.H),r:rand(1.2,4),vx:rand(-.15,.15),vy:rand(-.5,-.08),c:PALETTE[Math.floor(rand(0,PALETTE.length))],kind,rot:rand(0,6.28),vr:rand(-.03,.03),tw:rand(0,6.28),a:rand(.35,.95)};}
function size(f,W,H){f.W=f.cv.width=W;f.H=f.cv.height=H;f.parts=Array.from({length:Math.min(22,Math.floor(W*H/52000))},()=>mk(f));}
function star(ctx,x,y,r,rot){ctx.beginPath();for(let i=0;i<8;i++){const a=rot+i*Math.PI/4,rad=i%2?r*.35:r*1.8;ctx.lineTo(x+Math.cos(a)*rad,y+Math.sin(a)*rad);}ctx.closePath();ctx.fill();}
function frame(f){f.raf=0;if(!f.vis)return;const ctx=f.ctx;ctx.clearRect(0,0,f.W,f.H);
  for(const p of f.parts){const dx=p.x-f.mx,dy=p.y-f.my;let d=0;
    if(Math.abs(dx)<120&&Math.abs(dy)<120)d=Math.hypot(dx,dy);
    if(d>0&&d<120){const k=(120-d)/120;p.x+=dx/d*k*3.2;p.y+=dy/d*k*3.2;}
    p.x+=p.vx;p.y+=p.vy;p.rot+=p.vr;p.tw+=.04;
    if(p.y<-12){p.y=f.H+12;p.x=rand(0,f.W);}if(p.x<-12)p.x=f.W+12;if(p.x>f.W+12)p.x=-12;
    ctx.globalAlpha=p.a*(.6+.4*Math.sin(p.tw));ctx.fillStyle=p.c;
    if(p.kind==='star')star(ctx,p.x,p.y,p.r,p.rot);
    else if(p.kind==='dot'){ctx.beginPath();ctx.arc(p.x,p.y,p.r*.7,0,6.28);ctx.fill();}
    else{ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.fillRect(-p.r,-p.r/2,p.r*2.2,p.r);ctx.restore();}}
  ctx.globalAlpha=1;f.raf=raf(()=>frame(f));}
onmessage=e=>{const m=e.data;
  if(m.t==='init'){const f={cv:m.canvas,ctx:m.canvas.getContext('2d'),vis:false,raf:0,mx:-999,my:-999,parts:[]};fields[m.id]=f;size(f,m.W,m.H);}
  else{const f=fields[m.id];if(!f)return;
    if(m.t==='size')size(f,m.W,m.H);
    else if(m.t==='mouse'){f.mx=m.x;f.my=m.y;}
    else if(m.t==='vis'){f.vis=m.v;if(m.v&&!f.raf)f.raf=raf(()=>frame(f));}}};
`;
let fxWorker = null;
const canOffscreen = typeof OffscreenCanvas !== 'undefined' && typeof Worker !== 'undefined' && typeof Blob !== 'undefined' &&
  'transferControlToOffscreen' in HTMLCanvasElement.prototype;
function initFx(cv, id) {
  if (reduce || matchMedia('(max-width:900px)').matches) return;
  if (!canOffscreen) return initFxMain(cv);
  const host = cv.parentElement, send = m => fxWorker.postMessage(Object.assign({ id }, m));
  const dims = () => { const r = host.getBoundingClientRect(); return { W: r.width, H: r.height }; };
  try {
    if (!fxWorker) fxWorker = new Worker(URL.createObjectURL(new Blob([FX_WORKER_SRC], { type: 'text/javascript' })));
    const off = cv.transferControlToOffscreen();
    fxWorker.postMessage(Object.assign({ id, t: 'init', canvas: off }, dims()), [off]);
  } catch (err) { return initFxMain(cv); }
  new IntersectionObserver(es => send({ t: 'vis', v: es[0].isIntersecting })).observe(host);
  addEventListener('resize', debounce(() => send(Object.assign({ t: 'size' }, dims())), 200));
  if (finePointer) {
    host.addEventListener('pointermove', e => { const r = host.getBoundingClientRect(); send({ t: 'mouse', x: e.clientX - r.left, y: e.clientY - r.top }); }, { passive: true });
    host.addEventListener('pointerleave', () => send({ t: 'mouse', x: -999, y: -999 }));
  }
}
/* v50: gold particle canvases removed (calmer, lighter) */

/* ---------- confetti cannon (canvas is only displayed while confetti is flying) ---------- */
const confetti = (function () {
  const cv = $('#confetti'); if (!cv) return () => {};
  const ctx = cv.getContext('2d'); let bits = [], run = false;
  const fit = () => { cv.width = innerWidth; cv.height = innerHeight; };
  fit(); addEventListener('resize', debounce(fit, 200)); cv.style.display = 'none';
  function loop() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    bits = bits.filter(b => b.y < cv.height + 30 && b.life > 0);
    for (const b of bits) {
      b.vy += .14; b.vx *= .992; b.x += b.vx; b.y += b.vy; b.rot += b.vr; b.life--;
      ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.rot); ctx.fillStyle = b.c; ctx.globalAlpha = Math.min(1, b.life / 40);
      if (b.round) { ctx.beginPath(); ctx.arc(0, 0, b.s / 2, 0, 6.28); ctx.fill(); } else ctx.fillRect(-b.s, -b.s / 2, b.s * 2, b.s);
      ctx.restore();
    }
    if (bits.length) requestAnimationFrame(loop);
    else { run = false; ctx.clearRect(0, 0, cv.width, cv.height); cv.style.display = 'none'; }
  }
  return function (x = innerWidth / 2, y = innerHeight * .6, n = 110) {
    if (reduce) return;
    for (let i = 0; i < n; i++) {
      const a = rand(-Math.PI * .95, -Math.PI * .05), sp = rand(5, 15);
      bits.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, s: rand(4, 9), c: PALETTE[Math.floor(rand(0, PALETTE.length))], rot: rand(0, 6), vr: rand(-.3, .3), life: rand(90, 170), round: Math.random() < .3 });
    }
    if (!run) { run = true; cv.style.display = 'block'; requestAnimationFrame(loop); }
  };
})();

/* ---------- scroll state: progress bar, nav style, active link (single rAF, no layout reads) ---------- */
const navLinks = $$('.nav-links a[href^="#"]');
const secs = navLinks.map(a => $(a.getAttribute('href'))).filter(Boolean);
const navEl = $('.nav'), progress = $('#scrollProgress');
let navCompact = false;

/* pause infinite CSS animations in sections that are off-screen (CSS does the pausing via .is-offscreen) */
const animIO = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('is-offscreen', !e.isIntersecting)), { rootMargin: '0px' });
$$('main>section,.ticker,.footer-sponsors').forEach(el => animIO.observe(el)); // pause animations of everything not actually on screen

const navIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-40% 0px -55% 0px' });
secs.forEach(sec => navIO.observe(sec));

let ticking = false, maxScroll = 0;
const measure = () => { maxScroll = document.documentElement.scrollHeight - innerHeight; };
measure();
// page height changes while lazy images load / panels open — observe instead of measuring on every scroll
if ('ResizeObserver' in window) new ResizeObserver(measure).observe(document.body); else addEventListener('load', measure);
addEventListener('resize', debounce(measure, 150));
function onScroll() {
  if (ticking) return; ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    if (progress) progress.style.transform = `scaleX(${maxScroll > 0 ? Math.min(1, scrollY / maxScroll) : 0})`;
    if (navEl) {                                   // slim glass pill once scrolled (hysteresis: no flicker around the threshold)
      const y = scrollY;
      if (!navCompact && y > 80) { navCompact = true; navEl.classList.add('scrolled'); }
      else if (navCompact && y < 30) { navCompact = false; navEl.classList.remove('scrolled'); }
    }
  });
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- 3D tilt (desktop pointers only) + magnetic buttons ---------- */
if (fine) {
  $$('.team-card,.contact-card,.feature,.strip-card,.intro-stat-card,.quiz-panel,.guest-card,.guest-chief').forEach(card => {
    let q = false, ex = 0, ey = 0;
    
    let cr = null;
    card.addEventListener('pointerenter', () => { cr = card.getBoundingClientRect(); }, { passive: true });
    card.addEventListener('pointerleave', () => { cr = null; }, { passive: true });
    card.addEventListener('pointermove', e => {
      ex = e.clientX; ey = e.clientY; if (q) return; q = true;
      requestAnimationFrame(() => {
        q = false;
        const r = cr || (cr = card.getBoundingClientRect());     // measured once per hover, not on every move
        const x = (ex - r.left) / r.width - .5, y = (ey - r.top) / r.height - .5;
        card.style.setProperty('--sx', (x * 100 + 50) + '%'); card.style.setProperty('--sy', (y * 100 + 50) + '%');
        /* v50: no 3D tilt - the CSS hover lift is calmer */
      });
    }, { passive: true });
    
  });
  /* v50: magnetic buttons removed */
}

/* ---------- toast ---------- */
let toastTimer;
function showToast(msg) {
  const t = $('#toast'); if (!t) return;
  t.textContent = msg; t.classList.add('show'); clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 1200);
}

/* ---------- quiz ---------- */
const questions = [
  { q: 'Which country won the 2022 FIFA World Cup?', a: ['France', 'Argentina', 'Brazil', 'Germany'], c: 1, why: 'Argentina beat France on penalties in Qatar.', img: 0 },
  { q: 'Which club won its first Champions League title in 2025?', a: ['Inter Milan', 'Arsenal', 'Paris Saint-Germain', 'Dortmund'], c: 2, why: 'PSG beat Inter Milan 5–0 in the 2025 final.', img: 4 },
  { q: 'Which club won the 2019 Champions League final in Madrid?', a: ['Tottenham', 'Liverpool', 'Ajax', 'Chelsea'], c: 1, why: 'Liverpool beat Tottenham 2–0 to win their sixth European Cup.', img: 2 },
  { q: 'Which club does Lamine Yamal play for?', a: ['Real Madrid', 'Valencia', 'Barcelona', 'Sevilla'], c: 2, why: 'Yamal came through La Masia and wears No. 10 at Barcelona.', img: 1 },
  { q: 'Which club is famously known as “The Old Lady”?', a: ['Juventus', 'Arsenal', 'Barcelona', 'AC Milan'], c: 0, why: 'Juventus is nicknamed La Vecchia Signora — The Old Lady.', img: 3 },
  { q: 'Who won the 2018 FIFA World Cup?', a: ['Croatia', 'Germany', 'France', 'Spain'], c: 2, why: 'France defeated Croatia 4–2 in the 2018 final.', img: 0 },
  { q: 'Which country hosted the 2014 FIFA World Cup?', a: ['South Africa', 'Brazil', 'Russia', 'Germany'], c: 1, why: 'Brazil hosted the 2014 tournament.', img: 4 }
];
let qi = 0, score = 0, answered = false;
const count = $('#quizCount'), scoreEl = $('#quizScore'), bar = $('#quizProgress'), question = $('#quizQuestion'),
  options = $('#quizOptions'), feedback = $('#quizFeedback'), next = $('#quizNext');
const stageImgs = $$('#quizStage img'); let stageIdx = 0, quizVisible = false;
function showStage(i) {
  if (!stageImgs.length) return;
  stageImgs[stageIdx].classList.remove('on');
  stageIdx = ((i % stageImgs.length) + stageImgs.length) % stageImgs.length;
  const el = stageImgs[stageIdx]; void el.offsetWidth; el.classList.add('on');
}
if (stageImgs.length && !reduce) {
  const quizSec = $('#quiz');
  if (quizSec) new IntersectionObserver(es => { quizVisible = es[0].isIntersecting; }).observe(quizSec);
  setInterval(() => { if (quizVisible && !document.hidden) showStage(stageIdx + 1); }, 6000);
}
function renderQuestion() {
  answered = false; const q = questions[qi];
  count.textContent = `QUESTION ${String(qi + 1).padStart(2, '0')} / ${String(questions.length).padStart(2, '0')}`;
  scoreEl.textContent = `SCORE ${score}`;
  bar.style.width = `${qi / questions.length * 100}%`; question.textContent = q.q; feedback.textContent = ''; next.disabled = true;
  next.textContent = qi === questions.length - 1 ? 'SEE MY SCORE →' : 'NEXT QUESTION →';
  options.innerHTML = ''; showStage(q.img);
  q.a.forEach((answer, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'quiz-option'; b.style.setProperty('--i', i);
    b.textContent = String.fromCharCode(65 + i) + '.  ' + answer; b.addEventListener('click', e => choose(i, e)); options.appendChild(b);
  });
}
function choose(i, e) {
  if (answered) return; answered = true; const q = questions[qi];
  [...options.children].forEach((b, n) => { b.disabled = true; if (n === q.c) b.classList.add('correct'); if (n === i && i !== q.c) b.classList.add('wrong'); });
  if (i === q.c) {
    score++; feedback.textContent = '✓ CORRECT! ' + q.why; feedback.style.color = 'var(--good)'; showToast('GOAL! ⚽');
    const r = e.currentTarget.getBoundingClientRect(); confetti(r.left + r.width / 2, r.top, 60);
  } else { feedback.textContent = '✕ NOT QUITE. ' + q.why; feedback.style.color = '#e0314f'; }
  scoreEl.textContent = `SCORE ${score}`; next.disabled = false;
}
next.addEventListener('click', () => {
  if (!answered && !next.dataset.done) return;
  if (next.dataset.done) { qi = 0; score = 0; delete next.dataset.done; renderQuestion(); return; }
  if (qi < questions.length - 1) { qi++; renderQuestion(); }
  else {
    bar.style.width = '100%'; count.textContent = 'CHALLENGE COMPLETE'; question.textContent = `YOU SCORED ${score} / ${questions.length}`; options.innerHTML = '';
    const pct = score / questions.length;
    feedback.textContent = pct === 1 ? 'PERFECT SCORE! YOU ARE A TRUE FOOTBALL CHAMPION. 🏆' : pct >= .6 ? 'GREAT FOOTBALL KNOWLEDGE! KEEP IT UP. ⚽' : 'GOOD TRY! COME BACK STRONGER. 💪';
    feedback.style.color = 'var(--ink2)'; next.textContent = 'PLAY AGAIN ↻'; next.dataset.done = 1; next.disabled = false;
    if (pct >= .6) { confetti(innerWidth * .3, innerHeight * .7, 140); setTimeout(() => confetti(innerWidth * .7, innerHeight * .7, 140), 250); }
  }
});
renderQuestion();

/* ---------- CTA buttons (quiz "Next" is excluded — it already has its own feedback) ---------- */
$$('.btn:not(.quiz-next)').forEach(btn => btn.addEventListener('click', e => {
  if (btn.getAttribute('href')?.startsWith('#')) return;
  showToast('LET THE GAME BEGIN! ⚽'); confetti(e.clientX, e.clientY, 50);
}));

/* ---------- team + organiser profile viewers (carousel modals) ---------- */
(function initProfileViewers() {
  const teamCards = $$('.team-card'), organiserCards = $$('.organiser-card');
  const teamModal = $('#teamProfileModal'), organiserModal = $('#organiserProfileModal');
  if (!teamModal || !organiserModal) return;
  const teamData = teamCards.map(card => {
    const img = card.querySelector('.team-emblem img');
    return {
      name: card.querySelector('h3')?.textContent.trim() || 'LFCL TEAM',
      crest: img?.getAttribute('src') || '', crestAlt: img?.getAttribute('alt') || 'Team crest', crestFb: img?.dataset.fb || '',
      owners: [...card.querySelectorAll('.owner-person')].map(p => ({
        name: p.querySelector('span')?.textContent.trim() || p.querySelector('img')?.alt || 'Team owner',
        photo: p.querySelector('img')?.getAttribute('src') || ''
      }))
    };
  });
  const organiserData = organiserCards.map(card => ({
    name: card.querySelector('h3')?.textContent.trim() || 'Tournament organiser',
    photo: card.querySelector('.organiser-photo')?.getAttribute('src') || '',
    phone: card.querySelector('b')?.textContent.trim() || '',
    href: card.getAttribute('href') || '#'
  }));
  let activeType = null, activeIndex = 0, lastFocus = null, touchStartX = 0, touchStartY = 0;
  const modals = { team: teamModal, organiser: organiserModal };
  const initials = name => name.split(/\s+/).filter(Boolean).slice(0, 2).map(part => Array.from(part)[0]).join('').toUpperCase() || 'LF';
  function setImage(container, src, name) {
    container.innerHTML = '';
    const initialsEl = () => { const f = document.createElement('div'); f.className = 'profile-initials'; f.textContent = initials(name); return f; };
    if (!src) { container.append(initialsEl()); return; }
    const img = document.createElement('img'); img.src = src; img.alt = name; img.decoding = 'async';
    img.addEventListener('error', () => img.replaceWith(initialsEl()), { once: true });
    container.append(img);
  }
  function renderTeam() {
    const data = teamData[activeIndex]; if (!data) return;
    $('#teamModalName').textContent = data.name;
    teamModal.querySelector('.profile-count').textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(teamData.length).padStart(2, '0')}`;
    const crest = $('#teamModalCrest');
    crest.onerror = () => {
      if (data.crestFb && crest.getAttribute('src') !== data.crestFb) { crest.src = data.crestFb; return; }
      crest.onerror = null; const f = document.createElement('div'); f.className = 'profile-initials'; f.textContent = initials(data.name); crest.parentElement.replaceChildren(f);
    };
    crest.src = data.crest; crest.alt = data.crestAlt;
    const people = $('#teamModalPeople'); people.innerHTML = '';
    data.owners.forEach((owner, i) => {
      const person = document.createElement('div'); person.className = 'profile-person'; person.style.animationDelay = `${i * 90}ms`;
      const photo = document.createElement('div'); photo.className = 'profile-person-photo'; setImage(photo, owner.photo, owner.name);
      const name = document.createElement('div'); name.className = 'profile-person-name'; name.textContent = owner.name;
      person.append(photo, name); people.append(person);
    });
    teamModal.querySelectorAll('.profile-arrow').forEach(b => b.hidden = teamData.length < 2);
  }
  function renderOrganiser() {
    const data = organiserData[activeIndex]; if (!data) return;
    $('#organiserModalName').textContent = data.name;
    organiserModal.querySelector('.profile-count').textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(organiserData.length).padStart(2, '0')}`;
    setImage($('#organiserModalPhoto'), data.photo, data.name);
    const call = $('#organiserModalCall'); call.href = /^tel:\+?[\d\s()-]{6,20}$/.test(String(data.href || '')) ? data.href : '#'; call.textContent = `CALL ${data.phone || 'ORGANISER'} `; { const arrow = document.createElement('span'); arrow.textContent = '↗'; call.append(arrow); }
    organiserModal.querySelectorAll('.profile-arrow').forEach(b => b.hidden = organiserData.length < 2);
  }
  function open(type, index) {
    if (activeType) close(true);
    lastFocus = document.activeElement; activeType = type; activeIndex = index;
    (type === 'team' ? renderTeam : renderOrganiser)();
    const modal = modals[type]; modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false'); scrollLock.add();
    requestAnimationFrame(() => modal.querySelector('.profile-dialog')?.focus());
  }
  function close(silent) {
    if (!activeType) return;
    const modal = modals[activeType]; modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true'); activeType = null; scrollLock.remove();
    if (!silent && lastFocus?.focus) lastFocus.focus();
  }
  function move(direction) {
    if (!activeType) return;
    const length = activeType === 'team' ? teamData.length : organiserData.length; if (length < 2) return;
    activeIndex = (activeIndex + direction + length) % length; (activeType === 'team' ? renderTeam : renderOrganiser)();
  }
  teamCards.forEach((card, i) => {
    card.setAttribute('tabindex', '0'); card.setAttribute('role', 'button'); card.setAttribute('aria-haspopup', 'dialog');
    card.setAttribute('aria-label', `Open ${teamData[i]?.name || 'team'} profile`);
    // a click on an owner's photo opens the photo lightbox instead of the profile
    card.addEventListener('click', e => { if (e.target.closest('.owner-person img')) return; open('team', i); });
    card.addEventListener('keydown', e => { if (e.target !== card) return; if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open('team', i); } });
  });
  organiserCards.forEach((card, i) => {
    card.setAttribute('aria-haspopup', 'dialog');
    card.addEventListener('click', e => { e.preventDefault(); if (e.target.closest('.organiser-photo')) return; open('organiser', i); });
  });
  Object.entries(modals).forEach(([type, modal]) => {
    modal.querySelector('.profile-close').addEventListener('click', () => close());
    modal.querySelector('.profile-prev').addEventListener('click', () => move(-1));
    modal.querySelector('.profile-next').addEventListener('click', () => move(1));
    modal.addEventListener('click', e => { if (e.target === modal) close(); });
    modal.addEventListener('touchstart', e => { if (activeType !== type) return; touchStartX = e.changedTouches[0].clientX; touchStartY = e.changedTouches[0].clientY; }, { passive: true });
    modal.addEventListener('touchend', e => {
      if (activeType !== type) return;
      const dx = e.changedTouches[0].clientX - touchStartX, dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.25) move(dx < 0 ? 1 : -1);
    }, { passive: true });
  });
  document.addEventListener('keydown', e => {
    if (!activeType) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); move(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); }
    else if (e.key === 'Tab') {                                   // keep keyboard focus inside the dialog
      const f = $$('button:not([hidden]),a[href]', modals[activeType]).filter(el => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1], dlg = modals[activeType].querySelector('.profile-dialog');
      if (e.shiftKey && (document.activeElement === first || document.activeElement === dlg)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();

/* ---------- full-size circular portrait lightbox ---------- */
(function initPortraitLightbox() {
  const layer = $('#portraitLightbox'), image = $('#portraitLightboxImage'), name = $('#portraitLightboxName');
  if (!layer || !image || !name) return;
  let previousFocus = null;
  function open(src, label, trigger) {
    if (!src) return;
    previousFocus = trigger || document.activeElement; image.src = src; image.alt = label || 'Enlarged profile photograph'; name.textContent = label || 'LFCL PROFILE';
    layer.classList.add('is-open'); layer.setAttribute('aria-hidden', 'false'); scrollLock.add(); layer.querySelector('button').focus();
  }
  function close() {
    if (!layer.classList.contains('is-open')) return;
    layer.classList.remove('is-open'); layer.setAttribute('aria-hidden', 'true'); scrollLock.remove(); image.removeAttribute('src');
    if (previousFocus && previousFocus.focus && document.contains(previousFocus)) previousFocus.focus();
  }
  document.addEventListener('click', e => {
    const photo = e.target.closest('.owner-person img, .organiser-photo, .profile-person-photo img, #organiserModalPhoto img');
    if (!photo) return;
    const label = photo.closest('.owner-person')?.querySelector('span')?.textContent || photo.closest('.profile-person')?.querySelector('.profile-person-name')?.textContent ||
      photo.closest('.organiser-card')?.querySelector('h3')?.textContent || $('#organiserModalName')?.textContent || photo.alt;
    open(photo.currentSrc || photo.src, label, photo.parentElement);
  });
  layer.querySelector('.portrait-lightbox-close').addEventListener('click', close);
  layer.addEventListener('click', e => { if (e.target === layer) close(); });
  document.addEventListener('keydown', e => { if (layer.classList.contains('is-open') && e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); close(); } }, true);
})();

/* ---------- auction countdown: 25 Nov 2026, 6:30 PM IST (same moment for every visitor) ---------- */
(function auctionCountdown() {
  const box = $('#auctionCount'); if (!box) return;
  const target = new Date('2026-11-25T18:30:00+05:30');
  const els = {}; box.querySelectorAll('b[data-u]').forEach(b => els[b.dataset.u] = b);
  const pad = n => String(n).padStart(2, '0');
  let timer = 0;
  function tick() {
    const diff = target - new Date();
    if (diff <= 0) {
      const over = new Date() - target; box.classList.add('is-live');
      if (over < 6 * 3600e3) box.innerHTML = '<span class="live-badge">● AUCTION LIVE NOW</span>';
      else {                                                       // auction finished: switch the whole banner to a clean "completed" state
        const bn = box.closest('.auction-banner');
        if (bn) {
          bn.classList.add('is-done');
          const set = (sel, html) => { const n = bn.querySelector(sel); if (n) n.innerHTML = html; };
          set('.auction-icon', '✅'); set('small', 'PLAYER AUCTION · SEASON 01');
          set('h3', 'AUCTION <b>COMPLETED</b>');
          set('p', 'The hammer fell on 25 November at 6:30 PM. All eight franchises have locked in their squads — now the football begins.');
        }
        box.innerHTML = '<span class="ab-chip"><i>✓</i>8 FRANCHISES</span><span class="ab-chip"><i>✓</i>SQUADS LOCKED</span><span class="ab-chip"><i>🔁</i>TRANSFER WINDOW · 21 DEC</span>';
      }
      clearInterval(timer); return;
    }
    const s = Math.floor(diff / 1000);
    els.d.textContent = pad(Math.floor(s / 86400)); els.h.textContent = pad(Math.floor(s % 86400 / 3600));
    els.m.textContent = pad(Math.floor(s % 3600 / 60)); els.s.textContent = pad(s % 60);
  }
  timer = setInterval(tick, 1000); tick();
})();

/* ---------- venue turf slideshow: automatic, one photo at a time ---------- */
(function turfSlideshow() {
  const root = $('#turfShow'); if (!root) return;
  const slides = $$('#turfShow .turf-slide'), dots = $$('#turfShow .turf-dot'), bar = $('#turfShow .turf-progress i');
  let cur = 0, timer = 0, busy = false;
  const restartBar = () => { root.classList.add('restart'); void root.offsetWidth; root.classList.remove('restart'); };
  function go(n) {
    n = (n + slides.length) % slides.length; if (n === cur || busy) return; busy = true;
    const old = slides[cur], nxt = slides[n];
    old.classList.remove('on'); old.classList.add('leaving');
    nxt.classList.remove('leaving'); void nxt.offsetWidth; nxt.classList.add('on');
    dots.forEach((d, i) => d.classList.toggle('on', i === n));
    cur = n; restartBar();
    setTimeout(() => { old.classList.remove('leaving'); busy = false; }, 1100);
  }
  dots.forEach((d, i) => d.addEventListener('click', () => { go(i); if (reduce) { clearInterval(timer); timer = setInterval(() => go(cur + 1), 5000); } }));
  if (reduce) timer = setInterval(() => go(cur + 1), 5000);
  else if (bar) bar.addEventListener('animationend', e => { if (e.animationName === 'turfProg') go(cur + 1); });
  let sx = 0, sy = 0;
  root.addEventListener('touchstart', e => { sx = e.changedTouches[0].clientX; sy = e.changedTouches[0].clientY; }, { passive: true });
  root.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) go(cur + (dx < 0 ? 1 : -1));
  }, { passive: true });
})();

/* ---------- tournament fixtures: 28 group matches (single round-robin) + 4 playoffs ---------- */
(function fixtures() {
  const toggle = $('#fixturesToggle'), panel = $('#fixturesPanel'), tabs = $('#fixtureTabs'), list = $('#fixtureList'), heading = $('#fixtureRoundHeading');
  if (!toggle || !panel || !tabs || !list || !heading) return;
  // reuse the crest source + fallback configured in the Teams section
  const clubs = {};
  $$('.team-card').forEach(card => {
    const title = card.querySelector('h3')?.textContent.trim().toLocaleLowerCase(), image = card.querySelector('.team-emblem img');
    if (!title || !image) return;
    const entry = { logo: image.getAttribute('src') || '', fallback: image.dataset.fb || '', alt: image.alt || `${title} crest` };
    if (title.includes('borussia dortmund')) clubs['Borussia Dortmund'] = entry;
    else if (title.includes('juventus')) clubs['Juventus'] = entry;
    else if (title.includes('arsenal')) clubs['Arsenal'] = entry;
    else if (title.includes('real madrid')) clubs['Real Madrid'] = entry;
    else if (title.includes('manchester united')) clubs['Man United'] = entry;
    else if (title.includes('barcelona')) clubs['FC Barcelona'] = entry;
    else if (title.includes('ac milan')) clubs['AC Milan'] = entry;
    else if (title.includes('paris saint-germain')) clubs['Paris Saint-Germain'] = entry;
  });
  /* Matches M1–M28 exactly as printed on the official LFCL fixture sheet (do not 'correct' without the organisers). */
  const rounds = (window.LFCL && window.LFCL.rounds && window.LFCL.rounds.length === 7) ? window.LFCL.rounds : [   // read from the fixtures list above (fallback = same sheet)
    ['Borussia Dortmund|Juventus', 'Arsenal|Real Madrid', 'Man United|FC Barcelona', 'AC Milan|Paris Saint-Germain'],
    ['FC Barcelona|Juventus', 'Borussia Dortmund|Real Madrid', 'Paris Saint-Germain|Arsenal', 'AC Milan|Man United'],
    ['Borussia Dortmund|Man United', 'Arsenal|AC Milan', 'Juventus|FC Barcelona', 'Real Madrid|Paris Saint-Germain'],
    ['Borussia Dortmund|AC Milan', 'Man United|Paris Saint-Germain', 'Arsenal|FC Barcelona', 'Juventus|Real Madrid'],
    ['Borussia Dortmund|Paris Saint-Germain', 'AC Milan|FC Barcelona', 'Man United|Real Madrid', 'Juventus|Arsenal'],
    ['Borussia Dortmund|FC Barcelona', 'Paris Saint-Germain|Juventus', 'AC Milan|Real Madrid', 'Man United|Arsenal'],
    ['Real Madrid|AC Milan', 'Juventus|Man United', 'Borussia Dortmund|Arsenal', 'FC Barcelona|Paris Saint-Germain']
  ];
  const knockout = [
    { name: 'QUALIFIER 1', a: '1st Place', b: '2nd Place', note: 'Winner advances directly to Final · Loser moves to Qualifier 2', n: 29 },
    { name: 'ELIMINATOR', a: '3rd Place', b: '4th Place', note: 'Winner advances to Qualifier 2 · Loser is eliminated', n: 30 },
    { name: 'QUALIFIER 2', a: 'Loser of Match 29', b: 'Winner of Match 30', note: 'Winner advances to Final · Loser is eliminated', n: 31 },
    { name: 'GRAND FINAL', a: 'Winner of Match 29', b: 'Winner of Match 31', note: 'The winner is crowned LFCL champion', n: 32 }
  ];
  const groups = rounds.map((matches, i) => ({ label: 'ROUND ' + (i + 1), title: 'GROUP STAGE · ROUND ' + (i + 1), matches: matches.map((pair, j) => { const [a, b] = pair.split('|'); return { a, b, n: i * 4 + j + 1 }; }) }));
  groups.push({ label: 'POINTS TABLE', title: 'POINTS TABLE', table: true });
  groups.push({ label: 'PLAYOFFS', title: 'PLAYOFF & KNOCKOUT STAGE', matches: knockout, playoff: true });
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* team colours (r,g,b) used to tint each side of a match card */
  const tint = { 'Borussia Dortmund': '253,225,0', 'Juventus': '215,218,228', 'Arsenal': '239,43,45', 'Real Madrid': '120,165,255', 'Man United': '224,48,30', 'FC Barcelona': '190,30,100', 'AC Milan': '214,18,46', 'Paris Saint-Germain': '45,100,235' };
  const tkey = n => { n = String(n).toUpperCase(); return n.includes('MILAN') ? 'milan' : n.includes('ARSENAL') ? 'arsenal' : (n.includes('PARIS') || n.includes('PSG')) ? 'psg' : (n.includes('MANCHESTER') || n.includes('UNITED')) ? 'united' : (n.includes('BARCELONA') || n.includes('BARCA')) ? 'barca' : n.includes('JUVENTUS') ? 'juve' : (n.includes('DORTMUND') || n.includes('BORUSSIA')) ? 'dortmund' : n.includes('MADRID') ? 'madrid' : ''; };
  let ownerMap = null;
  const ownerLine = name => {
    if (!ownerMap) { ownerMap = {}; $$('.team-card').forEach(c => { const k = tkey((($('h3', c) || {}).textContent) || ''); const o = $$('.owner-person span', c).map(x => x.textContent.trim()).filter(Boolean); if (k && o.length) ownerMap[k] = o.join(' & '); }); }
    const o = ownerMap[tkey(name)]; return o ? `<small class="fixture-owner">Owned by ${esc(o)}</small>` : '';
  };
  function teamMarkup(name, side) {
    const club = clubs[name];
    if (club) return `<div class="fixture-team ${side}"><img src="${esc(club.logo)}"${club.fallback ? ` data-fb="${esc(club.fallback)}"` : ''} alt="${esc(name)} logo" loading="lazy" decoding="async"><span><b>${esc(name)}</b>${ownerLine(name)}</span></div>`;
    return `<div class="fixture-team ${side}"><span class="fixture-placeholder-crest" aria-hidden="true">🏆</span><span><b>${esc(name)}</b></span></div>`;
  }
  function crestBg(name, side) {
    const club = clubs[name]; if (!club) return '';
    return `<i class="fm-bg ${side}" aria-hidden="true"><img src="${esc(club.logo)}"${club.fallback ? ` data-fb="${esc(club.fallback)}"` : ''} alt="" loading="lazy" decoding="async"></i>`;
  }
  let current = 0;
  /* ---------- playoff bracket (navy + gold, connectors drawn from real card positions) ---------- */
  const seed = t => {
    let m = t.match(/^(\d)(?:st|nd|rd|th)/); if (m) return `<i class="po-seed s${m[1]}">${m[1]}</i>`;
    m = t.match(/^(Winner|Loser) of Match (\d+)/); if (m) return `<i class="po-seed ${m[1] === 'Winner' ? 'sw' : 'sl'}">${m[1][0]}${m[2]}</i>`;
    return '<i class="po-seed">•</i>';
  };
  const place = { '1st Place': 'League leaders', '2nd Place': 'Runners-up', '3rd Place': 'Third place', '4th Place': 'Fourth place' };
  const ordn = ['1st', '2nd', '3rd', '4th'];
  const poCrest = (name, cls = 'po-crest') => { const c = clubs[name]; return c ? `<img class="${cls}" src="${esc(c.logo)}"${c.fallback ? ` data-fb="${esc(c.fallback)}"` : ''} alt="${esc(name)} logo" loading="lazy" decoding="async">` : ''; };
  /* the four playoff matches resolved from the table + any playoff results in results-data.js */
  function playoffState() {
    const t = computeTable(), top = t.played > 0 ? t.rows.slice(0, 4) : null;
    const rec = n => { const m = window.LFCL && window.LFCL.match(n); return m && m.played ? { hg: m.hg, ag: m.ag, hp: m.hp, ap: m.ap } : {}; };   // from results-data.js
    const play = (n, A, B) => {
      const r = rec(n), o = { n, a: A || null, b: B || null, played: false, side: null, win: null, lose: null };
      if (!A || !B || !isGoal(r.hg) || !isGoal(r.ag)) return o;
      o.played = true; o.ga = +r.hg; o.gb = +r.ag;
      if (o.ga !== o.gb) o.side = o.ga > o.gb ? 'a' : 'b';
      else if (isGoal(r.hp) && isGoal(r.ap) && +r.hp !== +r.ap) { o.pa = +r.hp; o.pb = +r.ap; o.side = o.pa > o.pb ? 'a' : 'b'; }
      if (o.side) { o.win = o.side === 'a' ? A : B; o.lose = o.side === 'a' ? B : A; }
      return o;
    };
    const m29 = play(29, top && top[0].name, top && top[1].name), m30 = play(30, top && top[2].name, top && top[3].name);
    const m31 = play(31, m29.lose, m30.win), m32 = play(32, m29.win, m31.win);
    return { top, played: t.played, m: { 29: m29, 30: m30, 31: m31, 32: m32 }, champion: m32.win };
  }
  /* one team row inside a playoff card: big crest + name + (score) — or the plain placeholder until the team is known */
  function poSlot(label, o, side, topRows) {
    const name = o[side], isA = side === 'a', win = o.side && (o.side === side), lose = o.side && !win;
    if (!name) return `<div class="po-slot">${seed(label)}<span><b>${esc(label)}</b>${place[label] ? `<small>${place[label]}</small>` : ''}</span></div>`;
    const k = place[label] ? parseInt(label, 10) - 1 : -1, row = k >= 0 && topRows ? topRows[k] : null;
    const sub = row ? `${ordn[k]} · ${row.pts} PTS · GD ${fmtGD(row.gd)}` : esc(label);
    const badge = k >= 0 ? `<i class="po-rk s${k + 1}">${k + 1}</i>` : `<i class="po-rk sw">${esc((label.match(/^(Winner|Loser) of Match (\d+)/) || [])[1] ? label[0] + label.match(/(\d+)$/)[1] : '•')}</i>`;
    const goals = o.played ? `<em class="po-goal${win ? ' w' : ''}">${isA ? o.ga : o.gb}${o.pa != null ? `<sup>${isA ? o.pa : o.pb}</sup>` : ''}</em>` : '';
    return `<div class="po-slot has-team${win ? ' is-win' : ''}${lose ? ' is-lose' : ''}"><span class="po-cw">${poCrest(name)}${badge}</span><span class="po-tx"><b>${esc(name)}</b><small>${sub}</small></span>${goals}</div>`;
  }
  const poCard = (m, cls, stage, chips, extra, o, labels, topRows) => `<div class="po-node po-${cls}"><article class="po-card${extra || ''}${o.played ? ' is-played' : ''}"><div class="po-head"><div><small class="po-stage">${stage}</small><h4>${esc(m.name)}</h4></div><span class="po-no">${o.played ? '<u>FT</u>' : ''}M${m.n}</span></div>${poSlot(labels[0], o, 'a', topRows)}<div class="po-vs"><em></em>VS<em></em></div>${poSlot(labels[1], o, 'b', topRows)}${o.played && o.win ? `<div class="po-adv">▲ ${esc(o.win)} ${o.pa != null ? `win ${o.pa}–${o.pb} on penalties` : 'advance'}</div>` : o.played ? '<div class="po-adv tie">Level — add penalties to decide</div>' : ''}<div class="po-chips">${chips}</div></article></div>`;
  function bracket() {
    const [q1, el, q2, fin] = knockout, ps = playoffState(), top = ps.top;
    const seeds = [0, 1, 2, 3].map(k => { const t = top && top[k]; return `<li class="po-seedchip${t ? ' has-team' : ''}"><i class="po-seed s${k + 1}">${k + 1}</i>${t ? poCrest(t.name) : ''}<span><b>${t ? esc(t.name) : ordn[k]}</b><small>${t ? `${t.pts} PTS · GD ${fmtGD(t.gd)}` : place[ordn[k] + ' Place']}</small></span></li>`; }).join('');
    const lead = !top ? 'after the 28 league matches' : ps.played < TOTAL_LEAGUE_MATCHES ? `live standings · ${ps.played}/${TOTAL_LEAGUE_MATCHES} played` : 'final league standings';
    const champ = ps.champion, m = ps.m;
    const sparks = '<i class="po-sp s1"></i><i class="po-sp s2"></i><i class="po-sp s3"></i><i class="po-sp s4"></i><i class="po-sp s5"></i><i class="po-sp s6"></i>';
    const trophy = `<div class="po-trophy-wrap" role="img" aria-label="LFCL Champions League trophy"><i class="po-halo"></i><span class="po-trophy-img"><img src="assets/trophy.webp" width="749" height="1419" alt="" loading="lazy" decoding="async"><i class="po-shine"></i></span>${sparks}</div>`;
    const confetti = Array.from({ length: 16 }, (_, i) => `<i class="po-cf c${i % 4}" style="--x:${(6 + i * 5.8) % 100}%;--d:${(i * 0.17).toFixed(2)}s"></i>`).join('');
    const champHtml = champ
      ? `<div class="po-node po-champ has-champ"><div class="po-champ-in"><div class="po-rays" aria-hidden="true"></div>${trophy}${poCrest(champ, 'po-champ-crest')}<b>${esc(champ)}</b><small>LFCL SEASON 01 CHAMPIONS</small><div class="po-confetti" aria-hidden="true">${confetti}</div></div></div>`
      : `<div class="po-node po-champ"><div class="po-champ-in"><div class="po-rays" aria-hidden="true"></div>${trophy}<b>LFCL CHAMPION</b><small>SEASON 01</small></div></div>`;
    return `<div class="po">
<div class="po-seeds"><div class="po-seeds-lead"><b>TOP 4 ADVANCE</b><small>${lead}</small></div><ol class="po-seedlist">${seeds}</ol></div>
<div class="po-legend"><span><i class="g"></i>Winner advances</span><span><i class="l"></i>Loser gets a second chance</span><span><i class="x"></i>Eliminated</span></div>
<div class="po-cols" aria-hidden="true"><span>STAGE 1</span><span>STAGE 2</span><span>THE FINAL</span><span>CHAMPION</span></div>
<div class="po-body"><svg class="po-lines" aria-hidden="true"></svg>`
      + poCard(q1, 'q1', 'STAGE 1', '<i class="up">▲ Winner → Final</i><i class="dn">▼ Loser → Qualifier 2</i>', '', m[29], [q1.a, q1.b], top)
      + poCard(el, 'el', 'STAGE 1', '<i class="up">▲ Winner → Qualifier 2</i><i class="out">✕ Loser eliminated</i>', '', m[30], [el.a, el.b], top)
      + poCard(q2, 'q2', 'STAGE 2', '<i class="up">▲ Winner → Final</i><i class="out">✕ Loser eliminated</i>', '', m[31], [q2.a, q2.b], top)
      + poCard(fin, 'fin', 'THE FINAL', '<i class="up">★ The winner lifts the trophy</i>', ' po-final', m[32], [fin.a, fin.b], top)
      + champHtml + `</div></div>`;
  }
  const rp = (pts, r = 14) => {
    let d = `M${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
      const l1 = Math.hypot(x1 - x0, y1 - y0), l2 = Math.hypot(x2 - x1, y2 - y1), k = Math.min(r, l1 / 2, l2 / 2);
      d += `L${x1 - (x1 - x0) / l1 * k} ${y1 - (y1 - y0) / l1 * k}Q${x1} ${y1} ${x1 + (x2 - x1) / l2 * k} ${y1 + (y2 - y1) / l2 * k}`;
    }
    const e = pts[pts.length - 1]; return d + `L${e[0]} ${e[1]}`;
  };
  let pbRO = null, pbIO = null;
  function drawBracket(animate) {
    const body = list.querySelector('.po-body'), svg = body && body.querySelector('.po-lines'); if (!svg) return;
    if (innerWidth <= 900) { svg.innerHTML = ''; return; }
    const R = body.getBoundingClientRect(), n = c => body.querySelector('.po-' + c);
    const box = c => { const r = n(c).getBoundingClientRect(); return { l: r.left - R.left, r: r.right - R.left, t: r.top - R.top, b: r.bottom - R.top, m: (r.top + r.bottom) / 2 - R.top }; };
    const sy = (c, i) => { const node = n(c), r = node.getBoundingClientRect(), s = node.querySelectorAll('.po-slot')[i], sr = s.getBoundingClientRect(); return (sr.top + sr.bottom) / 2 - R.top; };
    const q1 = box('q1'), el = box('el'), q2 = box('q2'), fin = box('fin'), ch = box('champ');
    const gx = q1.r + (q2.l - q1.r) / 2, fx1 = fin.l - 14, fx2 = fin.l - 32;
    const y1w = sy('q1', 0), y1l = sy('q1', 1);                       // outputs leave from the two slot rows
    const lines = [
      ['w', [[q1.r, y1w], [fx1, y1w], [fx1, sy('fin', 0)], [fin.l, sy('fin', 0)]], 0.15],
      ['l', [[q1.r, y1l], [gx, y1l], [gx, sy('q2', 0)], [q2.l, sy('q2', 0)]], 0.45],
      ['w', [[el.r, sy('el', 0)], [gx, sy('el', 0)], [gx, sy('q2', 1)], [q2.l, sy('q2', 1)]], 0.6],
      ['w', [[q2.r, q2.m], [fx2, q2.m], [fx2, sy('fin', 1)], [fin.l, sy('fin', 1)]], 1.05],
      ['g', [[fin.r, fin.m], [ch.l, ch.m]], 1.5]
    ];
    svg.setAttribute('viewBox', `0 0 ${R.width} ${R.height}`); svg.setAttribute('width', R.width); svg.setAttribute('height', R.height);
    svg.innerHTML = lines.map(([k, pts, dl], i) => {
      const d = rp(pts), a = pts[0], z = pts[pts.length - 1];
      return `<path class="po-glow ${k}" d="${d}"/><path class="po-p ${k}${animate ? ' draw' : ''}" style="--d:${dl}s" pathLength="1" d="${d}"/>`
        + `<circle class="po-port ${k}" cx="${a[0]}" cy="${a[1]}" r="3.4"/><circle class="po-port ${k}" cx="${z[0]}" cy="${z[1]}" r="3.4"/>`
        + (reduce ? '' : `<circle class="po-dot ${k}" r="3"><animateMotion dur="${3.2 + i * .3}s" begin="${(dl + 1).toFixed(2)}s" repeatCount="indefinite" path="${d}"/></circle>`);
    }).join('');
  }
  function watchBracket() {
    if (pbRO) pbRO.disconnect(); if (pbIO) pbIO.disconnect();
    const body = list.querySelector('.po-body'); if (!body) return;
    if ('ResizeObserver' in window) { let f = 0; pbRO = new ResizeObserver(() => { cancelAnimationFrame(f); f = requestAnimationFrame(() => drawBracket(false)); }); pbRO.observe(body); }
    if ('IntersectionObserver' in window) { const svg = body.querySelector('.po-lines'); pbIO = new IntersectionObserver(es => { try { es[0].isIntersecting ? svg.unpauseAnimations() : svg.pauseAnimations(); } catch (e) {} }); pbIO.observe(body); }
  }
  /* ---------- RESULTS -> POINTS TABLE (fully automatic) ----------
     Scores live in results-data.js (written by results.html).
     Win = 3 pts, Draw = 1 pt, Loss = 0.  GD = goals scored - goals conceded.
     Ranking: points, then GD, then goals scored, then wins. */
  const PTS_WIN = 3, PTS_DRAW = 1, PTS_LOSS = 0, TOTAL_LEAGUE_MATCHES = 28;
  const teamNames = Object.keys(tint).sort((a, b) => a.localeCompare(b));
  const isGoal = v => v != null && /^\d{1,2}$/.test(String(v).trim());
  const fmtGD = n => n > 0 ? '+' + n : n < 0 ? '\u2212' + Math.abs(n) : '0';
  const pairKey = (a, b) => [a, b].sort().join('|');
  const splitList = v => String(v || '').split(/[;,]/).map(x => x.trim()).filter(Boolean);
  function readResults() {                                       // every match, straight from results-data.js
    const L = window.LFCL; if (!L) return [];
    return L.matches().map(m => ({ n: m.n, round: m.round, home: m.home || '', away: m.away || '', hg: m.played ? m.hg : 0, ag: m.played ? m.ag : 0, played: m.played }));
  }
  /* every league fixture (played or not) keyed by round + the two teams */
  function resultMap() { const m = new Map(); readResults().forEach(r => { if (r.home && r.away) m.set(r.round + '|' + pairKey(r.home, r.away), r); }); return m; }
  /* one fixture seen from team `a`'s side:  { played, ga, gb, win:'a'|'b'|'d', margin } */
  function orient(r, a) {
    if (!r) return null;
    const o = { played: r.played };
    if (!r.played) return o;
    const flip = r.home !== a, ga = flip ? r.ag : r.hg, gb = flip ? r.hg : r.ag;
    return Object.assign(o, { ga, gb, win: ga > gb ? 'a' : ga < gb ? 'b' : 'd', margin: Math.abs(ga - gb) });
  }
  function resultFor(round, a, b) { return orient(resultMap().get(round + '|' + pairKey(a, b)), a); }
  function computeTable() {
    const rows = teamNames.map((name, i) => ({ name, i, mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0 })), by = {};
    rows.forEach(r => { by[r.name] = r; });
    let played = 0;
    readResults().forEach(r => {
      const h = by[r.home], a = by[r.away]; if (!r.played || !h || !a || h === a) return;
      played++; h.mp++; a.mp++; h.gf += r.hg; h.ga += r.ag; a.gf += r.ag; a.ga += r.hg;
      if (r.hg > r.ag) { h.w++; a.l++; h.pts += PTS_WIN; a.pts += PTS_LOSS; }
      else if (r.hg < r.ag) { a.w++; h.l++; a.pts += PTS_WIN; h.pts += PTS_LOSS; }
      else { h.d++; a.d++; h.pts += PTS_DRAW; a.pts += PTS_DRAW; }
    });
    rows.forEach(r => { r.gd = r.gf - r.ga; });
    rows.sort((x, y) => y.pts - x.pts || y.gd - x.gd || y.gf - x.gf || y.w - x.w || x.i - y.i);
    return { rows, played: Math.min(played, TOTAL_LEAGUE_MATCHES) };
  }
  function topFour() { const t = computeTable(); return { rows: t.rows.slice(0, 4), played: t.played, started: t.played > 0 }; }
  let lastOrder = teamNames.slice();                              // order last shown on screen (starts as the pre-match order)
  function pointsTable() {
    const { rows, played } = computeTable(), pct = Math.round(played / TOTAL_LEAGUE_MATCHES * 100);
    const zone = k => k < 2 ? 'q1' : k < 4 ? 'el' : 'out';
    const zoneTxt = { q1: 'Qualifier 1', el: 'Eliminator', out: 'Eliminated' };
    const crest = n => { const c = clubs[n]; return c ? `<img src="${esc(c.logo)}"${c.fallback ? ` data-fb="${esc(c.fallback)}"` : ''} alt="${esc(n)} logo" loading="lazy" decoding="async">` : '<span aria-hidden="true">🏆</span>'; };
    const num = (v, cls, label) => `<span class="pt-n ${cls}" role="cell" data-l="${label}" data-to="${v}">${v}</span>`;
    const body = rows.map((r, k) => `<div class="pt-row z-${zone(k)}${k === 1 || k === 3 ? ' pt-cut' : ''}" role="row" data-name="${esc(r.name)}" style="--i:${k};--tc:${tint[r.name] || '247,199,94'}">`
      + `<span class="pt-pos" role="cell"><b>${k + 1}</b></span>`
      + `<span class="pt-team" role="cell"><i class="pt-crest">${crest(r.name)}</i><span class="pt-name"><b>${esc(r.name)}</b><small>${ownerLine(r.name).replace(/<[^>]+>/g, '') || zoneTxt[zone(k)]}</small></span></span>`
      + num(r.mp, 'pt-mp', 'MP') + num(r.w, 'pt-w', 'W') + num(r.d, 'pt-d', 'D') + num(r.l, 'pt-l', 'L')
      + `<span class="pt-n pt-gd ${r.gd > 0 ? 'up' : r.gd < 0 ? 'dn' : ''}" role="cell" data-l="GD">${fmtGD(r.gd)}</span>`
      + `<span class="pt-pts" role="cell" data-l="PTS"><b data-to="${r.pts}">${r.pts}</b></span></div>`).join('');
    return `<div class="pt">
<div class="pt-bg" aria-hidden="true"><i class="pt-ring"></i><img src="assets/lfcl-logo.webp" alt="" loading="lazy" decoding="async"></div>
<div class="pt-banner"><img class="pt-logo" src="assets/lfcl-logo.webp" alt="LFCL logo" loading="lazy" decoding="async"><div class="pt-title"><small>LFCL · SEASON 01</small><b>LEAGUE <em>TABLE</em></b></div><div class="pt-prog" aria-label="${played} of ${TOTAL_LEAGUE_MATCHES} league matches played"><span>MATCHES PLAYED <strong>${played}<i>/</i>${TOTAL_LEAGUE_MATCHES}</strong></span><div class="pt-bar"><i style="--w:${pct}%"></i></div></div></div>
<div class="pt-table" role="table" aria-label="LFCL league points table">
<div class="pt-head" role="row"><span role="columnheader">#</span><span role="columnheader">TEAM</span><span role="columnheader" title="Matches played">MP</span><span role="columnheader" title="Wins">W</span><span role="columnheader" title="Draws">D</span><span role="columnheader" title="Losses">L</span><span role="columnheader" title="Goal difference (scored minus conceded)">GD</span><span role="columnheader" class="pt-h-pts" title="Points">PTS</span></div>
${body}</div>
<div class="pt-legend"><span><i class="q1"></i>1st – 2nd · Qualifier 1</span><span><i class="el"></i>3rd – 4th · Eliminator</span><span><i class="out"></i>5th – 8th · Eliminated</span></div>
<p class="pt-note">Win ${PTS_WIN} pts · Draw ${PTS_DRAW} pt · Loss ${PTS_LOSS} · Level on points? Goal difference (GD) decides · Top 4 move into the playoffs.</p>
</div>`;
  }
  function countUp() {
    if (reduce) return;
    $$('.pt [data-to]').forEach(el => {
      const to = +el.dataset.to || 0; if (!to) return;
      const t0 = performance.now(), dur = 900 + Math.min(to, 30) * 12;
      const step = now => { const k = Math.min(1, (now - t0) / dur); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
      el.textContent = '0'; requestAnimationFrame(step);
    });
  }
  /* Every time the table opens it re-reads all results, starts with the teams in their pre-match order and
     glides each one into its true position (rank numbers update on the way, ▲▼ chips show how far it moved). */
  function settleTable() {
    countUp();
    const order = computeTable().rows.map(r => r.name), els = $$('.pt-row', list);
    if (!els.length) return;
    const tops = els.map(e => e.offsetTop), base = teamNames.slice();
    els.forEach((el, newIdx) => {
      const oldIdx = base.indexOf(order[newIdx]), moved = oldIdx - newIdx;     // moved > 0 = climbed
      if (!moved) return;
      const delay = 900 + newIdx * 110, dur = 1100, pos = el.querySelector('.pt-pos b');
      const chip = document.createElement('u'); chip.className = 'pt-mv ' + (moved > 0 ? 'up' : 'dn'); chip.textContent = (moved > 0 ? '▲' : '▼') + Math.abs(moved); chip.setAttribute('aria-hidden', 'true');
      el.querySelector('.pt-pos').appendChild(chip);
      if (reduce || !el.animate) return;
      el.style.zIndex = moved > 0 ? 4 : 3; if (pos) pos.textContent = oldIdx + 1;
      setTimeout(() => { if (pos) pos.textContent = newIdx + 1; }, delay + dur * 0.5);
      const a = el.animate([{ transform: `translateY(${tops[oldIdx] - tops[newIdx]}px)` }, { transform: 'translateY(0)' }], { duration: dur, delay, easing: 'cubic-bezier(.22,.9,.25,1)', fill: 'backwards' });
      a.onfinish = a.oncancel = () => { el.style.zIndex = ''; };
      chip.animate([{ opacity: 0, transform: 'scale(.4)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 420, delay: delay + dur - 150, easing: 'cubic-bezier(.2,.9,.3,1.4)', fill: 'backwards' });
      if (moved > 0) el.animate([{ boxShadow: '0 6px 18px rgba(40,70,140,.09)' }, { boxShadow: '0 0 0 3px rgba(255,212,94,.8),0 14px 34px rgba(217,166,58,.45)', offset: .55 }, { boxShadow: '0 6px 18px rgba(40,70,140,.09)' }], { duration: 1500, delay: delay + 250, easing: 'ease-in-out', fill: 'backwards' });
    });
    lastOrder = order;
  }
  window.LFCLResults = { computeTable, resultFor, fmtGD, TOTAL: TOTAL_LEAGUE_MATCHES };      // used by the Match Centre
  function render(index) {
    current = index; const group = groups[index];
    $$('button', tabs).forEach((b, i) => { b.setAttribute('aria-selected', String(i === index)); b.tabIndex = i === index ? 0 : -1; });
    const at = $$('button', tabs)[index]; if (at) tabs.scrollTo({ left: Math.max(0, at.offsetLeft - (tabs.clientWidth - at.offsetWidth) / 2), behavior: reduce ? 'auto' : 'smooth' });
    panel.dataset.stage = group.playoff ? 'playoffs' : group.table ? 'points' : 'group'; panel.dataset.view = '';
    heading.innerHTML = `${group.playoff ? 'PLAYOFF BRACKET · ROAD TO THE FINAL' : group.table ? 'POINTS TABLE · LEAGUE STANDINGS' : group.title}<span>${group.playoff ? 'MATCHES 29–32' : group.table ? '8 TEAMS · 28 MATCHES' : '4 MATCHES'}</span>`;
    list.className = group.playoff ? 'fixture-list is-bracket' : group.table ? 'fixture-list is-table' : 'fixture-list'; if (!group.playoff && pbRO) { pbRO.disconnect(); pbRO = null; }
    if (group.table) { list.innerHTML = pointsTable(); requestAnimationFrame(settleTable); return; }
    if (group.playoff) { list.innerHTML = bracket(); requestAnimationFrame(() => { drawBracket(true); watchBracket(); }); return; }
    const res = resultMap();
    list.innerHTML = group.matches.map((m, i) => {
      const r = orient(res.get((index + 1) + '|' + pairKey(m.a, m.b)), m.a) || {}, sc = r.played ? r : null;
      const side = (s, base) => sc ? `${base} ${sc.win === 'd' ? 'is-draw' : sc.win === s ? 'is-win' : 'is-lose'}` : base;
      const vs = sc ? `<span class="fixture-vs is-score" role="text" aria-label="Full time: ${esc(m.a)} ${sc.ga}, ${esc(m.b)} ${sc.gb}"><b><em class="${sc.win === 'a' ? 'w' : ''}">${sc.ga}</em><i>–</i><em class="${sc.win === 'b' ? 'w' : ''}">${sc.gb}</em></b></span>` : '<span class="fixture-vs"><b>VS</b></span>';
      const verdict = sc ? (sc.win === 'd' ? 'Draw' : esc(sc.win === 'a' ? m.a : m.b) + ' win') : '';
      const foot = sc ? `<span class="fm-ft">FULL TIME · ${verdict}</span>` : '<span>Result awaited</span>';
      return `<article class="fixture-match${sc ? ' is-played win-' + sc.win : ''}" role="button" tabindex="0" aria-label="Match ${m.n}: ${esc(m.a)} versus ${esc(m.b)}${sc ? `, full time ${sc.ga} ${sc.gb}` : ''} — open ${sc ? 'the match report' : 'both line-ups'}" data-a="${esc(m.a)}" data-b="${esc(m.b)}" data-n="${m.n}" data-round="${index + 1}" style="--i:${i};--ca:${tint[m.a] || '247,199,94'};--cb:${tint[m.b] || '247,199,94'}">${crestBg(m.a, 'home')}${crestBg(m.b, 'away')}<div class="fm-top"><span class="fm-no">MATCH ${m.n}</span><span class="fm-meta">Group stage · Round ${index + 1}</span></div>${teamMarkup(m.a, side('a', 'home'))}${vs}${teamMarkup(m.b, side('b', 'away'))}<div class="fm-foot">${foot}<span class="fm-cta">${sc ? 'Match report' : 'See line-ups'} <i>→</i></span></div></article>`;
    }).join('');
  }
  groups.forEach((g, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'fixture-tab'; b.textContent = g.label;
    b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', i === 0 ? 'true' : 'false'); b.tabIndex = i === 0 ? 0 : -1;
    b.addEventListener('click', () => render(i)); tabs.appendChild(b);
  });
  tabs.addEventListener('keydown', e => {                          // arrow-key navigation between rounds
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return; e.preventDefault();
    const n = (current + (e.key === 'ArrowRight' ? 1 : -1) + groups.length) % groups.length; render(n); $$('button', tabs)[n].focus();
  });
  let firstRender = true;
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open)); panel.hidden = !open;
    if (open && firstRender) { render(0); firstRender = false; }
    if (open) panel.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
  });
  window.addEventListener('lfcl:results', () => { if (!panel.hidden && !firstRender) render(current); });      // scores refreshed -> redraw the open tab
})();

/* ---------- section height calibration for content-visibility (keeps #anchor jumps exact) ---------- */
(function calibrateSections() {
  const secs = $$('main>section:not(.hero),.footer-sponsors');
  if (!secs.length || !('contentVisibility' in document.documentElement.style)) return;
  function run() {
    const y = scrollY;
    secs.forEach(s => { s.style.contentVisibility = 'visible'; });
    const hs = secs.map(s => {                                      // one layout pass for all sections
      const cs = getComputedStyle(s);
      const extra =                                                  // intrinsic size always sizes the content box
        parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) + parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth);
      return Math.max(0, s.getBoundingClientRect().height - extra);
    });
    secs.forEach((s, i) => { s.style.contentVisibility = ''; if (hs[i]) s.style.setProperty('--cis', hs[i] + 'px'); });
    if (scrollY !== y) scrollTo(0, y);
  }
  if (document.readyState === 'complete') run(); else addEventListener('load', run, { once: true });
  addEventListener('resize', debounce(run, 500));
})();


/* ---------- fan-zone lyrics background: pause the roll while the section is off-screen ---------- */
(function lyricsBg() {
  const sec = document.getElementById('quiz'); if (!sec || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(es => es.forEach(e => sec.classList.toggle('is-off', !e.isIntersecting)), { rootMargin: '120px 0px' }).observe(sec);
})();


/* ==========================================================================
   SQUAD DATA — player names, ages, prices, photos  (merged from squad-data.js)
   Each part runs in its own try-block, so one problem can never stop the others.
   ========================================================================== */
/* player list: see PLAYERS section at the top of this file */


/* ==========================================================================
   SQUAD VIEW  (merged from squad.js)
   Each part runs in its own try-block, so one problem can never stop the others.
   ========================================================================== */
try {
/* ==========================================================================
   LFCL — SQUAD VIEW
   Adds a "MEET THE SQUAD" button to the owner/team profile modal. The button
   opens a full-screen squad page with all 10 players of that franchise
   (photo, number, position, age, category, auction price), a position filter,
   team-to-team navigation and a large player spotlight.
   Data: squad-data.js   ·   Styles: squad.css   ·   Photos: assets/players/
   ========================================================================== */
(function LFCLSquads() {
  'use strict';
  const DATA = window.LFCL_SQUADS;
  if (!DATA) return;
  // full names: use player-names.js when filled in; otherwise show only the complete words (never a dangling "…")
  const FULL = window.LFCL_FULL_NAMES || {};
  Object.keys(DATA).forEach(k => (DATA[k].players || []).forEach(p => {
    const f = (FULL[p.no] || '').trim();
    if (f) p.name = f;
    else if (/(…|\.\.)\s*$/.test(p.name)) p.name = p.name.replace(/\s*(…|\.\.)\s*$/, '').replace(/\s+\S+$/, '').trim();
  }));

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches && !reduce;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = n => String(n).padStart(2, '0');
  // share the page's reference-counted scroll lock when it exists
  const lock = (typeof scrollLock !== 'undefined') ? scrollLock : {
    n: 0,
    add() { if (this.n++ === 0) document.body.classList.add('profile-scroll-locked'); },
    remove() { if (this.n > 0 && --this.n === 0) document.body.classList.remove('profile-scroll-locked'); }
  };

  const POS_FULL = { GK: 'GOALKEEPER', DEF: 'DEFENDER', MID: 'MIDFIELDER', FWD: 'FORWARD' };
  const POS_ORDER = { GK: 0, DEF: 1, MID: 2, FWD: 3 };
  const FILTERS = [['ALL', 'ALL PLAYERS'], ['GK', 'GOALKEEPERS'], ['DEF', 'DEFENDERS'], ['MID', 'MIDFIELDERS'], ['FWD', 'FORWARDS']];

  // colour maths done here (not in CSS color-mix) so every browser shows the club theme
  const MIXES = [["a", "a", 18], ["a", "a", 20], ["a", "a", 24], ["a", "a", 30], ["a", "a", 34], ["a", "a", 45], ["a", "a", 48], ["a", "a", 55], ["b", "a", 26], ["bg2", "a", 55], ["bg2", "a", 65], ["bg2", "a", 92], ["bg3", "a", 92], ["glow", "a", 10], ["glow", "a", 26], ["glow", "a", 30], ["glow", "a", 32], ["glow", "a", 35], ["glow", "a", 45], ["glow", "a", 50], ["glow", "a", 60], ["glow", "a", 65], ["glow", "a", 70], ["glow", "w", 15], ["glow", "w", 25], ["glow", "w", 30], ["glow", "w", 40], ["glow", "w", 45], ["bg2", "a", 85], ["bg2", "a", 40], ["bg2", "a", 75], ["bg1", "a", 92], ["bg1", "a", 85], ["bg3", "a", 90], ["glow", "a", 15], ["glow", "a", 20], ["glow", "a", 55], ["glow", "a", 80]];
  const hexRgb = h => { h = h.replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; };
  const paintTheme = (el, cols) => {
    MIXES.forEach(([n, k, v]) => {
      const c = cols[n]; if (!c) return; const [r, g, b] = hexRgb(c); let out;
      if (k === 'a') out = `rgba(${r},${g},${b},${(v / 100).toFixed(2)})`;
      else { const t = k === 'w' ? 255 : 0, f = v / 100, m = x => Math.round(x * (1 - f) + t * f); out = `rgb(${m(r)},${m(g)},${m(b)})`; }
      el.style.setProperty(`--${n}-${k}${v}`, out);
    });
  };

  // per-club backdrop palette: [deep, rich, shadow, glow] — matches each club's real colours
  const THEME = {
    milan:     ['#3a0610', '#c8102e', '#1a0307', '#ff5a6b'],
    arsenal:   ['#3d0a10', '#d3161f', '#1c0508', '#ff7a7f'],
    psg:       ['#071445', '#1f4fd0', '#040b2c', '#6fa3ff'],
    united:    ['#4a0a0c', '#d3201a', '#210405', '#ff6a55'],
    barca:     ['#0b1450', '#a50044', '#060a30', '#f2b13c'],
    juve:      ['#111114', '#4a4c54', '#08080a', '#ffffff'],
    dortmund:  ['#2b2400', '#b89600', '#161200', '#ffe21a'],
    madrid:    ['#0a1a5e', '#3a64d0', '#050c33', '#d8eaff']
  };
  // tile / card palette per club: [start, end, text, muted text, accent, border, light chip, dark chip text, fact-box]
  const SQT = {
    milan:     ['#d4122e', '#7d0a1c', '#ffffff', '#ffe1e4', '#ffd0d6', 'rgba(255,255,255,.34)', '#ffd9dd', '#7d0a1c', 'rgba(255,255,255,.16)'],
    arsenal:   ['#ef2b2d', '#a30d12', '#ffffff', '#ffe6e6', '#ffe3a3', 'rgba(255,255,255,.34)', '#ffe9c2', '#8c0b10', 'rgba(255,255,255,.16)'],
    psg:       ['#2a63e6', '#0a2a86', '#ffffff', '#dbe6ff', '#ff9aa4', 'rgba(255,255,255,.34)', '#dbe6ff', '#0a2a86', 'rgba(255,255,255,.16)'],
    united:    ['#e0301e', '#a31010', '#ffffff', '#ffe5e0', '#ffe08a', 'rgba(255,255,255,.34)', '#ffe7a8', '#8a0d0d', 'rgba(255,255,255,.16)'],
    barca:     ['#b00a4e', '#0a479c', '#ffffff', '#ffe3ef', '#ffd24a', 'rgba(255,255,255,.34)', '#ffe08a', '#4a0020', 'rgba(255,255,255,.16)'],
    juve:      ['#34353b', '#0e0e10', '#ffffff', '#d9dbe3', '#ffffff', 'rgba(255,255,255,.42)', '#ffffff', '#111111', 'rgba(255,255,255,.14)'],
    dortmund:  ['#ffe21a', '#f2b705', '#14110a', '#4a3f08', '#3b3000', 'rgba(0,0,0,.22)', '#fff3a0', '#2a2200', 'rgba(0,0,0,.09)'],
    madrid:    ['#3f6bd8', '#1a3a96', '#ffffff', '#e3ecff', '#f6e2a2', 'rgba(255,255,255,.34)', '#e6f0ff', '#1a3a96', 'rgba(255,255,255,.16)']
  };


  const keyOf = name => {
    const n = name.toUpperCase();
    if (n.includes('MILAN')) return 'milan';
    if (n.includes('ARSENAL')) return 'arsenal';
    if (n.includes('PARIS') || n.includes('PSG')) return 'psg';
    if (n.includes('MANCHESTER') || n.includes('UNITED')) return 'united';
    if (n.includes('BARCELONA') || n.includes('BARCA')) return 'barca';
    if (n.includes('JUVENTUS')) return 'juve';
    if (n.includes('DORTMUND') || n.includes('BORUSSIA')) return 'dortmund';
    if (n.includes('MADRID')) return 'madrid';
    return '';
  };

  // team order follows the franchise cards on the page
  const teams = $$('.team-card').map(card => {
    const name = card.querySelector('h3')?.textContent.trim() || '';
    return { card, name, key: keyOf(name), imgEl: card.querySelector('.team-emblem img') };
  }).filter(t => DATA[t.key]);
  const teamModal = $('#teamProfileModal'), openBtn = $('#squadOpenBtn');
  if (!teams.length || !teamModal || !openBtn) return;

  /* ---------------------------------------------------------------- shell */
  const root = document.createElement('div');
  root.className = 'sq'; root.id = 'squadView';
  root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-hidden', 'true'); root.setAttribute('aria-labelledby', 'sqTitle');
  root.innerHTML = `
    <div class="sq-bg" aria-hidden="true">
      <i class="b1"></i><i class="b2"></i><i class="b3"></i>
      <svg class="sq-pitch" viewBox="0 0 1200 700" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="20" y="20" width="1160" height="660" rx="6"/><path d="M600 20V680"/><circle cx="600" cy="350" r="92"/><circle cx="600" cy="350" r="4" fill="currentColor"/>
        <rect x="20" y="190" width="190" height="320"/><rect x="20" y="280" width="72" height="140"/>
        <rect x="990" y="190" width="190" height="320"/><rect x="1108" y="280" width="72" height="140"/>
      </svg>
      <div class="sq-mark"><img alt=""></div>
    </div>
    <div class="sq-scroll" data-lenis-prevent>
      <header class="sq-top">
        <div class="sq-top-in">
          <button type="button" class="sq-btn sq-back" aria-label="Back to team owners"><span aria-hidden="true">‹</span><span class="lbl-d">BACK TO OWNERS</span><span class="lbl-m">BACK</span></button>
          <div class="sq-topname" aria-hidden="true"></div>
          <div class="sq-teamnav">
            <button type="button" class="sq-btn sq-round sq-tprev" aria-label="Previous team squad">‹</button>
            <span class="sq-tcount" aria-live="polite"></span>
            <button type="button" class="sq-btn sq-round sq-tnext" aria-label="Next team squad">›</button>
          </div>
          <button type="button" class="sq-btn sq-round sq-close" aria-label="Close squad">×</button>
        </div>
      </header>
      <div class="sq-wrap">
        <div class="sq-main"></div>
      </div>
    </div>
    <nav class="sq-dock" aria-label="Jump to another team squad"></nav>
    <div class="sq-spot" data-lenis-prevent aria-hidden="true">
      <div class="sq-spot-card" role="document">
        <img class="sq-spot-crest" alt="" aria-hidden="true"><div class="sq-spot-big" aria-hidden="true"></div>
        <button type="button" class="sq-btn sq-round sq-spot-x" aria-label="Close player profile">×</button>
        <div class="sq-spot-photo"><img alt=""></div>
        <div class="sq-spot-body">
          <div class="sq-spot-top" style="--k:0"><span class="sq-spot-no"></span><span class="sq-tier"></span></div>
          <h3 style="--k:1"></h3>
          <p class="sq-spot-team" style="--k:2"><img alt=""><span></span></p>
          <div class="sq-facts" style="--k:3">
            <div class="sq-fact"><small>POSITION</small><b data-f="pos"></b></div>
            <div class="sq-fact"><small>AGE</small><b data-f="age"></b></div>
            <div class="sq-fact"><small>CATEGORY</small><b data-f="tier"></b></div>
            <div class="sq-fact gold"><small>AUCTION PRICE</small><b data-f="price"></b></div>
          </div>
          <div class="sq-spot-nav" style="--k:4">
            <button type="button" class="sq-btn sq-sp-prev" aria-label="Previous player">‹ PREV</button>
            <span class="sq-spot-count" aria-live="polite"></span>
            <button type="button" class="sq-btn sq-sp-next" aria-label="Next player">NEXT ›</button>
          </div>
        </div>
      </div>
    </div>`;
  document.body.appendChild(root);

  const main = $('.sq-main', root), scroller = $('.sq-scroll', root), spot = $('.sq-spot', root), dock = $('.sq-dock', root);
  const spotPhoto = $('.sq-spot-photo', spot), spotImg = $('img', spotPhoto), spotBody = $('.sq-spot-body', spot);

  // let the mouse wheel scroll inside the existing profile dialogs when Lenis smooth-scroll is active
  $$('.profile-dialog').forEach(d => d.setAttribute('data-lenis-prevent', ''));

  /* ---------------------------------------------------------------- state */
  let idx = 0, filter = 'ALL', visible = [], spotAt = 0, isOpen = false, lastFocus = null, raf = 0;

  const crestSrc = t => t.imgEl?.getAttribute('src') || '';
  const crestFb = t => t.imgEl?.dataset.fb || '';
  const initials = name => name.replace(/[^A-Za-z ]/g, '').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase() || 'LF';
  const sortedPlayers = sq => sq.players.slice().sort((a, b) => (POS_ORDER[a.pos] - POS_ORDER[b.pos]) || (a.no - b.no));

  function setCrest(img, t) {
    img.onerror = () => {
      const fb = crestFb(t);
      if (fb && img.getAttribute('src') !== fb) { img.src = fb; return; }
      img.onerror = null; img.hidden = true;
      const holder = img.parentElement;
      if (holder && holder.classList.contains('sq-crest') && !$('.sq-initials', holder)) {
        const f = document.createElement('span'); f.className = 'sq-initials'; f.textContent = initials(t.name); holder.append(f);
      }
    };
    img.hidden = false; img.src = crestSrc(t);
  }

  function prefetch(key) {
    const sq = DATA[key]; if (!sq || sq._warm) return; sq._warm = true;
    const run = () => sq.players.forEach(p => { const i = new Image(); i.decoding = 'async'; i.src = p.photo; });
    (window.requestIdleCallback || (f => setTimeout(f, 60)))(run);
  }

  /* ------------------------------------------------------------ team dock */
  teams.forEach((t, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'sq-dock-btn'; b.dataset.i = i;
    b.setAttribute('aria-label', `${DATA[t.key].name} squad`); b.title = DATA[t.key].name;
    const im = document.createElement('img'); im.alt = ''; im.decoding = 'async'; b.appendChild(im);
    dock.appendChild(b); setCrest(im, t);
  });

  /* --------------------------------------------------------------- render */
  function countUp(scope) {
    $$('[data-to]', scope).forEach(el => {
      const to = parseFloat(el.dataset.to), dec = +(el.dataset.dec || 0);
      const fmt = v => dec ? v.toFixed(dec) : String(Math.round(v));
      if (reduce) { el.textContent = fmt(to); return; }
      const t0 = performance.now() + 750, dur = 1200;
      el.textContent = fmt(0);
      const tick = now => {
        if (!isOpen || !el.isConnected) return;
        const p = Math.min(1, Math.max(0, (now - t0) / dur)), e = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(to * e);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  function render() {
    const t = teams[idx], sq = DATA[t.key], players = sortedPlayers(sq);
    root.style.setProperty('--a', sq.a); root.style.setProperty('--b', sq.b);
    const th = THEME[t.key] || THEME.milan; { const sp = SQT[t.key] || SQT.milan; ['s1','s2','sx','sm','sa','sb','cs','cd','sf'].forEach((k, n) => root.style.setProperty('--' + k, sp[n])); root.dataset.team = t.key; }
    root.style.setProperty('--bg1', th[0]); root.style.setProperty('--bg2', th[1]); root.style.setProperty('--bg3', th[2]); root.style.setProperty('--glow', th[3]); paintTheme(root, { a: sq.a, b: sq.b, bg1: th[0], bg2: th[1], bg3: th[2], glow: th[3] }); { const tn = $('.sq-topname', root); if (tn) tn.textContent = sq.name; } { const sc = $('.sq-spot-crest', root); if (sc) setCrest(sc, t); } { const h = sq.a.replace('#',''), L = (parseInt(h.slice(0,2),16)*299 + parseInt(h.slice(2,4),16)*587 + parseInt(h.slice(4,6),16)*114) / 1000; root.style.setProperty('--on', L > 150 ? '#10131c' : '#fff'); }
    $('.sq-tcount', root).textContent = `${pad(idx + 1)} / ${pad(teams.length)}`;
    $$('.sq-dock-btn', dock).forEach(b => { const on = +b.dataset.i === idx; b.classList.toggle('is-on', on); if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    setCrest($('.sq-mark img', root), t);

    const total = players.reduce((s, p) => s + p.price, 0);
    const avgAge = players.reduce((s, p) => s + p.age, 0) / players.length;
    const top = players.reduce((m, p) => (p.price > m.price ? p : m), players[0]);
    const ages = players.map(p => p.age);
    const counts = { ALL: players.length };
    players.forEach(p => { counts[p.pos] = (counts[p.pos] || 0) + 1; });
    const words = sq.name.split(/\s+/).map((w, k) => `<span class="w" style="--k:${k}"><b>${esc(w)}</b></span>`).join('');

    main.innerHTML = `
      <section class="sq-hero">
        <div class="sq-crest"><img alt="${esc(sq.name)} crest" decoding="async"></div>
        <div class="sq-title">
          <p class="sq-kicker">LFCL · SEASON 01 · OFFICIAL SQUAD</p>
          <h2 id="sqTitle" aria-label="${esc(sq.name)} squad">${words}</h2>
          <p class="sq-sub">MEET THE PLAYERS · <b>${players.length}</b> IN THE SQUAD</p>
          <p class="sq-lede">${esc(nice(sq.name))} left the auction with ${players.length} players and a bill of ${total} lakh. The biggest bid of the night: ${esc(top.name)}, at ${top.price} lakh.</p>
        </div>
      </section>
      <section class="sq-stats" aria-label="Squad statistics">
        <div class="sq-stat" style="--i:0"><small>SQUAD SIZE</small><b><i data-to="${players.length}">${players.length}</i></b><span>PLAYERS</span></div>
        <div class="sq-stat" style="--i:1"><small>TOTAL AUCTION SPEND</small><b><i data-to="${total}">${total}</i><em>LAKH</em></b><span>AVG ${(total / players.length).toFixed(1)} LAKH PER PLAYER</span></div>
        <div class="sq-stat" style="--i:2"><small>AVERAGE AGE</small><b><i data-to="${avgAge.toFixed(1)}" data-dec="1">${avgAge.toFixed(1)}</i><em>YRS</em></b><span>YOUNGEST ${Math.min(...ages)} · OLDEST ${Math.max(...ages)}</span></div>
        <div class="sq-stat" style="--i:3"><small>TOP BUY</small><b class="sm">${esc(top.name)}</b><span>${top.price} LAKH · #${top.no}</span></div>
      </section>
      <div class="sq-filters" role="tablist" aria-label="Filter players by position">
        ${FILTERS.filter(([k]) => counts[k]).map(([k, label]) => `<button type="button" class="sq-chip" role="tab" data-f="${k}" aria-selected="${k === 'ALL'}">${label}<i>${counts[k]}</i></button>`).join('')}
      </div>
      <div class="sq-grid is-anim" role="list">
        ${players.map((p, i) => card(p, i, sq)).join('')}
      </div>
      <p class="sq-hint">Tap any player to read their full profile</p>`;

    setCrest($('.sq-crest img', main), t);
    filter = 'ALL'; visible = players;
    countUp(main);
    prefetch(teams[(idx + 1) % teams.length].key);
  }

  const nice = n => String(n).toLowerCase().replace(/(^|[\s-])([a-z])/g, (m, a, b) => a + b.toUpperCase()).replace(/^Ac /, 'AC ').replace(/^Fc /, 'FC ');

  function card(p, i, sq) {
    const pos = p.role || POS_FULL[p.pos];
    const parts = p.name.split(' '), first = parts.length > 1 ? parts[0] : '', last = parts.length > 1 ? parts.slice(1).join(' ') : p.name;
    return `<article class="sq-card" role="listitem" tabindex="0" data-i="${i}" data-pos="${p.pos}" style="--i:${i}" aria-label="${esc(p.name)}, ${esc(pos)}, number ${p.no}. Open profile">
      <div class="sq-photo">
        <img src="${esc(p.photo)}" width="344" height="400" alt="${esc(p.name)} — ${esc(sq.name)}" decoding="async" data-ini="${esc(initials(p.name))}">
        <span class="sq-no">${pad(p.no)}</span>${p.tier ? `<span class="sq-tier t-${p.tier}">${p.tier}</span>` : ''}
      </div>
      <div class="sq-info">
        <h3>${first ? `<small>${esc(first)}</small>` : ''}<span>${esc(last)}</span></h3>
        <div class="sq-meta"><span class="sq-pos">${esc(pos)}</span><span class="sq-age"><b>${p.age}</b> YRS</span></div>
        <div class="sq-price"><small>SOLD FOR</small><b>${p.price}</b><em>LAKH</em></div>
      </div>
    </article>`;
  }

  // broken photo -> initials tile (error events do not bubble, so capture)
  root.addEventListener('error', e => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement) || !img.dataset.ini) return;
    const f = document.createElement('div'); f.className = 'sq-initials'; f.textContent = img.dataset.ini; img.replaceWith(f);
  }, true);

  /* --------------------------------------------------------------- filter */
  function applyFilter(f) {
    filter = f;
    const players = sortedPlayers(DATA[teams[idx].key]);
    visible = players.filter(p => f === 'ALL' || p.pos === f);
    $$('.sq-chip', main).forEach(c => c.setAttribute('aria-selected', String(c.dataset.f === f)));
    const grid = $('.sq-grid', main);
    let j = 0;
    $$('.sq-card', grid).forEach(c => {
      const on = f === 'ALL' || c.dataset.pos === f;
      c.classList.toggle('is-off', !on);
      if (on) c.style.setProperty('--j', j++);
    });
    grid.classList.remove('is-anim', 'is-refilter'); void grid.offsetWidth; grid.classList.add('is-anim', 'is-refilter');
  }

  /* ------------------------------------------------------------ spotlight */
  function fillSpot(animate) {
    const sq = DATA[teams[idx].key], p = visible[spotAt]; if (!p) return;
    const pos = p.role || POS_FULL[p.pos];
    spotImg.src = p.photo; spotImg.alt = `${p.name} — ${sq.name}`;
    $('.sq-spot-big', spot).textContent = p.no;
    $('.sq-spot-no', spot).textContent = `#${p.no}`;
    const tier = $('.sq-tier', spot); tier.className = 'sq-tier' + (p.tier ? ' t-' + p.tier : ''); tier.textContent = p.tier || 'LFCL'; tier.hidden = !p.tier;
    $('h3', spot).textContent = p.name;
    const timg = $('.sq-spot-team img', spot); setCrest(timg, teams[idx]); timg.alt = ''; $('.sq-spot-team span', spot).textContent = sq.name;
    $('[data-f="pos"]', spot).textContent = pos;
    $('[data-f="age"]', spot).textContent = `${p.age} YEARS`;
    $('[data-f="tier"]', spot).textContent = p.tier || '—';
    $('[data-f="price"]', spot).innerHTML = `${p.price}<em>LAKH</em>`;
    $('.sq-spot-count', spot).textContent = `${pad(spotAt + 1)} / ${pad(visible.length)}`;
    $$('.sq-sp-prev,.sq-sp-next', spot).forEach(b => { b.disabled = visible.length < 2; });
    if (animate && !reduce) {
      [spotPhoto, spotBody].forEach(el => { el.classList.remove('swap'); void el.offsetWidth; el.classList.add('swap'); });
    }
  }
  function openSpot(i, trigger) {
    spotAt = i; fillSpot(true);
    spot.classList.add('is-open'); spot.setAttribute('aria-hidden', 'false'); scroller.inert = true;
    spot.scrollTop = 0;
    spot._from = trigger || document.activeElement;
    requestAnimationFrame(() => $('.sq-spot-x', spot).focus());
  }
  function closeSpot() {
    if (!spot.classList.contains('is-open')) return;
    spot.classList.remove('is-open'); spot.setAttribute('aria-hidden', 'true'); scroller.inert = false;
    const f = spot._from; if (f && f.focus && document.contains(f) && f.offsetParent !== null) f.focus({ preventScroll: true });
  }
  function moveSpot(d) {
    if (visible.length < 2) return;
    spotAt = (spotAt + d + visible.length) % visible.length; fillSpot(true);
  }

  /* --------------------------------------------------------- open / close */
  let direct = false;                               // true when opened from the "View Squad" button (no owner profile behind it)
  function open(i, fromModal) {
    direct = !fromModal; root.classList.toggle('is-direct', direct);
    idx = i; lastFocus = fromModal ? teams[i].card : document.activeElement;
    lock.add();                                     // take our lock before the owner modal releases its own
    render(); isOpen = true; scroller.scrollTop = 0;
    root.classList.add('is-open'); root.setAttribute('aria-hidden', 'false');
    if (fromModal) teamModal.querySelector('.profile-close')?.click();
    requestAnimationFrame(() => $('.sq-close', root).focus({ preventScroll: true }));
  }
  function close(opts = {}) {
    if (!isOpen) return;
    closeSpot();
    isOpen = false;
    root.classList.remove('is-open'); root.setAttribute('aria-hidden', 'true');
    const back = opts.back && !direct;
    if (back) teams[idx].card.click();              // re-open that team's owner profile (takes its lock first)
    lock.remove();
    if (!back && lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  // "View Squad" button beside "Auction Summary": opens the same gold squad view, starting at the first team (the dock switches between all 8)
  const svBtn = document.getElementById('squadViewBtn');
  if (svBtn) {
    svBtn.addEventListener('click', () => open(0, false));
    svBtn.addEventListener('pointerenter', () => prefetch(teams[0].key), { passive: true, once: true });
  }
  // lets other sections open a team's squad straight on one player's profile
  window.LFCLSquadView = {
    open: i => open(i || 0, false),
    openPlayer(key, no) {
      const i = teams.findIndex(t => t.key === key); if (i < 0) return;
      open(i, false);
      setTimeout(() => { const j = visible.findIndex(p => p.no === no); if (j >= 0) openSpot(j, document.activeElement); }, reduce ? 40 : 520);
    }
  };
  function goTo(i) {
    idx = (i + teams.length) % teams.length;
    closeSpot(); render(); scroller.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  }
  function go(d) { goTo(idx + d); }

  /* --------------------------------------------------------------- events */
  openBtn.addEventListener('click', () => {
    const name = $('#teamModalName')?.textContent.trim();
    const i = teams.findIndex(t => t.name === name);
    if (i >= 0) open(i, true);
  });
  // warm the photo cache for whichever team's owner profile is showing
  const nameEl = $('#teamModalName');
  if (nameEl) {
    const warm = () => { const t = teams.find(x => x.name === nameEl.textContent.trim()); if (t) prefetch(t.key); };
    new MutationObserver(warm).observe(nameEl, { childList: true, characterData: true, subtree: true });
    openBtn.addEventListener('pointerenter', warm, { passive: true });
  }

  dock.addEventListener('click', e => { const b = e.target.closest('.sq-dock-btn'); if (b && +b.dataset.i !== idx) goTo(+b.dataset.i); });
  $('.sq-back', root).addEventListener('click', () => close({ back: true }));
  $('.sq-close', root).addEventListener('click', () => close());
  $('.sq-tprev', root).addEventListener('click', () => go(-1));
  $('.sq-tnext', root).addEventListener('click', () => go(1));
  $('.sq-spot-x', spot).addEventListener('click', closeSpot);
  $('.sq-sp-prev', spot).addEventListener('click', () => moveSpot(-1));
  $('.sq-sp-next', spot).addEventListener('click', () => moveSpot(1));
  spot.addEventListener('click', e => { if (e.target === spot) closeSpot(); });

  main.addEventListener('click', e => {
    const chip = e.target.closest('.sq-chip'); if (chip) { applyFilter(chip.dataset.f); return; }
    const c = e.target.closest('.sq-card'); if (!c) return;
    const p = sortedPlayers(DATA[teams[idx].key])[+c.dataset.i];
    openSpot(Math.max(0, visible.indexOf(p)), c);
  });
  main.addEventListener('keydown', e => {
    const c = e.target.closest?.('.sq-card');
    if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); c.click(); }
  });

  // 3-D tilt that follows the pointer (mouse only)
  if (fine) {
    main.addEventListener('pointermove', e => {
      const c = e.target.closest('.sq-card'); if (!c || e.pointerType !== 'mouse') return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        c.classList.add('is-tilting');
        c.style.setProperty('--ry', ((px - .5) * 11).toFixed(2) + 'deg');
        c.style.setProperty('--rx', ((.5 - py) * 11).toFixed(2) + 'deg');
        c.style.setProperty('--mx', (px * 100).toFixed(1) + '%'); c.style.setProperty('--my', (py * 100).toFixed(1) + '%');
      });
    });
    main.addEventListener('pointerout', e => {
      const c = e.target.closest('.sq-card'); if (!c || c.contains(e.relatedTarget)) return;
      c.classList.remove('is-tilting'); c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg');
    });
  }

  // swipe: left/right switches player in the spotlight, or team on the squad page
  let tx = 0, ty = 0;
  root.addEventListener('touchstart', e => { tx = e.changedTouches[0].clientX; ty = e.changedTouches[0].clientY; }, { passive: true });
  root.addEventListener('touchend', e => {
    if (!isOpen || e.target.closest('.sq-filters')) return;
    const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (spot.classList.contains('is-open')) moveSpot(dx < 0 ? 1 : -1); else go(dx < 0 ? 1 : -1);
  }, { passive: true });

  // keyboard: Esc closes (spotlight first), arrows switch player / team, Tab stays inside
  document.addEventListener('keydown', e => {
    if (!isOpen) return;
    const lb = $('#portraitLightbox'); if (lb && lb.classList.contains('is-open')) return;
    const spotOpen = spot.classList.contains('is-open');
    if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); spotOpen ? closeSpot() : close(); }
    else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      if (e.target.closest?.('.sq-filters')) return;
      e.preventDefault(); const d = e.key === 'ArrowRight' ? 1 : -1; spotOpen ? moveSpot(d) : go(d);
    } else if (e.key === 'Tab') {
      const scope = spotOpen ? spot : root;
      const f = $$('button:not([disabled]),[tabindex="0"]', scope).filter(el => el.getClientRects().length && !el.closest('.is-off'));
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      else if (!scope.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    }
  }, true);
})();
} catch (err) { console.error("LFCL: squad.js failed", err); }


/* ==========================================================================
   ENHANCEMENTS  (merged from enhance.js)
   Each part runs in its own try-block, so one problem can never stop the others.
   ========================================================================== */
try {
/* ==========================================================================
   LFCL — PREMIUM INTERACTION LAYER (companion to enhance.css)
   Pointer-only niceties; nothing here changes content, layout or data.
   ========================================================================== */
(function LFCLEnhance() {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;

  const SPOT = '.schedule-card,.feature,.contact-card,.sponsor-card,.guest-card,.fixture-match,.fixtures-launch,.quiz-panel,.team-directory-footer';
  const MAG = '.btn,.fixtures-toggle,.nav-links .nav-cta,.schedule-location a';
  const RIPPLE = '.btn,.fixtures-toggle,.fixture-tab,.nav-links .nav-cta,.quiz-next,.schedule-location a';

  /* ---- click ripple (works for mouse, touch and pen) ---- */
  if (!reduce) {
    document.addEventListener('pointerdown', e => {
      if (e.button > 0) return;
      const el = e.target.closest(RIPPLE);
      if (!el || el.disabled) return;
      el.classList.add('px-rip');
      const r = el.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2;
      const s = document.createElement('span');
      s.className = 'px-ripple';
      s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
      el.appendChild(s);
      s.addEventListener('animationend', () => s.remove(), { once: true });
      setTimeout(() => s.remove(), 900);
    }, { passive: true });
  }

  if (!fine || reduce) return;

  /* ---- spotlight glow that follows the cursor (element is created on first hover) ---- */
  let raf = 0, lit = null;
  document.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const card = e.target.closest && e.target.closest(SPOT);
    if (lit && lit !== card) { lit.classList.remove('px-lit'); lit = null; }
    if (!card) return;
    if (!card.classList.contains('px-has-spot')) {
      card.classList.add('px-has-spot');
      const s = document.createElement('i'); s.className = 'px-spot'; s.setAttribute('aria-hidden', 'true');
      card.appendChild(s);
    }
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--px', (e.clientX - r.left) + 'px');
      card.style.setProperty('--py', (e.clientY - r.top) + 'px');
      card.classList.add('px-lit'); lit = card;
    });
  }, { passive: true });
  document.addEventListener('pointerleave', () => { if (lit) { lit.classList.remove('px-lit'); lit = null; } }, true);

  /* ---- magnetic buttons ---- */
  let mag = null, mraf = 0;
  const reset = el => { el.classList.add('px-snap'); el.style.translate = ''; setTimeout(() => el.classList.remove('px-snap'), 480); };
  document.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const el = e.target.closest && e.target.closest(MAG);
    if (mag && mag !== el) { reset(mag); mag = null; }
    if (!el) return;
    if (!el.classList.contains('px-mag')) el.classList.add('px-mag');
    el.classList.remove('px-snap');
    cancelAnimationFrame(mraf);
    mraf = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / r.width, dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      el.style.translate = `${(dx * 9).toFixed(1)}px ${(dy * 7).toFixed(1)}px`;
      mag = el;
    });
  }, { passive: true });
  document.addEventListener('pointerout', e => {
    const el = e.target.closest && e.target.closest(MAG);
    if (el && !el.contains(e.relatedTarget)) { reset(el); if (mag === el) mag = null; }
  }, true);
})();
} catch (err) { console.error("LFCL: enhance.js failed", err); }


/* ==========================================================================
   UX POLISH + HERO LOGO  (merged from ux.js)
   Each part runs in its own try-block, so one problem can never stop the others.
   ========================================================================== */
try {
/* LFCL UX layer v12 — logo life, card depth, thumb-zone nav. Additive, no dependencies. */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* =====================================================================
     LOGO — 3D tilt, lighting, sparks, and the lion that watches you
     ===================================================================== */
  (function logo() {
    const crest = $('#heroCrest'); if (!crest) return;
    const tilt = $('.hc-tilt', crest); if (!tilt) return;
    /* clean 3D tilt that follows the pointer + a soft ring flash on click — the logo image itself is never altered */
    let q = false, cx = 0, cy = 0;
    if (fine && !reduce) {
      crest.addEventListener('pointermove', e => {
        const r = crest.getBoundingClientRect();
        cx = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1.2, 1.2); cy = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1.2, 1.2);
        if (q) return; q = true;
        requestAnimationFrame(() => { q = false; tilt.classList.add('is-live'); tilt.style.setProperty('--ry', (cx * 8).toFixed(2) + 'deg'); tilt.style.setProperty('--rx', (-cy * 6).toFixed(2) + 'deg'); });
      }, { passive: true });
      crest.addEventListener('pointerleave', () => { tilt.classList.remove('is-live'); tilt.style.setProperty('--rx', '0deg'); tilt.style.setProperty('--ry', '0deg'); });
    }
    const flash = () => { crest.classList.remove('is-flash'); void crest.offsetWidth; crest.classList.add('is-flash'); };
    crest.addEventListener('click', flash);
    crest.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flash(); } });
  })();
  const burst = n => window.__lfclBurst && window.__lfclBurst(n);

  /* =====================================================================
     TEAM CARDS — layered tilt, meta chips, instant squad (Doherty)
     ===================================================================== */
  (function teams() {
    const cards = $$('.teams .team-card'); if (!cards.length) return;
    const keyOf = c => ['milan','arsenal','psg','united','barca','juve','dortmund','madrid'].find(k => c.classList.contains(k));
    // pre-load the squad photos the moment a visitor shows intent → squad opens instantly
    const warmed = new Set();
    const warm = c => {
      const k = keyOf(c); if (!k || warmed.has(k)) return; warmed.add(k);
      const data = window.LFCL_SQUADS || window.SQUADS || window.SQUAD_DATA; const sq = data && data[k]; if (!sq) return;
      (sq.players || []).forEach(p => { const u = p.photo || p.img || p.src; if (u) { const im = new Image(); im.decoding = 'async'; im.src = u; } });
    };
    cards.forEach(c => { c.addEventListener('pointerenter', () => warm(c), { passive: true }); c.addEventListener('touchstart', () => warm(c), { passive: true }); });

  })();

  /* =====================================================================
     SQUAD — floating sparks + cursor glow on player cards
     ===================================================================== */
  (function squad() {
    const bg = $('.sq-bg'); if (bg && !reduce && !$('.sq-dust', bg)) {
      const d = document.createElement('div'); d.className = 'sq-dust'; d.setAttribute('aria-hidden', 'true');
      d.innerHTML = Array.from({ length: matchMedia('(max-width:700px)').matches ? 10 : 18 }, (_, i) =>
        `<i style="--x:${(i * 53 + 7) % 100}%;--s:${4 + (i * 7) % 9}px;--d:${7 + (i * 3) % 9}s;--o:${-(i * 1.3) % 9}s"></i>`).join('');
      bg.appendChild(d);
    }
    if (!fine) return;
    document.addEventListener('pointermove', e => {
      const c = e.target.closest && e.target.closest('.sq-card'); if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty('--gx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
      c.style.setProperty('--gy', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
    }, { passive: true });
  })();

  /* =====================================================================
     MOBILE TAB BAR — highlight where you are; close the menu after a tap
     ===================================================================== */
  (function tabs() {
    const bar = $('#mTabs'); if (!bar) return;
    const links = $$('a', bar), map = {};
    links.forEach(a => { const id = a.getAttribute('href').slice(1); const sec = document.getElementById(id); if (sec) map[id] = a; });
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle('is-on', a === map[e.target.id]));
    }), { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(id => io.observe(document.getElementById(id)));
    bar.addEventListener('click', () => { const m = $('#navLinks'); if (m && m.classList.contains('open')) $('#menuToggle') && $('#menuToggle').click(); });
  })();
})();
} catch (err) { console.error("LFCL: ux.js failed", err); }


/* ==========================================================================
   VENUE PITCH + MATCH CENTRE  (merged from v17.js)
   Each part runs in its own try-block, so one problem can never stop the others.
   ========================================================================== */
try {
/* ==========================================================================
   LFCL v17
   1) Venue pitch: animations pause while the section is off-screen.
   2) MATCH CENTRE: click any group-stage match → full-screen view with both
      owners at the top, a head-to-head strip and both 10-man squads, all in
      the two clubs' own colours.
   Data: squad-data.js (players) + the Teams section (crest, owner names/photos).
   ========================================================================== */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = n => String(n).padStart(2, '0');

  /* ------------------------------------------------ 1) venue pitch: pause off-screen */
  (function venue() {
    const vp = $('.vp'); if (!vp) return;
    const svg = $('.vp-lines', vp);
    if (reduce) { try { svg.pauseAnimations(); } catch (e) {} return; }
    if (!('IntersectionObserver' in window)) return;
    new IntersectionObserver(es => {
      const on = es[0].isIntersecting;
      vp.classList.toggle('is-off', !on);
      try { on ? svg.unpauseAnimations() : svg.pauseAnimations(); } catch (e) {}
    }, { rootMargin: '120px' }).observe(vp);
  })();

  /* ------------------------------------------------ 2) match centre */
  const DATA = window.LFCL_SQUADS;
  const list = $('#fixtureList');
  if (!DATA || !list) return;

  // [deep, rich, shadow, glow]  — stage colours; matches the squad view
  const STAGE = {
    milan: ['#3a0610', '#c8102e', '#1a0307', '#ff5a6b'], arsenal: ['#3d0a10', '#d3161f', '#1c0508', '#ff7a7f'],
    psg: ['#071445', '#1f4fd0', '#040b2c', '#6fa3ff'], united: ['#4a0a0c', '#d3201a', '#210405', '#ff6a55'],
    barca: ['#0b1450', '#a50044', '#060a30', '#f2b13c'], juve: ['#111114', '#4a4c54', '#08080a', '#ffffff'],
    dortmund: ['#2b2400', '#b89600', '#161200', '#ffe21a'], madrid: ['#0a1a5e', '#3a64d0', '#050c33', '#d8eaff']
  };
  // [start, end, text, muted, accent, border, fact box]
  const TILE = {
    milan: ['#d4122e', '#7d0a1c', '#ffffff', '#ffe1e4', '#ffd0d6', 'rgba(255,255,255,.34)', 'rgba(255,255,255,.16)'],
    arsenal: ['#ef2b2d', '#a30d12', '#ffffff', '#ffe6e6', '#ffe3a3', 'rgba(255,255,255,.34)', 'rgba(255,255,255,.16)'],
    psg: ['#2a63e6', '#0a2a86', '#ffffff', '#dbe6ff', '#ff9aa4', 'rgba(255,255,255,.34)', 'rgba(255,255,255,.16)'],
    united: ['#e0301e', '#a31010', '#ffffff', '#ffe5e0', '#ffe08a', 'rgba(255,255,255,.34)', 'rgba(255,255,255,.16)'],
    barca: ['#b00a4e', '#0a479c', '#ffffff', '#ffe3ef', '#ffd24a', 'rgba(255,255,255,.34)', 'rgba(255,255,255,.16)'],
    juve: ['#34353b', '#0e0e10', '#ffffff', '#d9dbe3', '#ffffff', 'rgba(255,255,255,.42)', 'rgba(255,255,255,.14)'],
    dortmund: ['#ffe21a', '#f2b705', '#14110a', '#4a3f08', '#3b3000', 'rgba(0,0,0,.22)', 'rgba(0,0,0,.09)'],
    madrid: ['#3f6bd8', '#1a3a96', '#ffffff', '#e3ecff', '#f6e2a2', 'rgba(255,255,255,.34)', 'rgba(255,255,255,.16)']
  };
  const POS_FULL = { GK: 'GOALKEEPER', DEF: 'DEFENDER', MID: 'MIDFIELDER', FWD: 'FORWARD' };
  const POS_ORDER = { GK: 0, DEF: 1, MID: 2, FWD: 3 };

  const keyOf = name => {
    const n = String(name).toUpperCase();
    if (n.includes('MILAN')) return 'milan';
    if (n.includes('ARSENAL')) return 'arsenal';
    if (n.includes('PARIS') || n.includes('PSG')) return 'psg';
    if (n.includes('MANCHESTER') || n.includes('UNITED')) return 'united';
    if (n.includes('BARCELONA') || n.includes('BARCA')) return 'barca';
    if (n.includes('JUVENTUS')) return 'juve';
    if (n.includes('DORTMUND') || n.includes('BORUSSIA')) return 'dortmund';
    if (n.includes('MADRID')) return 'madrid';
    return '';
  };

  // crest + owners come straight from the Teams section so they always match the site
  const info = {};
  $$('.team-card').forEach(card => {
    const name = ($('h3', card) || {}).textContent || ''; const k = keyOf(name); if (!k) return;
    const img = $('.team-emblem img', card);
    info[k] = {
      name: name.trim(),
      crest: img ? (img.getAttribute('src') || '') : '', fb: img ? (img.dataset.fb || '') : '',
      owners: $$('.owner-person', card).map(p => ({ name: (($('span', p) || {}).textContent || 'Team owner').trim(), photo: ($('img', p) || {}).getAttribute ? $('img', p).getAttribute('src') : '' }))
    };
  });

  const lock = (typeof scrollLock !== 'undefined') ? scrollLock : {
    n: 0,
    add() { if (this.n++ === 0) document.body.classList.add('profile-scroll-locked'); },
    remove() { if (this.n > 0 && --this.n === 0) document.body.classList.remove('profile-scroll-locked'); }
  };

  const sorted = k => (DATA[k] ? DATA[k].players.slice() : []).sort((a, b) => (POS_ORDER[a.pos] - POS_ORDER[b.pos]) || (a.no - b.no));
  const stats = k => {
    const p = DATA[k].players, total = p.reduce((s, x) => s + x.price, 0), age = p.reduce((s, x) => s + x.age, 0) / p.length;
    const top = p.reduce((m, x) => (x.price > m.price ? x : m), p[0]);
    return { total, age, top: top.price, topName: top.name, elite: p.filter(x => x.tier === 'ELITE').length, size: p.length };
  };

  /* ---------- shell ---------- */
  const root = document.createElement('div');
  root.className = 'mv'; root.id = 'matchView';
  root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-hidden', 'true'); root.setAttribute('aria-label', 'Match centre');
  root.innerHTML = `
    <div class="mv-bg" aria-hidden="true">
      <i class="mv-half a"></i><i class="mv-half b"></i><i class="mv-cut"></i>
      <svg class="mv-pitch" viewBox="0 0 1200 700" fill="none" stroke="currentColor" stroke-width="2"><rect x="20" y="20" width="1160" height="660" rx="6"/><path d="M600 20V680"/><circle cx="600" cy="350" r="92"/><circle cx="600" cy="350" r="4" fill="currentColor"/><rect x="20" y="190" width="190" height="320"/><rect x="990" y="190" width="190" height="320"/></svg>
      <div class="mv-mark a"><img alt=""></div><div class="mv-mark b"><img alt=""></div>
    </div>
    <div class="mv-scroll" data-lenis-prevent>
      <header class="mv-top"><div class="mv-top-in">
        <button type="button" class="mv-btn mv-close" aria-label="Close match view">×</button>
        <div class="mv-title" aria-live="polite"></div>
        <div class="mv-nav"><button type="button" class="mv-btn mv-prev" aria-label="Previous match">‹</button><button type="button" class="mv-btn mv-next" aria-label="Next match">›</button></div>
      </div></header>
      <div class="mv-wrap"></div>
    </div>`;
  document.body.appendChild(root);
  const wrap = $('.mv-wrap', root), scroller = $('.mv-scroll', root), titleEl = $('.mv-title', root);

  let matches = [], idx = 0, isOpen = false, lastFocus = null, closeT = 0;

  const imgTag = (src, fb, alt, cls) => src ? `<img${cls ? ` class="${cls}"` : ''} src="${esc(src)}"${fb ? ` data-fb="${esc(fb)}"` : ''} alt="${esc(alt)}" decoding="async">` : '';

  const ownerBlock = (k, side) => {
    const t = info[k]; const o = (t && t.owners.length) ? t.owners : [];
    const duo = o.length > 1;
    const faces = o.map(p => `<figure class="mv-own"><span class="mv-own-ph">${p.photo ? `<img src="${esc(p.photo)}" alt="${esc(p.name)}" decoding="async">` : `<b>${esc(p.name.slice(0, 1))}</b>`}</span><figcaption>${esc(p.name)}</figcaption></figure>`).join('');
    return `<div class="mv-owners${duo ? ' duo' : ''}">${faces}</div><p class="mv-own-lbl">${duo ? 'TEAM OWNERS' : 'TEAM OWNER'}</p>`;
  };

  const rowHtml = (p, i) => {
    const w = p.name.trim().split(/\s+/); const first = w[0], rest = w.slice(1).join(' ');
    return `<li class="mv-p" style="--i:${i}"><div class="mv-ph">${p.photo ? `<img src="${esc(p.photo)}" alt="${esc(p.name)}" loading="lazy" decoding="async">` : ''}<b class="mv-no">${p.no}</b></div><div class="mv-pi"><h4>${rest ? `<small>${esc(first)}</small>${esc(rest)}` : esc(first)}</h4><div class="mv-pm"><em>${POS_FULL[p.pos] || p.pos}</em><i>${p.age} YRS</i></div></div><div class="mv-pr"><small>SOLD FOR</small><b>${p.price}</b><em>LAKH</em></div></li>`;
  };

  const bar = (label, av, bv, fmt, invert) => {
    const m = Math.max(av, bv) || 1; const pa = (av / m) * 100, pb = (bv / m) * 100;
    const wa = invert ? (av <= bv) : (av >= bv), wb = invert ? (bv <= av) : (bv >= av);
    return `<div class="mv-st"><div class="mv-sv a${wa ? ' win' : ''}"><b>${fmt(av)}</b><span class="mv-bar"><i style="--w:${pa.toFixed(1)}%"></i></span></div><div class="mv-sl">${label}</div><div class="mv-sv b${wb ? ' win' : ''}"><span class="mv-bar"><i style="--w:${pb.toFixed(1)}%"></i></span><b>${fmt(bv)}</b></div></div>`;
  };

  function paint(ka, kb) {
    [['a', ka], ['b', kb]].forEach(([s, k]) => {
      const st = STAGE[k], tl = TILE[k];
      const set = (n, v) => root.style.setProperty(`--${s}${n}`, v);
      set('1', st[0]); set('2', st[1]); set('3', st[2]); set('g', st[3]);
      set('s1', tl[0]); set('s2', tl[1]); set('sx', tl[2]); set('sm', tl[3]); set('sa', tl[4]); set('sb', tl[5]); set('sf', tl[6]);
    });
  }

  /* ---------- match report (replaces head-to-head): only appears when a result has been entered ---------- */
  function reportHtml(R, na, nb, ka, kb, A, B, n) {
    const API = window.LFCLResults, T = API.computeTable(), pos = nm => T.rows.findIndex(r => r.name === nm) + 1;
    const pa = R.win === 'a' ? 3 : R.win === 'd' ? 1 : 0, pb = R.win === 'b' ? 3 : R.win === 'd' ? 1 : 0;
    const w = R.win === 'a' ? na : nb, l = R.win === 'a' ? nb : na;
    const head = R.win === 'd'
      ? `<small>FULL TIME · HONOURS EVEN</small><h3>THE POINTS ARE <em>SHARED</em></h3><p>${esc(na)} ${R.ga} – ${R.gb} ${esc(nb)}</p>`
      : `<small>FULL TIME · MATCH ${esc(n)}</small><h3>${esc(w)} <em>WIN</em></h3><p>${esc(w)} beat ${esc(l)} ${Math.max(R.ga, R.gb)}–${Math.min(R.ga, R.gb)}${R.margin >= 3 ? ' in a commanding display' : R.margin === 1 ? ' in a tight contest' : ''}</p>`;
    const cell = (label, va, vb, wa, wb) => `<div class="mv-rs-c"><small>${label}</small><div><b class="${wa ? 'w' : ''}">${va}</b><i>vs</i><b class="${wb ? 'w' : ''}">${vb}</b></div></div>`;
    const cells = cell('POINTS EARNED', '+' + pa, '+' + pb, pa > pb, pb > pa) + cell('GOAL MARGIN', API.fmtGD(R.ga - R.gb), API.fmtGD(R.gb - R.ga), R.ga > R.gb, R.gb > R.ga) + cell('LEAGUE POSITION', '#' + pos(na), '#' + pos(nb), pos(na) < pos(nb), pos(nb) < pos(na));
    return `<section class="mv-result" data-win="${R.win}" aria-label="Match report"><div class="mv-res-head">${head}</div><div class="mv-rs">${cells}</div></section>`;
  }
  const waitHtml = R => `<section class="mv-wait" aria-label="Result awaited"><span class="mv-wait-i" aria-hidden="true">⏳</span><span><b>RESULT AWAITED</b><small>The final score and match report appear here once the match is played</small></span></section>`;
  function countScores(root) {
    if (reduce) return;
    $$('.mv-n[data-to]', root).forEach(el => {
      const to = +el.dataset.to; if (!to) return;
      const t0 = performance.now(), d = 650 + to * 110; el.textContent = '0';
      (function f(now) { const k = Math.min(1, (now - t0) / d); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); })(t0);
    });
  }

  function render(i, dir) {
    idx = (i + matches.length) % matches.length;
    const el = matches[idx];
    const na = el.dataset.a, nb = el.dataset.b, ka = keyOf(na), kb = keyOf(nb);
    if (!ka || !kb || !DATA[ka] || !DATA[kb]) return;
    const A = info[ka] || { name: na, owners: [] }, B = info[kb] || { name: nb, owners: [] };
    const sa = stats(ka), sb = stats(kb);
    paint(ka, kb);
    root.dataset.ta = ka; root.dataset.tb = kb;
    titleEl.innerHTML = `<b>MATCH ${esc(el.dataset.n)}</b><span>GROUP STAGE · ROUND ${esc(el.dataset.round)}${(window.LFCLResults && (r0 => r0 && r0.played)(window.LFCLResults.resultFor(+el.dataset.round, na, nb))) ? ' · FULL TIME' : ''}</span>`;
    [['a', A], ['b', B]].forEach(([s, t]) => { const im = $(`.mv-mark.${s} img`, root); const src = t.crest || ''; im.src = src; if (t.fb) im.dataset.fb = t.fb; delete im.dataset.fbTried; });
    const fmtI = v => String(v), fmtA = v => v.toFixed(1);
    const API = window.LFCLResults, R = API ? API.resultFor(+el.dataset.round, na, nb) : null, done = !!(R && R.played), win = done ? R.win : '';
    const sideCls = x => done ? (win === 'd' ? ' draw' : win === x ? ' win' : ' lose') : '';
    const crown = x => !done ? '' : win === x ? '<span class="mv-crown" aria-hidden="true">👑</span><span class="mv-winlbl">WINNER</span><i class="mv-sp s1"></i><i class="mv-sp s2"></i><i class="mv-sp s3"></i><i class="mv-sp s4"></i><i class="mv-sp s5"></i>'
      : win === 'd' ? '<span class="mv-winlbl draw">DRAW</span>' : '<span class="mv-winlbl ghost" aria-hidden="true">WINNER</span>';
    const arr = c => `<span class="mv-arr ${c}" aria-hidden="true"><i></i><i></i><i></i></span>`;
    const vsHtml = done
      ? `<div class="mv-vs mv-score" data-win="${win}"><span class="mv-vs-ring"></span><span class="mv-ft">FULL TIME</span><div class="mv-sc">${arr('l')}<span class="mv-n a${win === 'a' ? ' w' : ''}" data-to="${R.ga}">${R.ga}</span><span class="mv-dash">–</span><span class="mv-n b${win === 'b' ? ' w' : ''}" data-to="${R.gb}">${R.gb}</span>${arr('r')}</div><small>MATCH ${esc(el.dataset.n)}</small></div>`
      : `<div class="mv-vs"><span class="mv-vs-ring"></span><b>VS</b><small>MATCH ${esc(el.dataset.n)}</small></div>`;
    const reportOrWait = done ? reportHtml(R, na, nb, ka, kb, A, B, el.dataset.n) : waitHtml(R);
    wrap.className = 'mv-wrap' + (dir ? ' swap' : '');
    wrap.innerHTML = `
      <section class="mv-hero${done ? ' is-done' : ''}" aria-label="${done ? 'Final score and team owners' : 'Team owners'}">
        <div class="mv-side a${sideCls('a')}">${crown('a')}<div class="mv-crest">${imgTag(A.crest, A.fb, A.name + ' crest')}</div><h2>${esc(A.name)}</h2>${ownerBlock(ka)}</div>
        ${vsHtml}
        <div class="mv-side b${sideCls('b')}">${crown('b')}<div class="mv-crest">${imgTag(B.crest, B.fb, B.name + ' crest')}</div><h2>${esc(B.name)}</h2>${ownerBlock(kb)}</div>
      </section>
      ${reportOrWait}
      <div class="mv-tabs" role="tablist" aria-label="Choose squad">
        <button type="button" role="tab" class="mv-tab a" data-t="a" aria-selected="true">${imgTag(A.crest, A.fb, '')}<span>${esc(A.name)}</span></button>
        <button type="button" role="tab" class="mv-tab b" data-t="b" aria-selected="false">${imgTag(B.crest, B.fb, '')}<span>${esc(B.name)}</span></button>
      </div>
      <section class="mv-squads">
        <div class="mv-col a"><div class="mv-ch"><h3>${esc(A.name)} <em>SQUAD</em></h3><span>${sa.size} PLAYERS</span></div><ul>${sorted(ka).map(rowHtml).join('')}</ul></div>
        <div class="mv-col b"><div class="mv-ch"><h3>${esc(B.name)} <em>SQUAD</em></h3><span>${sb.size} PLAYERS</span></div><ul>${sorted(kb).map(rowHtml).join('')}</ul></div>
      </section>
      <p class="mv-foot">LFCL · SEASON 01 · OFFICIAL SQUADS</p>`;
    root.dataset.tab = 'a';
    scroller.scrollTop = 0;
    if (done) countScores(wrap);
  }

  function open(card) {
    matches = $$('.fixture-match[data-a]', list);
    const i = matches.indexOf(card); if (i < 0) return;
    clearTimeout(closeT);
    lastFocus = document.activeElement;
    const r = card.getBoundingClientRect();
    root.style.setProperty('--ox', (r.left + r.width / 2) + 'px'); root.style.setProperty('--oy', (r.top + r.height / 2) + 'px');
    render(i, false);
    root.setAttribute('aria-hidden', 'false');
    if (!isOpen) { isOpen = true; lock.add(); }
    root.classList.remove('is-closing');
    void root.offsetWidth;
    root.classList.add('is-open');
    setTimeout(() => { const c = $('.mv-close', root); if (c) c.focus({ preventScroll: true }); }, 350);
  }
  function close() {
    if (!isOpen) return; isOpen = false;
    root.classList.remove('is-open'); root.classList.add('is-closing'); root.setAttribute('aria-hidden', 'true');
    closeT = setTimeout(() => { root.classList.remove('is-closing'); lock.remove(); }, reduce ? 50 : 650);
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
  }
  const go = d => { if (!isOpen) return; render(idx + d, true); };

  // open from the fixtures list (event delegation: the list is re-rendered per round)
  list.addEventListener('click', e => { const c = e.target.closest('.fixture-match[data-a]'); if (c) open(c); });
  list.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const c = e.target.closest('.fixture-match[data-a]'); if (c) { e.preventDefault(); open(c); }
  });
  // warm the squad photos the moment someone shows interest
  const warmed = new Set();
  list.addEventListener('pointerover', e => {
    const c = e.target.closest('.fixture-match[data-a]'); if (!c || warmed.has(c.dataset.n)) return; warmed.add(c.dataset.n);
    [c.dataset.a, c.dataset.b].forEach(n => { const k = keyOf(n); (DATA[k] ? DATA[k].players : []).forEach(p => { if (p.photo) { const im = new Image(); im.decoding = 'async'; im.src = p.photo; } }); });
  }, { passive: true });

  root.addEventListener('click', e => {
    if (e.target.closest('.mv-close')) { close(); return; }
    if (e.target.closest('.mv-prev')) { go(-1); return; }
    if (e.target.closest('.mv-next')) { go(1); return; }
    const t = e.target.closest('.mv-tab');
    if (t) { root.dataset.tab = t.dataset.t; $$('.mv-tab', root).forEach(b => b.setAttribute('aria-selected', String(b === t))); }
  });
  document.addEventListener('keydown', e => {
    if (!isOpen) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); close(); }
    else if (e.key === 'ArrowRight') go(1);
    else if (e.key === 'ArrowLeft') go(-1);
    else if (e.key === 'Tab') {                                   // keep focus inside the dialog
      const f = $$('button', root).filter(b => b.offsetParent !== null); if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }, true);
})();
} catch (err) { console.error("LFCL: v17.js failed", err); }


/* ==========================================================================
   AUCTION SUMMARY  (merged from auction.js)
   Each part runs in its own try-block, so one problem can never stop the others.
   ========================================================================== */
try {
/* ==========================================================================
   LFCL — AUCTION SUMMARY
   The small "AUCTION SUMMARY" button in the tournament section opens a panel
   (downwards) with the 10 most expensive players of the Season 01 auction:
   rank, photo, name, club crest, price — each row in its club's colours.
   Data: squad-data.js · crests from the Teams section.
   ========================================================================== */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const DATA = window.LFCL_SQUADS, btn = $('#auctionSumBtn'), panel = $('#auctionSumPanel'), body = $('#auctionSumBody');
  if (!DATA || !btn || !panel || !body) return;

  // [start, end, text, muted, accent, border]
  const TILE = {
    milan: ['#d4122e', '#7d0a1c', '#ffffff', '#ffe1e4', '#ffd0d6', 'rgba(255,255,255,.4)'],
    arsenal: ['#ef2b2d', '#a30d12', '#ffffff', '#ffe6e6', '#ffe3a3', 'rgba(255,255,255,.4)'],
    psg: ['#2a63e6', '#0a2a86', '#ffffff', '#dbe6ff', '#ff9aa4', 'rgba(255,255,255,.4)'],
    united: ['#e0301e', '#a31010', '#ffffff', '#ffe5e0', '#ffe08a', 'rgba(255,255,255,.4)'],
    barca: ['#b00a4e', '#0a479c', '#ffffff', '#ffe3ef', '#ffd24a', 'rgba(255,255,255,.4)'],
    juve: ['#34353b', '#0e0e10', '#ffffff', '#d9dbe3', '#ffffff', 'rgba(255,255,255,.5)'],
    dortmund: ['#ffe21a', '#f2b705', '#14110a', '#4a3f08', '#3b3000', 'rgba(0,0,0,.25)'],
    madrid: ['#3f6bd8', '#1a3a96', '#ffffff', '#e3ecff', '#f6e2a2', 'rgba(255,255,255,.4)']
  };
  const POS = { GK: 'GOALKEEPER', DEF: 'DEFENDER', MID: 'MIDFIELDER', FWD: 'FORWARD' };
  const keyOf = name => {
    const n = String(name).toUpperCase();
    if (n.includes('MILAN')) return 'milan'; if (n.includes('ARSENAL')) return 'arsenal';
    if (n.includes('PARIS') || n.includes('PSG')) return 'psg'; if (n.includes('MANCHESTER') || n.includes('UNITED')) return 'united';
    if (n.includes('BARCELONA') || n.includes('BARCA')) return 'barca'; if (n.includes('JUVENTUS')) return 'juve';
    if (n.includes('DORTMUND') || n.includes('BORUSSIA')) return 'dortmund'; if (n.includes('MADRID')) return 'madrid';
    return '';
  };

  // club crests come from the Teams section so they always match the site
  const crest = {};
  $$('.team-card').forEach(c => {
    const k = keyOf((($('h3', c) || {}).textContent) || ''); const im = $('.team-emblem img', c);
    if (k && im) crest[k] = { src: im.getAttribute('src') || '', fb: im.dataset.fb || '' };
  });

  const all = [];
  Object.keys(DATA).forEach(k => (DATA[k].players || []).forEach(p => all.push(Object.assign({ k }, p))));
  if (!all.length) return;
  const top = all.slice().sort((a, b) => (b.price - a.price) || (a.no - b.no)).slice(0, 10);
  const max = top[0].price;
  const total = all.reduce((s, p) => s + p.price, 0), avg = total / all.length;

  const row = (p, i) => {
    const t = TILE[p.k] || TILE.arsenal, c = crest[p.k] || {};
    const w = p.name.trim().split(/\s+/), first = w[0], rest = w.slice(1).join(' ');
    const medal = i === 0 ? ' gold' : i === 1 ? ' silver' : i === 2 ? ' bronze' : '';
    return `<li class="as-row${medal}" style="--i:${i};--s1:${t[0]};--s2:${t[1]};--sx:${t[2]};--sm:${t[3]};--sa:${t[4]};--sb:${t[5]};--w:${((p.price / max) * 100).toFixed(1)}%" data-team="${p.k}">
      <span class="as-rank"><b>${String(i + 1).padStart(2, '0')}</b>${i === 0 ? '<u aria-hidden="true">👑</u>' : ''}</span>
      <span class="as-ph">${p.photo ? `<img src="${esc(p.photo)}" alt="${esc(p.name)}" loading="lazy" decoding="async">` : ''}<em>#${p.no}</em></span>
      <span class="as-who"><h4>${rest ? `<small>${esc(first)}</small>${esc(rest)}` : esc(first)}</h4><span class="as-meta"><i>${POS[p.pos] || p.pos}</i><i>${p.age} YRS</i></span></span>
      <span class="as-team">${c.src ? `<img src="${esc(c.src)}"${c.fb ? ` data-fb="${esc(c.fb)}"` : ''} alt="" decoding="async">` : ''}<span>${esc(DATA[p.k].name)}</span></span>
      <span class="as-amt"><b data-v="${p.price}">${p.price}</b><small>LAKH</small><span class="as-bar"><i></i></span></span>
    </li>`;
  };

  body.innerHTML = `
    <div class="as-head">
      <div><p class="as-kick">LFCL · SEASON 01 · AUCTION NIGHT</p><h3>AUCTION <em>SUMMARY</em></h3><p class="as-sub">The 10 most expensive players — highest bid first.</p></div>
      <div class="as-stats">
        <div><b data-v="${all.length}">${all.length}</b><i>PLAYERS SOLD</i></div>
        <div><b data-v="${total}">${total}</b><i>TOTAL LAKH</i></div>
        <div><b data-v="${max}">${max}</b><i>HIGHEST BID</i></div>
        <div><b data-v="${Math.round(avg)}">${Math.round(avg)}</b><i>AVG LAKH</i></div>
      </div>
    </div>
    <p class="as-list-t">TOP 10 MOST EXPENSIVE PLAYERS</p>
    <ol class="as-list">${top.map(row).join('')}</ol>
    <p class="as-foot">Prices in lakh · rows are coloured by each player's club</p>`;

  const ease = t => 1 - Math.pow(1 - t, 3);
  const countUp = () => {
    const els = $$('[data-v]', body);
    if (reduce) { els.forEach(e => { e.textContent = e.dataset.v; }); return; }
    const t0 = performance.now(), dur = 1300;
    els.forEach(e => { e.textContent = '0'; });
    const step = now => {
      const k = Math.min(1, (now - t0 - 250) / dur);
      els.forEach(e => { e.textContent = String(Math.round(+e.dataset.v * ease(Math.max(0, k)))); });
      if (k < 1) requestAnimationFrame(step); else els.forEach(e => { e.textContent = e.dataset.v; });
    };
    requestAnimationFrame(step);
  };

  // the dialog must live on <body>: a transformed / contained ancestor would break position:fixed
  document.body.appendChild(panel);
  const lock = (typeof scrollLock !== 'undefined') ? scrollLock : {
    n: 0, add() { if (this.n++ === 0) document.body.classList.add('profile-scroll-locked'); },
    remove() { if (this.n > 0 && --this.n === 0) document.body.classList.remove('profile-scroll-locked'); }
  };
  const xbtn = $('.as-x', panel), clip = $('.as-clip', panel);
  let open = false, closeT = 0;
  const openIt = () => {
    if (open) return; open = true; clearTimeout(closeT);
    btn.setAttribute('aria-expanded', 'true'); panel.setAttribute('aria-hidden', 'false');
    lock.add(); clip.scrollTop = 0;
    panel.classList.remove('is-open'); void panel.offsetWidth; panel.classList.add('is-open'); countUp();
    setTimeout(() => xbtn && xbtn.focus({ preventScroll: true }), 120);
  };
  const closeIt = () => {
    if (!open) return; open = false;
    btn.setAttribute('aria-expanded', 'false'); panel.setAttribute('aria-hidden', 'true');
    panel.classList.remove('is-open'); panel.classList.add('is-closing');
    closeT = setTimeout(() => { panel.classList.remove('is-closing'); lock.remove(); }, reduce ? 30 : 420);
    try { btn.focus({ preventScroll: true }); } catch (e) {}
  };
  btn.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); openIt(); });
  xbtn.addEventListener('click', closeIt);
  panel.addEventListener('click', e => { if (e.target === panel) closeIt(); });
  document.addEventListener('keydown', e => {
    if (!open) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); closeIt(); }
    else if (e.key === 'Tab') { e.preventDefault(); xbtn.focus(); }      // single control: keep focus inside the dialog
  }, true);
  // warm the 10 photos on first interest so the panel opens without pop-in
  let warm = false;
  const preload = () => { if (warm) return; warm = true; top.forEach(p => { if (p.photo) { const im = new Image(); im.decoding = 'async'; im.src = p.photo; } }); };
  btn.addEventListener('pointerenter', preload, { passive: true }); btn.addEventListener('touchstart', preload, { passive: true });
})();
} catch (err) { console.error("LFCL: auction.js failed", err); }

/* ==========================================================================
   SECURITY-SAFE STARTUP (replaces the old inline onload= and inline <script>)
   ========================================================================== */
try {
  // Google Fonts stylesheet loads non-blocking (media=print) and is switched on once it has arrived
  document.querySelectorAll('link[data-font-swap]').forEach(l => {
    const on = () => { l.media = 'all'; };
    if (l.sheet) on(); else l.addEventListener('load', on, { once: true });
  });
  // Lenis smooth scroll — deferred CDN script; starts when the page is ready, and the site works normally without it
  const startLenis = () => {
    if (!window.Lenis || window.lenis) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;   // people who ask for less motion keep native scrolling
    try {
      window.lenis = new Lenis({ autoRaf: true, lerp: 0.1, smoothWheel: true, syncTouch: false, anchors: true });
      if (document.body.classList.contains('profile-scroll-locked') || document.documentElement.classList.contains('intro-lock')) window.lenis.stop();
    } catch (e) { /* smooth scroll is optional */ }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startLenis); else startLenis();
  addEventListener('load', startLenis);                              // safety net if the CDN script arrives late
} catch (err) { console.error('LFCL: startup helpers failed', err); }

/* ---------- Tournament Fixtures: animated trophy showcase ---------- */
(function scheduleTrophy() {
  const sec = document.getElementById('schedule'), box = document.getElementById('schShowcase'); if (!sec || !box) return;
  const troph = box.querySelector('.sch-trophy');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce) {                                                   // drifting gold sparkles around the trophy
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 20; i++) {
      const s = document.createElement('i'); s.className = 'sch-sp';
      s.style.cssText = `--x:${(50 + (i % 2 ? 1 : -1) * (6 + Math.random() * 24)).toFixed(1)}%;--y:${(8 + Math.random() * 58).toFixed(1)}%;--s:${(3 + Math.random() * 5).toFixed(1)}px;--d:${(-Math.random() * 10).toFixed(2)}s;--t:${(5 + Math.random() * 6).toFixed(1)}s`;
      frag.appendChild(s);
    }
    box.appendChild(frag);
  }
  if ('IntersectionObserver' in window) {                         // animate only while it is on screen; fade in the first time
    new IntersectionObserver(es => es.forEach(e => { box.classList.toggle('live', e.isIntersecting); if (e.isIntersecting) box.classList.add('in'); }), { threshold: 0.12 }).observe(box);
  } else box.classList.add('live', 'in');
  if (!reduce && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {   // soft mouse parallax (desktop)
    let raf = 0, px = 0, py = 0;
    sec.addEventListener('pointermove', e => {
      px = (e.clientX / innerWidth - 0.5) * 2; py = (e.clientY / innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; troph.style.setProperty('--px', px.toFixed(3)); troph.style.setProperty('--py', py.toFixed(3)); });
    }, { passive: true });
  }
})();


/* ---------- smoothness safety net: only for devices that genuinely cannot keep up ----------
   Watches frame times while the visitor scrolls.
   Level 1: typical (median) frame slower than ~24 ms (under ~40 fps) -> only the glass blur of the bars is switched off.
   Level 2: typical frame slower than ~40 ms (under 25 fps) for two scroll windows in a row -> the endless decorative loops
   are paused too, so scrolling stays fluid. A one-off hitch never triggers it, capable devices never reach it, and images, layouts and
   one-time animations are never touched. */
(function adaptivePerformance() {
  if (!window.requestAnimationFrame || !document.getAnimations) return;
  const root = document.documentElement;
  let last = 0, win = [], bad = 0, scrolling = false, timer = 0, lite = false;
  addEventListener('scroll', () => { scrolling = true; clearTimeout(timer); timer = setTimeout(() => { scrolling = false; last = 0; }, 200); }, { passive: true });
  const pauseLoops = () => {
    try { document.getAnimations().forEach(a => { try { if (a.effect && a.effect.getComputedTiming().iterations === Infinity && a.playState === 'running') a.pause(); } catch (e) { } }); } catch (e) { }
  };
  const enable = () => { if (lite) return; lite = true; root.classList.add('perf-lite'); pauseLoops(); setInterval(pauseLoops, 1500); };
  addEventListener('lfcl:lite', enable);                             // fired by the GPU check below
  (function tick(t) {
    if (lite) return;
    if (scrolling && !document.hidden && last) {
      const d = t - last;
      if (d < 400) win.push(d);
      if (win.length >= 60) {
        win.sort((x, y) => x - y);
        if (win[30] > 24 && !root.classList.contains('no-glass')) root.classList.add('no-glass');   // level 1: only the glass blur goes (bars stay tinted)
        bad = win[30] > 40 ? bad + 1 : 0;                 // level 2: median frame of this window
        win = [];
        if (bad >= 2) { enable(); return; }
      }
    }
    last = t; requestAnimationFrame(tick);
  })(0);
})();


/* ---------- smoothness safety net #2: browsers that draw everything in software (no real graphics chip) ----------
   Typical for old PCs, remote desktops and browsers with hardware acceleration switched off. They cannot blur glass or run
   dozens of animated layers at 60 fps, so: the glass bars turn solid (html.no-gpu) and the endless decorative loops pause.
   Real GPUs - including every normal phone, Mac and gaming/office PC - never match, and nothing changes for them. */
(function gpuCheck() {
  const idle = window.requestIdleCallback ? f => requestIdleCallback(f, { timeout: 3000 }) : f => setTimeout(f, 1500);
  let done = false;
  const run = () => {
    if (done) return; done = true;
    try {
      const c = document.createElement('canvas'), gl = c.getContext('webgl') || c.getContext('experimental-webgl');
      let soft = !gl;                                              // no WebGL at all = no usable GPU path
      if (gl) {
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const name = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '') : '';
        soft = /swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
        const lose = gl.getExtension('WEBGL_lose_context'); if (lose) lose.loseContext();
      }
      if (soft) { document.documentElement.classList.add('no-gpu'); window.dispatchEvent(new Event('lfcl:lite')); }
    } catch (e) { /* unknown -> treat as capable */ }
  };
  // never while the intro plays: wait until it has merged into the page (or 15 s at the latest)
  if (document.documentElement.classList.contains('intro-lock')) {
    addEventListener('lfcl:merged', () => setTimeout(() => idle(run), 900), { once: true });
    setTimeout(() => idle(run), 15000);
  } else idle(run);
})();


/* ---------- everything opens instantly: after the intro, quietly pre-load the images further down the page ----------
   One image at a time, only when the browser is idle, never on data-saver / 2G / 3G, never while the tab is hidden.
   By the time the visitor scrolls (or opens a section) the pictures are already in the cache. */
(function smartPrefetch() {
  const c = navigator.connection || {};
  if (c.saveData || /(^|-)(2g|3g)$/.test(c.effectiveType || '')) return;      // do not burn data on slow / metered connections
  const idle = window.requestIdleCallback ? f => requestIdleCallback(f, { timeout: 2500 }) : f => setTimeout(f, 300);
  const start = () => {
    const queue = $$('img[loading="lazy"]').filter(i => !i.complete);        // everything that has not been fetched yet, in page order
    let k = 0, busy = false;
    const next = () => {
      if (busy) return;
      if (document.hidden) { setTimeout(next, 2000); return; }               // tab in the background: wait
      const img = queue[k++]; if (!img) return;
      if (img.complete) { idle(next); return; }
      busy = true; let fin = false;
      const done = () => { if (fin) return; fin = true; busy = false; idle(next); };
      img.addEventListener('load', done, { once: true }); img.addEventListener('error', done, { once: true });
      setTimeout(done, 6000);                                                // never stall the queue on one slow file
      img.loading = 'eager';                                                 // lazy -> eager starts the download right now
    };
    next();
  };
  let began = false; const go = () => { if (began) return; began = true; idle(start); };
  if (document.documentElement.classList.contains('intro-lock')) {
    addEventListener('lfcl:merged', () => setTimeout(go, 1800), { once: true });
    setTimeout(go, 16000);
  } else setTimeout(go, 2500);
})();

})();


/* ---------- v50: a small, human hello above the hero ---------- */
(function greeting() {
  const eb = document.querySelector('.hero .eyebrow'); if (!eb || document.querySelector('.greet')) return;
  const h = new Date().getHours();
  const [hi, em] = h < 5 ? ['Still up? Football never sleeps', '🌙'] : h < 12 ? ['Good morning, football family', '☀️'] : h < 17 ? ['Good afternoon, football family', '👋'] : h < 21 ? ['Good evening, football family', '🌆'] : ['Good night, football family', '✨'];
  const p = document.createElement('p'); p.className = 'greet';
  p.innerHTML = '<b aria-hidden="true">' + em + '</b><span>' + hi + '</span>';
  eb.parentNode.insertBefore(p, eb);
})();


/* ---------- v51: speed helpers (nothing visual is removed) ---------- */
(function speed() {
  const root = document.documentElement;
  // 1) cheap hardware tier: only the costly blur / filter paints are lightened, every animation keeps playing
  const mem = navigator.deviceMemory || 8, cores = navigator.hardwareConcurrency || 8;
  if (mem <= 4 || cores <= 4) root.classList.add('lowend');
  // 2) any image that slipped through without async decoding gets it now (keeps scrolling smooth)
  document.querySelectorAll('img:not([decoding])').forEach(i => { i.decoding = 'async'; });
  // 3) images far down the page never compete with the first screen
  document.querySelectorAll('main img:not([loading])').forEach(i => { if (i.getBoundingClientRect().top > innerHeight * 1.5) i.loading = 'lazy'; });
  // 4) cached rects are stale after a resize / rotation
  addEventListener('resize', () => root.dispatchEvent(new Event('lfcl:resized')), { passive: true });
})();
