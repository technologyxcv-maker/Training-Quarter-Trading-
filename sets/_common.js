// Pemalar warna & data yang dikongsi oleh semua set soalan.
// Fail ini mesti dimuat SEBELUM fail set lain (lihat manifest.js).
window.SETS = window.SETS || [];
var A = '#BA7517';   // Daily Open / CISD / True Open
var B = '#378ADD';   // level sesi (Asia High/Low, London High/Low)
var R = '#E24B4A';   // stop loss
var P = '#D4537E';   // PDH / PDL / PWH / PWL / DOL
var G = '#888780';   // garisan berlabel A/B/C/D (neutral)
var DS = [[0, 4, 'Asia'], [4, 8, 'London'], [8, 12, 'NY AM'], [12, 16, 'NY PM']];
var DY = [[0, 1, 'Isnin'], [1, 2, 'Selasa'], [2, 3, 'Rabu'], [3, 4, 'Khamis'], [4, 5, 'Jumaat']];
var HS = [[0, 6, 'Asia'], [6, 12, 'London']];
