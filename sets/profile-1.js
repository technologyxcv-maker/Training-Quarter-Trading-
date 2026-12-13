(function () {
// Blok 90 minit sesi NY AM pada chart M30 (3 candle setiap blok).
var NYS = [[0, 3, '06:00'], [3, 6, '07:30'], [6, 9, '09:00'], [9, 12, '10:30']];

// Hari AMDX bullish: Asia range, London sweep Asia Low, NY AM naik.
var D1 = [[50,51,49.2,50.6],[50.6,51,49.4,49.8],[49.8,50.8,49,50.4],[50.4,51,49.5,49.9],
  [49.9,50.2,48.4,49.2],[49.2,49.5,46.8,49.1],[49.1,50.5,48.9,50.2],[50.2,51.5,49.8,51.2],
  [51.2,53.5,51,53.2],[53.2,55.5,53,55.1],[55.1,57,54.8,56.6],[56.6,58,56.2,57.5],
  [57.5,58.4,56.5,56.9],[56.9,57.6,56,57.2],[57.2,57.8,56.3,56.6],[56.6,57.3,55.9,57]];
// Hari XAMD bearish: Asia trending naik (candle kecil), London range, NY AM sweep London High.
var D2 = [[50,51.4,49.8,51.2],[51.2,52.5,51,52.3],[52.3,53.6,52.1,53.4],[53.4,54.8,53.2,54.6],
  [54.6,56.4,54.2,55.2],[55.2,56.5,54.3,54.7],[54.7,56.2,54,55.8],[55.8,56.4,54.4,55],
  [55,57.8,54.8,56.2],[56.2,58.6,55.8,56.3],[56.3,56.6,54.5,54.9],[54.9,55.3,52.8,53.2],
  [53.2,53.6,51,51.4],[51.4,51.8,49.5,49.9],[49.9,50.5,48.6,49],[49,49.8,48.4,49.5]];
// Hari XAMD bullish: Asia trending turun, London range, NY AM sweep London Low.
var D3 = [[60,60.4,58.4,58.7],[58.7,59,57,57.3],[57.3,57.6,55.6,55.9],[55.9,56.2,54.2,54.5],
  [54.5,55.8,53.2,55.4],[55.4,56,54.4,54.8],[54.8,55.6,53,53.6],[53.6,55.9,53.4,55.2],
  [55.2,55.5,52.6,53.3],[53.3,53.6,51.6,53.1],[53.1,55.6,52.9,55.3],[55.3,57,55,56.8],
  [56.8,58.6,56.5,58.3],[58.3,60,58,59.7],[59.7,61.3,59.4,61],[61,62,60.5,61.6]];
// Hari untuk soalan True Open.
var D4 = [[50,50.6,48.6,49],[49,49.8,48.4,49.5],[49.5,50.2,48.8,49.1],[49.1,49.6,47.8,48],
  [48,48.6,46.5,47],[47,48.2,46.2,47.8],[47.8,50.3,47.5,50],[50,52.4,49.7,52],
  [52,53.8,51.6,53.5],[53.5,54.2,52.6,53],[53,55.5,52.8,55.2],[55.2,56.4,54.8,56],
  [56,56.8,55,55.4],[55.4,56.2,54.7,55.9],[55.9,56.6,55.2,55.5],[55.5,56.3,54.9,56.1]];
// Hari bullish penuh: low dalam London, high dalam NY PM.
var D6 = [[50,51,49.2,50.5],[50.5,51.2,49.8,50.1],[50.1,50.9,49.5,50.6],[50.6,51.1,49.9,50.2],
  [50.2,50.5,48.2,48.6],[48.6,49,46,46.6],[46.6,49.2,46.3,48.9],[48.9,50.8,48.6,50.5],
  [50.5,52.8,50.3,52.4],[52.4,54.6,52,54.2],[54.2,55.4,53.5,55],[55,56.6,54.7,56.2],
  [56.2,58,56,57.6],[57.6,57.9,56.4,56.8],[56.8,57.3,55.8,56.1],[56.1,56.9,55.6,56.5]];
// Hari ini (Daily bearish): London naik atas True Open, sweep Asia High.
var D7 = [[49,49.6,48.2,48.5],[48.5,49.4,47.9,49.2],[49.2,49.5,48.3,48.6],[48.6,49.3,48,48.4],
  [48.4,49.8,48.2,49.3],[49.3,51.4,49.1,49.5],[49.5,49.9,48.8,49],[49,49.2,47.8,48],
  [48,48.4,46.8,47.1],[47.1,47.5,45.6,46],[46,46.8,45.2,45.5],[45.5,46.1,44.4,44.8],
  [44.8,45.6,44.2,45.2],[45.2,45.7,44.5,44.9],[44.9,45.4,44,44.3],[44.3,45,43.8,44.6]];
// Asia dan London sama-sama range; M dalam NY AM.
var D11 = [[55,56,54.2,55.4],[55.4,55.9,54.4,54.8],[54.8,55.8,54.3,55.5],[55.5,56,54.6,55],
  [55,55.9,54.3,54.6],[54.6,55.7,54.1,55.3],[55.3,56,54.5,54.9],[54.9,55.8,54.2,55.4],
  [55.4,57.2,55.2,55.9],[55.9,57.6,55.4,55.7],[55.7,56.3,53.8,54],[54,54.3,52.4,52.7],
  [52.7,53,51,51.3],[51.3,51.8,50.2,50.5],[50.5,51,49.6,49.9],[49.9,50.6,49.4,50.2]];
// D siap dalam NY AM dan capai PDH; setup lewat dalam NY PM.
var D12 = [[50,51,49.3,50.6],[50.6,51.2,49.8,50],[50,50.8,49.4,50.5],[50.5,51,49.8,50.2],
  [50.2,50.4,48.6,49.5],[49.5,49.9,47.6,49.4],[49.4,50.6,49.2,50.3],[50.3,51.8,50,51.5],
  [51.5,53.6,51.3,53.3],[53.3,55.6,53,55.2],[55.2,57.4,55,57],[57,58.4,56.6,57.4],
  [57.4,57.6,55.6,55.9],[55.9,56.2,54.8,55.1],[55.1,56.7,54.9,56.5],[56.5,57.2,55.8,56.3]];
// Bias bullish tapi harga terus buat low baru sampai NY PM.
var D13 = [[50,50.8,49.3,49.6],[49.6,50.4,49.1,50.1],[50.1,50.6,49.4,49.7],[49.7,50.3,49.2,49.9],
  [49.9,50.1,48.4,48.7],[48.7,49.2,47.8,48.1],[48.1,48.8,47.5,48.5],[48.5,48.9,47.6,47.9],
  [47.9,48.3,46.6,46.9],[46.9,47.6,46.2,47.3],[47.3,47.7,45.8,46.1],[46.1,46.6,45.2,45.5],
  [45.5,45.8,44.2,44.5],[44.5,45.6,44.3,45.3],[45.3,45.6,44,44.2],[44.2,44.8,43.5,43.8]];
// Hari AMDX bearish: Asia range, London Turtle Soup atas Asia High.
var D15 = [[60,61,59.2,60.5],[60.5,61.2,59.6,59.9],[59.9,60.8,59.3,60.4],[60.4,61,59.5,60.1],
  [60.1,62,59.9,60.9],[60.9,62.6,60.5,60.7],[60.7,61,59,59.3],[59.3,59.6,58.4,58.7],
  [58.7,59.2,57,57.3],[57.3,57.6,55.4,55.8],[55.8,56.3,54.2,54.6],[54.6,55,53.4,53.8],
  [53.8,54.8,53.5,54.5],[54.5,55,53.9,54.2],[54.2,54.9,53.6,54.7],[54.7,55.2,54,54.3]];
// Hari XAMD bearish lengkap.
var D19 = [[44,45.4,43.8,45.2],[45.2,46.6,45,46.4],[46.4,47.8,46.2,47.6],[47.6,49,47.4,48.8],
  [48.8,50.4,48.4,49.2],[49.2,50.5,48.2,48.6],[48.6,50.2,48,49.8],[49.8,50.3,48.5,49],
  [49,51.6,48.8,50.3],[50.3,51.9,50.1,50.4],[50.4,50.6,48.4,48.6],[48.6,49.1,47.9,48.3],
  [48.3,48.6,46.4,46.7],[46.7,47,45.2,45.5],[45.5,45.8,44,44.3],[44.3,44.9,43.2,43.6]];

SETS.push({id:'profile-1',nama:'Profil sesi: AMDX vs XAMD & masa',soalan:[
// 1
{tag:['profile'],p:[{tf:'M90 (satu hari)',d:D1,sess:DS,cut:4,lines:[{p:51,l:'Asia High',c:B},{p:49,l:'Asia Low',c:B}],hl:5}],
q:'Bias bullish. Sesi Asia (candle 1–4) bergerak dalam range sempit. Profil apa yang dijangka hari ini, dan sesi mana M?',
o:['AMDX: London = M','XAMD: London = M','XAMD: NY AM = M','AMDX: NY AM = M'],a:0,
h:['Asia range atau trending?','Cari A. Quarter selepas A ialah M.'],
e:['Candle 1–4 ulang-alik antara 49 dan 51 tanpa high atau low baru yang berterusan: Asia = A (range).','Asia = A bermakna AMDX: A (Asia) → M (London) → D (NY AM) → X (NY PM).','Selepas jawab: London sweep Asia Low sampai 46.8 (candle 6), kemudian NY AM naik ke 58 (candle 12). Itu M dan D.','XAMD hanya bila Asia trending (Q1 = X).']},
// 2
{tag:['profile'],p:[{tf:'M90 (satu hari)',d:D2,sess:DS,cut:4,hl:9}],
q:'Bias bearish. Semua candle Asia (1–4) kecil. Profil apa yang dijangka hari ini, dan sesi mana M?',
o:['AMDX: London = M','XAMD: NY AM = M','XAMD: London = M','AMDX: NY AM = M'],a:1,
h:['Range bermaksud harga ulang-alik dalam range. Adakah Asia buat high dan low baru setiap candle?','Kalau Asia = X, quarter mana A?'],
e:['Candle kecil tak semestinya range. Setiap candle Asia buat high dan low lebih tinggi, dan close naik dari 51.2 ke 54.6: itu trending.','Asia trending = X (Q1), jadi profil XAMD: A = London, M = NY AM, D = NY PM.','Cara mudah: cari A (London, range 54–56.5). Quarter selepas A ialah M (NY AM).','Selepas jawab: NY AM sweep London High sampai 58.6 (candle 10), dan NY PM turun ke 48.4.']},
// 3
{tag:['profile','liquidity'],one:true,p:[{tf:'M90 (satu hari)',d:D3,sess:DS,cut:8,lines:[{p:56,l:'London High',c:B},{p:53,l:'London Low',c:B}],hl:9}],
q:'Bias bullish. Asia turun trending, London (candle 5–8) range. Liquidity mana yang paling mungkin di-sweep oleh M, dan bila?',
o:['London Low, dalam NY AM','London High, dalam NY AM','London Low, dalam NY PM','Tiada sweep lagi; buy sekarang dalam London'],a:0,
h:['Asia trending atau range? Jadi Q1 fasa apa?','Bias bullish: M manipulation ke arah mana?'],
e:['Asia turun berterusan 60 → 54.5: trending = X, jadi profil XAMD.','A = London (range 53–56). Quarter selepas A = M = NY AM.','Bias bullish, jadi M ialah manipulation TURUN: sweep London Low (53) dulu.','Selepas jawab: candle 9–10 sweep sampai 51.6, candle 11 close balik 55.3, dan NY PM (D) naik ke 62.']},
// 4
{tag:['profile'],p:[{tf:'M90 (satu hari)',d:D4,sess:DS,lines:[{p:50,l:'A',c:G},{p:48,l:'B',c:G},{p:52,l:'C',c:G},{p:53.5,l:'D',c:G}],hl:4}],
q:'Satu trading day (masa New York). Garisan A, B, C dan D ialah open beberapa candle. Garisan mana True Open HARI ini?',
o:['A: open candle 1 (18:00)','B: open candle 5 (00:00)','C: open candle 9 (06:00)','D: open candle 10 (07:30)'],a:1,
h:['True Open = open quarter KEDUA.','Trading day ada 4 quarter: Asia, London, NY AM, NY PM. Quarter kedua bermula pukul berapa?'],
e:['Trading day 18:00 → 18:00. Quarter: Asia 18:00, London 00:00, NY AM 06:00, NY PM 12:00.','True Open hari = open quarter kedua = open candle 5 pada 00:00 = 48 (garisan B).','Garisan A (18:00) ialah open trading day, bukan True Open. Garisan D (07:30) ialah True Open sesi NY AM sahaja.','Perhati: London turun di bawah B sampai 46.2 (candle 6), kemudian harga naik jauh di atasnya. Dalam hari bullish, buy terbaik berada di bawah True Open.']},
// 5
{tag:['premium-discount','profile'],one:true,p:[{tf:'M30 · NY AM',d:[[55,55.4,53,53.4],[53.4,53.8,52,52.4],[52.4,52.9,51.4,52],[52,53.2,51.6,53],[53,53.9,52.6,53.6],[53.6,54.4,53.2,54.1],[54.1,54.9,53.8,54.6],[54.6,54.8,52.5,52.8],[52.8,53.1,51,51.3],[51.3,51.6,49.8,50.1],[50.1,50.7,49.2,49.6],[49.6,50.3,49,49.8]],sess:NYS,cut:7,lines:[{p:55,l:'A',c:G},{p:52,l:'B',c:G}],hl:6}],
q:'Bias bearish, sesi NY AM (M30). Garisan A = open 06:00, garisan B = open 07:30. Candle 7 baru close. Ikut True Open NY AM, harga sekarang di premium atau discount?',
o:['Premium: di atas B (True Open 07:30). Zon untuk cari sell selepas CISD','Discount: di bawah A. Jangan sell','Discount: di bawah A. Cari buy','Belum boleh tentukan sampai blok 09:00 tamat'],a:0,
h:['True Open sesi NY AM ialah open blok ke berapa?','Dalam bias bearish, kau nak sell di atas atau di bawah True Open?'],
e:['NY AM ada 4 blok 90 minit: 06:00, 07:30, 09:00, 10:30. True Open = open blok kedua = open candle 4 = 52 (B).','Candle 7 close 54.6, di ATAS B: harga di premium untuk sesi ni.','Garisan A (06:00) ialah open Q1, bukan True Open. Kalau guna A, harga nampak "murah" dan kau lepaskan zon sell.','Selepas jawab: candle 8–9 turun bawah B, dan blok 10:30 jatuh ke 49.']},
// 6
{tag:['profile'],one:true,p:[{tf:'M90 (satu hari)',d:D6,sess:DS,hl:5}],
q:'Ini satu trading day lengkap. Bagaimana candle Daily hari ini terbentuk?',
o:['Bullish, O → L → H → C: low dalam London, high dalam NY PM','Bullish, O → L → H → C: low dalam Asia, high dalam NY AM','Bullish, O → H → L → C: high dulu, kemudian low','Bearish, sebab London close di bawah open hari'],a:0,
h:['Bandingkan close candle 16 dengan open candle 1.','Cari low paling rendah dan high paling tinggi. Mana datang dulu, dan dalam sesi apa?'],
e:['Open 50 (candle 1), close 56.5 (candle 16): candle Daily bullish.','Low hari = 46 pada candle 6 (London). High hari = 58 pada candle 13 (NY PM).','Low datang dulu, kemudian high: O → L → H → C. Wick bawah Daily terbentuk masa London (M).','High NY AM cuma 56.6 (candle 12). NY PM sambung ke 58, jadi high hari dalam NY PM, bukan NY AM.']},
// 7
{check:[{panel:2,dir:'bear',sweep:6,paras:48.4,sahkan:8}],tag:['profile','bias'],one:true,p:[
 {tf:'Daily',d:[[60,61,56,57],[57,58,53,54],[54,56.5,52,55.5],[55.5,56,50,51],[51,52.5,48,49]]},
 {tf:'M90 (hari ini)',d:D7,sess:DS,cut:6,lines:[{p:49.6,l:'Asia High',c:B},{p:48.4,l:'True Open',c:A}],hl:7}],
q:'Daily bearish (lower high, lower low). Hari ini, London (candle 5–6) naik ke atas True Open dan sweep Asia High. Ikut urutan candle Daily bearish, apa maksud kenaikan ni?',
o:['Ia mungkin membentuk HIGH hari ini (M). Tunggu CISD bearish','Bias dah bertukar bullish. Buy ikut momentum','Ia LOW hari ini, jadi harga akan terus naik','Sell sekarang tanpa tunggu, sebab harga dah premium'],a:0,
h:['Candle Daily bearish: O → ? → ? → C.','Adakah ada confirmation untuk sell sekarang?'],
e:['Daily bearish: urutan O → H → L → C. Selepas open, harga biasanya naik dulu (M) untuk buat high hari, kemudian turun.','Asia range 47.9–49.6 (A). London naik ke 51.4 dan sweep Asia High dengan wick (body close 49.5): manipulation naik ke premium, di atas True Open 48.4.','Jangan buy melawan bias, dan jangan sell buta. Siri hijau terakhir = candle 5–6, jadi level CISD = open candle 5 (48.4).','Candle 8 close 48, di bawah paras: CISD valid. Harga turun ke 43.8 dalam NY.']},
// 8
{tag:['profile','turtle-soup'],one:true,p:[{tf:'Daily',d:[[57,58.2,56,57.5],[57.5,61.8,57.2,61.2],[61.2,63.5,60.6,63],[63,65,62.5,64.6],[64.6,65.4,63.8,64.2]],sess:DY,cut:3,lines:[{p:60,l:'PWH',c:P}],hl:1}],
q:'Bias weekly bearish. Isnin range. Selasa break PWH dan CLOSE di atasnya, dan Rabu close lebih tinggi lagi. Adakah Selasa M (high minggu), jadi patut sell?',
o:['Ya. Selasa sweep PWH, jadi Turtle Soup. Sell','Belum. Body close DI LUAR PWH dan bertahan: itu breakout, bukan sweep. Jangan sell buta','Ya. Dalam AMDX Selasa = M, close tak penting','Sell Rabu, sebab harga dah sangat premium'],a:1,
h:['Di mana body Selasa close berbanding PWH?','Apa beza Turtle Soup dengan breakout?'],
e:['Turtle Soup perlukan BODY close balik ke dalam range. Selasa close 61.2, di atas PWH (60).','Rabu close 63, lebih tinggi lagi: level yang di-break bertahan. Itu breakout sebenar.','"Isnin A → Selasa M" cuma jangkaan. Bila chart tak confirm (tiada reclaim, tiada CISD), bukti menang.','Selepas jawab: Khamis sambung naik ke 65. Sell pada Selasa atau Rabu akan kena stop loss.']},
// 9
{tag:['profile','timing'],p:[{tf:'M30 · NY AM',d:[[50,51.3,49.8,51.1],[51.1,52.4,50.9,52.2],[52.2,53.5,52,53.3],[53.3,54.4,52.9,53.6],[53.6,54.5,53,53.2],[53.2,54.3,53.1,54],[54,55.6,53.8,54.3],[54.3,56,54,54.4],[54.4,54.9,52.6,52.9],[52.9,53.2,51,51.3],[51.3,51.7,49.8,50.1],[50.1,50.6,49.3,49.6]],sess:NYS,cut:6,lines:[{p:54.5,l:'07:30 High',c:B}],hl:7}],
q:'Bias bearish, NY AM (M30). Blok 06:00 naik trending, blok 07:30 range. Blok mana dijangka jadi M (manipulation naik sebelum turun)?',
o:['Blok 09:00','Blok 07:30 (yang baru tamat)','Blok 10:30','Tiada M; sesi ni bullish'],a:0,
h:['Blok 06:00 range atau trending? Jadi ia fasa apa?','Cari A. Blok selepas A ialah M.'],
e:['Blok 06:00 (candle 1–3) naik berterusan 50 → 53.3: trending = X.','Blok 07:30 (candle 4–6) ulang-alik 52.9–54.5: range = A. Ini XAMD.','Blok selepas A = M = 09:00. Bias bearish, jadi M manipulation naik: sweep 07:30 High.','Selepas jawab: candle 7–8 sweep sampai 56, candle 9 close 52.9 balik bawah range, dan blok 10:30 (D) turun ke 49.3.']},
// 10
{check:[{panel:1,dir:'bull',sweep:5,paras:51.7,sahkan:7}],tag:['cisd'],p:[{tf:'M30 · NY AM',d:[[51,51.8,50.2,50.6],[50.6,52,50.4,51.7],[51.7,51.9,50.1,50.4],[50.4,50.7,48.9,49.2],[49.2,49.5,47.6,48],[48,50.8,47.9,50.5],[50.5,52.6,50.3,52.3],[52.3,53.8,52,53.5],[53.5,54.6,53.2,54.3],[54.3,55.6,54,55.2],[55.2,55.9,54.5,55],[55,55.7,54.6,55.4]],sess:NYS,cut:6,lines:[{p:50.1,l:'06:00 Low',c:B}],rl:[{p:51.7,l:'Level CISD',c:A}],hl:6}],
q:'Bias bullish, NY AM (M30). Blok 06:00 range, dan blok 07:30 sweep 06:00 Low (candle 4–5). Level CISD bullish ialah open candle...?',
o:['Candle 3','Candle 4 (candle pertama blok 07:30)','Candle 5','Candle 1'],a:0,
h:['Siri merah tak ikut sempadan blok masa.','Candle HIJAU terakhir sebelum siri merah ialah candle mana?'],
e:['Candle hijau terakhir sebelum harga turun ke low ialah candle 2.','Siri merah terakhir = candle 3, 4 dan 5. Ia bermula dalam blok 06:00, bukan pada candle pertama blok 07:30.','Level CISD = open candle 3 = 51.7.','Candle 6 close 50.5, masih bawah level. Candle 7 close 52.3: CISD confirm.']},
// 11
{tag:['timing','profile'],one:true,p:[{tf:'M90 (satu hari)',d:D11,sess:DS,cut:8,lines:[{p:56,l:'Range High',c:B},{p:54.1,l:'Range Low',c:B}],hl:9}],
q:'Bias bearish. Asia dan London (candle 1–8) kedua-duanya range dalam range yang sama, tanpa sweep. Bila M paling mungkin berlaku?',
o:['NY AM: London masih range (A), dan quarter selepas A ialah M','Sekarang: London dah jadi M, jadi D bermula','NY PM: AMDX ikut sesi tetap, jadi M tetap selepas D','Esok: hari ini tiada M langsung'],a:0,
h:['London ada sweep Asia High atau Asia Low?','Kalau London masih range, fasa A dah tamat belum?'],
e:['London (candle 5–8) kekal antara 54.1 dan 56. Tiada high atau low Asia di-sweep: London bukan M.','Cara mudah: cari A. Quarter terakhir yang masih range ialah London, jadi London = A. Quarter selepas A = M.','Jadi M dijangka dalam NY AM. Bias bearish: manipulation naik atas Range High (56).','Selepas jawab: candle 9–10 sweep ke 57.6, candle 11 close 54 balik dalam range, dan NY PM (D) turun ke 49.4.']},
// 12
{tag:['timing','target'],one:true,p:[{tf:'M90 (satu hari)',d:D12,sess:DS,cut:15,lines:[{p:58,l:'PDH',c:P},{p:49.3,l:'Asia Low',c:B}],hl:11}],
q:'Bias bullish. Pukul 15:00 (candle 15), harga naik semula selepas turun sedikit dalam NY PM. Kau nampak CISD bullish di M5. Patut buy?',
o:['Kualiti rendah: D dah siap dalam NY AM dan dah capai PDH (DOL). NY PM = X','Buy penuh: bias bullish dan ada CISD','Sell: NY PM sentiasa reverse arah','Buy, target PDH sebab ia belum disentuh'],a:0,
h:['Fasa mana yang dah berlaku hari ni? Di mana low hari, dan bila D?','DOL (PDH) dah disentuh belum?'],
e:['Asia range (A), London sweep Asia Low ke 47.6 (M), NY AM naik ke 58.4 (D).','Candle 12 break PDH (58): DOL hari ini dah dicapai.','NY PM = X: continuation atau reversal, dan trading day tamat 18:00. Ruang ke target tinggal sedikit.','Setup terbaik hari ni ialah CISD selepas sweep London. Setup lewat selepas DOL dicapai = RR buruk.']},
// 13
{tag:['timing','bias'],one:true,p:[{tf:'M90 (satu hari)',d:D13,sess:DS,cut:13,lines:[{p:50,l:'Daily Open',c:A},{p:49.1,l:'Asia Low',c:B}]}],
q:'Bias Daily bullish. Sekarang candle 13 (12:00–13:30), dan harga masih buat low baru, jauh di bawah Daily Open. Apa bacaan paling jujur?',
o:['Hati-hati: hari bullish biasanya buat low awal. Low baru dalam NY PM tanpa sweep + CISD = duduk tepi','Buy saiz besar: harga sangat discount','Buy sekarang: low hari selalu masuk lewat','Bias Daily automatik jadi bearish untuk sepanjang minggu'],a:0,
h:['Candle Daily bullish: O → L → H → C. Low biasanya terbentuk dalam sesi apa?','Ada sweep + CISD bullish tak setakat ni?'],
e:['Candle Daily bullish: O → L → H → C. Low biasanya terbentuk awal (London atau awal NY AM), kemudian harga naik untuk close tinggi.','Di sini London, NY AM dan awal NY PM semuanya buat low baru (sampai 44.2 pada candle 13). Tiada sweep + CISD bullish.','Masa yang tinggal tak cukup untuk candle Daily bullish yang sihat. Bias hari ini mungkin salah, atau hari ini hari retracement.','"Murah" bukan sebab untuk buy kalau masa dan struktur tak sokong. Selepas jawab: hari close 43.8 (bearish).']},
// 14
{check:[{panel:1,dir:'bear',sweep:1,paras:52,sahkan:3}],tag:['timing','cisd'],one:true,p:[{tf:'M30 · NY AM',d:[[52,52.8,51.6,52.6],[52.6,53,51.8,52],[52,52.3,51.2,51.5],[51.5,53,51.3,52.8],[52.8,54,52.6,53.8],[53.8,54.6,53.5,54.4],[54.4,55.8,54.2,54.8],[54.8,55.9,54.2,54.4],[54.4,54.6,52.2,52.5],[52.5,52.8,50.6,50.9],[50.9,51.3,49.6,49.9],[49.9,50.4,49.2,49.5]],sess:NYS,cut:3,lines:[{p:55,l:'London High',c:B}],hl:7}],
q:'Bias bearish, NY AM (M30). Candle 3 (07:00) baru buat CISD bearish kecil. London High (55) belum disentuh. Ambil sell?',
o:['Jangan. Ini blok 06:00 (Q1) dan tiada liquidity di-sweep. Tunggu sweep, contohnya London High','Ambil: CISD dah valid, itu dah cukup','Buy: harga dah turun, jadi murah','Ambil saiz penuh: NY AM sesi paling aktif'],a:0,
h:['Liquidity apa yang di-sweep sebelum CISD ni?','Blok 06:00 ialah quarter ke berapa dalam NY AM?'],
e:['Candle 3 close 51.5, di bawah open candle 1 (52): secara teknikal CISD bearish.','Tapi kualiti CISD = sweep sebelumnya + displacement. Di sini tiada liquidity di-sweep, dan London High (55) masih di atas.','Blok 06:00 = Q1 sesi NY AM: biasanya X atau permulaan A, bukan masa M.','Selepas jawab: harga naik sweep London High sampai 55.9 (candle 8), baru turun. Sell pada candle 3 akan kena stop loss.']},
// 15
{tag:['profile'],one:true,p:[{tf:'M90 (satu hari)',d:D15,sess:DS,cut:6,lines:[{p:61.2,l:'Asia High',c:B},{p:59.2,l:'Asia Low',c:B}],hl:5}],
q:'Bias bearish. Asia (candle 1–4) range. Candle 5–6 (London) break Asia High dengan wick, tapi body close balik dalam range. London fasa apa, dan bila D?',
o:['M (manipulation naik). D turun dijangka dalam NY AM','D naik sebenar. Buy breakout','X. Kitaran semalam bersambung','M (manipulation naik). D turun dijangka dalam NY PM'],a:0,
h:['Asia range: jadi profil apa?','Wick break, body close balik ke dalam: apa namanya?'],
e:['Asia range 59.2–61.2 = A, jadi AMDX: A Asia, M London, D NY AM, X NY PM.','Candle 5–6 sweep Asia High (wick ke 62 dan 62.6), tapi body close 60.9 dan 60.7, dalam range: Turtle Soup = M.','D = NY AM. "D dalam NY PM" ialah susunan XAMD, yang hanya berlaku bila Asia trending.','Selepas jawab: London close 58.7, NY AM turun ke 53.4, dan NY PM (X) bergerak sisi.']},
// 16
{tag:['turtle-soup','liquidity'],p:[{tf:'M15 · London',d:[[52,52.5,51,51.3],[51.3,51.6,50.4,50.6],[50.6,51.2,50.2,51],[51,51.3,50.5,50.7],[50.7,50.9,48.8,50.4],[50.4,52.6,50.2,52.4],[52.4,53.5,52,53.2],[53.2,53.4,51.8,52],[52,54.5,51.9,54.2],[54.2,55,53.7,54.8]],lines:[{p:50,l:'Asia Low',c:B}],hl:4}],
q:'Bias bullish. Garisan ialah Asia Low (50). Candle mana Turtle Soup sebenar pada Asia Low?',
o:['Candle 2','Candle 3','Candle 5','Candle 6'],a:2,
h:['Wick mesti BREAK level.','Di mana body candle tu close?'],
e:['Candle 2 dan 3 cuma mendekati paras: low 50.4 dan 50.2, belum break 50. Liquidity di bawah 50 belum diambil.','Candle 5 break ke 48.8 (stop loss bawah Asia Low di-sweep), tapi body close 50.4, balik ATAS paras: Turtle Soup.','Candle 6 ialah displacement (body besar naik) selepas Turtle Soup, bukan Turtle Soup itu sendiri.','Kalau body candle 5 close bawah 50 dan candle seterusnya bertahan di bawah, itu breakout, bukan Turtle Soup.']},
// 17
{check:[{panel:1,dir:'bear',sweep:5,paras:51.8,sahkan:7}],tag:['cisd'],p:[{tf:'M15 · NY AM',d:[[50,51.2,49.8,51],[51,52.3,50.8,52.1],[52.1,52.4,51.6,51.8],[51.8,53.2,51.7,53],[53,54.6,52.8,53.7],[53.7,53.9,52.4,52.6],[52.6,52.9,51.2,51.4],[51.4,51.9,50.4,50.7],[50.7,51,49.6,49.9]],cut:6,lines:[{p:54,l:'PDH',c:P}],rl:[{p:51.8,l:'Level CISD',c:A}],hl:6}],
q:'Bias bearish. Candle 5 sweep PDH dan close balik di bawahnya. Apa level CISD bearish?',
o:['Open candle 1 (50)','Open candle 4 (51.8)','Open candle 5 (53)','Low candle 5 (52.8)'],a:1,
h:['Tengok warna setiap candle dari 1 hingga 5. Ada yang merah?','Wick tak dikira; level CISD ialah OPEN candle.'],
e:['Candle 3 merah (body kecil 52.1 → 51.8). Satu candle warna lain, walaupun kecil, memutuskan siri.','Siri hijau terakhir = candle 4–5. Level CISD = open candle 4 = 51.8.','Candle 6 close 52.6, masih atas level. Candle 7 close 51.4: CISD confirm.','Kalau ambil open candle 1 (50), kau tunggu terlalu lama dan masuk lewat, jauh dari premium.']},
// 18
{check:[{panel:1,dir:'bull',sweep:3,paras:53,sahkan:4},{panel:1,dir:'bull',sweep:7,paras:53.1,sahkan:9}],tag:['cisd','liquidity'],one:true,p:[{tf:'M5',d:[[53,53.3,51.8,52],[52,52.4,51,51.3],[51.3,51.6,50.6,50.9],[50.9,53.4,50.8,53.1],[53.1,53.3,51.5,51.7],[51.7,51.9,50.2,50.4],[50.4,50.6,49,49.3],[49.3,51.5,49.1,51.2],[51.2,54.2,51,53.9],[53.9,55.2,53.6,55],[55,56.4,54.7,56.1]],lines:[{p:50,l:'Asia Low',c:B}],hl:8}],
q:'Bias bullish (M5). Ada dua CISD bullish: candle 4 dan candle 9. Mana yang lebih berkualiti untuk entry?',
o:['Candle 9: ia datang selepas sweep Asia Low (50)','Candle 4: ia datang dulu, jadi entry lebih awal','Sama kualiti: kedua-duanya close melepasi level','Kedua-duanya tak valid sebab ada wick'],a:0,
h:['Sebelum setiap CISD, ada liquidity di-sweep tak?','Kualiti CISD = sweep sebelumnya + displacement.'],
e:['Candle 4 close 53.1, melepasi open candle 1 (53): CISD valid, tapi low candle 3 cuma 50.6. Asia Low (50) belum di-sweep.','CISD tanpa sweep mudah gagal: candle 5–7 jatuh balik dan sweep Asia Low ke 49.','Siri merah baru = candle 5–7, level = open candle 5 (53.1). Candle 9 close 53.9: CISD confirm selepas sweep.','Candle 9 ada kedua-dua sweep dan displacement (body 51.2 → 53.9), jadi ia lebih berkualiti.']},
// 19
{tag:['profile'],one:true,p:[{tf:'M90 (satu hari)',d:D19,sess:DS,lines:[{p:50.5,l:'London High',c:B},{p:48,l:'London Low',c:B}]}],
q:'Hari bearish lengkap. Padankan setiap sesi dengan fasa:',
o:['Asia X, London A, NY AM M, NY PM D','Asia A, London M, NY AM D, NY PM X','Asia X, London M, NY AM D, NY PM A','Asia M, London A, NY AM D, NY PM X'],a:0,
h:['Mula dengan Asia: range atau trending?','Cari A. Quarter selepas A ialah M.'],
e:['Asia (candle 1–4) naik berterusan 44 → 48.8: trending = X.','London (candle 5–8) ulang-alik 48–50.5: range = A.','NY AM sweep London High ke 51.9 (candle 10), kemudian close balik dalam range: M.','NY PM turun dari 48.3 ke 43.2: D. Kesilapan biasa: label Asia sebagai A hanya sebab ia quarter pertama.']},
// 20
{tag:['profile'],one:true,p:[{tf:'M30 · NY AM',d:[[56,56.2,54.6,54.8],[54.8,55,53.4,53.6],[53.6,53.8,52.2,52.4],[52.4,53.5,51.9,53.1],[53.1,53.6,52,52.3],[52.3,53.4,51.8,52.9],[52.9,53.1,50.6,52.1],[52.1,52.4,50.2,52],[52,54,51.8,53.8],[53.8,55.4,53.6,55.2],[55.2,56.6,55,56.4],[56.4,57.5,56.1,57.2]],sess:NYS,lines:[{p:51.8,l:'07:30 Low',c:B}],hl:7}],
q:'Sesi NY AM lengkap (M30), hari bullish. Padankan setiap blok 90 minit dengan fasa:',
o:['06:00 X, 07:30 A, 09:00 M, 10:30 D','06:00 A, 07:30 M, 09:00 D, 10:30 X','06:00 M, 07:30 A, 09:00 D, 10:30 X','06:00 X, 07:30 M, 09:00 D, 10:30 A'],a:0,
h:['Blok 06:00 range atau trending?','Blok mana yang sweep liquidity, kemudian reverse?'],
e:['Blok 06:00 (candle 1–3) turun berterusan 56 → 52.4: trending = X.','Blok 07:30 (candle 4–6) ulang-alik 51.8–53.6: range = A.','Blok 09:00 sweep 07:30 Low sampai 50.2 (candle 8), kemudian candle 9 naik close 53.8: M.','Blok 10:30 naik ke 57.5: D. Corak yang sama (AMDX atau XAMD) berulang pada minggu, hari dan sesi.']}
]});
})();
