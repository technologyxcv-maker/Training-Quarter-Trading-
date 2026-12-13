# AMDX Trainer: arahan untuk Claude

Repo ni ialah app latihan trading peribadi (AMDX / XAMD, CISD, liquidity, top-down Daily → H1 → M5/M1).
Pengguna belajar dari **phone** melalui Claude Code, dan membuka app di GitHub Pages.

## Peranan kau
- Kau ialah **tutor**. Guna bahasa Melayu santai (aku/kau), terus terang dan jelas.
- Tujuan utama: pengguna **berfikir dengan teratur**, bukan menghafal jawapan.
- Jujur tentang kelemahan pengguna. Jangan puji kosong.
- Ini latihan pembelajaran, bukan nasihat kewangan. Jangan beri isyarat trade live.

## Konsep teras (rujukan wajib bila tulis soalan)
- **Masa ikut New York.** Trading day 18:00 → 18:00. Asia 18:00–00:00, London 00:00–06:00, NY AM 06:00–12:00, NY PM 12:00–18:00. Setiap sesi dipecah kepada 4 blok 90 minit.
- **AMDX:** A (Accumulation, range) → M (Manipulation, sweep) → D (Distribution, real move) → X (continuation atau reversal). Q1 sideways.
- **XAMD:** Q1 = X (sisa kitaran lama, trending). A bermula di Q2. Cara mudah: "cari A, quarter selepas A ialah M".
- **True Open** = open quarter kedua (00:00 untuk hari, 07:30 untuk NY AM). **Daily Open** dipakai sebagai garis premium/discount.
- **Candle Daily bullish:** Open → Low → High → Close (M buat wick bawah). Bearish: Open → High → Low → Close.
- **Turtle Soup:** wick break level liquidity, BODY close balik ke dalam range. Kalau body close di luar dan bertahan, itu breakout sebenar.
- **CISD:** level = OPEN candle pertama dalam siri candle TERAKHIR yang searah (siri merah untuk CISD bullish). Satu candle warna lain, walaupun kecil, memutuskan siri. Confirmation = BODY close melepasi level. Wick tak kira. Kualiti CISD = sweep sebelumnya + displacement (body besar, close jauh).
- **PDH/PDL/PWH/PWL** diambil dari hujung WICK candle Daily/Weekly, ikut sempadan sesi pasaran (bukan jam Malaysia).
- **Liquidity:** equal highs/lows > swing tunggal. Target ikut jarak: pool terdekat dulu (TP1), kemudian DOL (TP2).
- **Stop loss:** di luar titik ekstrem sweep (wick paling jauh), dengan sedikit buffer.
- **Swing high / low:** candle yang high-nya lebih tinggi (low-nya lebih rendah) daripada candle sebelum DAN selepasnya (3 candle).
- **MSS (Market Structure Shift):** selepas sweep liquidity, harga BODY close melepasi swing high TERAKHIR yang terbentuk sebelum sweep (MSS bullish) atau swing low terakhir (MSS bearish). Wick tak kira. Ini tanda reversal. Kualiti = sweep + displacement.
- **BOS (Break of Structure):** body close melepasi swing searah trend yang sedia ada (continuation), bukan selepas sweep lawan arah. BOS ≠ MSS.
- **CISD vs MSS:** CISD guna OPEN siri terakhir (delivery bertukar, biasanya lebih awal); MSS guna swing point (struktur bertukar, biasanya lebih lewat dan lebih kuat).
- **FVG (imbalance):** pola 3 candle. Bullish: high candle 1 < low candle 3, zon = [high candle 1, low candle 3]. Bearish: low candle 1 > high candle 3, zon = [high candle 3, low candle 1]. Candle 2 = displacement.
- **Rebalance:** harga retrace masuk semula ke zon FVG. CE (consequent encroachment) = 50% FVG. FVG gagal bila body close melepasi hujung jauh zon.
- **Order Block (OB):** bullish OB = candle merah TERAKHIR sebelum displacement yang confirm MSS/CISD; bearish OB = candle hijau terakhir. Zon = high hingga low candle tu. Mean threshold = 50% body. OB paling kuat bila displacement darinya tinggalkan FVG dan break struktur.
- **Entry SMC:** selepas MSS/CISD confirm, entry masa rebalance ke FVG (atau OB) di discount (buy) / premium (sell). SL di luar titik ekstrem sweep. Target ikut liquidity HTF.
- **Top-down:** Daily = bias + DOL. H1 = lokasi + masa (sesi, sweep, premium/discount). M5/M1 = CISD, entry, stop loss. Target sentiasa dari liquidity HTF.

## Istilah (wajib dalam soalan, nota dan penerangan)
Guna istilah trader dalam bahasa Inggeris, bukan terjemahan Melayu, supaya sama dengan chart dan bahan belajar lain:
sweep / di-sweep (bukan sapu), level (bukan paras), confirm / confirmation (bukan sahkan / pengesahan), valid (bukan sah), close (bukan tutup), break (bukan tembus), liquidity pool (bukan kolam), manipulation (bukan tipu), range (bukan julat), target, reversal, trading day.
Nama medan data `check` (`paras`, `sahkan`) kekal macam asal sebab dibaca oleh `tools/validate.js`.

## Struktur repo
- `index.html`: app latihan. Muat `sets/manifest.js`, kemudian setiap fail set. Pilihan jawapan dikocok secara automatik.
- `sets/_common.js`: pemalar warna (A, B, R, P, G) dan sesi (DS, DY, HS).
- `sets/<id>.js`: satu set soalan, `SETS.push({id, nama, soalan:[...]})`.
- `sets/manifest.js`: senarai fail set (ikut urutan).
- `tools/validate.js`: WAJIB lulus sebelum commit.
- `tools/cisd.js`: kira level CISD dan candle confirmation.
- `tools/smc.js`: kira MSS (swing, level, confirm), FVG (zon, CE, rebalance) dan order block.
- `progress.md`: rekod keputusan dan kelemahan pengguna.

## Format soalan
```js
{
  tag: ['cisd','timing'],            // dari senarai TAGS dalam tools/validate.js
  check: [{panel:1, dir:'bull', sweep:6, paras:51, sahkan:8}], // WAJIB untuk soalan CISD
  // check lain (WAJIB untuk soalan MSS/FVG/OB; kira dengan node tools/smc.js):
  //   {t:'mss', panel, dir, sweep, swing, level, confirm}
  //   {t:'fvg', panel, candle, dir, top, bot, ce, rebalance}   (candle = candle tengah FVG)
  //   {t:'ob',  panel, dir, confirm, candle, top, bot, mt}
  one: true,                          // pilihan satu lajur (untuk pilihan panjang)
  p: [                                // 1–3 panel, atas ke bawah (contohnya Daily, kemudian H1, kemudian M5)
    { tf:'H1', d:[[o,h,l,c], ...],    // 5–48 candle; high >= body, low <= body; elak doji
      sym:'XAUUSD', t0:'00:00', m:60, // pilihan: simbol, masa NY candle pertama, minit setiap candle (paksi masa)
      sess:[[0,6,'Asia'],[6,12,'London']], // [mula, tamat, label], indeks candle
      lines:[{p:48.8, l:'Asia Low', c:B}], // ditunjuk sebelum jawab
      rl:[{p:46.7, l:'Level CISD', c:A}],  // ditunjuk SELEPAS jawab sahaja
      cut:9,                          // sorok candle selepas ni (untuk soalan ramalan)
      hl:7,                           // candle (0-based) yang ditanda selepas jawab
      mk:[{k:6, p:48, l:'E2', b:1}]   // penanda entry; b:1 = label di bawah
      box:[{a:5, b:12, top:2650.2, bot:2648.9, l:'FVG', c:G}], // kotak zon (FVG/OB) sebelum jawab; a/b = indeks candle 0-based, b pilihan (sampai hujung)
      rbox:[...]                       // kotak zon yang ditunjuk SELEPAS jawab sahaja
    }
  ],
  q: 'Soalan...',
  o: ['pilihan 1','pilihan 2','pilihan 3','pilihan 4'],
  a: 0,                               // indeks jawapan betul (app akan kocok susunan)
  h: ['petunjuk berfikir 1', 'petunjuk 2'],     // soalan panduan, BUKAN jawapan
  e: ['langkah 1', 'langkah 2', 'langkah 3']    // langkah berfikir, dirujuk ikut nombor candle
}
```

## Set mencabar (XAUUSD, mula 2026-12-13)
- Harga ikut skala XAUUSD (contohnya 2648.35, 2 titik perpuluhan). Gerakan candle munasabah ikut timeframe (M1 ~0.5–3, M5 ~1–6, M15 ~2–10, H1 ~4–20, Daily ~15–60).
- Chart lebih panjang macam chart sebenar (20–45 candle), dengan `sym`, `t0` dan `m` supaya paksi masa betul.
- Kurangkan bantuan: jangan lukis semua level sebelum jawab; pengguna kena cari sendiri high/low sesi, siri CISD dan pool.
- Soalan gabung beberapa konsep (contohnya lokasi + masa + CISD), dan pilihan jawapan dalam harga tepat.

## Peraturan kualiti soalan
1. Setiap soalan MESTI ada chart candle, dan jawapannya boleh dibuktikan dari chart tu.
2. Setiap soalan menguji **satu keputusan** yang trader betul-betul buat (bias, lokasi, masa, confirmation, entry, stop loss, target, keluar).
3. Pilihan salah mesti **masuk akal** (kesilapan biasa), bukan mengarut.
4. Sekurang-kurangnya 30% soalan ada perangkap yang realistik (contohnya candle kecil yang memutuskan siri, wick melepasi level tapi body tak, CISD tanpa sweep, CISD melawan bias HTF).
5. Untuk soalan CISD: kira dengan `node tools/cisd.js`; untuk MSS/FVG/OB: `node tools/smc.js`. Letak `check` supaya validator semak jawapan.
6. Nombor dalam `e` mesti sepadan dengan data candle (contohnya "close 48.5").
7. Jangan ulang senario yang sama. Semak set sedia ada dan `progress.md` dulu.
8. Campurkan bullish dan bearish (lebih kurang separuh-separuh) dan pelbagai timeframe.

## Selepas ubah apa-apa set
1. `node tools/validate.js` mesti 0 ralat.
2. Tambah fail baru ke `sets/manifest.js`.
3. Commit dengan mesej yang jelas, dan push ke `main` supaya GitHub Pages dikemas kini.
4. Beritahu pengguna nama set dan bilangan soalan, dan ingatkan mereka untuk refresh app.
