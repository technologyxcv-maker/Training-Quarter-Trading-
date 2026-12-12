// Muat semua set soalan dalam Node (tanpa browser), ikut sets/manifest.js.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

function loadSets(root) {
  root = root || path.join(__dirname, '..');
  const ctx = { window: {}, console };
  ctx.window.window = ctx.window;
  vm.createContext(ctx);
  const run = (file) => {
    const code = fs.readFileSync(path.join(root, 'sets', file), 'utf8');
    // _common.js guna "var" di peringkat atas; jalankan dalam konteks yang sama supaya pemalar dikongsi.
    vm.runInContext(code.replace(/window\./g, 'window.'), ctx, { filename: file });
  };
  vm.runInContext(fs.readFileSync(path.join(root, 'sets', 'manifest.js'), 'utf8'), ctx);
  const files = ctx.window.SET_FILES || [];
  // SETS dirujuk tanpa "window." dalam fail set, jadi dedahkan sebagai global konteks.
  ctx.SETS = ctx.window.SETS = ctx.window.SETS || [];
  files.forEach(run);
  return { files, sets: ctx.window.SETS };
}

module.exports = { loadSets };
