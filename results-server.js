#!/usr/bin/env node
/* ==========================================================================
   LFCL — Results helper  (results-server.js)
   Runs ONLY on your own computer (127.0.0.1). No npm install, no dependencies.

   What it does
   1. Serves this folder at  http://localhost:8787  (website + results-editor.html).
   2. When you press SAVE in the results editor it rewrites the RESULTS block of
      lfcl-results.js for you (a backup of the old file is kept first).
   3. If "Publish live" is ticked it then runs  git add / commit / push  for
      lfcl-results.js only, so Cloudflare Pages / Netlify redeploys the website.

   Start it with  START-RESULTS-EDITOR.bat (Windows) / start-results-editor.command (Mac)
   or:  node results-server.js
   ========================================================================== */
'use strict';
var http = require('http');
var fs = require('fs');
var path = require('path');
var vm = require('vm');
var cp = require('child_process');

var ROOT = __dirname;
var PORT = parseInt(process.env.LFCL_PORT || process.argv[2] || '8787', 10);
var HOST = '127.0.0.1';
var TARGET = path.join(ROOT, 'lfcl-results.js');
var BACKUPS = path.join(ROOT, '.lfcl-backups');
var MAX_BODY = 200 * 1024;

var MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.ico': 'image/x-icon', '.mp3': 'audio/mpeg',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.txt': 'text/plain; charset=utf-8', '.md': 'text/plain; charset=utf-8'
};

/* ---------------------------------------------------------------- helpers */
function send(res, code, body, headers) {
  var h = Object.assign({ 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }, headers || {});
  res.writeHead(code, h); res.end(body);
}
function json(res, code, obj) { send(res, code, JSON.stringify(obj), { 'Content-Type': 'application/json; charset=utf-8' }); }

function hostOk(req) {                       // blocks DNS-rebinding: only localhost names are accepted
  var h = String(req.headers.host || '').toLowerCase();
  return h === 'localhost:' + PORT || h === '127.0.0.1:' + PORT;
}
function originOk(req) {                     // blocks other websites from posting to this helper
  var o = req.headers.origin;
  if (!o) return true;
  return o === 'http://localhost:' + PORT || o === 'http://127.0.0.1:' + PORT;
}

/* run a program (never through a shell) */
function run(cmd, args, opts) {
  return new Promise(function (resolve) {
    cp.execFile(cmd, args, Object.assign({ cwd: ROOT, timeout: 90000, windowsHide: true, maxBuffer: 4 * 1024 * 1024, env: Object.assign({}, process.env, { GIT_TERMINAL_PROMPT: '0' }) }, opts || {}),
      function (err, stdout, stderr) {
        resolve({ ok: !err, code: err ? (err.code === undefined ? 1 : err.code) : 0, out: String(stdout || '').trim(), err: String(stderr || '').trim(), missing: !!(err && err.code === 'ENOENT') });
      });
  });
}
var git = function (args) { return run('git', args); };

/* ---------------------------------------------------------------- RESULTS block */
function q(s) { return "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/[\r\n]+/g, ' ') + "'"; }
function cleanStr(s) { return String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120); }
function cleanNum(v) { var n = parseInt(v, 10); return isFinite(n) && n >= 0 && n <= 99 ? n : null; }

/* Validate the draft that the editor sends and rebuild it from scratch (nothing from the request is ever written as code). */
function sanitise(draft) {
  var out = {};
  if (!draft || typeof draft !== 'object' || Array.isArray(draft)) throw new Error('Results data is missing.');
  Object.keys(draft).forEach(function (k) {
    var n = parseInt(k, 10);
    if (!(n >= 1 && n <= 32) || String(n) !== k) return;
    var r = draft[k] || {}, rec = {};
    if (Array.isArray(r.score) && r.score.length === 2) {
      var a = cleanNum(r.score[0]), b = cleanNum(r.score[1]);
      if (a !== null && b !== null) rec.score = [a, b];
    }
    if (rec.score && Array.isArray(r.pens) && r.pens.length === 2) {
      var pa = cleanNum(r.pens[0]), pb = cleanNum(r.pens[1]);
      if (pa !== null && pb !== null) rec.pens = [pa, pb];
    }
    ['home', 'away'].forEach(function (side) {
      if (Array.isArray(r[side])) { var l = r[side].map(cleanStr).filter(Boolean).slice(0, 40); if (l.length) rec[side] = l; }
    });
    if (r.motm) { var m = cleanStr(r.motm); if (m) rec.motm = m; }
    if (rec.score || rec.home || rec.away || rec.motm) out[n] = rec;
  });
  return out;
}
function serialise(results) {
  var keys = Object.keys(results).map(Number).sort(function (a, b) { return a - b; }), lines = [];
  keys.forEach(function (n) {
    var r = results[n], parts = [];
    if (r.score) parts.push('score: [' + r.score[0] + ', ' + r.score[1] + ']');
    if (r.pens) parts.push('pens: [' + r.pens[0] + ', ' + r.pens[1] + ']');
    var l = '  ' + n + ': { ' + parts.join(', '), tail = [];
    if (r.home) tail.push('home: [' + r.home.map(q).join(', ') + ']');
    if (r.away) tail.push('away: [' + r.away.map(q).join(', ') + ']');
    if (r.motm) tail.push('motm: ' + q(r.motm));
    if (tail.length) l += (parts.length ? ',\n       ' : '') + tail.join(', ');
    lines.push(l + ' },');
  });
  return 'var RESULTS = {\n' + (lines.length ? lines.join('\n') : '  // (no results yet)') + '\n};';
}
function mergeSource(src, results) {
  var a = src.indexOf('/* RESULTS-START */'), b = src.indexOf('/* RESULTS-END */');
  if (a < 0 || b < 0 || b < a) throw new Error('lfcl-results.js has lost its RESULTS-START / RESULTS-END markers, so nothing was changed.');
  var eol = src.indexOf('\r\n') > -1 ? '\r\n' : '\n';
  var block = serialise(results).replace(/\n/g, '\n  ');
  var merged = src.slice(0, a) + '/* RESULTS-START */\n  ' + block + '\n  ' + src.slice(b);
  return eol === '\r\n' ? merged.replace(/\r?\n/g, '\r\n') : merged;
}
/* the merged file must still be valid JavaScript and must contain exactly the results we meant to write */
function verify(source, results) {
  var sandbox = { window: {}, console: console, CustomEvent: function () { } };
  sandbox.window.addEventListener = function () { }; sandbox.window.dispatchEvent = function () { };
  sandbox.self = sandbox.window;
  vm.runInNewContext(source, sandbox, { filename: 'lfcl-results.js', timeout: 2000 });
  var L = sandbox.window.LFCL;
  if (!L || typeof L.raw !== 'function') throw new Error('The rebuilt lfcl-results.js did not start correctly — nothing was changed.');
  var got = JSON.parse(JSON.stringify(L.raw())), want = JSON.parse(JSON.stringify(results));
  if (JSON.stringify(got) !== JSON.stringify(want)) throw new Error('The rebuilt results did not match what you entered — nothing was changed.');
}
function backup(src) {
  try {
    fs.mkdirSync(BACKUPS, { recursive: true });
    var d = new Date(), p = function (n) { return String(n).padStart(2, '0'); };
    var stamp = d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds());
    fs.writeFileSync(path.join(BACKUPS, 'lfcl-results.' + stamp + '.js'), src);
    var files = fs.readdirSync(BACKUPS).filter(function (f) { return /^lfcl-results\..*\.js$/.test(f); }).sort();
    while (files.length > 40) fs.unlinkSync(path.join(BACKUPS, files.shift()));
  } catch (e) { /* a failed backup must never block saving */ }
}
function writeAtomic(file, text) {
  var tmp = file + '.tmp-' + process.pid;
  fs.writeFileSync(tmp, text);
  fs.renameSync(tmp, file);
}

/* ---------------------------------------------------------------- git publish */
var busy = false;
async function gitInfo() {
  var v = await git(['--version']);
  if (v.missing) return { available: false, reason: 'Git is not installed on this computer.' };
  var inside = await git(['rev-parse', '--is-inside-work-tree']);
  if (!inside.ok || inside.out !== 'true') return { available: false, reason: 'This folder is not a Git repository.' };
  var branch = await git(['rev-parse', '--abbrev-ref', 'HEAD']), remote = await git(['remote']);
  var name = remote.out.split(/\r?\n/).filter(Boolean)[0] || '';
  if (!name) return { available: false, reason: 'No GitHub remote is set up for this folder.', branch: branch.out };
  var url = await git(['remote', 'get-url', name]);
  var st = await git(['status', '--porcelain', '-uall']), pending = [];
  st.out.split(/\r?\n/).forEach(function (l) {
    var f = l.slice(3).replace(/^"|"$/g, '').replace(/^.* -> /, '');
    if (f && f !== 'lfcl-results.js' && f.indexOf('.lfcl-backups/') !== 0) pending.push(f);
  });
  var tracked = await git(['ls-files', '--error-unmatch', 'lfcl-results.js']);
  return { available: true, branch: branch.out, remote: name, url: url.out.replace(/\/\/[^@/]+@/, '//'), pendingCount: pending.length, pending: pending.slice(0, 12), resultsOnGithub: tracked.ok };
}
function shortMsg(e) { return String(e || '').split(/\r?\n/).filter(Boolean).slice(-3).join(' ').slice(0, 300); }

async function publish(message, includeSite) {
  var info = await gitInfo();
  if (!info.available) return { published: false, reason: info.reason };
  var rel = 'lfcl-results.js';
  var st = await git(['status', '--porcelain', '--', includeSite ? '.' : rel]);
  if (!st.out) return { published: true, nothing: true, note: 'The live website already has these results.' };
  var add = await git(includeSite ? ['add', '-A', '--', '.'] : ['add', '--', rel]);
  if (!add.ok) return { published: false, reason: 'git add failed: ' + shortMsg(add.err || add.out) };
  /* without includeSite only lfcl-results.js is committed, even if other files are staged */
  var cargs = ['-c', 'user.name=' + (process.env.GIT_AUTHOR_NAME || 'LFCL Results'), '-c', 'user.email=' + (process.env.GIT_AUTHOR_EMAIL || 'results@lfcl.local'), 'commit', '-m', message];
  if (!includeSite) cargs.push('--only', '--', rel);
  var commit = await git(cargs);
  if (!commit.ok) return { published: false, reason: 'git commit failed: ' + shortMsg(commit.err || commit.out) };
  var push = await git(['push', info.remote, 'HEAD']);
  if (!push.ok) {
    /* the website repo has newer commits (for example edited on github.com) -> rebase once, then push again */
    var pull = await git(['pull', '--rebase', '--autostash', info.remote, info.branch]);
    if (pull.ok) push = await git(['push', info.remote, 'HEAD']);
    else await git(['rebase', '--abort']);
  }
  if (!push.ok) {
    var why = shortMsg(push.err || push.out);
    var auth = /authentication|denied|could not read|403|401|credential|terminal prompts/i.test(why);
    return { published: false, committed: true, reason: (auth ? 'GitHub did not accept the upload — sign in to GitHub once (open GitKraken / GitHub Desktop and push any change, or run “git push” in this folder), then press Save again. ' : 'The upload to GitHub failed. ') + why };
  }
  return { published: true, note: 'Pushed to GitHub (' + info.branch + '). The live website redeploys in about a minute.' };
}

/* ---------------------------------------------------------------- API */
function readBody(req) {
  return new Promise(function (resolve, reject) {
    var size = 0, chunks = [];
    req.on('data', function (c) { size += c.length; if (size > MAX_BODY) { reject(new Error('Request too large.')); req.destroy(); return; } chunks.push(c); });
    req.on('end', function () { resolve(Buffer.concat(chunks).toString('utf8')); });
    req.on('error', reject);
  });
}
async function api(req, res, pathname) {
  if (!hostOk(req) || !originOk(req)) return json(res, 403, { ok: false, error: 'Blocked: this helper only talks to the results editor on this computer.' });

  if (pathname === '/__api/status' && req.method === 'GET') {
    var info = await gitInfo();
    return json(res, 200, { ok: true, helper: true, git: info });
  }
  if (pathname === '/__api/save' && req.method === 'POST') {
    if (!/^application\/json/i.test(req.headers['content-type'] || '')) return json(res, 415, { ok: false, error: 'Expected JSON.' });
    if (busy) return json(res, 409, { ok: false, error: 'Another save is still running — try again in a few seconds.' });
    busy = true;
    try {
      var body = JSON.parse(await readBody(req) || '{}');
      var results = sanitise(body.results), src = fs.readFileSync(TARGET, 'utf8');
      var merged = mergeSource(src, results);
      verify(merged, results);
      var changed = merged !== src;
      if (changed) { backup(src); writeAtomic(TARGET, merged); }
      var count = Object.keys(results).length;
      var out = { ok: true, saved: true, changed: changed, matches: count, file: 'lfcl-results.js' };
      if (body.publish) {
        var label = cleanStr(body.label) || (count + ' match result' + (count === 1 ? '' : 's'));
        var pub = await publish('Results: ' + label, !!body.includeSite);
        out.publish = pub;
      }
      return json(res, 200, out);
    } catch (e) {
      return json(res, 400, { ok: false, error: String(e && e.message || e) });
    } finally { busy = false; }
  }
  return json(res, 404, { ok: false, error: 'Unknown request.' });
}

/* ---------------------------------------------------------------- static files */
function serveStatic(req, res, pathname) {
  if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Method not allowed');
  var p;
  try { p = decodeURIComponent(pathname); } catch (e) { return send(res, 400, 'Bad request'); }
  if (p.indexOf('\0') > -1) return send(res, 400, 'Bad request');
  if (p === '/' || p === '') p = '/index.html';
  var file = path.normalize(path.join(ROOT, p));
  if (file !== ROOT && file.indexOf(ROOT + path.sep) !== 0) return send(res, 403, 'Forbidden');
  var rel = path.relative(ROOT, file).split(path.sep);
  if (rel.some(function (s) { return s === '.git' || s === '.lfcl-backups' || s === 'node_modules' || /^\.env/.test(s); })) return send(res, 404, 'Not found');
  fs.stat(file, function (err, st) {
    if (err || !st.isFile()) {
      return fs.readFile(path.join(ROOT, '404.html'), function (e2, d) { send(res, 404, e2 ? 'Not found' : d, { 'Content-Type': 'text/html; charset=utf-8' }); });
    }
    var type = MIME[path.extname(file).toLowerCase()] || 'application/octet-stream';
    var headers = { 'Content-Type': type, 'Content-Length': st.size };
    if (req.method === 'HEAD') return send(res, 200, '', headers);
    res.writeHead(200, Object.assign({ 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }, headers));
    fs.createReadStream(file).pipe(res);
  });
}

var server = http.createServer(function (req, res) {
  var pathname = (req.url || '/').split('?')[0];
  if (pathname.indexOf('/__api/') === 0) return api(req, res, pathname).catch(function (e) { json(res, 500, { ok: false, error: String(e && e.message || e) }); });
  if (!hostOk(req)) return send(res, 403, 'Forbidden');
  serveStatic(req, res, pathname);
});
server.on('error', function (e) {
  if (e.code === 'EADDRINUSE') console.error('\n  Port ' + PORT + ' is already in use. The results helper is probably already running —\n  open  http://localhost:' + PORT + '/results-editor.html  in your browser.\n');
  else console.error(e);
  process.exit(1);
});
server.listen(PORT, HOST, function () {
  var base = 'http://localhost:' + PORT;
  console.log('\n  LFCL results helper is running\n  ------------------------------------------------');
  console.log('  Results editor : ' + base + '/results-editor.html');
  console.log('  Website preview: ' + base + '/index.html#schedule');
  console.log('\n  Keep this window open while you work. Press Ctrl+C to stop.\n');
  if (process.env.LFCL_NO_OPEN !== '1' && process.argv.indexOf('--no-open') < 0) {
    var url = base + '/results-editor.html', c = process.platform;
    try {
      if (c === 'win32') cp.spawn('cmd', ['/c', 'start', '', url], { stdio: 'ignore', detached: true, windowsHide: true }).unref();
      else cp.spawn(c === 'darwin' ? 'open' : 'xdg-open', [url], { stdio: 'ignore', detached: true }).unref();
    } catch (e) { /* the link above can be opened by hand */ }
  }
});
