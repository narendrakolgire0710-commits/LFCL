/* ==========================================================================
   LFCL — RESULTS  (lfcl-results.js)          Latur Football Champions League

   THE ONE FILE YOU EDIT AFTER EVERY MATCH.
   The Fixtures cards, Match Centre reports, Points Table, Playoff bracket,
   Top Scorers and Player-of-the-Match all read from this file. Nothing else
   needs to be touched. No database, no backend, no external API.

   HOW TO ADD A RESULT  (scroll to  "1. MATCH RESULTS"  below)
   ---------------------------------------------------------------------------
     1: { score: [2, 1],                       // home goals, away goals
          home: ['Azam 12', 'Sujit 45 pen'],   // home scorers  (name + minute)
          away: ['Ayan 70'],                   // away scorers
          motm: 'Azam' },                      // player of the match

   • You can type a SHORT name — "Az" or "Azam" is matched to the registered
     player "Navid Azam Sheikh" (name, photo and team are filled in everywhere).
     Or use the jersey number:  '#27 45'.
   • Several goals:  'Azam 12 45 78'   (minutes)      Penalty:  'Azam 45 pen'
   • Own goal: list it under the team that GETS the goal:  'Azam 30 og'
   • Playoff level after extra time? add   pens: [4, 3]
   • Easiest: double-click START-RESULTS-EDITOR.bat → results editor opens → type the
     score ("Az" → suggestions with photo + team) → Save result. It rewrites this
     block only. Then push from PowerShell:  git add .  /  git commit -m "..."  /  git push
     (one push = one commit on your GitHub graph; the live website redeploys itself).
   • Leave a match out (or leave score off) until it has been played.
   ========================================================================== */
(function () {
  'use strict';

  /* ======================================================================
     0. FIXTURES  — exactly as printed on the official LFCL fixture sheet.
        [match no., round, home team, away team]   (do not change team names)
     ====================================================================== */
  /* FIXTURES-START */
  var FIXTURES = [
    [1, 1, 'Borussia Dortmund', 'Juventus'], [2, 1, 'Arsenal', 'Real Madrid'], [3, 1, 'Man United', 'FC Barcelona'], [4, 1, 'AC Milan', 'Paris Saint-Germain'],
    [5, 2, 'FC Barcelona', 'Juventus'], [6, 2, 'Borussia Dortmund', 'Real Madrid'], [7, 2, 'Paris Saint-Germain', 'Arsenal'], [8, 2, 'AC Milan', 'Man United'],
    [9, 3, 'Borussia Dortmund', 'Man United'], [10, 3, 'Arsenal', 'AC Milan'], [11, 3, 'Juventus', 'FC Barcelona'], [12, 3, 'Real Madrid', 'Paris Saint-Germain'],
    [13, 4, 'Borussia Dortmund', 'AC Milan'], [14, 4, 'Man United', 'Paris Saint-Germain'], [15, 4, 'Arsenal', 'FC Barcelona'], [16, 4, 'Juventus', 'Real Madrid'],
    [17, 5, 'Borussia Dortmund', 'Paris Saint-Germain'], [18, 5, 'AC Milan', 'FC Barcelona'], [19, 5, 'Man United', 'Real Madrid'], [20, 5, 'Juventus', 'Arsenal'],
    [21, 6, 'Borussia Dortmund', 'FC Barcelona'], [22, 6, 'Paris Saint-Germain', 'Juventus'], [23, 6, 'AC Milan', 'Real Madrid'], [24, 6, 'Man United', 'Arsenal'],
    [25, 7, 'Real Madrid', 'AC Milan'], [26, 7, 'Juventus', 'Man United'], [27, 7, 'Borussia Dortmund', 'Arsenal'], [28, 7, 'FC Barcelona', 'Paris Saint-Germain']
  ];
  /* Playoffs (matches 29–32): the two teams fill in automatically from the table / earlier results. */
  var PLAYOFFS = [[29, 'Qualifier 1'], [30, 'Eliminator'], [31, 'Qualifier 2'], [32, 'Grand Final']];
  /* FIXTURES-END */

  /* ======================================================================
     1. MATCH RESULTS  — edit here (or let results-editor.html write it).
     ====================================================================== */
  /* RESULTS-START */
  var RESULTS = {
    2: { score: [1, 1],
         home: ['Atharva Bhumkar'], away: ['Ajinkya Umapure'], motm: 'Ajinkya Umapure' },
    3: { score: [1, 3],
         home: ['Aadil Yakub Shaikh'], away: ['Aditya Nilkanth Rathod', 'Ajaysinh Chowhan', 'Shridhar Apsingekar'], motm: 'Aditya Nilkanth Rathod' },
  };
  /* RESULTS-END */

  /* ======================================================================
     ENGINE  (you never need to edit below this line)
     ====================================================================== */
  var TEAMS = {
    dortmund: 'Borussia Dortmund', juve: 'Juventus', arsenal: 'Arsenal', madrid: 'Real Madrid',
    united: 'Man United', barca: 'FC Barcelona', milan: 'AC Milan', psg: 'Paris Saint-Germain'
  };
  var TEAM_RGB = {
    dortmund: '253,225,0', juve: '215,218,228', arsenal: '239,43,45', madrid: '120,165,255',
    united: '224,48,30', barca: '190,30,100', milan: '214,18,46', psg: '42,99,230'
  };
  var POS_FULL = { GK: 'Goalkeeper', DEF: 'Defender', MID: 'Midfielder', FWD: 'Forward' };

  function teamKey(name) {
    var n = String(name || '').toUpperCase();
    if (n.indexOf('MILAN') > -1) return 'milan';
    if (n.indexOf('ARSENAL') > -1) return 'arsenal';
    if (n.indexOf('PARIS') > -1 || n.indexOf('PSG') > -1) return 'psg';
    if (n.indexOf('MANCHESTER') > -1 || n.indexOf('UNITED') > -1) return 'united';
    if (n.indexOf('BARCELONA') > -1 || n.indexOf('BARCA') > -1) return 'barca';
    if (n.indexOf('JUVENTUS') > -1 || n.indexOf('JUVE') > -1) return 'juve';
    if (n.indexOf('DORTMUND') > -1 || n.indexOf('BORUSSIA') > -1) return 'dortmund';
    if (n.indexOf('MADRID') > -1) return 'madrid';
    return '';
  }
  var warned = {};
  function warn(msg) { if (warned[msg]) return; warned[msg] = 1; try { console.warn('[LFCL results] ' + msg); } catch (e) { } }

  var norm = function (s) {
    s = String(s == null ? '' : s).toLowerCase();
    try { s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) { }
    return s.replace(/[^a-z0-9#]+/g, ' ').replace(/\s+/g, ' ').trim();
  };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var initials = function (n) { return String(n || '').replace(/[^A-Za-z ]/g, '').split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase() || 'LF'; };

  /* ---------------- registered players (read lazily from lfcl-players.js) ---------------- */
  var registry = null, byNo = {};
  function players() {
    var D = window.LFCL_SQUADS;
    if (!D) return [];
    if (registry && registry._src === D) return registry;
    var full = window.LFCL_FULL_NAMES || {}, out = [];
    byNo = {};
    Object.keys(D).forEach(function (k) {
      ((D[k] && D[k].players) || []).forEach(function (p) {
        var nm = String(full[p.no] || p.name || '').trim();
        if (!String(full[p.no] || '').trim() && /(…|\.\.)\s*$/.test(nm)) nm = nm.replace(/\s*(…|\.\.)\s*$/, '').replace(/\s+\S+$/, '').trim();   // cut-short PDF names: keep complete words only
        var pl = {
          no: p.no, name: nm, norm: norm(nm), tokens: norm(nm).split(' '), pos: p.pos, posFull: p.role || POS_FULL[p.pos] || '', age: p.age, tier: p.tier || '', price: p.price,
          photo: p.photo || '', teamKey: k, team: TEAMS[k] || (D[k].name || k), initials: initials(nm)
        };
        out.push(pl); byNo[p.no] = pl;
      });
    });
    out._src = D; registry = out; return out;
  }
  function player(no) { players(); return byNo[+String(no).replace('#', '')] || null; }
  function teamList(t) {                                  // accepts 'milan' | 'AC Milan' | ['milan', ...] | function | falsy
    if (typeof t === 'function') t = t();
    if (!t) return null;
    var arr = [].concat(t).map(function (x) { return TEAMS[x] ? x : teamKey(x); }).filter(Boolean);
    return arr.length ? arr : null;
  }

  /* ---------------- smart matching: "Az" -> Azam, "#27", "karan j" ---------------- */
  function scorePlayer(p, q, qt) {
    if (qt.length === 1 && /^#\d+$/.test(qt[0])) {                           // jersey number: exact first, then numbers that start with what was typed
      var d = qt[0].slice(1), pn = String(p.no);
      return +d === p.no ? 5000 : (pn.indexOf(d) === 0 && d !== '' ? 3000 - p.no * 0.01 : 0);
    }
    if (p.norm === q) return 4000;
    var used = {}, s = 100, last = -1, ordered = true, i, j, hit;
    for (i = 0; i < qt.length; i++) {
      hit = -1;
      for (j = 0; j < p.tokens.length; j++) if (!used[j] && p.tokens[j] === qt[i]) { hit = j; s += 14; break; }
      if (hit < 0) for (j = 0; j < p.tokens.length; j++) if (!used[j] && p.tokens[j].indexOf(qt[i]) === 0) { hit = j; s += 7; break; }
      if (hit < 0) return 0;
      used[hit] = 1; if (hit < last) ordered = false; last = hit;
      if (i === 0 && hit === 0) s += 12;
    }
    if (ordered) s += 8;
    if (qt.length === p.tokens.length) s += 10;
    return s - p.norm.length * 0.02;
  }
  function rank(query, opts) {
    opts = opts || {};
    var q = norm(query); if (!q) return [];
    if (/^\d{1,3}$/.test(q) && !opts.noNumber) q = '#' + q;                 // a bare number = jersey number
    var qt = q.split(' '), teams = teamList(opts.team), list = players(), out = [];
    list.forEach(function (p) {
      if (teams && teams.indexOf(p.teamKey) < 0) return;
      var s = scorePlayer(p, q, qt); if (s > 0) out.push({ p: p, s: s });
    });
    out.sort(function (a, b) { return b.s - a.s || a.p.name.localeCompare(b.p.name); });
    return out;
  }
  /* best registered player for what was typed (restricted to opts.team when given) */
  function findPlayer(query, opts) {
    var r = rank(query, opts);
    if (!r.length && opts && opts.team && opts.fallbackAll !== false) r = rank(query, { noNumber: opts.noNumber });     // wrong side? still find the player anywhere
    if (!r.length) return null;
    if (r[0].s >= 3000 && r[0].s < 4000 && r[0].s !== 4000) { var ex = r.filter(function (x) { return x.s === 5000; })[0]; if (!ex) return null; }   // a number must match a jersey number exactly
    if (r.length > 1 && r[0].s === r[1].s && r[0].s < 4000) warn('"' + query + '" matches several players (' + r.slice(0, 3).map(function (x) { return x.p.name; }).join(', ') + ') — using ' + r[0].p.name + '. Type a longer name or #number.');
    return r[0].p;
  }
  function suggest(query, opts) {
    var lim = (opts && opts.limit) || 8, r = rank(query, opts);
    return r.slice(0, lim).map(function (x) { return x.p; });
  }

  /* ---------------- parsing one scorer entry:  "Azam 12 45 pen"  /  "#27 90"  ---------------- */
  var isMeta = function (t) { return /^\d{1,3}(\+\d{1,2})?'?$/.test(t) || /^\(?(p|pen|pens|penalty|og|own)\)?$/i.test(t) || /^x\d$/i.test(t) || /^\d{1,3}(\+\d{1,2})?'?(p|pen|og)$/i.test(t); };
  function parseEntry(str) {
    var t = String(str == null ? '' : str).replace(/[’‘`]/g, "'").trim().split(/\s+/).filter(Boolean), i = t.length;
    while (i > 0 && isMeta(t[i - 1])) i--;
    if (i === 0 && t.length) i = 1;                         // "27 45" -> player 27, minute 45
    var name = t.slice(0, i).join(' '), meta = t.slice(i), goals = [], g;
    meta.forEach(function (m) {
      var lm = String(m).toLowerCase().replace(/[()']/g, ''), mm;
      if ((mm = /^(\d{1,3}(?:\+\d{1,2})?)(p|pen|og)?$/.exec(lm))) { g = { min: mm[1], pen: /^p/.test(mm[2] || ''), og: mm[2] === 'og' }; goals.push(g); return; }
      if (/^x(\d)$/.test(lm)) { var n = +lm.slice(1); for (var k = 1; k < n; k++) goals.push({ min: null, pen: false, og: false }); return; }
      if (!goals.length) goals.push({ min: null, pen: false, og: false });
      g = goals[goals.length - 1];
      if (lm === 'og' || lm === 'own') g.og = true; else g.pen = true;
    });
    if (!goals.length) goals.push({ min: null, pen: false, og: false });
    return { name: name, goals: goals };
  }
  var fmtMin = function (m) { return m ? m + "'" : ''; };
  var titleCase = function (s) { return String(s || '').toLowerCase().replace(/(^|[\s-])([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); }); };

  /* ---------------- build normalised match list from the raw RESULTS ---------------- */
  var isNum = function (v) { return typeof v === 'number' ? isFinite(v) && v >= 0 : /^\d{1,2}$/.test(String(v == null ? '' : v).trim()); };
  function buildSide(list, sideTeams, mNo, sideLabel, rows) {
    var goals = [];
    [].concat(list || []).forEach(function (entry) {
      var pe = parseEntry(entry); if (!pe.name) return;
      var anyOG = pe.goals.some(function (g) { return g.og; });
      var pl = findPlayer(pe.name, { team: anyOG ? null : sideTeams, noNumber: false });
      if (!pl) warn('Match ' + mNo + ': "' + pe.name + '" is not a registered player — shown by the typed name only.');
      else if (!anyOG && sideTeams && sideTeams.indexOf(pl.teamKey) < 0) warn('Match ' + mNo + ': ' + pl.name + ' plays for ' + pl.team + ', not for the ' + sideLabel + ' team.');
      pe.goals.forEach(function (g) {
        var name = pl ? pl.name : titleCase(pe.name);
        goals.push({
          player: pl, name: name, min: g.min, pen: !!g.pen, og: !!g.og, side: sideLabel,
          label: name + (g.min ? ' ' + fmtMin(g.min) : '') + (g.og ? ' (OG)' : g.pen ? ' (P)' : '')
        });
      });
    });
    return goals;
  }
  function compute(raw) {
    raw = raw || {};
    var all = FIXTURES.map(function (f) { return { n: f[0], round: f[1], home: f[2], away: f[3], stage: '' }; })
      .concat(PLAYOFFS.map(function (p) { return { n: p[0], round: 0, home: '', away: '', stage: p[1] }; }));
    var matches = all.map(function (f) {
      var r = raw[f.n] || {}, sc = r.score, played = !!(sc && isNum(sc[0]) && isNum(sc[1])), pn = r.pens;
      var teams = { h: f.home ? [teamKey(f.home)] : null, a: f.away ? [teamKey(f.away)] : null };
      var hs = buildSide(r.home, teams.h, f.n, 'home', raw), as = buildSide(r.away, teams.a, f.n, 'away', raw);
      var m = {
        n: f.n, round: f.round, stage: f.stage, home: f.home, away: f.away, played: played,
        hg: played ? +sc[0] : null, ag: played ? +sc[1] : null,
        hp: pn && isNum(pn[0]) && isNum(pn[1]) ? +pn[0] : null, ap: pn && isNum(pn[0]) && isNum(pn[1]) ? +pn[1] : null,
        homeGoals: hs, awayGoals: as, motmRaw: String(r.motm || '').trim(), motm: null, motmName: ''
      };
      if (m.motmRaw) {
        var allowed = teams.h && teams.a ? teams.h.concat(teams.a) : null;
        var mp = findPlayer(m.motmRaw, { team: allowed, noNumber: false });
        if (!mp) warn('Match ' + f.n + ': Player of the Match "' + m.motmRaw + '" is not a registered player.');
        m.motm = mp; m.motmName = mp ? mp.name : titleCase(m.motmRaw);
      }
      if (played) {
        if (hs.length && hs.length !== m.hg) warn('Match ' + f.n + ': home score is ' + m.hg + ' but ' + hs.length + ' home goal(s) are listed.');
        if (as.length && as.length !== m.ag) warn('Match ' + f.n + ': away score is ' + m.ag + ' but ' + as.length + ' away goal(s) are listed.');
      } else if (hs.length || as.length) warn('Match ' + f.n + ': scorers are listed but the score is missing, so they are not counted yet.');
      return m;
    });
    return { matches: matches, topScorers: topScorers(matches), motmAwards: motmAwards(matches) };
  }

  /* ---------------- Top Scorers + Player of the Match (computed from the matches) ---------------- */
  function topScorers(matches) {
    var map = {};
    matches.forEach(function (m) {
      if (!m.played) return;
      [m.homeGoals, m.awayGoals].forEach(function (list) {
        list.forEach(function (g) {
          if (g.og) return;                                   // own goals never count for the scorer table
          var key = g.player ? 'p' + g.player.no : 'x' + norm(g.name);
          var e = map[key] || (map[key] = { player: g.player, name: g.name, team: g.player ? g.player.team : '', teamKey: g.player ? g.player.teamKey : '', photo: g.player ? g.player.photo : '', goals: 0, pens: 0, matches: {}, motm: 0 });
          e.goals++; if (g.pen) e.pens++; e.matches[m.n] = 1;
        });
      });
      if (m.motm && map['p' + m.motm.no]) map['p' + m.motm.no].motm++;
    });
    var rows = Object.keys(map).map(function (k) { var e = map[k]; e.apps = Object.keys(e.matches).length; delete e.matches; return e; });
    rows.sort(function (a, b) { return b.goals - a.goals || a.apps - b.apps || b.motm - a.motm || a.name.localeCompare(b.name); });
    var rk = 0;
    rows.forEach(function (r, i) { if (i === 0 || r.goals !== rows[i - 1].goals) rk = i + 1; r.rank = rk; });
    return rows;
  }
  function motmAwards(matches) {
    var map = {};
    matches.forEach(function (m) {
      if (!m.played || !m.motmName) return;
      var key = m.motm ? 'p' + m.motm.no : 'x' + norm(m.motmName);
      var e = map[key] || (map[key] = { player: m.motm, name: m.motmName, team: m.motm ? m.motm.team : '', teamKey: m.motm ? m.motm.teamKey : '', photo: m.motm ? m.motm.photo : '', count: 0, matches: [] });
      e.count++; e.matches.push(m.n);
    });
    var rows = Object.keys(map).map(function (k) { return map[k]; });
    rows.sort(function (a, b) { return b.count - a.count || a.name.localeCompare(b.name); });
    return rows;
  }

  /* ---------------- cache + change notification ---------------- */
  var cache = null, listeners = [];
  function data() { if (!cache || cache._p !== (window.LFCL_SQUADS || null)) { cache = compute(RESULTS); cache._p = window.LFCL_SQUADS || null; } return cache; }
  function refresh() {
    cache = null; registry = null;
    listeners.slice().forEach(function (fn) { try { fn(); } catch (e) { } });
    try { window.dispatchEvent(new CustomEvent('lfcl:results')); } catch (e) { }
  }

  /* ======================================================================
     SMART PLAYER AUTOCOMPLETE  — attach to any <input> that takes a player name.
        LFCL.attachAutocomplete(input, { team: 'milan' | () => [...], onSelect(player), limit: 7 })
     Typing "Az" lists every registered player whose name starts with Az… (photo + team);
     picking one fills the correct registered name and stores the player number
     in input.dataset.playerNo.  A name left half-typed is auto-completed on blur.
     ====================================================================== */
  var acSeq = 0;
  function highlight(name, query) {
    var qt = norm(query).replace(/#/g, '').split(' ').filter(Boolean);
    return String(name).split(' ').map(function (w) {
      var nw = norm(w), hit = '';
      for (var i = 0; i < qt.length; i++) if (qt[i] && nw.indexOf(qt[i]) === 0) { hit = qt[i]; break; }
      return hit ? '<mark>' + esc(w.slice(0, hit.length)) + '</mark>' + esc(w.slice(hit.length)) : esc(w);
    }).join(' ');
  }
  function attachAutocomplete(input, opts) {
    if (!input || input._lfclAc) return input && input._lfclAc;
    opts = opts || {};
    var id = 'lfcl-ac-' + (++acSeq), items = [], active = -1, open = false, picked = null, busy = false;
    var wrap = document.createElement('span'); wrap.className = 'lfcl-ac-wrap';
    input.parentNode.insertBefore(wrap, input); wrap.appendChild(input);
    var box = document.createElement('ul'); box.className = 'lfcl-ac'; box.id = id; box.setAttribute('role', 'listbox'); box.hidden = true; wrap.appendChild(box);
    input.setAttribute('role', 'combobox'); input.setAttribute('aria-autocomplete', 'list'); input.setAttribute('aria-expanded', 'false'); input.setAttribute('aria-controls', id); input.setAttribute('autocomplete', 'off'); input.setAttribute('autocapitalize', 'words'); input.setAttribute('spellcheck', 'false');
    var teamOpt = function () { return teamList(opts.team); };

    function setOpen(v) {
      open = v; box.hidden = !v; input.setAttribute('aria-expanded', String(v));
      if (!v) { active = -1; input.removeAttribute('aria-activedescendant'); }
      else { wrap.classList.remove('is-up'); var r = box.getBoundingClientRect(); if (r.bottom > innerHeight - 8 && input.getBoundingClientRect().top > r.height + 16) wrap.classList.add('is-up'); }
    }
    function paint(q) {
      items = suggest(q, { team: teamOpt(), limit: opts.limit || 7 });
      if (!items.length) {
        box.innerHTML = '<li class="lfcl-ac-none" role="presentation">No registered player matches “' + esc(q) + '”</li>'; setOpen(true); return;
      }
      box.innerHTML = items.map(function (p, i) {
        return '<li role="option" id="' + id + '-' + i + '" data-i="' + i + '" aria-selected="false" style="--tc:' + (TEAM_RGB[p.teamKey] || '247,199,94') + '">'
          + '<span class="lfcl-ac-ph"><img src="' + esc(p.photo) + '" alt="" width="44" height="44" decoding="async" data-ini="' + esc(p.initials) + '"></span>'
          + '<span class="lfcl-ac-tx"><b>' + highlight(p.name, q) + '</b><small><i class="lfcl-ac-dot"></i>' + esc(p.team) + ' · #' + p.no + ' · ' + esc(p.posFull || p.pos) + '</small></span></li>';
      }).join('');
      Array.prototype.forEach.call(box.querySelectorAll('img'), function (im) {
        im.addEventListener('error', function () { var s = document.createElement('b'); s.className = 'lfcl-ac-ini'; s.textContent = im.dataset.ini; im.replaceWith(s); }, { once: true });
      });
      setActive(0); setOpen(true);
    }
    function setActive(i) {
      active = i;
      Array.prototype.forEach.call(box.querySelectorAll('[role=option]'), function (li, k) { li.setAttribute('aria-selected', String(k === i)); li.classList.toggle('is-on', k === i); });
      if (i >= 0 && items[i]) { input.setAttribute('aria-activedescendant', id + '-' + i); var li = box.children[i]; if (li && li.scrollIntoView) li.scrollIntoView({ block: 'nearest' }); }
    }
    function choose(p, silent) {
      picked = p; input.value = p.name; input.dataset.playerNo = String(p.no); input.dataset.team = p.teamKey; setOpen(false);
      input.classList.add('lfcl-ac-ok');
      if (!silent) {
        busy = true;
        try { input.dispatchEvent(new CustomEvent('lfcl:player', { bubbles: true, detail: { player: p } })); } catch (e) { }
        input.dispatchEvent(new Event('input', { bubbles: true })); input.dispatchEvent(new Event('change', { bubbles: true }));
        busy = false;
        if (typeof opts.onSelect === 'function') opts.onSelect(p, input);
      }
    }
    function commitTyped() {                                // half-typed name -> the right registered player
      var v = input.value.trim(); input.classList.remove('lfcl-ac-ok');
      if (!v) { delete input.dataset.playerNo; delete input.dataset.team; picked = null; return; }
      if (picked && picked.name === v) { input.classList.add('lfcl-ac-ok'); return; }
      var p = findPlayer(v, { team: teamOpt(), fallbackAll: false, noNumber: false });
      if (p) choose(p); else { delete input.dataset.playerNo; picked = null; }
    }
    input.addEventListener('input', function () {
      if (busy) return;
      picked = null; delete input.dataset.playerNo; input.classList.remove('lfcl-ac-ok');
      var q = input.value.trim(); if (q.length < (opts.minChars || 1)) { setOpen(false); return; } paint(q);
    });
    input.addEventListener('focus', function () { var q = input.value.trim(); if (q && !picked) paint(q); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); if (!open) { var q = input.value.trim(); if (q) paint(q); } else setActive((active + 1) % Math.max(items.length, 1)); }
      else if (e.key === 'ArrowUp') { if (open) { e.preventDefault(); setActive((active - 1 + items.length) % Math.max(items.length, 1)); } }
      else if (e.key === 'Enter') { if (open && items[active]) { e.preventDefault(); choose(items[active]); } }
      else if (e.key === 'Escape') { if (open) { e.preventDefault(); e.stopPropagation(); setOpen(false); } }
      else if (e.key === 'Tab') { if (open && items[active]) choose(items[active]); }
    });
    input.addEventListener('blur', function () { setTimeout(function () { if (document.activeElement !== input) { setOpen(false); commitTyped(); } }, 140); });
    box.addEventListener('mousedown', function (e) { e.preventDefault(); });                    // keep focus in the input
    box.addEventListener('click', function (e) { var li = e.target.closest('[role=option]'); if (li) choose(items[+li.dataset.i]); });
    box.addEventListener('mousemove', function (e) { var li = e.target.closest('[role=option]'); if (li && +li.dataset.i !== active) setActive(+li.dataset.i); });
    var api = { choose: choose, close: function () { setOpen(false); }, set: function (p) { if (p) choose(p, true); else { input.value = ''; picked = null; delete input.dataset.playerNo; input.classList.remove('lfcl-ac-ok'); } } };
    input._lfclAc = api; return api;
  }

  /* ======================================================================
     PUBLIC API  — window.LFCL
     ====================================================================== */
  window.LFCL = {
    version: 25,
    TEAMS: TEAMS, TEAM_RGB: TEAM_RGB, teamKey: teamKey,
    fixtures: FIXTURES.map(function (f) { return { n: f[0], round: f[1], home: f[2], away: f[3] }; }),
    playoffs: PLAYOFFS.map(function (p) { return { n: p[0], stage: p[1] }; }),
    rounds: (function () { var r = []; FIXTURES.forEach(function (f) { (r[f[1] - 1] = r[f[1] - 1] || []).push(f[2] + '|' + f[3]); }); return r; })(),
    raw: function () { return RESULTS; },                  // the editable data exactly as written above
    players: players, player: player, findPlayer: findPlayer, suggest: suggest, parseEntry: parseEntry,
    matches: function () { return data().matches; },
    match: function (n) { return data().matches.filter(function (m) { return m.n === +n; })[0] || null; },
    topScorers: function () { return data().topScorers; },
    motmAwards: function () { return data().motmAwards; },
    preview: compute,                                      // compute(rawResults) -> { matches, topScorers, motmAwards }  (used by results-editor.html)
    attachAutocomplete: attachAutocomplete,
    onChange: function (fn) { if (typeof fn === 'function') listeners.push(fn); },
    refresh: refresh, esc: esc, norm: norm
  };
})();
