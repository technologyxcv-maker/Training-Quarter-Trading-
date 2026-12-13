---
name: soalan-baru
description: Jana set soalan latihan AMDX/XAMD/CISD/top-down yang baru (chart candle) dan tambah ke app. Guna bila pengguna minta soalan baru, set baru, latihan lagi, atau fokus pada topik tertentu.
---

# Jana set soalan baru

Argumen (pilihan): bilangan soalan (lalai 20), dan fokus topik atau timeframe. Contoh: `/soalan-baru 15 fokus CISD dan stop loss di M5`.

## Langkah
1. **Baca konteks.**
   - `CLAUDE.md`: konsep teras, format soalan, dan peraturan kualiti.
   - `progress.md`: topik paling lemah (tag yang paling kerap salah) dan set yang pernah dibuat.
   - Senaraikan set dalam `sets/manifest.js`, dan baca sekurang-kurangnya satu set terbaru supaya senario tak berulang.
2. **Rancang dulu, tulis kemudian.** Buat jadual ringkas untuk setiap soalan: keputusan yang diuji, timeframe/panel, arah (bull/bear), perangkap, dan jawapan. Kalau pengguna tak beri fokus, berat kepada tag yang paling lemah dalam `progress.md` (lebih kurang 60%), dan baki untuk ulangkaji campuran.
3. **Bina data candle** untuk setiap soalan:
   - 5–20 candle setiap panel, dan nilai yang konsisten antara panel (contohnya range M5 berada dalam candle H1 yang di-zoom).
   - Untuk CISD, jalankan `node tools/cisd.js '<json candle>' bull|bear <candleSweep>`, kemudian tulis jawapan dan `check` mengikut hasil tu (`level` → `paras`, `confirmNo` → `sahkan`). Jangan kira dengan kepala.
4. **Tulis fail** `sets/<id>.js` dengan id baru (contohnya `fokus-cisd-2`, `topdown-2`). Ikut format dalam `CLAUDE.md`, dan bungkus dalam `(function(){ ... })();`.
5. **Tambah** nama fail ke hujung `sets/manifest.js`.
6. **Semak**: `node tools/validate.js` mesti 0 ralat. Baiki dan ulang sampai lulus.
7. **Semak semula logik** setiap soalan: adakah jawapan betul boleh dibuktikan dari chart sahaja? Adakah ada pilihan lain yang juga boleh dianggap betul? Kalau ya, ubah soalan tu.
8. **Commit dan push** ke `main`: `git add -A && git commit -m "Set baru: <id> (<n> soalan, fokus ...)" && git push`.
9. **Catat** set baru dalam `progress.md` di bawah "Set yang dibuat".
10. **Beritahu pengguna** (ringkas): nama set, bilangan soalan, fokus, dan "refresh app dalam 1–2 minit (GitHub Pages sedang deploy)".
