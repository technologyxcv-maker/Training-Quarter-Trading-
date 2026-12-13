#!/usr/bin/env node
// Kira MSS, FVG, rebalance dan order block secara automatik (definisi dalam CLAUDE.md).
// Nombor candle dalam input/output ialah nombor seperti di chart (bermula 1).
//
// Guna:
//   node tools/smc.js '<json candle>' mss bull <candleSweep>   -> swing yang perlu di-break, level, candle confirm
//   node tools/smc.js '<json candle>' fvg                      -> semua FVG + rebalance + CE
//   node tools/smc.js '<json candle>' ob bull <candleConfirm>  -> order block sebelum displacement
//   (ganti '<json candle>' dengan setId#no <panel> untuk baca soalan sedia ada)

const r2 = (x) => Math.round(x * 100) / 100;
const isBull = (c) => c[3] > c[0];
const isBear = (c) => c[3] < c[0];

// Swing high pada indeks i: high lebih tinggi daripada candle sebelum DAN selepas (3 candle).
function swings(d, upto) {
  const hi = [], lo = [];
  const last = Math.min(upto === undefined ? d.length - 1 : upto, d.length - 1);
  for (let i = 1; i < last; i++) {
    if (d[i][1] > d[i - 1][1] && d[i][1] > d[i + 1][1]) hi.push(i);
    if (d[i][2] < d[i - 1][2] && d[i][2] < d[i + 1][2]) lo.push(i);
  }
  return { hi, lo };
}

// MSS: selepas sweep pada candle s, swing high (bull) / swing low (bear) TERAKHIR yang terbentuk
// sebelum s ialah level struktur. Confirm = candle pertama selepas s yang BODY close melepasi level.
function mss(d, dir, sweepNo) {
  const s = sweepNo - 1;
  const sw = swings(d, s); // swing mesti lengkap (candle selepasnya wujud) sebelum atau pada candle sweep
  const list = dir === 'bull' ? sw.hi : sw.lo;
  if (!list.length) return { error: 'Tiada swing ' + (dir === 'bull' ? 'high' : 'low') + ' sebelum candle ' + sweepNo };
  const j = list[list.length - 1];
  const level = dir === 'bull' ? d[j][1] : d[j][2];
  let k = s + 1;
  while (k < d.length && !(dir === 'bull' ? d[k][3] > level : d[k][3] < level)) k++;
  return {
    swingNo: j + 1,
    level,
    confirm: k < d.length ? 'candle ' + (k + 1) : 'belum confirm dalam data',
    confirmNo: k < d.length ? k + 1 : null,
  };
}

// FVG: tiga candle a, b, c (b = candle tengah, displacement).
// Bullish: high a < low c, zon = [high a, low c]. Bearish: low a > high c, zon = [high c, low a].
// Rebalance = candle pertama selepas c yang masuk ke zon. CE = 50% zon. Gagal = body close melepasi hujung jauh zon.
function fvgs(d) {
  const out = [];
  for (let b = 1; b < d.length - 1; b++) {
    const a = d[b - 1], c = d[b + 1];
    let dir = null, top, bot;
    if (a[1] < c[2]) { dir = 'bull'; bot = a[1]; top = c[2]; }
    else if (a[2] > c[1]) { dir = 'bear'; top = a[2]; bot = c[1]; }
    if (!dir) continue;
    const ce = r2((top + bot) / 2);
    let reb = null, ceNo = null, failNo = null;
    for (let k = b + 2; k < d.length; k++) {
      const x = d[k];
      const inside = dir === 'bull' ? x[2] <= top : x[1] >= bot;
      if (inside && reb === null) reb = k + 1;
      if (ceNo === null && (dir === 'bull' ? x[2] <= ce : x[1] >= ce)) ceNo = k + 1;
      if (failNo === null && (dir === 'bull' ? x[3] < bot : x[3] > top)) failNo = k + 1;
    }
    out.push({ dir, candleNo: b + 1, top: r2(top), bot: r2(bot), ce, rebalanceNo: reb, ceNo, failNo });
  }
  return out;
}

// Order block: candle warna lawan TERAKHIR sebelum displacement yang confirm MSS/CISD.
// Bull OB = candle merah terakhir sebelum candle confirm; bear OB = candle hijau terakhir.
// Zon = high hingga low candle tu. Mean threshold = 50% body (open–close).
function ob(d, dir, confirmNo) {
  let k = confirmNo - 2;
  while (k >= 0 && !(dir === 'bull' ? isBear(d[k]) : isBull(d[k]))) k--;
  if (k < 0) return { error: 'Tiada candle ' + (dir === 'bull' ? 'merah' : 'hijau') + ' sebelum candle ' + confirmNo };
  const c = d[k];
  return { candleNo: k + 1, top: c[1], bot: c[2], mt: r2((c[0] + c[3]) / 2) };
}

function findQ(id) {
  const { loadSets } = require('./load');
  const { sets } = loadSets();
  const [sid, num] = id.split('#');
  const st = sets.find((s) => s.id === sid);
  if (!st) throw new Error('Set tak dijumpai: ' + sid);
  const q = st.soalan[Number(num) - 1];
  if (!q) throw new Error('Soalan tak dijumpai: ' + id);
  return q;
}

if (require.main === module) {
  let a = process.argv.slice(2), d;
  if (a[0] && a[0].includes('#')) { d = findQ(a[0]).p[Number(a[1]) - 1].d; a = a.slice(2); }
  else { d = JSON.parse(a[0]); a = a.slice(1); }
  const [what, dir, no] = a;
  let res;
  if (what === 'mss') res = mss(d, dir, Number(no));
  else if (what === 'fvg') res = fvgs(d);
  else if (what === 'ob') res = ob(d, dir, Number(no));
  else { console.log("Guna: node tools/smc.js '<json>' mss|fvg|ob [bull|bear] [candle]"); process.exit(1); }
  console.log(JSON.stringify(res, null, 2));
}

module.exports = { swings, mss, fvgs, ob };
