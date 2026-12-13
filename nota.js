// Nota konsep untuk tab "Belajar". Setiap nota dipaut kepada tag soalan (lihat TAGS dalam tools/validate.js),
// supaya penerangan selepas jawab boleh tunjuk "Baca nota". Chart guna format panel yang sama dengan soalan.
// Isi mesti setia kepada definisi dalam CLAUDE.md.
(function () {
var A = '#BA7517', B = '#378ADD', R = '#E24B4A', P = '#D4537E', G = '#888780';
// Harga ikut skala XAUUSD. Satu hari bullish dalam candle 90 minit (16 candle = 4 sesi x 4 blok).
var DAY = [[2650,2654,2646,2652],[2652,2656,2650,2654],[2654,2656,2648,2650],[2650,2654,2648,2653.2],
  [2653.2,2654,2644,2646],[2646,2648,2640,2642],[2642,2650,2641.2,2649.2],[2649.2,2656,2648,2654.8],
  [2654.8,2662,2654,2661.2],[2661.2,2668,2660,2666],[2666,2670,2664,2668.4],[2668.4,2670.8,2665.2,2666.8],
  [2666.8,2669.2,2664,2666],[2666,2668.4,2662.8,2664.4],[2664.4,2666.8,2662,2666],[2666,2668,2663.6,2665.2]];
// Satu hari bearish berprofil XAMD.
var XD = [[2626,2634,2624,2632],[2632,2640,2630,2638],[2638,2646,2636,2644],[2644,2652,2642,2650],
  [2650,2658,2649.2,2654],[2654,2657.2,2650,2651.6],[2651.6,2656.4,2650,2654.8],[2654.8,2658,2652.4,2653.6],
  [2653.6,2662,2652.8,2660.4],[2660.4,2666,2658.8,2663.6],[2663.6,2665.2,2655.6,2656.4],[2656.4,2658,2650.8,2652],
  [2652,2653.2,2644,2645.2],[2645.2,2646,2636,2637.2],[2637.2,2638.8,2630,2631.6],[2631.6,2634,2629.2,2632.4]];
var NYAM = [[2650,2652,2648,2651],[2651,2651.6,2648.4,2649],[2649,2650.4,2647.6,2650],[2650,2651,2648,2648.8],[2648.8,2652,2648.4,2651.6],[2651.6,2654,2651,2653.6],
  [2653.6,2656,2653,2655.2],[2655.2,2656.8,2653.2,2653.6],[2653.6,2654,2650.8,2651.2],[2651.2,2651.8,2648,2648.4],[2648.4,2649,2645.2,2645.8],[2645.8,2646.6,2643.6,2644.4]];
var TS = [[2654,2657,2653,2656],[2656,2659.2,2655.2,2658.4],[2658.4,2659.6,2656.4,2657.2],[2657.2,2658.8,2656,2658.2],[2658.2,2663,2657.8,2659.2],[2659.2,2659.8,2656,2656.6],[2656.6,2657.2,2653,2653.6],[2653.6,2654.4,2651,2651.8]];
var CI = [[2647,2651.5,2646.25,2650.75],[2650.75,2651.5,2647.75,2648.5],[2648.5,2649.25,2645.5,2646.25],[2646.25,2647,2642.5,2643.25],[2643.25,2647.75,2642.5,2647],[2647,2653.75,2646.25,2653],[2653,2656,2652.25,2655.25]];
var LQ = [[2650,2654,2649,2653.6],[2653.6,2654,2651,2651.6],[2651.6,2654,2650.8,2653],[2653,2653.6,2649.2,2649.8],[2649.8,2650.4,2646.4,2647],[2647,2647.6,2644.4,2645],
  [2645,2649.2,2644.6,2648.8],[2648.8,2652.8,2648.4,2652.4],[2652.4,2654.8,2652,2654.4],[2654.4,2656.4,2653.6,2655.8],[2655.8,2660.8,2655.4,2660.2]];
var SLD = [[2650,2653,2649.6,2652.4],[2652.4,2655.2,2652,2654.8],[2654.8,2659.6,2654.4,2656],[2656,2656.6,2649,2649.4],[2649.4,2652,2648.8,2651.6],[2651.6,2652,2646,2646.6],[2646.6,2647.2,2643,2643.6]];
var ERR = [[2648.10,2649.20,2647.80,2648.90],[2648.90,2649.10,2646.90,2647.20],[2647.20,2647.50,2645.60,2645.90],[2645.90,2646.20,2643.10,2644.60],[2644.60,2647.40,2644.40,2647.10],[2647.10,2650.30,2646.90,2650.10],
  [2650.10,2650.40,2648.70,2649.00],[2649.00,2651.80,2648.80,2651.50],[2651.50,2654.20,2651.20,2653.90],[2653.90,2656.40,2653.50,2656.10],[2656.10,2658.90,2655.80,2658.60],[2658.60,2659.30,2657.40,2657.90]];
var INV = [[2661.20,2661.60,2659.90,2660.30],[2660.30,2662.40,2660.10,2662.10],[2662.10,2664.10,2661.80,2663.70],[2663.70,2666.80,2663.40,2664.20],[2664.20,2664.40,2659.60,2659.90],[2659.90,2660.50,2659.40,2660.20],
  [2660.20,2663.90,2659.80,2663.40],[2663.40,2667.20,2663.00,2664.60],[2664.60,2664.80,2660.70,2661.00],[2661.00,2661.20,2657.30,2657.60],[2657.60,2657.90,2654.20,2654.50]];
var POOL = [[2671.50,2672.20,2668.40,2668.90],[2668.90,2669.60,2666.30,2667.10],[2667.10,2670.20,2666.80,2669.80],[2669.80,2670.40,2667.90,2668.30],[2668.30,2668.70,2666.35,2667.60],[2667.60,2671.90,2667.40,2671.40],[2671.40,2675.20,2671.00,2674.60],
  [2674.60,2677.30,2674.20,2675.10],[2675.10,2675.30,2670.60,2670.90],[2670.90,2671.20,2667.20,2667.50],[2667.50,2667.80,2665.70,2666.00],[2666.00,2666.40,2662.40,2662.80],[2662.80,2663.10,2660.60,2661.00]];
// Chart penuh 03:00–10:00 New York (M15): London range, NY AM sweep London Low, CISD, TP1 London High.
var FULL = [[2652.00,2653.40,2651.60,2653.10],[2653.10,2654.80,2652.70,2654.30],[2654.30,2655.90,2653.80,2654.60],[2654.60,2654.90,2652.40,2652.80],[2652.80,2653.20,2650.90,2651.40],[2651.40,2652.60,2650.40,2652.20],
  [2652.20,2654.10,2651.90,2653.70],[2653.70,2655.10,2653.40,2654.80],[2654.80,2655.00,2652.90,2653.30],[2653.30,2653.80,2651.70,2652.10],[2652.10,2653.30,2651.50,2652.90],[2652.90,2653.60,2651.80,2652.30],
  [2652.30,2653.90,2652.00,2653.50],[2653.50,2654.20,2652.60,2652.90],[2652.90,2653.10,2651.20,2651.60],[2651.60,2652.40,2651.30,2652.10],[2652.10,2652.30,2650.60,2650.90],[2650.90,2651.20,2650.50,2650.60],
  [2650.60,2651.30,2648.30,2651.10],[2651.10,2651.90,2650.80,2651.60],[2651.60,2653.40,2651.30,2653.10],[2653.10,2653.30,2651.90,2652.20],[2652.20,2654.40,2652.00,2654.10],[2654.10,2655.60,2653.80,2655.30],
  [2655.30,2656.70,2655.00,2656.40],[2656.40,2657.10,2655.60,2655.90],[2655.90,2657.80,2655.70,2657.50],[2657.50,2658.40,2657.10,2658.10]];
var HARI = [[0,1,'Isnin'],[1,2,'Selasa'],[2,3,'Rabu']];
var SESI = [[0,4,'Asia'],[4,8,'London'],[8,12,'NY AM'],[12,16,'NY PM']];

window.NOTA = [
{id:'masa', tajuk:'Masa New York & sesi', tags:['timing'],
 ringkas:'Semua masa dalam latihan ni ikut waktu New York, bukan jam Malaysia. Satu trading day bermula 18:00 dan tamat 18:00 esoknya. Hari tu dipecah kepada 4 sesi.',
 peraturan:['Asia 18:00–00:00, London 00:00–06:00, NY AM 06:00–12:00, NY PM 12:00–18:00.',
  'Setiap sesi dipecah kepada 4 blok 90 minit. Contohnya NY AM: 06:00, 07:30, 09:00, 10:30.',
  'Sesi ialah quarter dalam hari. Blok 90 minit ialah quarter dalam sesi.',
  'Bila soalan tanya "sesi mana", kira ikut jam New York.'],
 silap:'Guna jam Malaysia untuk tentukan sesi atau level harian. Sempadan hari dan sesi mesti ikut New York.',
 cap:'Satu trading day dalam candle 90 minit: 4 sesi × 4 blok.',
 p:[{sym:'XAUUSD', tf:'M90', t0:'18:00', m:90, d:DAY, sess:[[0,4,'Asia 18–00'],[4,8,'London 00–06'],[8,12,'NY AM 06–12'],[12,16,'NY PM 12–18']]}]},

{id:'amdx', tajuk:'AMDX', tags:['profile'],
 ringkas:'AMDX ialah urutan 4 fasa dalam satu kitaran (minggu, hari atau sesi). Dalam profil ni, Q1 bergerak sideways.',
 peraturan:['A (Accumulation): range. Harga bergerak sideways dan liquidity terkumpul di atas dan bawah range.',
  'M (Manipulation): sweep. Harga break satu sisi range untuk ambil liquidity.',
  'D (Distribution): real move, ke arah bertentangan dengan sweep.',
  'X: continuation atau reversal selepas D.',
  'Q1 sideways = AMDX. Jadi Q2 ialah M.'],
 silap:'Masuk trade masa M sebab nampak macam breakout. M ialah fasa manipulation: tunggu sweep selesai dan CISD confirm.',
 cap:'Asia range (A), London sweep Asia Low (M), NY AM naik (D), NY PM sambung perlahan (X).',
 p:[{sym:'XAUUSD', tf:'M90 · hari bullish', t0:'18:00', m:90, d:DAY, sess:[[0,4,'A · Asia'],[4,8,'M · London'],[8,12,'D · NY AM'],[12,16,'X · NY PM']],
   lines:[{p:2656,l:'Asia High',c:B},{p:2646,l:'Asia Low',c:B}], hl:5}]},

{id:'xamd', tajuk:'XAMD', tags:['profile'],
 ringkas:'XAMD ialah AMDX yang dianjak satu quarter. Q1 = X, iaitu sisa kitaran lama yang masih trending. A hanya bermula di Q2.',
 peraturan:['Q1 trending (bukan sideways) = X, jadi profil XAMD.',
  'Q2 = A (range), Q3 = M (sweep), Q4 = D (real move).',
  'Cara mudah: cari A dulu. Quarter selepas A ialah M.',
  'Q1 sideways = AMDX. Q1 trending = XAMD.'],
 silap:'Anggap Q2 sentiasa M. Kalau Q1 trending, Q2 ialah A, dan M cuma datang pada Q3.',
 cap:'Asia naik trending (X), London range (A), NY AM sweep London High (M), NY PM jatuh (D).',
 p:[{sym:'XAUUSD', tf:'M90 · hari bearish', t0:'18:00', m:90, d:XD, sess:[[0,4,'X · Asia'],[4,8,'A · London'],[8,12,'M · NY AM'],[12,16,'D · NY PM']],
   lines:[{p:2658,l:'London High',c:B}], hl:9}]},

{id:'open', tajuk:'True Open & Daily Open', tags:['premium-discount','entry'],
 ringkas:'Open ialah garis rujukan untuk tahu sama ada harga sekarang mahal (premium) atau murah (discount).',
 peraturan:['True Open = open quarter kedua: 00:00 untuk hari, 07:30 untuk NY AM.',
  'Daily Open dipakai sebagai garis premium/discount untuk hari tu.',
  'Di atas garis = premium. Di bawah garis = discount.',
  'Bias bearish: cari sell di premium. Bias bullish: cari buy di discount.',
  'Lokasi saja tak cukup. Tunggu sweep dan CISD dulu.'],
 silap:'Sell sebaik harga naik atas True Open. Lokasi premium memang bagus, tapi entry yang berkualiti datang SELEPAS sweep dan CISD.',
 cap:'NY AM (M30). True Open = open candle 07:30 (2650.00). Harga naik ke premium dan buat sweep (candle 8), kemudian jatuh bawah True Open.',
 p:[{sym:'XAUUSD', tf:'M30 · NY AM', t0:'06:00', m:30, d:NYAM, sess:[[0,3,'06:00'],[3,6,'07:30'],[6,9,'09:00'],[9,12,'10:30']], lines:[{p:2650,l:'True Open',c:A}], hl:7}]},

{id:'ohlc', tajuk:'Susunan OHLC candle Daily', tags:['bias'],
 ringkas:'Setiap candle Daily terbentuk ikut urutan. Bila kau tahu urutan ni, kau tahu bahagian mana dalam candle yang biasanya terbentuk dulu.',
 peraturan:['Candle bullish: Open → Low → High → Close.',
  'Candle bearish: Open → High → Low → Close.',
  'Hari bullish: fasa M buat wick bawah (low hari) dulu, baru harga naik.',
  'Hari bearish: fasa M buat wick atas (high hari) dulu, baru harga jatuh.'],
 silap:'Tengok candle Daily yang dah siap dan lupa urutannya. Wick bawah hari bullish terbentuk awal, masa fasa M, bukan di hujung hari.',
 cap:'Candle Rabu (atas) ialah hari yang sama dengan chart M90 (bawah): open 2650.00, low 2640.00 masa London, high 2670.80 masa NY AM, close 2665.20.',
 p:[{sym:'XAUUSD', tf:'Daily', d:[[2638,2652,2634,2646],[2646,2654,2641.2,2650],[2650,2670.8,2640,2665.2]], sess:HARI, hl:2},
    {sym:'XAUUSD', tf:'M90 · Rabu', t0:'18:00', m:90, d:DAY, sess:SESI, hl:5}]},

{id:'ts', tajuk:'Turtle Soup', tags:['turtle-soup','liquidity'],
 ringkas:'Turtle Soup ialah sweep yang gagal. Wick break level liquidity, tapi body close balik ke dalam range.',
 peraturan:['Wick break level liquidity (contohnya Asia High).',
  'BODY close balik ke dalam range. Itu tanda sweep, bukan breakout.',
  'Kalau body close di luar level dan bertahan, itu breakout sebenar, bukan Turtle Soup.',
  'Turtle Soup cuma sweep. Kau masih perlukan CISD sebagai confirmation.'],
 silap:'Anggap setiap wick yang break level sebagai Turtle Soup. Yang penting ialah di mana BODY close.',
 cap:'Candle 5 break Asia High dengan wick (2663.00), tapi body close 2659.20, di bawah 2660.00.',
 p:[{sym:'XAUUSD', tf:'M15', t0:'01:00', m:15, d:TS, lines:[{p:2660,l:'Asia High',c:B}], hl:4}]},

{id:'cisd', tajuk:'CISD', tags:['cisd'],
 ringkas:'CISD (Change in State of Delivery) ialah confirmation bahawa arah delivery harga dah bertukar. Ia penapis utama sebelum entry.',
 peraturan:['Level CISD = OPEN candle pertama dalam siri candle TERAKHIR yang searah. CISD bullish guna siri merah. CISD bearish guna siri hijau.',
  'Satu candle warna lain, walaupun kecil, memutuskan siri.',
  'Confirmation = BODY close melepasi level. Wick tak kira.',
  'Kualiti CISD = ada sweep sebelumnya + displacement (body besar, close jauh dari level).'],
 silap:'Ambil open candle pertama dalam sesi, atau open candle dari siri yang lebih awal. Cari dulu candle hijau TERAKHIR: siri merah bermula selepas candle tu.',
 cap:'Candle 1 hijau, jadi siri merah terakhir ialah candle 2–4. Level = open candle 2 (2650.75). Candle 5 close 2647.00, jadi belum valid. Candle 6 close 2653.00: CISD bullish confirm.',
 p:[{sym:'XAUUSD', tf:'M5', t0:'02:30', m:5, d:CI, lines:[{p:2644,l:'Asia Low',c:B}], rl:[{p:2650.75,l:'Level CISD',c:A}], hl:5}]},

{id:'level', tajuk:'PDH, PDL, PWH, PWL', tags:['dol','liquidity'],
 ringkas:'High dan low hari atau minggu sebelumnya ialah liquidity pool utama. Level ni sering jadi DOL (draw on liquidity).',
 peraturan:['PDH/PDL = high/low hari sebelumnya. PWH/PWL = high/low minggu sebelumnya.',
  'Ambil dari hujung WICK candle Daily/Weekly, bukan dari body.',
  'Ikut sempadan sesi pasaran (hari 18:00 → 18:00 New York), bukan jam Malaysia.',
  'Daily menentukan bias dan DOL.'],
 silap:'Ambil level dari body candle, atau dari candle harian ikut jam Malaysia. Level kau akan lari daripada level yang market tengok.',
 cap:'PDH = hujung wick atas candle Selasa (2706.00). PDL = hujung wick bawah (2666.00). Rabu sweep PDH.',
 p:[{sym:'XAUUSD', tf:'Daily', d:[[2650,2682,2634,2674],[2674,2706,2666,2690],[2690,2718,2682,2710]], sess:HARI, lines:[{p:2706,l:'PDH',c:P},{p:2666,l:'PDL',c:P}], hl:1}]},

{id:'liq', tajuk:'Liquidity & target', tags:['liquidity','target','dol'],
 ringkas:'Liquidity ialah tempat stop loss dan order bertimbun, iaitu di atas high dan di bawah low. Harga bergerak dari satu liquidity pool ke pool yang lain.',
 peraturan:['Equal highs / equal lows ialah pool yang lebih besar daripada swing tunggal.',
  'Target ikut jarak: pool terdekat dulu (TP1), kemudian DOL (TP2).',
  'Target sentiasa diambil dari liquidity HTF.',
  'Selepas satu sisi di-sweep, cari pool di sisi bertentangan.'],
 silap:'Sell selepas satu swing kecil di-sweep, walhal equal highs (pool yang lebih besar) belum diambil. Stop loss kau sendiri yang akan di-sweep.',
 cap:'Asia Low di-sweep (candle 6). TP1 = equal highs 2654.00 (candle 1 dan 3). TP2 = PDH 2660.00.',
 p:[{sym:'XAUUSD', tf:'M15', t0:'03:00', m:15, d:LQ, lines:[{p:2660,l:'PDH · TP2',c:P},{p:2654,l:'EQH · TP1',c:G},{p:2645.2,l:'Asia Low',c:B}], hl:5}]},

{id:'pool', tajuk:'Equal highs/lows & cari pool sendiri', tags:['liquidity','target','dol'], utama:['liquidity'],
 ringkas:'Dalam chart sebenar, tiada siapa lukis garisan untuk kau. Kau kena cari sendiri di mana stop loss bertimbun: high dan low setiap sesi, dan high atau low yang berulang pada level yang hampir sama.',
 peraturan:['Equal highs / equal lows = dua atau lebih high (atau low) pada level yang hampir sama. Bezanya sangat kecil berbanding saiz candle.',
  'Equal highs/lows ialah liquidity pool yang lebih besar daripada swing tunggal.',
  'Cara cari: ikut paksi masa, tandakan high dan low setiap sesi, kemudian cari high/low yang berulang pada level sama.',
  'Target ikut jarak: pool terdekat dulu (TP1), kemudian DOL (TP2).',
  'Pool yang dah di-sweep bukan target lagi. Cari pool seterusnya.'],
 silap:'Ambil swing terdekat sebagai target utama, walhal equal lows (pool yang lebih besar) ada sedikit di bawah. Atau anggap dua low yang jauh beza sebagai equal lows.',
 cap:'Candle 2 dan 5 buat low hampir sama (2666.30 dan 2666.35): equal lows. Selepas candle 8 sweep Asia High (wick 2677.30), TP1 = equal lows, pool terdekat (di-sweep candle 11, low 2665.70). TP2 = PDL 2661.20 (candle 13, low 2660.60).',
 p:[{sym:'XAUUSD', tf:'M15', t0:'06:00', m:15, d:POOL, lines:[{p:2676.8,l:'Asia High',c:B}], rl:[{p:2666.3,l:'TP1: equal lows',c:G},{p:2661.2,l:'TP2: PDL',c:P}], hl:7}]},

{id:'entry-rr', tajuk:'Entry & R:R', tags:['entry','target','sl'], utama:['entry'],
 ringkas:'Selepas CISD confirm, ada dua cara entry: masa candle CISD close, atau masa harga retest level CISD. Stop loss sama, tapi R:R berbeza.',
 peraturan:['R:R = reward ÷ risk. Risk = jarak entry ke stop loss. Reward = jarak entry ke target (TP1).',
  'Entry masa candle CISD close: confirmation dah ada, tapi entry lebih jauh dari stop loss.',
  'Entry masa retest level CISD: lebih dekat dengan stop loss dan lebih jauh dari target, jadi R:R lebih baik. Risikonya, retest mungkin tak berlaku.',
  'Stop loss tetap di luar wick sweep dengan sedikit buffer. Jangan rapatkan stop loss semata-mata untuk besarkan R:R.',
  'Kejar harga selepas displacement = risk naik, reward turun, jadi R:R jatuh.'],
 silap:'Masuk lewat selepas candle displacement besar sebab takut terlepas. Harga dah jauh dari level CISD, jadi stop loss yang logik jadi jauh dan R:R jadi buruk.',
 cap:'Candle 4 sweep Asia Low (wick 2643.10). Siri merah candle 2–4, level CISD = open candle 2 = 2648.90, confirm candle 6. SL 2642.60. E1 = close candle 6 (2650.10): risk 7.50, reward 8.30 ke TP1 2658.40 = 1.1R. E2 = retest level (candle 7, 2648.90): risk 6.30, reward 9.50 = 1.5R.',
 p:[{sym:'XAUUSD', tf:'M5', t0:'07:30', m:5, d:ERR, lines:[{p:2643.8,l:'Asia Low',c:B},{p:2658.4,l:'TP1: London High',c:B}], rl:[{p:2648.9,l:'Level CISD',c:A},{p:2642.6,l:'Stop loss',c:R}], mk:[{k:5,p:2650.1,l:'E1'},{k:6,p:2648.9,l:'E2',b:1}], hl:5}]},

{id:'sl', tajuk:'Stop loss', tags:['sl','invalidation'],
 ringkas:'Stop loss ialah titik di mana kau mengaku idea trade salah. Letak di tempat yang, kalau harga sampai, setup tu memang dah tak valid.',
 peraturan:['Letak di luar titik ekstrem sweep, iaitu wick yang paling jauh.',
  'Tambah sedikit buffer di luar wick tu.',
  'Sell: stop loss di atas high sweep. Buy: stop loss di bawah low sweep.',
  'Kalau stop loss terlalu rapat (di dalam wick sweep), pergerakan biasa pun boleh sweep stop loss kau.'],
 silap:'Letak stop loss betul-betul pada level liquidity (contohnya London High) atau pada body candle. Wick sweep dah tunjuk harga boleh pergi lebih jauh daripada level tu.',
 cap:'Candle 3 sweep London High dengan wick sampai 2659.60. Candle 4 confirm CISD bearish. Stop loss di 2660.40, sedikit di atas wick.',
 p:[{sym:'XAUUSD', tf:'M15', t0:'07:30', m:15, d:SLD, lines:[{p:2658,l:'London High',c:B}], rl:[{p:2660.4,l:'Stop loss',c:R},{p:2650,l:'Level CISD',c:A}], mk:[{k:4,p:2651.6,l:'Entry',b:1}], hl:2}]},

{id:'invalidation', tajuk:'Invalidation', tags:['invalidation','sl'], utama:['invalidation'],
 ringkas:'Invalidation ialah titik di mana idea trade dah tak valid. Kau kena tahu titik ni SEBELUM entry, bukan selepas harga bergerak melawan kau.',
 peraturan:['Setup batal bila BODY candle close melepasi titik ekstrem sweep, atau stop loss kena.',
  'Wick yang masuk melepasi high/low sweep tapi body close di dalam, dan stop loss belum kena: setup masih valid.',
  'Bila setup batal, keluar. Itu sebahagian biasa daripada trading.',
  'Jangan alih stop loss lebih jauh atau tambah posisi sebab emosi. Itu ubah plan selepas pasaran tunjuk kau mungkin salah.'],
 silap:'Alihkan stop loss lebih jauh bila harga hampir kena, atau tambah sell sebab "harga lebih mahal". Kalau body dah close melepasi high sweep, sweep tu sebenarnya breakout.',
 cap:'Sell retest di 2660.30 (candle 6), SL 2667.40 di atas wick sweep 2666.80 (candle 4). Candle 8 wick ke 2667.20: atas high sweep tapi bawah SL, dan body close 2664.60 di dalam. Setup masih valid, dan harga turun ke 2654.20 (candle 11).',
 p:[{sym:'XAUUSD', tf:'M5', t0:'08:00', m:5, d:INV, lines:[{p:2665.5,l:'London High',c:B}], rl:[{p:2667.4,l:'Stop loss',c:R},{p:2660.3,l:'Level CISD',c:A}], mk:[{k:5,p:2660.3,l:'E',b:1}], hl:7}]},

{id:'topdown', tajuk:'Top-down Daily → H1 → M5/M1', tags:['topdown','bias','entry'],
 ringkas:'Setiap timeframe ada tugas sendiri. Jangan cari entry di Daily, dan jangan tentukan bias di M1.',
 peraturan:['Daily = bias + DOL (ke mana harga nak pergi).',
  'H1 = lokasi + masa: sesi, sweep, premium/discount.',
  'M5/M1 = CISD, entry dan stop loss.',
  'Target sentiasa dari liquidity HTF.',
  'Semak ikut urutan: Daily dulu, kemudian H1, baru M5/M1.'],
 silap:'Ambil CISD M1 yang melawan bias Daily. CISD kecil yang melawan bias HTF ialah perangkap biasa.'},

{id:'baca-chart', tajuk:'Membaca chart penuh', tags:['cisd','liquidity','timing'],
 ringkas:'Chart sebenar ada banyak candle dan tiada garisan bantuan. Guna rutin yang sama setiap kali, supaya mata tak melompat terus ke candle paling besar.',
 peraturan:['1. Paksi masa: candle pertama pukul berapa (New York)? Sesi mana yang sedang berjalan?',
  '2. Sesi: tandakan sempadan Asia, London, NY AM dan NY PM, serta blok 90 minit.',
  '3. High/low sesi: cari high dan low setiap sesi, dan equal highs/lows. Itulah liquidity pool.',
  '4. Sweep: pool mana yang baru di-sweep? Body close balik ke dalam (Turtle Soup) atau bertahan di luar (breakout)?',
  '5. Siri terakhir: dari candle sweep, jalan ke kiri satu candle demi satu sampai jumpa warna lain. Open candle pertama siri = level CISD.',
  '6. Body close: tunggu body close melepasi level. Wick tak kira.',
  '7. Plan: entry (close CISD atau retest), stop loss di luar wick sweep dengan buffer, TP1 pool terdekat, TP2 DOL.'],
 silap:'Terus cari entry tanpa tahu pukul berapa dan sesi mana. Setup yang nampak cantik pada masa yang salah (contohnya dalam Asia, atau selepas DOL dah diambil) ialah setup berkualiti rendah.',
 cap:'(1) 03:00–10:00 New York. (2) London = candle 1–12, NY AM bermula candle 13 (06:00). (3) London High 2655.90, London Low 2650.40. (4) Candle 19 (07:30) sweep London Low ke 2648.30 dan close 2651.10, balik ke dalam. (5) Candle 19 hijau dan candle 16 hijau, jadi siri merah terakhir = candle 17–18, level 2652.10. (6) Candle 21 (08:00) close 2653.10: confirm. (7) Retest 2652.10 (candle 22), SL 2647.80, TP1 London High 2655.90 (di-sweep candle 25).',
 p:[{sym:'XAUUSD', tf:'M15', t0:'03:00', m:15, d:FULL, sess:[[0,12,'London'],[12,28,'NY AM']], rl:[{p:2655.9,l:'London High',c:B},{p:2650.4,l:'London Low',c:B},{p:2652.1,l:'Level CISD',c:A},{p:2647.8,l:'Stop loss',c:R}], mk:[{k:21,p:2652.1,l:'E',b:1}], hl:18}]}
];
})();
