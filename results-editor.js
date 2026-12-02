/* ==========================================================================
   LFCL — Results Editor  (results-editor.js)
   Type a score, add scorers with smart autocomplete, press Save.
   • With the helper running (START-RESULTS-EDITOR.bat / node results-server.js) Save writes
     lfcl-results.js for you and, if ticked, publishes it to GitHub so the live site redeploys.
   • Without the helper it still builds the RESULTS block — download / copy it by hand.
   ========================================================================== */
(function () {
  'use strict';
  var L = window.LFCL;
  var $ = function (s) { return document.getElementById(s); };
  if (!L || !L.players().length) {
    document.body.innerHTML = '<p style="padding:30px;font:600 16px system-ui;color:#fff">Could not load lfcl-players.js / lfcl-results.js — keep them in the same folder as this page.</p>';
    return;
  }
  var esc = L.esc;
  var draft = JSON.parse(JSON.stringify(L.raw()));          // working copy of RESULTS
  var current = 1;

  /* ---------------- match picker ---------------- */
  var sel = $('rxMatch');
  function buildSelect() {
    var html = '', byRound = {};
    L.fixtures.forEach(function (f) { (byRound[f.round] = byRound[f.round] || []).push(f); });
    Object.keys(byRound).forEach(function (r) {
      html += '<optgroup label="Round ' + r + '">' + byRound[r].map(function (f) {
        return '<option value="' + f.n + '">' + (draft[f.n] && draft[f.n].score ? '✓ ' : '') + 'M' + f.n + ' · ' + esc(f.home) + ' v ' + esc(f.away) + '</option>';
      }).join('') + '</optgroup>';
    });
    html += '<optgroup label="Playoffs">' + L.playoffs.map(function (p) {
      return '<option value="' + p.n + '">' + (draft[p.n] && draft[p.n].score ? '✓ ' : '') + 'M' + p.n + ' · ' + esc(p.stage) + ' (teams from the table)</option>';
    }).join('') + '</optgroup>';
    sel.innerHTML = html; sel.value = String(current);
  }
  function fixture(n) {
    var f = L.fixtures.filter(function (x) { return x.n === n; })[0];
    if (f) return { n: n, home: f.home, away: f.away, playoff: false, label: 'Round ' + f.round };
    var p = L.playoffs.filter(function (x) { return x.n === n; })[0];
    return { n: n, home: '', away: '', playoff: true, label: p ? p.stage : 'Playoff' };
  }

  /* ---------------- scorer rows with autocomplete ---------------- */
  function sideTeams(side) { var fx = fixture(current), t = side === 'home' ? fx.home : fx.away; return t ? [L.teamKey(t)] : null; }
  function addRow(side, init) {
    var box = $(side === 'home' ? 'rxHomeList' : 'rxAwayList');
    var row = document.createElement('div'); row.className = 'rx-sc';
    row.innerHTML = '<input type="text" class="n" placeholder="Type a name — e.g. Az" aria-label="Scorer name" />'
      + '<input type="text" class="m" inputmode="numeric" maxlength="6" placeholder="Min" aria-label="Minute" />'
      + '<select class="t" aria-label="Goal type"><option value="goal">Goal</option><option value="pen">Penalty</option><option value="og">Own goal</option></select>'
      + '<button type="button" class="rm" aria-label="Remove scorer">×</button>';
    box.appendChild(row);
    var name = row.querySelector('.n'), min = row.querySelector('.m'), type = row.querySelector('.t');
    L.attachAutocomplete(name, { team: function () { return type.value === 'og' ? null : sideTeams(side); }, limit: 7 });
    row.querySelector('.rm').addEventListener('click', function () { row.remove(); });
    if (init) { name.value = init.name || ''; if (init.name) { var p = L.findPlayer(init.name, { noNumber: false }); if (p) { name.value = p.name; name.dataset.playerNo = p.no; name.classList.add('lfcl-ac-ok'); } } min.value = init.min || ''; type.value = init.type || 'goal'; }
    return row;
  }
  function rowsOf(side) {
    return Array.prototype.map.call($(side === 'home' ? 'rxHomeList' : 'rxAwayList').children, function (row) {
      var n = row.querySelector('.n'), no = n.dataset.playerNo, p = no ? L.player(no) : null, typed = n.value.trim();
      if (!p && typed) p = L.findPlayer(typed, { team: row.querySelector('.t').value === 'og' ? null : sideTeams(side), noNumber: false });   // half-typed name -> registered player
      return { name: p ? p.name : typed, registered: !!p, side: side, player: p, typed: typed, min: row.querySelector('.m').value.trim().replace(/'/g, ''), type: row.querySelector('.t').value };
    }).filter(function (r) { return r.name; });
  }
  function entryText(r) { return r.name + (r.min ? ' ' + r.min : '') + (r.type === 'pen' ? ' pen' : r.type === 'og' ? ' og' : ''); }
  function listFromDraft(list) {
    var out = [];
    [].concat(list || []).forEach(function (e) {
      var pe = L.parseEntry(e);
      pe.goals.forEach(function (g) { out.push({ name: pe.name, min: g.min || '', type: g.og ? 'og' : g.pen ? 'pen' : 'goal' }); });
    });
    return out;
  }

  /* ---------------- load / save one match ---------------- */
  function loadMatch(n) {
    current = n; var fx = fixture(n), rec = draft[n] || {};
    $('rxMeta').textContent = '· ' + fx.label;
    $('rxHomeName').textContent = fx.home || 'Home (first on bracket card)';
    $('rxAwayName').textContent = fx.away || 'Away';
    $('rxHomeH').textContent = (fx.home || 'Home') + ' — scorers';
    $('rxAwayH').textContent = (fx.away || 'Away') + ' — scorers';
    $('rxPensRow').hidden = !fx.playoff;
    $('rxHG').value = rec.score ? rec.score[0] : ''; $('rxAG').value = rec.score ? rec.score[1] : '';
    $('rxHP').value = rec.pens ? rec.pens[0] : ''; $('rxAP').value = rec.pens ? rec.pens[1] : '';
    $('rxHomeList').innerHTML = ''; $('rxAwayList').innerHTML = '';
    listFromDraft(rec.home).forEach(function (r) { addRow('home', r); });
    listFromDraft(rec.away).forEach(function (r) { addRow('away', r); });
    var mi = $('rxMotm'); mi.value = rec.motm || '';
    if (rec.motm) { var mp = L.findPlayer(rec.motm, { noNumber: false }); if (mp) { mi.value = mp.name; mi.dataset.playerNo = mp.no; mi.classList.add('lfcl-ac-ok'); } } else { delete mi.dataset.playerNo; mi.classList.remove('lfcl-ac-ok'); }
    msg('', '');
    sel.value = String(n);
  }
  var q = function (s) { return "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'"; };
  function msg(text, kind) { var m = $('rxMsg'); m.className = text ? 'rx-msg ' + kind : ''; m.textContent = text; }

  function collect() {
    var hg = $('rxHG').value.trim(), ag = $('rxAG').value.trim(), rec = {}, warn = [];
    if (hg !== '' && ag !== '') {
      rec.score = [Math.max(0, parseInt(hg, 10) || 0), Math.max(0, parseInt(ag, 10) || 0)];
      if (fixture(current).playoff && rec.score[0] === rec.score[1] && $('rxHP').value.trim() !== '' && $('rxAP').value.trim() !== '') rec.pens = [parseInt($('rxHP').value, 10) || 0, parseInt($('rxAP').value, 10) || 0];
    } else if (hg !== '' || ag !== '') warn.push('Enter both the home and the away goals.');
    var hs = rowsOf('home'), as = rowsOf('away');
    if (hs.length) rec.home = hs.map(entryText); if (as.length) rec.away = as.map(entryText);
    var mi = $('rxMotm'), mno = mi.dataset.playerNo, mp = mno ? L.player(mno) : null, mt = mi.value.trim();
    if (mt) { if (!mp) { var f = L.findPlayer(mt, { noNumber: false }); if (f) { mp = f; } } rec.motm = mp ? mp.name : mt; if (!mp) warn.push('“' + mt + '” is not a registered player (Player of the Match).'); }
    hs.concat(as).forEach(function (r) {
      if (!r.registered) { warn.push('“' + r.typed + '” is not a registered player.'); return; }
      var t = sideTeams(r.side); if (r.type !== 'og' && t && t.indexOf(r.player.teamKey) < 0) warn.push(r.player.name + ' plays for ' + r.player.team + ', not for the ' + r.side + ' team.');
    });
    if (rec.score) {
      if (hs.length && hs.length !== rec.score[0]) warn.push('Home score is ' + rec.score[0] + ' but ' + hs.length + ' home goal(s) are listed.');
      if (as.length && as.length !== rec.score[1]) warn.push('Away score is ' + rec.score[1] + ' but ' + as.length + ' away goal(s) are listed.');
    } else if (hs.length || as.length) warn.push('Add the final score so the scorers are counted.');
    return { rec: rec, warn: warn };
  }
  var saving = false, queued = null;
  function saveMatch() {
    if (saving) return;
    var r = collect(), n = current;
    if (!r.rec.score && !r.rec.home && !r.rec.away && !r.rec.motm) { delete draft[n]; }
    else draft[n] = r.rec;
    buildSelect(); refresh();
    var warnTxt = r.warn.length ? ' Check: ' + r.warn.join(' ') : '';
    persist('Match ' + n, function (ok, text) {
      if (ok === null) msg((r.warn.length ? 'Saved in this page — but check: ' + r.warn.join(' ') : 'Saved in this page. Match ' + n + ' is in the results block on the right.') + ' ' + text, r.warn.length ? 'bad' : 'ok');
      else msg(text + warnTxt, ok && !r.warn.length ? 'ok' : 'bad');
    });
  }

  /* ---------------- helper (results-server.js) ---------------- */
  var helper = null;                                          // { git: {...} } when the local helper answers
  var LS = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { } } };
  function paintHelper() {
    var box = $('rxLink'), auto = $('rxAuto'), saveBtn = $('rxSave'), man = $('rxManual');
    if (!helper) {
      box.className = 'rx-link is-warn';
      box.innerHTML = '<b>Helper not running.</b> Save only updates this page. To make Save update lfcl-results.js and the live website by itself, start the helper: double-click <b>START-RESULTS-EDITOR.bat</b> (Mac: <b>start-results-editor.command</b>) and use the page it opens.';
      auto.hidden = true; saveBtn.textContent = 'Save this match'; man.open = true; $('rxManualT').textContent = 'Manual way: download the file';
      return;
    }
    var g = helper.git || {}, pub = $('rxPub');
    auto.hidden = false; man.open = false; $('rxManualT').textContent = 'Manual way (backup): download the file';
    if (!g.available) {
      pub.checked = false; pub.disabled = true;
      box.className = 'rx-link is-warn';
      box.innerHTML = '<b>Helper connected — saves to lfcl-results.js.</b> Live publishing is off: ' + esc(g.reason || 'Git is not available.') + ' Upload lfcl-results.js to GitHub yourself after saving.';
    } else {
      pub.disabled = false; pub.checked = LS.get('lfclPublish') !== '0';
      box.className = 'rx-link is-on';
      box.innerHTML = '<b>Helper connected.</b> Save writes lfcl-results.js on this computer' + (pub.checked ? ' and publishes to GitHub (<b>' + esc(g.branch || '') + '</b>) so the live site updates.' : '. Publishing is switched off below.');
    }
    var row = $('rxSiteRow'), site = $('rxSite'), n = g.pendingCount || 0;
    if (g.available && (n > 0 || !g.resultsOnGithub)) {
      row.hidden = false;
      $('rxSiteN').textContent = n ? '(' + n + ' file' + (n === 1 ? '' : 's') + ' not on GitHub yet)' : '';
      $('rxSiteL').textContent = !g.resultsOnGithub
        ? 'The live website does not have the results system yet (lfcl-results.js is new). Keep this ticked for your first Save so everything goes online together.'
        : (g.pending || []).slice(0, 6).join(', ') + (n > 6 ? ' …' : '');
      if (site.dataset.touched !== '1') site.checked = !g.resultsOnGithub;
    } else { row.hidden = true; site.checked = false; }
    saveBtn.textContent = pub.checked && g.available ? 'Save & publish' : 'Save this match';
  }
  function checkHelper() {
    return fetch('/__api/status', { cache: 'no-store' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
      helper = j && j.helper ? j : null; paintHelper();
    }).catch(function () { helper = null; paintHelper(); });
  }
  /* write draft -> lfcl-results.js (+ GitHub).  cb(ok|null, text)  — ok === null means "helper not available" */
  function persist(label, cb) {
    if (!helper) { cb(null, 'Start the helper to save to the file automatically, or use “Download lfcl-results.js”.'); return; }
    var pubOn = !$('rxPub').disabled && $('rxPub').checked, btn = $('rxSave');
    saving = true; btn.classList.add('rx-save-busy'); msg(pubOn ? 'Saving and publishing…' : 'Saving…', 'ok');
    fetch('/__api/save', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, cache: 'no-store',
      body: JSON.stringify({ results: draft, publish: pubOn, includeSite: pubOn && !$('rxSiteRow').hidden && $('rxSite').checked, label: label })
    }).then(function (r) { return r.json().catch(function () { return { ok: false, error: 'The helper sent an unreadable answer.' }; }); }).then(function (j) {
      if (!j.ok) { cb(false, 'NOT saved: ' + (j.error || 'unknown error') + ' — your entries are still in this page.'); return; }
      var t = j.changed ? 'Saved to lfcl-results.js ✓' : 'Already saved — lfcl-results.js is up to date ✓';
      var ok = true;
      if (j.publish) {
        if (j.publish.published) t += ' · ' + (j.publish.note || 'Published.');
        else { ok = false; t += ' · BUT not published: ' + (j.publish.reason || 'unknown reason') + (j.publish.committed ? ' (It is committed on this computer — press Save again after fixing.)' : ''); }
      } else if (pubOn === false && helper.git && helper.git.available) t += ' · Not published (switched off) — it is only on this computer.';
      cb(ok, t); if (j.publish && j.publish.published) checkHelper();
    }).catch(function () {
      helper = null; paintHelper();
      cb(false, 'NOT saved: lost contact with the helper. Check that its window is still open, then press Save again.');
    }).then(function () { saving = false; btn.classList.remove('rx-save-busy'); });
  }

  /* ---------------- serialise RESULTS ---------------- */
  function serialise() {
    var keys = Object.keys(draft).map(Number).sort(function (a, b) { return a - b; }), lines = [];
    keys.forEach(function (n) {
      var r = draft[n], parts = [];
      if (r.score) parts.push('score: [' + r.score[0] + ', ' + r.score[1] + ']');
      if (r.pens) parts.push('pens: [' + r.pens[0] + ', ' + r.pens[1] + ']');
      var l = '  ' + n + ': { ' + parts.join(', ');
      var tail = [];
      if (r.home && r.home.length) tail.push('home: [' + r.home.map(q).join(', ') + ']');
      if (r.away && r.away.length) tail.push('away: [' + r.away.map(q).join(', ') + ']');
      if (r.motm) tail.push('motm: ' + q(r.motm));
      if (tail.length) l += (parts.length ? ',\n       ' : '') + tail.join(', ');
      lines.push(l + ' },');
    });
    return 'var RESULTS = {\n' + (lines.length ? lines.join('\n') : '  // (no results yet)') + '\n};';
  }

  /* ---------------- live preview (same engine the website uses) ---------------- */
  function photo(p, name) {
    return '<span class="ph">' + (p && p.photo ? '<img src="' + esc(p.photo) + '" alt="" data-ini="' + esc(p.initials || '') + '">' : '<b>' + esc((name || '?').slice(0, 2).toUpperCase()) + '</b>') + '</span>';
  }
  function refresh() {
    var out = L.preview(draft), played = out.matches.filter(function (m) { return m.played; }).length;
    $('rxCount').textContent = '· ' + played + ' match' + (played === 1 ? '' : 'es') + ' played';
    $('rxTop').innerHTML = out.topScorers.length ? '<ul class="rx-list">' + out.topScorers.slice(0, 10).map(function (r) {
      return '<li style="--tc:' + (L.TEAM_RGB[r.teamKey] || '247,199,94') + '"><span class="rk">' + r.rank + '</span>' + photo(r.player, r.name) + '<span class="tx"><b>' + esc(r.name) + '</b><small>' + esc(r.team || 'Not registered') + ' · ' + r.apps + ' match' + (r.apps === 1 ? '' : 'es') + '</small></span><span class="n">' + r.goals + '</span></li>';
    }).join('') + '</ul>' : '<div class="rx-empty">No goals yet — add a result and the Golden Boot table builds itself.</div>';
    $('rxMotmList').innerHTML = out.motmAwards.length ? '<ul class="rx-list">' + out.motmAwards.map(function (a) {
      return '<li style="--tc:' + (L.TEAM_RGB[a.teamKey] || '247,199,94') + '">' + photo(a.player, a.name) + '<span class="tx"><b>' + esc(a.name) + '</b><small>' + esc(a.team || '') + ' · ' + a.matches.map(function (n) { return 'M' + n; }).join(', ') + '</small></span><span class="n">⭐ ' + a.count + '</span></li>';
    }).join('') + '</ul>' : '<div class="rx-empty">No Player of the Match awards yet.</div>';
    Array.prototype.forEach.call(document.querySelectorAll('.rx-list img'), function (im) { im.addEventListener('error', function () { var b = document.createElement('b'); b.textContent = im.dataset.ini || ''; im.replaceWith(b); }, { once: true }); });
    $('rxOut').value = serialise();
    var done = Object.keys(draft).map(Number).sort(function (a, b) { return a - b; });
    $('rxDone').innerHTML = done.map(function (n) { return '<button type="button" data-n="' + n + '">M' + n + ' ✓</button>'; }).join('');
  }

  /* ---------------- download / copy ---------------- */
  function say(t, kind) { var m = $('rxMsg2'); m.className = 'rx-msg ' + kind; m.textContent = t; }
  function download(name, text) {
    var a = document.createElement('a'), url = URL.createObjectURL(new Blob([text], { type: 'text/javascript;charset=utf-8' }));
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }
  function merge(src) {
    var a = src.indexOf('/* RESULTS-START */'), b = src.indexOf('/* RESULTS-END */');
    if (a < 0 || b < 0 || b < a) return null;
    return src.slice(0, a) + '/* RESULTS-START */\n  ' + serialise().replace(/\n/g, '\n  ') + '\n  ' + src.slice(b);
  }
  $('rxDownload').addEventListener('click', function () {
    fetch('lfcl-results.js?_=' + Date.now(), { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).then(function (src) {
      var merged = merge(src); if (!merged) throw new Error('markers');
      download('lfcl-results.js', merged); say('Downloaded. Replace lfcl-results.js in your GitHub repository with this file and commit.', 'ok');
    }).catch(function () { say('Could not read the current lfcl-results.js here (opened as a plain file?). Use “Copy results block” and paste it between the RESULTS-START and RESULTS-END markers.', 'bad'); });
  });
  $('rxCopy').addEventListener('click', function () {
    var t = $('rxOut'); t.select();
    var ok = false; try { ok = navigator.clipboard ? (navigator.clipboard.writeText(t.value), true) : document.execCommand('copy'); } catch (e) { try { ok = document.execCommand('copy'); } catch (x) { } }
    say(ok ? 'Copied. Paste it between /* RESULTS-START */ and /* RESULTS-END */ in lfcl-results.js.' : 'Press Ctrl+C to copy the selected text.', ok ? 'ok' : 'bad');
  });

  /* ---------------- wire up ---------------- */
  sel.addEventListener('change', function () { loadMatch(+sel.value); });
  $('rxAddHome').addEventListener('click', function () { addRow('home').querySelector('.n').focus(); });
  $('rxAddAway').addEventListener('click', function () { addRow('away').querySelector('.n').focus(); });
  $('rxSave').addEventListener('click', saveMatch);
  $('rxClear').addEventListener('click', function () {
    if (saving) return;
    var n = current; delete draft[n]; buildSelect(); loadMatch(n); refresh();
    persist('Clear match ' + n, function (ok, text) { msg(ok === null ? 'Match ' + n + ' cleared in this page.' : (ok ? 'Match ' + n + ' cleared. ' : '') + text, ok === false ? 'bad' : 'ok'); });
  });
  $('rxPub').addEventListener('change', function () { LS.set('lfclPublish', this.checked ? '1' : '0'); paintHelper(); });
  $('rxSite').addEventListener('change', function () { this.dataset.touched = '1'; });
  $('rxDone').addEventListener('click', function (e) { var b = e.target.closest('button[data-n]'); if (b) loadMatch(+b.dataset.n); });
  L.attachAutocomplete($('rxMotm'), {
    team: function () { var f = fixture(current); return f.home && f.away ? [L.teamKey(f.home), L.teamKey(f.away)] : null; }, limit: 7
  });
  buildSelect(); loadMatch(1); refresh(); paintHelper(); checkHelper();
})();
