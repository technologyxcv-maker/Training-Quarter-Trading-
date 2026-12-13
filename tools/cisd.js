#!/usr/bin/env node
// Kira level CISD dan candle confirmation secara automatik.
// Peraturan: level CISD = OPEN candle pertama dalam siri candle TERAKHIR yang searah
// dengan pergerakan sebelum reversal (siri merah untuk CISD bullish, siri hijau untuk CISD bearish).
// CISD confirm bila BODY candle close melepasi level tu. Wick tak dikira.
// Output: level -> isi dalam check.paras, confirmNo -> isi dalam check.sahkan.
//
// Guna:
//   node tools/cisd.js candle-1#1 1 bull 6
//     -> soalan candle-1#1, panel ke-1, arah bull, candle sweep nombor 6 (nombor seperti di chart)
//   node tools/cisd.js '[[o,h,l,c],...]' bull 6
//     -> data candle terus

const { loadSets } = require('./load');

function cisd(d, dir, sweepNo) {
  const bear = (c) => c[3] < c[0];
  const bull = (c) => c[3] > c[0];
  const inSeries = dir === 'bull' ? bear : bull; // CISD bullish: siri merah; CISD bearish: siri hijau
  let j = sweepNo - 1;
  while (j >= 0 && !inSeries(d[j])) j--;
  if (j < 0) return { error: 'Tiada siri ' + (dir === 'bull' ? 'merah' : 'hijau') + ' sebelum candle ' + sweepNo };
  let s = j;
  while (s - 1 >= 0 && inSeries(d[s - 1])) s--;
  const level = d[s][0];
  let k = j + 1;
  while (k < d.length && !(dir === 'bull' ? d[k][3] > level : d[k][3] < level)) k++;
  return {
    siri: 'candle ' + (s + 1) + '–' + (j + 1),
    level: level,
    confirm: k < d.length ? 'candle ' + (k + 1) : 'belum confirm dalam data',
    confirmNo: k < d.length ? k + 1 : null,
    seriesStartNo: s + 1,
  };
}

function findQ(id) {
  const { sets } = loadSets();
  const [sid, num] = id.split('#');
  const st = sets.find((s) => s.id === sid);
  if (!st) throw new Error('Set tak dijumpai: ' + sid);
  const q = st.soalan[Number(num) - 1];
  if (!q) throw new Error('Soalan tak dijumpai: ' + id);
  return q;
}

if (require.main === module) {
  const a = process.argv.slice(2);
  let d, dir, sweep;
  if (a[0] && a[0].includes('#')) {
    const q = findQ(a[0]);
    d = q.p[Number(a[1]) - 1].d; dir = a[2]; sweep = Number(a[3]);
  } else {
    d = JSON.parse(a[0]); dir = a[1]; sweep = Number(a[2]);
  }
  if (!d || !['bull', 'bear'].includes(dir) || !sweep) {
    console.log('Guna: node tools/cisd.js <setId#no> <panel> <bull|bear> <candleSweep>');
    process.exit(1);
  }
  console.log(JSON.stringify(cisd(d, dir, sweep), null, 2));
}

module.exports = { cisd };
