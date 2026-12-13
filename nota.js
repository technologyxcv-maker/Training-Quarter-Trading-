// Nota konsep untuk tab "Belajar". Setiap nota dipaut kepada tag soalan (lihat TAGS dalam tools/validate.js),
// supaya penerangan selepas jawab boleh tunjuk "Baca nota". Chart guna format panel yang sama dengan soalan.
// Isi mesti setia kepada definisi dalam CLAUDE.md.
(function () {
var A = '#BA7517', B = '#378ADD', R = '#E24B4A', P = '#D4537E', G = '#888780';
// Satu hari bullish dalam candle 90 minit (16 candle = 4 sesi x 4 blok).
var DAY = [[50,51,49,50.5],[50.5,51.5,50,51],[51,51.5,49.5,50],[50,51,49.5,50.8],
  [50.8,51,48.5,49],[49,49.5,47.5,48],[48,50,47.8,49.8],[49.8,51.5,49.5,51.2],
  [51.2,53,51,52.8],[52.8,54.5,52.5,54],[54,55,53.5,54.6],[54.6,55.2,53.8,54.2],
  [54.2,54.8,53.5,54],[54,54.6,53.2,53.6],[53.6,54.2,53,54],[54,54.5,53.4,53.8]];
// Satu hari bearish berprofil XAMD.
var XD = [[44,46,43.5,45.5],[45.5,47.5,45,47],[47,49,46.5,48.5],[48.5,50.5,48,50],
  [50,52,49.8,51],[51,51.8,50,50.4],[50.4,51.6,50,51.2],[51.2,52,50.6,50.9],
  [50.9,53,50.7,52.6],[52.6,54,52.2,53.4],[53.4,53.8,51.4,51.6],[51.6,52,50.2,50.5],
  [50.5,50.8,48.5,48.8],[48.8,49,46.5,46.8],[46.8,47.2,45,45.4],[45.4,46,44.8,45.6]];
var NYAM = [[50,51,49,50.5],[50.5,50.8,49.2,49.5],[49.5,50.2,48.8,50],[50,50.5,49,49.4],[49.4,51,49.2,50.8],[50.8,52,50.5,51.8],
  [51.8,53,51.5,52.6],[52.6,53.4,51.6,51.8],[51.8,52,50.4,50.6],[50.6,50.9,49,49.2],[49.2,49.5,47.6,47.9],[47.9,48.3,46.8,47.2]];
var TS = [[52,53.5,51.5,53],[53,54.6,52.6,54.2],[54.2,54.8,53.2,53.6],[53.6,54.4,53,54.1],[54.1,56.5,53.9,54.6],[54.6,54.9,53,53.3],[53.3,53.6,51.5,51.8],[51.8,52.2,50.5,50.9]];
var CI = [[48,51,47.5,50.5],[50.5,51,48.5,49],[49,49.5,47,47.5],[47.5,48,45,45.5],[45.5,48.5,45,48],[48,52.5,47.5,52],[52,54,51.5,53.5]];
var LQ = [[50,52,49.5,51.8],[51.8,52,50.5,50.8],[50.8,52,50.4,51.5],[51.5,51.8,49.6,49.9],[49.9,50.2,48.2,48.5],[48.5,48.8,47.2,47.5],
  [47.5,49.6,47.3,49.4],[49.4,51.4,49.2,51.2],[51.2,52.4,51,52.2],[52.2,53.2,51.8,52.9],[52.9,55.4,52.7,55.1]];
var SLD = [[50,51.5,49.8,51.2],[51.2,52.6,51,52.4],[52.4,54.8,52.2,53],[53,53.3,49.5,49.7],[49.7,51,49.4,50.8],[50.8,51,48,48.3],[48.3,48.6,46.5,46.8]];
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
 p:[{tf:'M90 · satu trading day', d:DAY, sess:[[0,4,'Asia 18–00'],[4,8,'London 00–06'],[8,12,'NY AM 06–12'],[12,16,'NY PM 12–18']]}]},

{id:'amdx', tajuk:'AMDX', tags:['profile'],
 ringkas:'AMDX ialah urutan 4 fasa dalam satu kitaran (minggu, hari atau sesi). Dalam profil ni, Q1 bergerak sideways.',
 peraturan:['A (Accumulation): range. Harga bergerak sideways dan liquidity terkumpul di atas dan bawah range.',
  'M (Manipulation): sweep. Harga break satu sisi range untuk ambil liquidity.',
  'D (Distribution): real move, ke arah bertentangan dengan sweep.',
  'X: continuation atau reversal selepas D.',
  'Q1 sideways = AMDX. Jadi Q2 ialah M.'],
 silap:'Masuk trade masa M sebab nampak macam breakout. M ialah fasa manipulation: tunggu sweep selesai dan CISD confirm.',
 cap:'Asia range (A), London sweep Asia Low (M), NY AM naik (D), NY PM sambung perlahan (X).',
 p:[{tf:'M90 · contoh hari bullish', d:DAY, sess:[[0,4,'A · Asia'],[4,8,'M · London'],[8,12,'D · NY AM'],[12,16,'X · NY PM']],
   lines:[{p:51.5,l:'Asia High',c:B},{p:49,l:'Asia Low',c:B}], hl:5}]},

{id:'xamd', tajuk:'XAMD', tags:['profile'],
 ringkas:'XAMD ialah AMDX yang dianjak satu quarter. Q1 = X, iaitu sisa kitaran lama yang masih trending. A hanya bermula di Q2.',
 peraturan:['Q1 trending (bukan sideways) = X, jadi profil XAMD.',
  'Q2 = A (range), Q3 = M (sweep), Q4 = D (real move).',
  'Cara mudah: cari A dulu. Quarter selepas A ialah M.',
  'Q1 sideways = AMDX. Q1 trending = XAMD.'],
 silap:'Anggap Q2 sentiasa M. Kalau Q1 trending, Q2 ialah A, dan M cuma datang pada Q3.',
 cap:'Asia naik trending (X), London range (A), NY AM sweep London High (M), NY PM jatuh (D).',
 p:[{tf:'M90 · contoh hari bearish', d:XD, sess:[[0,4,'X · Asia'],[4,8,'A · London'],[8,12,'M · NY AM'],[12,16,'D · NY PM']],
   lines:[{p:52,l:'London High',c:B}], hl:9}]},

{id:'open', tajuk:'True Open & Daily Open', tags:['premium-discount','entry'],
 ringkas:'Open ialah garis rujukan untuk tahu sama ada harga sekarang mahal (premium) atau murah (discount).',
 peraturan:['True Open = open quarter kedua: 00:00 untuk hari, 07:30 untuk NY AM.',
  'Daily Open dipakai sebagai garis premium/discount untuk hari tu.',
  'Di atas garis = premium. Di bawah garis = discount.',
  'Bias bearish: cari sell di premium. Bias bullish: cari buy di discount.',
  'Lokasi saja tak cukup. Tunggu sweep dan CISD dulu.'],
 silap:'Sell sebaik harga naik atas True Open. Lokasi premium memang bagus, tapi entry yang berkualiti datang SELEPAS sweep dan CISD.',
 cap:'NY AM (M30). True Open = open candle 07:30 (50). Harga naik ke premium dan buat sweep (candle 8), kemudian jatuh bawah True Open.',
 p:[{tf:'M30 · NY AM', d:NYAM, sess:[[0,3,'06:00'],[3,6,'07:30'],[6,9,'09:00'],[9,12,'10:30']], lines:[{p:50,l:'True Open',c:A}], hl:7}]},

{id:'ohlc', tajuk:'Susunan OHLC candle Daily', tags:['bias'],
 ringkas:'Setiap candle Daily terbentuk ikut urutan. Bila kau tahu urutan ni, kau tahu bahagian mana dalam candle yang biasanya terbentuk dulu.',
 peraturan:['Candle bullish: Open → Low → High → Close.',
  'Candle bearish: Open → High → Low → Close.',
  'Hari bullish: fasa M buat wick bawah (low hari) dulu, baru harga naik.',
  'Hari bearish: fasa M buat wick atas (high hari) dulu, baru harga jatuh.'],
 silap:'Tengok candle Daily yang dah siap dan lupa urutannya. Wick bawah hari bullish terbentuk awal, masa fasa M, bukan di hujung hari.',
 cap:'Candle Rabu (atas) ialah hari yang sama dengan chart M90 (bawah): open 50, low 47.5 masa London, high 55.2 masa NY AM, close 53.8.',
 p:[{tf:'Daily', d:[[47,50.5,46,49],[49,51,47.8,50],[50,55.2,47.5,53.8]], sess:HARI, hl:2},
    {tf:'M90 · Rabu', d:DAY, sess:SESI, hl:5}]},

{id:'ts', tajuk:'Turtle Soup', tags:['turtle-soup','liquidity'],
 ringkas:'Turtle Soup ialah sweep yang gagal. Wick break level liquidity, tapi body close balik ke dalam range.',
 peraturan:['Wick break level liquidity (contohnya Asia High).',
  'BODY close balik ke dalam range. Itu tanda sweep, bukan breakout.',
  'Kalau body close di luar level dan bertahan, itu breakout sebenar, bukan Turtle Soup.',
  'Turtle Soup cuma sweep. Kau masih perlukan CISD sebagai confirmation.'],
 silap:'Anggap setiap wick yang break level sebagai Turtle Soup. Yang penting ialah di mana BODY close.',
 cap:'Candle 5 break Asia High dengan wick (56.5), tapi body close 54.6, di bawah 55.',
 p:[{tf:'M15', d:TS, lines:[{p:55,l:'Asia High',c:B}], hl:4}]},

{id:'cisd', tajuk:'CISD', tags:['cisd'],
 ringkas:'CISD (Change in State of Delivery) ialah confirmation bahawa arah delivery harga dah bertukar. Ia penapis utama sebelum entry.',
 peraturan:['Level CISD = OPEN candle pertama dalam siri candle TERAKHIR yang searah. CISD bullish guna siri merah. CISD bearish guna siri hijau.',
  'Satu candle warna lain, walaupun kecil, memutuskan siri.',
  'Confirmation = BODY close melepasi level. Wick tak kira.',
  'Kualiti CISD = ada sweep sebelumnya + displacement (body besar, close jauh dari level).'],
 silap:'Ambil open candle pertama dalam sesi, atau open candle dari siri yang lebih awal. Cari dulu candle hijau TERAKHIR: siri merah bermula selepas candle tu.',
 cap:'Candle 1 hijau, jadi siri merah terakhir ialah candle 2–4. Level = open candle 2 (50.5). Candle 5 close 48, jadi belum valid. Candle 6 close 52: CISD bullish confirm.',
 p:[{tf:'M5', d:CI, lines:[{p:46,l:'Asia Low',c:B}], rl:[{p:50.5,l:'Level CISD',c:A}], hl:5}]},

{id:'level', tajuk:'PDH, PDL, PWH, PWL', tags:['dol','liquidity'],
 ringkas:'High dan low hari atau minggu sebelumnya ialah liquidity pool utama. Level ni sering jadi DOL (draw on liquidity).',
 peraturan:['PDH/PDL = high/low hari sebelumnya. PWH/PWL = high/low minggu sebelumnya.',
  'Ambil dari hujung WICK candle Daily/Weekly, bukan dari body.',
  'Ikut sempadan sesi pasaran (hari 18:00 → 18:00 New York), bukan jam Malaysia.',
  'Daily menentukan bias dan DOL.'],
 silap:'Ambil level dari body candle, atau dari candle harian ikut jam Malaysia. Level kau akan lari daripada level yang market tengok.',
 cap:'PDH = hujung wick atas candle Selasa (57). PDL = hujung wick bawah (52). Rabu sweep PDH.',
 p:[{tf:'Daily', d:[[50,54,48,53],[53,57,52,55],[55,58.5,54,57.5]], sess:HARI, lines:[{p:57,l:'PDH',c:P},{p:52,l:'PDL',c:P}], hl:1}]},

{id:'liq', tajuk:'Liquidity & target', tags:['liquidity','target','dol'],
 ringkas:'Liquidity ialah tempat stop loss dan order bertimbun, iaitu di atas high dan di bawah low. Harga bergerak dari satu liquidity pool ke pool yang lain.',
 peraturan:['Equal highs / equal lows ialah pool yang lebih besar daripada swing tunggal.',
  'Target ikut jarak: pool terdekat dulu (TP1), kemudian DOL (TP2).',
  'Target sentiasa diambil dari liquidity HTF.',
  'Selepas satu sisi di-sweep, cari pool di sisi bertentangan.'],
 silap:'Sell selepas satu swing kecil di-sweep, walhal equal highs (pool yang lebih besar) belum diambil. Stop loss kau sendiri yang akan di-sweep.',
 cap:'Asia Low di-sweep (candle 6). TP1 = equal highs 52 (candle 1 dan 3). TP2 = PDH 55.',
 p:[{tf:'M15', d:LQ, lines:[{p:55,l:'PDH · TP2',c:P},{p:52,l:'EQH · TP1',c:G},{p:47.6,l:'Asia Low',c:B}], hl:5}]},

{id:'sl', tajuk:'Stop loss', tags:['sl','invalidation'],
 ringkas:'Stop loss ialah titik di mana kau mengaku idea trade salah. Letak di tempat yang, kalau harga sampai, setup tu memang dah tak valid.',
 peraturan:['Letak di luar titik ekstrem sweep, iaitu wick yang paling jauh.',
  'Tambah sedikit buffer di luar wick tu.',
  'Sell: stop loss di atas high sweep. Buy: stop loss di bawah low sweep.',
  'Kalau stop loss terlalu rapat (di dalam wick sweep), pergerakan biasa pun boleh sweep stop loss kau.'],
 silap:'Letak stop loss betul-betul pada level liquidity (contohnya London High) atau pada body candle. Wick sweep dah tunjuk harga boleh pergi lebih jauh daripada level tu.',
 cap:'Candle 3 sweep London High dengan wick sampai 54.8. Candle 4 confirm CISD bearish. Stop loss di 55.2, sedikit di atas wick.',
 p:[{tf:'M15', d:SLD, lines:[{p:54,l:'London High',c:B}], rl:[{p:55.2,l:'Stop loss',c:R},{p:50,l:'Level CISD',c:A}], mk:[{k:4,p:50.8,l:'Entry',b:1}], hl:2}]},

{id:'topdown', tajuk:'Top-down Daily → H1 → M5/M1', tags:['topdown','bias','entry'],
 ringkas:'Setiap timeframe ada tugas sendiri. Jangan cari entry di Daily, dan jangan tentukan bias di M1.',
 peraturan:['Daily = bias + DOL (ke mana harga nak pergi).',
  'H1 = lokasi + masa: sesi, sweep, premium/discount.',
  'M5/M1 = CISD, entry dan stop loss.',
  'Target sentiasa dari liquidity HTF.',
  'Semak ikut urutan: Daily dulu, kemudian H1, baru M5/M1.'],
 silap:'Ambil CISD M1 yang melawan bias Daily. CISD kecil yang melawan bias HTF ialah perangkap biasa.'}
];
})();
