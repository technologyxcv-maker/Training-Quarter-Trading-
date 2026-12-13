#!/usr/bin/env node
// Semak semua set soalan sebelum commit. Jalankan: node tools/validate.js
// Keluar dengan kod 1 kalau ada ralat.
const { loadSets } = require('./load');
const { cisd } = require('./cisd');

const TAGS = ['bias', 'dol', 'premium-discount', 'liquidity', 'turtle-soup', 'cisd', 'entry', 'sl',
  'target', 'invalidation', 'timing', 'profile', 'topdown'];
const errors = [];
const warns = [];
const err = (id, m) => errors.push(id + ': ' + m);
const warn = (id, m) => warns.push(id + ': ' + m);

const { files, sets } = loadSets();
if (files[0] !== '_common.js') errors.push('manifest: _common.js mesti fail pertama');
const ids = new Set();
let total = 0;

sets.forEach((st) => {
  if (!st.id || !st.nama || !Array.isArray(st.soalan)) { errors.push('Set tanpa id/nama/soalan'); return; }
  if (ids.has(st.id)) err(st.id, 'id set berulang');
  ids.add(st.id);
  st.soalan.forEach((q, i) => {
    total++;
    const id = st.id + '#' + (i + 1);
    if (!q.q || typeof q.q !== 'string') err(id, 'tiada teks soalan (q)');
    if (!Array.isArray(q.o) || q.o.length < 2 || q.o.length > 4) err(id, 'pilihan (o) mesti 2–4');
    if (!Number.isInteger(q.a) || q.a < 0 || q.a >= (q.o || []).length) err(id, 'jawapan (a) di luar range');
    if (!Array.isArray(q.h) || !q.h.length) err(id, 'tiada petunjuk berfikir (h)');
    if (!Array.isArray(q.e) || q.e.length < 2) err(id, 'langkah berfikir (e) mesti sekurang-kurangnya 2');
    if (!Array.isArray(q.tag) || !q.tag.length) err(id, 'tiada tag');
    (q.tag || []).forEach((t) => { if (!TAGS.includes(t)) err(id, 'tag tak dikenali: ' + t); });
    if (new Set(q.o || []).size !== (q.o || []).length) err(id, 'ada pilihan berulang');
    if (!Array.isArray(q.p) || !q.p.length || q.p.length > 3) { err(id, 'panel (p) mesti 1–3'); return; }
    q.p.forEach((pn, pi) => {
      const pid = id + ' panel ' + (pi + 1);
      if (!Array.isArray(pn.d) || pn.d.length < 3) { err(pid, 'sekurang-kurangnya 3 candle'); return; }
      if (pn.d.length > 48) warn(pid, 'lebih 48 candle, susah dibaca di phone');
      if (pn.t0 !== undefined && !/^([01]\d|2[0-3]):[0-5]\d$/.test(pn.t0)) err(pid, 't0 mesti format HH:MM (masa New York)');
      if (pn.m !== undefined && !(Number.isInteger(pn.m) && pn.m > 0)) err(pid, 'm (minit setiap candle) mesti nombor bulat');
      if (pn.sym !== undefined && typeof pn.sym !== 'string') err(pid, 'sym mesti teks');
      pn.d.forEach((c, k) => {
        if (!Array.isArray(c) || c.length !== 4 || c.some((v) => typeof v !== 'number')) { err(pid, 'candle ' + (k + 1) + ' bukan [o,h,l,c]'); return; }
        const [o, h, l, cl] = c;
        if (h < Math.max(o, cl)) err(pid, 'candle ' + (k + 1) + ': high lebih rendah daripada body');
        if (l > Math.min(o, cl)) err(pid, 'candle ' + (k + 1) + ': low lebih tinggi daripada body');
        if (o === cl) warn(pid, 'candle ' + (k + 1) + ' doji (open = close): warna kabur untuk soalan CISD');
      });
      const n = pn.d.length;
      if (pn.cut !== undefined && (pn.cut < 1 || pn.cut > n)) err(pid, 'cut di luar range');
      if (pn.hl !== undefined && (pn.hl < 0 || pn.hl >= n)) err(pid, 'hl di luar range (0-based)');
      (pn.mk || []).forEach((m) => { if (m.k < 0 || m.k >= n) err(pid, 'penanda ' + m.l + ' di luar range'); });
      (pn.sess || []).forEach((s) => { if (s[0] < 0 || s[1] > n || s[0] >= s[1]) err(pid, 'sess ' + s[2] + ' di luar range'); });
      (pn.lines || []).concat(pn.rl || []).forEach((L) => { if (typeof L.p !== 'number' || !L.l || !L.c) err(pid, 'garisan tak lengkap'); });
      // Semakan CISD automatik: q.check = [{panel, dir, sweep, paras, sahkan}]
    });
    (q.check || []).forEach((ck) => {
      const pn = q.p[ck.panel - 1];
      if (!pn) { err(id, 'check: panel tak wujud'); return; }
      const r = cisd(pn.d, ck.dir, ck.sweep);
      if (r.error) { err(id, 'check CISD: ' + r.error); return; }
      if (ck.paras !== undefined && r.level !== ck.paras) err(id, 'check CISD: level sebenar ' + r.level + ', soalan kata ' + ck.paras);
      if (ck.sahkan !== undefined && r.confirmNo !== ck.sahkan) err(id, 'check CISD: candle confirmation sebenar ' + r.confirmNo + ', soalan kata ' + ck.sahkan);
    });
  });
});

warns.forEach((w) => console.log('AMARAN  ' + w));
errors.forEach((e) => console.log('RALAT   ' + e));
console.log('\n' + sets.length + ' set, ' + total + ' soalan. ' + errors.length + ' ralat, ' + warns.length + ' amaran.');
process.exit(errors.length ? 1 : 0);
