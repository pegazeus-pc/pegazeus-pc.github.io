(function () {
var $ = function (id) { return document.getElementById(id); };
var NS = 'http://www.w3.org/2000/svg';
var reduce = false;
try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
var state = { mode: 'toss', lines: [], lastCoins: null, shake: false, busy: false };
var JKEY = 'iching-oracle-journal';
function h(tag, attrs) {
var el = document.createElement(tag);
if (attrs) Object.keys(attrs).forEach(function (k) {
if (attrs[k] == null) return;
if (k === 'text') el.textContent = attrs[k];
else if (k === 'class') el.className = attrs[k];
else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), attrs[k]);
else el.setAttribute(k, attrs[k]);
});
for (var i = 2; i < arguments.length; i++) if (arguments[i]) el.appendChild(arguments[i]);
return el;
}
function parseSvg(str) { var d = document.createElement('div'); d.innerHTML = str; return d.firstChild; }
var MOTIF = {
Heaven:
'<g class="a-spin"><circle cx="160" cy="45" r="36" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="3 9"/></g>' +
'<circle cx="160" cy="45" r="24" fill="none" stroke="var(--fg)" stroke-width="1.5" opacity=".6"/>' +
'<circle class="a-pulse" cx="160" cy="45" r="13" fill="var(--bronze)"/>' +
'<circle class="a-twinkle" cx="40" cy="20" r="2" fill="var(--fg)"/><circle class="a-twinkle" style="animation-delay:.8s" cx="78" cy="64" r="2" fill="var(--fg)"/>' +
'<circle class="a-twinkle" style="animation-delay:1.6s" cx="248" cy="24" r="2" fill="var(--fg)"/><circle class="a-twinkle" style="animation-delay:.4s" cx="286" cy="62" r="2" fill="var(--fg)"/>' +
'<circle class="a-twinkle" style="animation-delay:2.1s" cx="108" cy="20" r="1.6" fill="var(--fg)"/><circle class="a-twinkle" style="animation-delay:1.2s" cx="214" cy="70" r="1.6" fill="var(--fg)"/>',
Thunder:
'<g class="a-rumble"><ellipse cx="120" cy="20" rx="50" ry="13" fill="var(--muted)" opacity=".5"/><ellipse cx="170" cy="14" rx="52" ry="14" fill="var(--muted)" opacity=".6"/><ellipse cx="214" cy="22" rx="40" ry="11" fill="var(--muted)" opacity=".5"/></g>' +
'<polygon class="a-flash" points="172,18 150,56 166,56 152,88 192,44 174,44 186,18" fill="var(--bronze)"/>',
Water:
'<path class="a-wave" d="M0 50 q20 -12 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="var(--accent)" stroke-width="2.5"/>' +
'<path class="a-wave rev" d="M0 68 q20 -12 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="var(--accent)" stroke-width="2" opacity=".55"/>' +
'<circle class="a-fall" cx="70" cy="10" r="2.5" fill="var(--accent)"/><circle class="a-fall" style="animation-delay:.7s" cx="160" cy="8" r="2.5" fill="var(--accent)"/><circle class="a-fall" style="animation-delay:1.4s" cx="246" cy="10" r="2.5" fill="var(--accent)"/>',
Mountain:
'<path d="M0 90 L60 36 L96 62 L160 12 L232 70 L276 40 L320 90 Z" fill="var(--muted)" opacity=".45"/>' +
'<path d="M40 90 L112 40 L160 74 L214 34 L290 90 Z" fill="var(--fg)" opacity=".7"/>' +
'<polygon points="160,12 150,24 158,22 162,27 168,21 172,24" fill="var(--surface)"/>' +
'<ellipse class="a-drift" cx="120" cy="22" rx="34" ry="6" fill="var(--surface)" opacity=".85"/>',
Earth:
'<path d="M0 58 Q80 42 160 56 T320 50 V90 H0 Z" fill="var(--muted)" opacity=".4"/>' +
'<path d="M0 74 Q100 60 200 72 T320 66 V90 H0 Z" fill="var(--fg)" opacity=".3"/>' +
'<g class="a-sprout"><path d="M160 60 V38" stroke="var(--accent)" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="152" cy="40" rx="8" ry="4" fill="var(--accent)" transform="rotate(-25 152 40)"/><ellipse cx="168" cy="36" rx="8" ry="4" fill="var(--accent)" transform="rotate(25 168 36)"/></g>',
Wind:
'<path class="a-streak" d="M20 24 q40 -12 80 0 t80 0 t40 0" fill="none" stroke="var(--muted)" stroke-width="2.5" stroke-linecap="round"/>' +
'<path class="a-streak" style="animation-delay:-1.4s" d="M70 44 q40 -12 80 0 t80 0 t30 0" fill="none" stroke="var(--muted)" stroke-width="2" stroke-linecap="round" opacity=".7"/>' +
'<g class="a-sway"><path d="M90 90 q-4 -22 -1 -38" stroke="var(--accent)" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>' +
'<g class="a-sway" style="animation-delay:-1s"><path d="M130 90 q-4 -26 -1 -44" stroke="var(--accent)" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>' +
'<g class="a-sway" style="animation-delay:-2s"><path d="M200 90 q-4 -22 -1 -36" stroke="var(--accent)" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>' +
'<g class="a-sway" style="animation-delay:-.5s"><path d="M236 90 q-4 -28 -1 -46" stroke="var(--accent)" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>',
Fire:
'<path class="a-flicker" d="M160 8 C180 34 194 48 192 68 C190 84 174 90 160 90 C146 90 130 84 128 68 C126 50 142 40 160 8 Z" fill="var(--bronze)"/>' +
'<path class="a-flicker" style="animation-delay:-.4s" d="M160 42 C171 58 179 66 177 76 C175 86 167 88 160 88 C153 88 145 86 143 76 C141 66 151 58 160 42 Z" fill="var(--danger)" opacity=".8"/>' +
'<circle class="a-rise" cx="132" cy="62" r="2" fill="var(--bronze)"/><circle class="a-rise" style="animation-delay:.9s" cx="192" cy="58" r="2" fill="var(--bronze)"/><circle class="a-rise" style="animation-delay:1.7s" cx="168" cy="40" r="1.6" fill="var(--bronze)"/>',
Lake:
'<ellipse cx="160" cy="56" rx="130" ry="26" fill="var(--accent)" opacity=".22"/>' +
'<ellipse class="a-ripple" cx="160" cy="56" rx="125" ry="24" fill="none" stroke="var(--accent)" stroke-width="2"/>' +
'<ellipse class="a-ripple" style="animation-delay:1.5s" cx="160" cy="56" rx="125" ry="24" fill="none" stroke="var(--accent)" stroke-width="2"/>' +
'<ellipse class="a-ripple" style="animation-delay:3s" cx="160" cy="56" rx="125" ry="24" fill="none" stroke="var(--accent)" stroke-width="2"/>' +
'<path d="M100 40 h30 M190 36 h24" stroke="var(--surface)" stroke-width="2" stroke-linecap="round" opacity=".7"/>'
};
function beamSvg() {
var A = reduce ? '' : null;
function anim(tag, attrs) { return reduce ? '' : '<' + tag + ' ' + attrs + ' dur="3.4s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.55;1" keySplines=".4 0 .2 1;.4 0 .2 1"/>'; }
return '<svg viewBox="0 0 320 150" role="img" aria-label="A beam bending under a heavy load">' +
'<rect x="24" y="68" width="14" height="82" rx="2" fill="var(--muted)" opacity=".6"/><rect x="282" y="68" width="14" height="82" rx="2" fill="var(--muted)" opacity=".6"/>' +
'<path d="M34 72 Q160 76 286 72" fill="none" stroke="var(--fg)" stroke-width="9" stroke-linecap="round">' +
anim('animate', 'attributeName="d" values="M34 72 Q160 76 286 72;M34 72 Q160 118 286 72;M34 72 Q160 76 286 72"') + '</path>' +
'<g>' +
'<rect x="118" y="51" width="84" height="18" rx="2" fill="var(--bronze-deep)"/><rect x="130" y="35" width="60" height="16" rx="2" fill="var(--bronze)"/><rect x="143" y="21" width="34" height="14" rx="2" fill="var(--bronze)" opacity=".8"/>' +
anim('animateTransform', 'attributeName="transform" type="translate" values="0 0;0 21;0 0"') +
'</g>' +
'<g stroke="var(--danger)" stroke-width="1.6" stroke-linecap="round" opacity="0"><path d="M150 76 l-4 8 M170 77 l5 7 M160 78 v9"/>' +
(reduce ? '' : '<animate attributeName="opacity" values="0;0;.9" keyTimes="0;.4;.55" dur="3.4s" repeatCount="indefinite"/>') + '</g>' +
'</svg>';
}
function sceneEl(vals, small) {
var num = hexOf(vals), tri = trigramsOf(vals), wrap = h('div', { class: 'scene' + (small ? ' small' : '') });
if (num === 28) {
wrap.appendChild(parseSvg(beamSvg()));
wrap.appendChild(h('p', { class: 'scene-cap', text: 'The ridgepole bends under too much weight. Lake above Wind.' }));
return wrap;
}
[tri[1], tri[0]].forEach(function (name) {
wrap.appendChild(parseSvg('<svg class="half" viewBox="0 0 320 90" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + name + '">' + MOTIF[name] + '</svg>'));
});
wrap.appendChild(h('p', { class: 'scene-cap', text: tri[1] + ' above, ' + tri[0] + ' below.' }));
return wrap;
}
function hexSvg(values, w, showChanging) {
var gap = w * 0.16, bh = w * 0.1, H = 6 * bh + 5 * gap;
var svg = document.createElementNS(NS, 'svg');
svg.setAttribute('viewBox', '0 0 ' + w + ' ' + H);
svg.setAttribute('width', w); svg.setAttribute('height', H);
svg.setAttribute('aria-hidden', 'true');
function rect(x, y, ww, fill) {
var r = document.createElementNS(NS, 'rect');
r.setAttribute('x', x); r.setAttribute('y', y); r.setAttribute('width', ww); r.setAttribute('height', bh);
r.setAttribute('rx', 1.5); r.setAttribute('fill', fill); svg.appendChild(r);
}
values.forEach(function (v, i) {
var y = H - (i + 1) * bh - i * gap, yang = v % 2 === 1, ch = showChanging && (v === 6 || v === 9);
var fill = ch ? 'var(--accent)' : 'var(--fg)';
if (yang) rect(0, y, w, fill);
else { var seg = w * 0.42; rect(0, y, seg, fill); rect(w - seg, y, seg, fill); }
});
return svg;
}
function msg(t) { $('msg').textContent = t || ''; }
function renderStack() {
var st = $('stack'); st.textContent = '';
for (var i = 5; i >= 0; i--) {
var v = state.lines[i], row = h('div', { class: 'row' + (v ? '' : ' empty') });
var bar = h('div', { class: 'bar' });
if (!v || v % 2 === 1) bar.appendChild(h('i'));
else { bar.appendChild(h('i')); bar.appendChild(h('i')); }
row.appendChild(h('span', { class: 'n', text: String(i + 1) }));
row.appendChild(bar);
row.appendChild(h('span', { class: 'mark', text: v === 9 ? '○' : v === 6 ? '×' : '' }));
st.appendChild(row);
}
}
function coinEl(value, opts) {
var pick = opts && opts.pick;
var c = h(pick ? 'button' : 'div', { class: 'coin' + (pick ? ' pick' : ''), type: pick ? 'button' : null });
if (pick) { c.setAttribute('aria-label', 'Coin ' + (opts.idx + 1) + ': ' + (value === 3 ? 'heads, 3' : 'tails, 2') + '. Tap to flip.'); c.addEventListener('click', opts.onclick); }
c.appendChild(h('span', { text: String(value) }));
c.appendChild(h('small', { text: value === 3 ? 'heads' : 'tails' }));
return c;
}
function addLine(v) {
if (state.lines.length >= 6) return;
state.lines.push(v);
msg('');
renderAll();
if (state.lines.length === 6) { var r = $('result'); setTimeout(function () { r.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 80); }
}
function doToss() {
if (state.lines.length >= 6 || state.busy) return;
var t = tossLine();
state.lastCoins = t.coins;
addLine(t.value);
document.querySelectorAll('#controls .coin').forEach(function (c) { c.classList.remove('spin'); void c.offsetWidth; c.classList.add('spin'); });
}
function renderControls() {
var c = $('controls'); c.textContent = '';
var done = state.lines.length >= 6, n = state.lines.length + 1;
if (done) {
c.appendChild(h('p', { class: 'hint', text: 'All six lines are cast. Your reading is below.' }));
c.appendChild(h('button', { class: 'btn ghost', type: 'button', text: 'Start a new cast', onclick: resetCast }));
return;
}
var undo = state.lines.length ? h('button', { class: 'btn ghost', type: 'button', text: 'Undo last line', onclick: function () { state.lines.pop(); msg(''); renderAll(); } }) : null;
if (state.mode === 'toss') {
var coins = h('div', { class: 'coins' });
(state.lastCoins || [3, 3, 3]).forEach(function (v) { coins.appendChild(coinEl(v)); });
c.appendChild(coins);
c.appendChild(h('p', { class: 'hint', text: 'Three coins make one line. Six tosses build the hexagram from the bottom up.' }));
c.appendChild(h('div', { class: 'btns' }, h('button', { class: 'btn', type: 'button', text: 'Toss for line ' + n + ' of 6', onclick: doToss }), undo));
} else if (state.mode === 'enter') {
c.appendChild(h('p', { class: 'hint', text: 'Choose line ' + n + ' of 6. Line 1 is the bottom one.' }));
var grid = h('div', { class: 'picks' });
[[7, 'Solid'], [8, 'Broken'], [9, 'Solid, changing ○'], [6, 'Broken, changing ×']].forEach(function (p) {
grid.appendChild(h('button', { class: 'btn ghost', type: 'button', text: p[1] + ' (' + p[0] + ')', onclick: function () { addLine(p[0]); } }));
});
c.appendChild(grid);
if (undo) c.appendChild(undo);
} else {
c.appendChild(h('p', { class: 'hint', text: state.shake ? 'Listening. Shake your phone to cast line ' + n + ' of 6.' : 'Shake your phone to cast each line. Tap the button to turn on motion sensing.' }));
var b = [];
if (!state.shake) b.push(h('button', { class: 'btn', type: 'button', text: 'Turn on shake', onclick: enableShake }));
b.push(h('button', { class: 'btn ghost', type: 'button', text: 'Toss instead (line ' + n + ')', onclick: doToss }));
if (undo) b.push(undo);
c.appendChild(h.apply(null, ['div', { class: 'btns' }].concat(b)));
}
}
function renderResult() {
var r = $('result');
if (state.lines.length < 6) { r.hidden = true; r.textContent = ''; return; }
r.hidden = false; r.textContent = '';
var vals = state.lines, num = hexOf(vals), d = HEX[num], tri = trigramsOf(vals);
var changing = []; vals.forEach(function (v, i) { if (v === 6 || v === 9) changing.push(i); });
r.appendChild(sceneEl(vals, false));
r.appendChild(h('div', { class: 'label', text: 'The present' }));
r.appendChild(h('div', { class: 'hex-head' }, hexSvg(vals, 84, true),
h('div', { class: 'hex-title' },
h('h2', { text: num + '. ' + d[0] }),
h('span', { class: 'zh', text: d[1] }),
h('span', { class: 'py', text: d[2] + ' · ' + tri[1] + ' over ' + tri[0] }))));
r.appendChild(h('p', { class: 'read', text: d[3] }));
if (changing.length) {
var box = h('div', { class: 'changing' }, h('div', { class: 'label', text: 'The next step: changing lines' }));
changing.forEach(function (i) {
box.appendChild(h('p', { text: LINE_MEANING[i] + (vals[i] === 9 ? ' (A solid line at its limit, turning to yin.)' : ' (A broken line at its limit, turning to yang.)') }));
});
r.appendChild(box);
var rv = relating(vals), rn = hexOf(rv), rd = HEX[rn];
r.appendChild(h('div', { class: 'turn' },
h('div', { class: 'label', text: 'The coming state' }),
sceneEl(rv, true),
h('div', { class: 'hex-head' }, hexSvg(rv, 64, false),
h('div', { class: 'hex-title' }, h('h2', { text: rn + '. ' + rd[0] }), h('span', { class: 'zh', text: rd[1] }), h('span', { class: 'py', text: rd[2] }))),
h('p', { class: 'read', text: rd[3] })));
r.appendChild(h('p', { class: 'note', text: 'Read the first hexagram as where you are, the changing lines as the next step and the second hexagram as where things are heading.' }));
} else {
r.appendChild(h('p', { class: 'note', text: 'No changing lines, so nothing is in motion and the first hexagram stands on its own.' }));
}
r.appendChild(h('div', { class: 'savebox' },
h('label', { class: 'label', 'for': 'kw', text: 'Keyword for your journal' }),
h('input', { type: 'text', id: 'kw', maxlength: '40', placeholder: 'What is on your mind? e.g. new job, moving, Sam' }),
h('label', { class: 'label', 'for': 'note', text: 'Note (optional)' }),
h('textarea', { id: 'note', maxlength: '600', placeholder: 'Anything you want to remember about this moment.' }),
h('label', { class: 'label', 'for': 'castdate', text: 'Date cast (leave empty for now)' }),
h('input', { type: 'date', id: 'castdate' }),
h('div', { class: 'btns' },
h('button', { class: 'btn', type: 'button', text: 'Save to journal', onclick: saveReading }),
h('button', { class: 'btn ghost', type: 'button', text: 'Copy reading', onclick: copyReading }))));
r.appendChild(h('p', { class: 'note', id: 'rnote', text: 'Readings are short summaries written for this app. Line notes describe each position in general, not the classical text of each line. See How to read for more.' }));
}
function summary() {
var vals = state.lines, num = hexOf(vals), d = HEX[num], q = $('q').value.trim();
var s = (q ? 'Question: ' + q + '\n' : '') + 'Hexagram ' + num + ': ' + d[0] + ' (' + d[1] + ' ' + d[2] + ')\n' + d[3];
if (vals.some(function (v) { return v === 6 || v === 9; })) { var rn = hexOf(relating(vals)); s += '\nTurning into ' + rn + ': ' + HEX[rn][0] + ' (' + HEX[rn][1] + ')'; }
return s;
}
function copyReading() {
var s = summary(), n = $('rnote');
function fallback() { n.textContent = 'Copy was blocked here. Select the text above to copy it by hand.'; }
try { navigator.clipboard.writeText(s).then(function () { n.textContent = 'Copied.'; }, fallback); } catch (e) { fallback(); }
}
var memJ = [];
function loadJ() { try { var j = JSON.parse(localStorage.getItem(JKEY) || '[]'); return Array.isArray(j) ? j : []; } catch (e) { return null; } }
function storeJ(arr) { try { localStorage.setItem(JKEY, JSON.stringify(arr)); return true; } catch (e) { return false; } }
function getJ() { var j = loadJ(); return j === null ? memJ : j; }
function saveReading() {
var arr = getJ();
var day = $('castdate').value;
arr.unshift({ day: day || undefined, t: new Date().toISOString(), q: $('q').value.trim(), k: $('kw').value.trim(), n: $('note').value.trim(), lines: state.lines.slice() });
arr = arr.slice(0, 500); memJ = arr;
var ok = storeJ(arr);
$('rnote').textContent = ok ? 'Saved to your journal below.' : 'Saved for this visit only, since this browser blocks storage.';
renderJournal();
}
function whenOf(e) {
if (e.day) return new Date(e.day + 'T12:00').toLocaleDateString([], { dateStyle: 'medium' });
return new Date(e.t).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
}
function journalText() {
return 'I Ching journal\n\n' + getJ().map(function (e) {
var num = hexOf(e.lines), s = whenOf(e) + '\nHexagram ' + num + ': ' + HEX[num][0];
if (e.lines.some(function (v) { return v === 6 || v === 9; })) { var r = hexOf(relating(e.lines)); s += ' -> ' + r + ': ' + HEX[r][0]; }
s += '\nLines, bottom to top: ' + e.lines.join(' ');
if (e.k) s += '\nKeyword: ' + e.k;
if (e.q) s += '\nQuestion: ' + e.q;
if (e.n) s += '\nNote: ' + e.n;
return s;
}).join('\n\n') + '\n';
}
var inViewer = !!(window.claude && window.claude.use), saver = null;
if (inViewer) window.claude.use('downloads').then(function (d) { saver = d; renderJournal(); });
function exportJournal() {
var name = 'iching-journal.txt', text = journalText();
if (saver) { saver.save({ filename: name, data: text }).catch(function () { $('jmsg').textContent = 'The file was not saved.'; }); return; }
var a = h('a', { href: URL.createObjectURL(new Blob([text], { type: 'text/plain' })), download: name });
document.body.appendChild(a); a.click(); a.remove();
}
function renderJournal() {
$('jexport').hidden = getJ().length === 0 || (inViewer && !saver);
var ul = $('jlist'); ul.textContent = '';
var arr = getJ(), f = ($('jsearch').value || '').trim().toLowerCase(), shown = 0;
$('jnote').hidden = arr.length > 0;
$('jsearchwrap').hidden = arr.length === 0;
arr.forEach(function (e, idx) {
var num = hexOf(e.lines), d = HEX[num];
if (f && ((e.k || '') + ' ' + (e.q || '') + ' ' + (e.n || '') + ' ' + d[0]).toLowerCase().indexOf(f) < 0) return;
shown++;
var when; try { when = whenOf(e); } catch (x) { when = ''; }
var changing = e.lines.some(function (v) { return v === 6 || v === 9; });
var title = num + '. ' + d[0] + (changing ? ' → ' + hexOf(relating(e.lines)) + '. ' + HEX[hexOf(relating(e.lines))][0] : '');
var what = h('div', { class: 'what' });
if (e.k) what.appendChild(h('span', { class: 'chip', text: e.k }));
what.appendChild(h('strong', { text: title }));
what.appendChild(h('span', { text: (e.q ? e.q + ' · ' : '') + when }));
if (e.n) what.appendChild(h('span', { class: 'note-text', text: e.n }));
ul.appendChild(h('li', null, hexSvg(e.lines, 30, false), what,
h('button', { class: 'del', type: 'button', 'aria-label': 'Delete this reading', text: 'Delete', onclick: function () { var a = getJ(); a.splice(idx, 1); memJ = a; storeJ(a); renderJournal(); } })));
});
if (arr.length && !shown) ul.appendChild(h('li', null, h('div', { class: 'what' }, h('span', { text: 'No saved readings match that search.' }))));
}
function resetCast() { state.lines = []; state.lastCoins = null; state.busy = false; msg(''); renderAll(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
var lastMag = 0, lastShake = 0, gotMotion = false;
function onMotion(e) {
gotMotion = true;
if (state.mode !== 'shake') return;
var a = e.accelerationIncludingGravity || e.acceleration; if (!a) return;
var m = Math.abs(a.x || 0) + Math.abs(a.y || 0) + Math.abs(a.z || 0), d = Math.abs(m - lastMag); lastMag = m;
var now = Date.now();
if (d > 22 && now - lastShake > 800) { lastShake = now; doToss(); }
}
function enableShake() {
function start() {
window.addEventListener('devicemotion', onMotion);
state.shake = true; gotMotion = false; renderControls();
setTimeout(function () { if (!gotMotion) { state.shake = false; renderControls(); msg('No motion signal reached this page. Use the Toss button instead.'); } }, 4000);
}
try {
if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
DeviceMotionEvent.requestPermission().then(function (r) { if (r === 'granted') start(); else msg('Motion access was declined. Use Toss instead.'); }, function () { msg('Motion access is not available here. Use Toss instead.'); });
} else if ('DeviceMotionEvent' in window) start();
else msg('This device has no motion sensor. Use Toss instead.');
} catch (e) { msg('Motion access is not available here. Use Toss instead.'); }
}
function setMode(m) {
if (state.busy) return;
state.mode = m;
['Toss', 'Enter', 'Shake'].forEach(function (n) { $('tab' + n).setAttribute('aria-pressed', String(m === n.toLowerCase())); });
msg(''); renderControls();
}
['Toss', 'Enter', 'Shake'].forEach(function (n) { $('tab' + n).addEventListener('click', function () { setMode(n.toLowerCase()); }); });
$('jexport').addEventListener('click', exportJournal);
$('jsearch').addEventListener('input', renderJournal);
function route() {
var about = location.hash === '#about';
$('viewMain').hidden = about; $('viewAbout').hidden = !about;
var nl = $('navlink'); nl.textContent = about ? 'Back to the oracle' : 'How to read'; nl.setAttribute('href', about ? '#cast' : '#about');
window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
function renderAll() { renderStack(); renderControls(); renderResult(); }
renderAll(); renderJournal(); route();
})();
