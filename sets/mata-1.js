// Set mata-1: latih mata cari siri TERAKHIR (CISD) + masa/profil (True Open, sesi high/low).
// Dibina daripada kesilapan 2026-12-13: cisd-2#1, #6, #20, topdown-1#16, candle-1#11, profile-1#4, #6.
(function () {
var DAYB=[[50,50.6,49.4,50.2],[50.2,50.8,49.6,49.8],[49.8,50.4,49.3,50.1],[50.1,50.5,48.6,48.8],[48.8,50.6,48.7,50.4],[50.4,52.4,50.2,52],[52,53.2,51.6,52.4],[52.4,52.6,51.4,51.6],[51.6,51.8,50,50.2],[50.2,50.4,48.2,48.4],[48.4,48.6,46.6,46.8],[46.8,47.2,45.6,45.8],[45.8,46.4,45.2,46.2],[46.2,46.6,45,45.2],[45.2,45.8,44.6,45.4],[45.4,45.6,44.8,45]];
SETS.push({id:'mata-1',nama:'Tajam mata: siri terakhir & masa',soalan:[

// 1. Dua candle hijau kecil memutuskan siri (bull)
{check:[{panel:1,dir:'bull',sweep:9,paras:57.1,sahkan:11}],tag:['cisd'],
p:[{tf:'M5',d:[[60,61,59.6,60.8],[60.8,61,59.4,59.6],[59.6,59.8,58.4,58.6],[58.6,58.9,58.3,58.75],[58.75,58.9,57.6,57.8],[57.8,58,56.8,57],[57,57.3,56.8,57.1],[57.1,57.2,55.8,56],[56,56.2,54.4,55.2],[55.2,56.6,55,56.4],[56.4,57.6,56.2,57.4],[57.4,58.4,57.2,58.2]],
lines:[{p:55,l:'Asia Low',c:B}],rl:[{p:57.1,l:'Level CISD',c:A}],hl:10}],
q:'Bias bullish (M5). Candle 9 sweep Asia Low. Level CISD bullish = open candle...?',
o:['Candle 8 (57.1)','Candle 5 (58.75)','Candle 2 (60.8)','Candle 9 (56)'],a:0,
h:['Zoom setiap candle dari kanan ke kiri, bermula dari candle 9. Berhenti pada candle hijau PERTAMA yang kau jumpa.','Ada lebih daripada satu candle hijau kecil.'],
e:['Dari candle 9 ke kiri: 9 merah, 8 merah, 7 HIJAU (open 57, close 57.1). Berhenti di situ.','Siri merah terakhir = candle 8–9. Level CISD = open candle 8 = 57.1.','Candle 4 juga hijau kecil (58.6 → 58.75), tapi ia di belakang candle 7. Yang dikira hanya siri TERAKHIR.','Candle 10 close 56.4, belum. Candle 11 close 57.4, CISD confirm.']},

// 2. Wick atas panjang tapi body hijau: TAK putuskan siri (bear)
{check:[{panel:1,dir:'bear',sweep:6,paras:51,sahkan:8}],tag:['cisd'],
p:[{tf:'M5',d:[[52,52.3,50.8,51],[51,52.2,50.8,52],[52,53.4,51.8,53.2],[53.2,54.6,53.1,53.35],[53.35,54.8,53.2,54.6],[54.6,56.2,54.4,55.4],[55.4,55.6,52.4,52.6],[52.6,52.8,50.6,50.8],[50.8,51,49.4,49.6],[49.6,50.2,49.3,49.9]],
lines:[{p:55.8,l:'London High',c:B}],rl:[{p:51,l:'Level CISD',c:A}],hl:7}],
q:'Bias bearish (M5). Candle 6 sweep London High. Candle 4 ada wick atas panjang dan body kecil. Level CISD bearish = open candle...?',
o:['Candle 2 (51)','Candle 5 (53.35)','Candle 4 (53.2)','Candle 6 (54.6)'],a:0,
h:['Warna candle ditentukan oleh BODY (open vs close), bukan wick.','Candle 4: open 53.2, close 53.35. Warna apa?'],
e:['Candle 4 open 53.2, close 53.35: body HIJAU. Wick panjang tak tukar warna, jadi ia TAK memutuskan siri.','Dari candle 6 ke kiri: 6, 5, 4, 3, 2 semua hijau. Candle 1 merah. Siri hijau terakhir = candle 2–6.','Level CISD = open candle 2 = 51.','Candle 7 close 52.6, belum. Candle 8 close 50.8, CISD confirm. Jangan terlebih betulkan: hanya candle WARNA LAIN yang memutuskan siri.']},

// 3. Berapa candle dalam siri? (bull, satu candle)
{check:[{panel:1,dir:'bull',sweep:4,paras:48.5,sahkan:6}],tag:['cisd'],one:true,
p:[{tf:'M1',d:[[50,50.2,49,49.2],[49.2,49.4,48.2,48.4],[48.4,48.6,48.2,48.5],[48.5,48.6,46.8,47.4],[47.4,48.2,47.2,48],[48,48.9,47.9,48.7],[48.7,49.6,48.6,49.4],[49.4,50.4,49.3,50.2]],
lines:[{p:47,l:'PDL',c:P}],rl:[{p:48.5,l:'Level CISD',c:A}],hl:5}],
q:'Bias bullish (M1). Candle 4 sweep PDL. Siri merah TERAKHIR sebelum harga reverse ada berapa candle?',
o:['1 candle (candle 4 sahaja)','2 candle (candle 1–2)','4 candle (candle 1–4)','3 candle (candle 2–4)'],a:0,
h:['Candle 3: open 48.4, close 48.5. Warna apa?'],
e:['Candle 3 hijau (48.4 → 48.5), walaupun body cuma 0.1. Ia memutuskan siri.','Selepas candle 3, hanya candle 4 merah sebelum harga naik. Siri terakhir = 1 candle.','Level CISD = open candle 4 = 48.5.','Candle 5 close 48, belum. Candle 6 close 48.7, CISD confirm.']},

// 4. Candle sweep merah (shooting star) bukan sebahagian siri hijau (bear)
{check:[{panel:1,dir:'bear',sweep:5,paras:47.2,sahkan:9}],tag:['cisd','turtle-soup'],
p:[{tf:'M15',d:[[48,48.4,47,47.2],[47.2,48.6,47,48.4],[48.4,49.8,48.2,49.6],[49.6,50.6,49.4,50.4],[50.4,52.2,50.1,50.2],[50.2,50.4,48.6,48.8],[48.8,49.4,48.6,49.2],[49.2,49.3,47.4,47.6],[47.6,47.8,46.6,46.9],[46.9,47.1,45.8,46]],
lines:[{p:51.5,l:'Asia High',c:B}],rl:[{p:47.2,l:'Level CISD',c:A}],hl:8}],
q:'Bias bearish (M15). Candle 5 sweep Asia High dan close MERAH. Candle mana yang CONFIRM CISD bearish?',
o:['Candle 9','Candle 6','Candle 8','Candle 7'],a:0,
h:['Untuk CISD bearish, kau cari siri HIJAU. Candle 5 hijau atau merah?','Bandingkan close candle 8 dengan level, betul-betul.'],
e:['Candle 5 merah (50.4 → 50.2). Ia candle sweep, tapi BUKAN sebahagian siri hijau.','Siri hijau terakhir = candle 2–4. Level CISD = open candle 2 = 47.2.','Candle 6 close 48.8 dan candle 8 close 47.6: kedua-duanya masih atas 47.2.','Candle 9 close 46.9, bawah 47.2. Baru valid. Kalau guna open candle 5 (50.4), kau akan kata valid pada candle 6, terlalu awal.']},

// 5. Siri bermula semula selepas CISD gagal + candle kecil (bull)
{check:[{panel:1,dir:'bull',sweep:3,paras:55.4,sahkan:4},{panel:1,dir:'bull',sweep:9,paras:52.75,sahkan:11}],tag:['cisd'],
p:[{tf:'M15',d:[[55,55.6,54.6,55.4],[55.4,55.5,54,54.2],[54.2,54.4,52.8,53.3],[53.3,55.8,53.2,55.6],[55.6,55.7,54.2,54.4],[54.4,54.5,52.4,52.6],[52.6,52.9,52.5,52.75],[52.75,52.8,51.2,51.4],[51.4,51.5,49.8,50.4],[50.4,52.2,50.3,52],[52,53.2,51.9,53],[53,54.6,52.9,54.4]],
lines:[{p:53.1,l:'Asia Low',c:B},{p:50,l:'PDL',c:P}],rl:[{p:52.75,l:'CISD baru',c:A}],hl:10}],
q:'Bias bullish. CISD pertama (candle 4) gagal: harga jatuh semula dan sweep PDL (candle 9). Level CISD BARU = open candle...?',
o:['Candle 8 (52.75)','Candle 5 (55.6)','Candle 2 (55.4, level lama)','Candle 6 (54.4)'],a:0,
h:['Selepas sweep baru, cari semula siri merah TERAKHIR sebelum candle 9.','Ada candle hijau kecil di antara candle 5 dan candle 9?'],
e:['CISD lama: siri candle 2–3, level 55.4, confirm candle 4. Tapi harga jatuh semula dan sweep PDL, jadi level lama tak dipakai lagi.','Dari candle 9 ke kiri: 9 merah, 8 merah, 7 HIJAU kecil (52.6 → 52.75). Siri terakhir = candle 8–9.','Level CISD baru = open candle 8 = 52.75. Pilihan candle 5 atau 6 terlepas candle 7.','Candle 10 close 52, belum. Candle 11 close 53, CISD baru confirm.']},

// 6. Candle merah kecil SEARAH tak putuskan siri (bull, anti terlebih betul)
{check:[{panel:1,dir:'bull',sweep:5,paras:55,sahkan:8}],tag:['cisd'],one:true,
p:[{tf:'M5',d:[[54,55.2,53.8,55],[55,55.2,53.8,54],[54,54.3,53.75,53.85],[53.85,54,52.4,52.6],[52.6,52.8,51,51.6],[51.6,54.2,51.5,54],[54,54.3,53,53.2],[53.2,55.4,53.1,55.2],[55.2,56.4,55,56.2]],
cut:6,lines:[{p:51.4,l:'London Low',c:B}],rl:[{p:55,l:'Level CISD',c:A}],hl:7}],
q:'Bias bullish (M5). Candle 5 sweep London Low. Candle 3 merah kecil. Candle 6 baru close 54. CISD bullish dah valid?',
o:['Belum: candle 3 juga MERAH, jadi siri bermula candle 2. Level 55','Ya: candle 3 kecil memutuskan siri, jadi level = open candle 4 (53.85)','Ya: candle 6 close atas open candle 5 (52.6)','Ya: body candle 6 besar, itu dah cukup'],a:0,
h:['Candle kecil memutuskan siri hanya kalau warnanya LAIN.','Candle 3: open 54, close 53.85. Warna apa?'],
e:['Candle 3 merah (54 → 53.85). Ia searah dengan siri, jadi TAK memutuskan apa-apa.','Siri merah terakhir = candle 2–5. Level CISD = open candle 2 = 55.','Candle 6 close 54, bawah 55. Belum valid, walaupun body besar.','Candle 8 close 55.2, CISD confirm. Kalau kau anggap candle 3 memutuskan siri, kau masuk dua candle terlalu awal.']},

// 7. Cari silap trader (bear)
{check:[{panel:1,dir:'bear',sweep:8,paras:51.45,sahkan:10}],tag:['cisd'],one:true,
p:[{tf:'M15',d:[[50,50.4,49.4,49.6],[49.6,49.8,49,49.2],[49.2,50.4,49,50.2],[50.2,51.2,50,51],[51,51.8,50.8,51.6],[51.6,51.8,51.3,51.45],[51.45,52.6,51.3,52.4],[52.4,53.8,52.2,53],[53,53.2,51.6,51.8],[51.8,52,51,51.2],[51.2,51.4,49.8,50]],
sess:[[0,2,'Asia'],[2,11,'London']],lines:[{p:53.4,l:'PDH',c:P}],rl:[{p:51.45,l:'Level CISD',c:A}],hl:9}],
q:'Bias bearish (M15). Candle 8 sweep PDH. Seorang trader kata: "Level CISD = open candle 3 (49.2), sebab candle 3 permulaan siri hijau dalam London." Apa silapnya?',
o:['Candle 6 merah kecil memutuskan siri. Siri hijau terakhir = candle 7–8, level 51.45','Tiada silap. Level memang 49.2','Level sepatutnya open candle 8 (52.4), iaitu candle sweep','Level sepatutnya low candle 8 (52.2)'],a:0,
h:['Semak warna setiap candle antara candle 3 dan candle 8.'],
e:['Candle 6: open 51.6, close 51.45. Body MERAH, walaupun cuma 0.15.','Jadi siri hijau terakhir = candle 7–8. Level CISD = open candle 7 = 51.45.','Candle 9 close 51.8, belum. Candle 10 close 51.2, CISD confirm.','Dengan level 49.2, trader tu masih belum dapat confirmation walaupun candle 11 close 50, jadi dia terlepas entry. Level diambil dari OPEN candle pertama siri, bukan candle sweep atau low.']},

// 8. Wick atas panjang pada candle merah: tetap merah (bull, anti terlebih betul)
{check:[{panel:1,dir:'bull',sweep:5,paras:60.6,sahkan:7}],tag:['cisd'],one:true,
p:[{tf:'M5',d:[[60,60.8,59.8,60.6],[60.6,60.7,59.4,59.6],[59.6,61,59.3,59.45],[59.45,59.5,58,58.2],[58.2,58.4,56.6,57.2],[57.2,59.2,57,59],[59,60.9,58.8,60.7],[60.7,61.6,60.5,61.4]],
lines:[{p:57,l:'Asia Low',c:B}],rl:[{p:60.6,l:'Level CISD',c:A}],hl:6}],
q:'Bias bullish (M5). Candle 5 sweep Asia Low. Candle 3 ada wick ATAS panjang (naik ke 61). Siri merah terakhir ialah candle...?',
o:['Candle 2–5 (level 60.6)','Candle 4–5 (level 59.45)','Candle 5 sahaja (level 58.2)','Candle 3–5 (level 59.6)'],a:0,
h:['Wick panjang nampak macam "tolakan naik". Tapi body candle 3 warna apa?'],
e:['Candle 3: open 59.6, close 59.45. Body MERAH. Wick ke 61 tak tukar warnanya.','Siri merah terakhir = candle 2–5 (candle 1 hijau). Level = open candle 2 = 60.6.','Candle 6 close 59, belum. Candle 7 close 60.7, CISD confirm.','Pilihan "candle 4–5" ialah terlebih betul: hanya body warna lain yang memutuskan siri.']},

// 9. Dua candle merah kecil memutuskan siri hijau (bear, M1)
{check:[{panel:1,dir:'bear',sweep:8,paras:46.85,sahkan:11}],tag:['cisd'],
p:[{tf:'M1',d:[[45,45.2,44.2,44.4],[44.4,45.6,44.2,45.4],[45.4,45.5,45.1,45.25],[45.25,46.4,45.1,46.2],[46.2,47.2,46,47],[47,47.2,46.8,46.85],[46.85,48,46.7,47.8],[47.8,49,47.6,48.4],[48.4,48.6,47.2,47.4],[47.4,47.9,47.2,47.7],[47.7,47.8,46.4,46.6],[46.6,46.8,45.4,45.6],[45.6,45.8,44.6,44.8]],
lines:[{p:48.6,l:'Equal highs',c:G}],rl:[{p:46.85,l:'Level CISD',c:A}],hl:10}],
q:'Bias bearish (M1). Candle 8 sweep equal highs. Candle mana yang CONFIRM CISD bearish?',
o:['Candle 11','Candle 9','Candle 12','Candle 13'],a:0,
h:['Dari candle 8 ke kiri, cari candle MERAH pertama. Ada dua candle merah kecil dalam pergerakan naik.'],
e:['Dari candle 8 ke kiri: 8 hijau, 7 hijau, 6 MERAH (47 → 46.85). Siri hijau terakhir = candle 7–8.','Level CISD = open candle 7 = 46.85.','Candle 9 close 47.4 dan candle 10 hijau: belum. Candle 11 close 46.6, bawah 46.85: valid.','Kalau terlepas candle 6 dan guna open candle 4 (45.25), kau hanya confirm pada candle 13 (close 44.8).']},

// 10. H1 > M5: candle hijau kecil di M5 (bull)
{check:[{panel:2,dir:'bull',sweep:5,paras:56.95,sahkan:7}],tag:['cisd','topdown'],
p:[{tf:'H1',d:[[62,62.4,60.6,60.8],[60.8,61,59,59.2],[59.2,59.6,57.6,57.8],[57.8,58.2,55.6,57.6],[57.6,60.2,57.4,60],[60,61.6,59.8,61.4]],lines:[{p:56,l:'PDL',c:P}],hl:3},
{tf:'M5 (zoom candle 4–5 H1)',d:[[57.8,58,57.2,57.4],[57.4,57.5,56.6,56.8],[56.8,57,56.7,56.95],[56.95,57,56.2,56.4],[56.4,56.5,55.6,56.2],[56.2,56.8,56.1,56.7],[56.7,57.6,56.6,57.4],[57.4,58.4,57.3,58.2],[58.2,59.4,58,59.2],[59.2,60.2,59,60]],
lines:[{p:56,l:'PDL',c:P}],rl:[{p:56.95,l:'Level CISD',c:A}],hl:6}],
q:'Bias bullish. H1 candle 4 sweep PDL. Di M5 (zoom candle 4–5 H1), level CISD bullish = open candle M5...?',
o:['Candle 4 (56.95)','Candle 1 (57.8)','Candle 5 (56.4)','Candle 2 (57.4)'],a:0,
h:['H1 beri lokasi. Di M5, semak warna candle 3 betul-betul.'],
e:['H1: candle 4 sweep PDL (wick 55.6) dan close 57.6. Lokasi dah ada; turun ke M5 untuk confirmation.','M5: candle 3 open 56.8, close 56.95: hijau kecil. Ia memutuskan siri.','Siri merah terakhir = candle 4–5. Level CISD = open candle 4 = 56.95.','Candle 6 close 56.7, belum. Candle 7 close 57.4, CISD confirm.']},

// 11. Siri satu candle = candle sweep (bear)
{check:[{panel:1,dir:'bear',sweep:4,paras:51.5,sahkan:5}],tag:['cisd'],one:true,
p:[{tf:'M5',d:[[50,51,49.8,50.8],[50.8,51.8,50.6,51.6],[51.6,51.7,51.4,51.5],[51.5,53.2,51.4,52.4],[52.4,52.5,51.2,51.4],[51.4,51.6,50,50.2],[50.2,50.6,50,50.4],[50.4,50.5,49,49.2]],
cut:5,lines:[{p:52.8,l:'Asia High',c:B}],rl:[{p:51.5,l:'Level CISD',c:A}],hl:4}],
q:'Bias bearish (M5). Candle 4 sweep Asia High. Candle 5 baru close 51.4. CISD bearish dah valid?',
o:['Ya: siri hijau terakhir = candle 4 sahaja, level 51.5','Belum: level = open candle 2 (50.8)','Belum: candle 3 terlalu kecil untuk dikira, jadi level = open candle 1 (50)','Belum: perlu tunggu candle 6 close bawah low candle 4'],a:0,
h:['Candle 3: open 51.6, close 51.5. Warna apa?','Kalau siri cuma satu candle, level = open candle tu.'],
e:['Candle 3 merah (51.6 → 51.5), body 0.1, tapi tetap memutuskan siri hijau.','Siri hijau terakhir = candle 4 sahaja (candle sweep). Level = open candle 4 = 51.5.','Candle 5 close 51.4, bawah 51.5: CISD bearish valid.','Displacement candle 5 kecil (close cuma 0.1 bawah level), jadi kualiti sederhana. Tapi dari segi definisi, ia valid.']},

// 12. Berapa candle + level (bear, M15)
{check:[{panel:1,dir:'bear',sweep:7,paras:41.05,sahkan:9}],tag:['cisd'],one:true,
p:[{tf:'M15',d:[[40,40.4,39.2,39.4],[39.4,40.6,39.2,40.4],[40.4,41.4,40.2,41.2],[41.2,41.4,40.9,41.05],[41.05,42,40.9,41.8],[41.8,42.8,41.6,42.6],[42.6,44,42.4,43.2],[43.2,43.4,41.4,41.6],[41.6,41.8,40.6,40.8],[40.8,41,39.8,40]],
lines:[{p:43.6,l:'London High',c:B}],rl:[{p:41.05,l:'Level CISD',c:A}],hl:8}],
q:'Bias bearish (M15). Candle 7 sweep London High. Siri hijau terakhir ada berapa candle, dan apa level CISD?',
o:['3 candle (5–7), level 41.05','6 candle (2–7), level 39.4','2 candle (6–7), level 41.8','4 candle (4–7), level 41.2'],a:0,
h:['Candle 4: open 41.2, close 41.05.'],
e:['Candle 4 merah kecil (41.2 → 41.05). Ia memutuskan siri hijau.','Siri hijau terakhir = candle 5, 6 dan 7 (3 candle). Level = open candle 5 = 41.05.','Candle 8 close 41.6, belum. Candle 9 close 40.8, CISD confirm.','Pilihan "4–7" masukkan candle 4 yang merah. Candle warna lain tak boleh jadi sebahagian siri.']},

// 13. Candle paling besar / candle pertama sesi bukan level (bull)
{check:[{panel:1,dir:'bull',sweep:6,paras:70.4,sahkan:9}],tag:['cisd'],
p:[{tf:'M5',d:[[70,70.6,69.8,70.4],[70.4,70.5,69.6,69.8],[69.8,70,69.2,69.4],[69.4,69.5,67.2,67.4],[67.4,67.6,66.6,66.8],[66.8,67,65.6,66.4],[66.4,68.6,66.2,68.4],[68.4,70.2,68.2,70],[70,71,69.8,70.8],[70.8,71.8,70.6,71.6]],
sess:[[0,2,'Asia'],[2,10,'London']],lines:[{p:66,l:'PDL',c:P}],rl:[{p:70.4,l:'Level CISD',c:A}],hl:8}],
q:'Bias bullish (M5). Candle 6 sweep PDL. Level CISD bullish = open candle...?',
o:['Candle 2 (70.4)','Candle 3 (69.8), candle pertama London','Candle 4 (69.4), candle merah paling besar','Candle 6 (66.8), candle sweep'],a:0,
h:['Siri tak peduli sempadan sesi atau saiz candle. Cari candle hijau terakhir sebelum siri merah.'],
e:['Candle 1 hijau. Candle 2 hingga 6 semua merah: siri merah terakhir = candle 2–6.','Level CISD = open candle 2 = 70.4, walaupun candle 2 masih dalam Asia.','Candle 8 close 70, belum. Candle 9 close 70.8, CISD confirm.','Candle paling besar (4) atau candle pertama London (3) nampak penting, tapi level ialah open candle PERTAMA siri.']},

// 14. True Open hari (bear day)
{tag:['profile','premium-discount'],
p:[{tf:'M90 (satu hari)',d:DAYB,sess:DS,lines:[{p:51.6,l:'A',c:G},{p:48.8,l:'B',c:G},{p:50,l:'C',c:G},{p:45.8,l:'D',c:G}],hl:4}],
q:'Satu trading day (masa New York). Garisan A–D ialah open beberapa candle. Garisan mana True Open HARI ini?',
o:['B: open candle 5','A: open candle 9','C: open candle 1','D: open candle 13'],a:0,
h:['Trading day bermula 18:00. Quarter kedua hari bermula jam berapa?','Candle mana yang pertama dalam sesi London?'],
e:['Hari: Asia 18:00 (candle 1–4), London 00:00 (5–8), NY AM 06:00 (9–12), NY PM 12:00 (13–16).','True Open hari = open quarter KEDUA = 00:00 = open candle 5 = 48.8 (garisan B).','C (candle 1, 18:00) ialah open trading day. A (candle 9, 06:00) ialah open NY AM. D (candle 13) ialah open NY PM.','Perhati: London naik ke 53.2 (candle 7), jauh di atas True Open (premium), sebelum hari jatuh. Untuk hari bearish, sell dicari di atas True Open.']},

// 15. Susunan OHLC hari bearish: low dalam sesi mana? (bear)
{tag:['profile','timing'],one:true,
p:[{tf:'M90 (satu hari)',d:DAYB,sess:DS}],
q:'Hari yang sama, lengkap. Bagaimana candle Daily hari ini terbentuk?',
o:['Bearish, O → H → L → C: high dalam London, low dalam NY PM','Bearish, O → H → L → C: high dalam London, low dalam NY AM','Bearish, O → H → L → C: high dalam Asia, low dalam NY PM','Bullish, O → L → H → C: low dalam NY PM, high dalam London'],a:0,
h:['Cari angka paling tinggi dan paling rendah, bukan candle yang paling besar.','Bandingkan low candle 12 dengan low candle 15.'],
e:['Open 50 (candle 1), close 45 (candle 16): Daily bearish, jadi O → H → L → C.','High hari = 53.2 (candle 7, London). High Asia cuma 50.8.','Penurunan paling besar berlaku dalam NY AM (candle 9–12, low 45.6), tapi low hari = 44.6 pada candle 15, dalam NY PM.','Jangan pilih ikut candle paling besar. Semak nombor high dan low sebenar.']},

// 16. True Open NY AM + premium/discount (bull)
{tag:['premium-discount','profile'],one:true,
p:[{tf:'M30 · NY AM',d:[[50,50.4,49,49.2],[49.2,49.6,48.4,48.8],[48.8,49.4,48.6,49.2],[49.2,49.4,47.6,47.8],[47.8,48.2,46.8,47],[47,48,46.6,47.6],[47.6,47.8,46.2,46.6],[46.6,48.2,46,48],[48,49.6,47.8,49.4],[49.4,51,49.2,50.8],[50.8,52,50.6,51.8],[51.8,52.6,51.4,52.4]],
sess:[[0,3,'06:00'],[3,6,'07:30'],[6,9,'09:00'],[9,12,'10:30']],cut:8,
lines:[{p:50,l:'A',c:G},{p:49.2,l:'B',c:G},{p:47.6,l:'C',c:G}]}],
q:'Bias bullish, NY AM (M30). A, B dan C ialah open candle 1, 4 dan 7. Candle 8 baru close 48. Mana True Open NY AM, dan harga sekarang di zon mana?',
o:['B: harga di bawahnya, jadi discount. Zon cari buy','C: harga di atasnya, jadi premium. Jangan buy','A: ia True Open. Harga di bawahnya, jadi discount','B: harga di atasnya, jadi premium'],a:0,
h:['True Open sesi = open blok 90 minit yang KEDUA.','Blok kedua NY AM bermula jam berapa?'],
e:['NY AM: blok 06:00 (candle 1–3), 07:30 (4–6), 09:00 (7–9), 10:30 (10–12).','True Open NY AM = open blok kedua = 07:30 = open candle 4 = 49.2 (B).','Candle 8 close 48, di bawah 49.2: discount. Bias bullish, jadi ini zon untuk cari buy (selepas sweep dan CISD).','A ialah open 06:00 (Q1), C ialah open 09:00. Selepas jawab: harga naik ke 52.6 dalam blok 10:30.']},

// 17. Low hari dalam NY AM (XAMD, bull)
{tag:['profile','timing'],one:true,
p:[{tf:'M90 (satu hari)',d:[[56,56.2,54.8,55],[55,55.2,53.8,54],[54,54.2,52.8,53],[53,53.2,51.8,52],[52,53,51.4,52.6],[52.6,53.1,51.6,51.8],[51.8,52.9,51.2,52.5],[52.5,53,51.5,51.9],[51.9,52.2,50.2,50.6],[50.6,51.8,49.4,51.6],[51.6,53.4,51.4,53.2],[53.2,54.4,53,54.2],[54.2,56,54,55.8],[55.8,57.4,55.6,57.2],[57.2,58.2,56.8,57.6],[57.6,58,57,57.8]],
sess:DS,lines:[{p:51.2,l:'London Low',c:B}],hl:9}],
q:'Hari bullish lengkap. Asia turun trending, London range. Low hari terbentuk dalam sesi mana, dan apa profil hari ni?',
o:['NY AM: profil XAMD (M dalam NY AM)','London: profil AMDX (M dalam London)','Asia: low di candle 4','NY AM: profil AMDX (M dalam NY AM)'],a:0,
h:['Asia trending atau range?','Cari nombor low paling rendah dalam chart.'],
e:['Asia (candle 1–4) turun berterusan 56 → 52: trending = X. London (5–8) ulang-alik 51.2–53.1: range = A. Ini XAMD.','Dalam XAMD, quarter selepas A = M = NY AM.','Candle 10 (NY AM) sweep London Low ke 49.4, kemudian close 51.6, balik dalam range. Itu low hari.','NY PM (D) naik ke 58.2. Bukan semua hari bullish buat low dalam London: ikut profil.']},

// 18. Rupa candle Daily dari chart intraday (bear)
{tag:['bias','profile'],one:true,
p:[{tf:'M90 (satu hari)',d:[[50,50.6,49.6,50.4],[50.4,51,50,50.2],[50.2,50.8,49.8,50.1],[50.1,50.5,49.4,49.6],[49.6,49.8,48.2,48.4],[48.4,48.8,47.4,47.6],[47.6,48,46.8,47],[47,47.4,46.2,46.4],[46.4,46.6,45,45.2],[45.2,45.4,44,44.4],[44.4,46.2,44.2,46],[46,47.4,45.8,47.2],[47.2,48.4,47,48.2],[48.2,48.8,47.8,48.4],[48.4,48.9,48,48.2],[48.2,48.8,47.9,48.5]],sess:DS}],
q:'Hari ini lengkap dalam M90. Kalau kau tukar ke chart Daily, rupa candle hari ini macam mana?',
o:['Bearish (close bawah open), wick bawah panjang, wick atas pendek','Bullish dengan wick bawah panjang (hammer)','Bearish, body besar hampir tanpa wick','Bearish dengan wick atas panjang'],a:0,
h:['Ambil 4 nombor: open candle 1, high tertinggi, low terendah, close candle 16.'],
e:['Open 50 (candle 1), high 51 (candle 2), low 44 (candle 10), close 48.5 (candle 16).','Close 48.5 < open 50: bearish. Body = 1.5.','Wick atas = 51 − 50 = 1 (pendek). Wick bawah = 48.5 − 44 = 4.5 (panjang).','Ramai nampak penurunan besar dan anggap body besar. Tapi harga naik semula dalam NY AM dan NY PM, jadi body kecil dan wick bawah panjang.']},

// 19. Low minggu: Rabu (bull)
{tag:['profile'],one:true,
p:[{tf:'Daily',d:[[60,60.4,56.2,56.6],[56.6,57.6,55.8,57],[57,57.4,54.2,56.8],[56.8,61,56.6,60.6],[60.6,62.2,60.2,61.8]],sess:DY,lines:[{p:55.8,l:'Low Selasa',c:B}],hl:2}],
q:'Minggu bullish lengkap. Hari mana buat LOW minggu, dan kenapa?',
o:['Rabu: Isnin trending (X), Selasa range (A), jadi Rabu = M','Isnin: candle pertama minggu selalu buat low','Selasa: range A ialah low minggu','Khamis: hari D bermula dari low'],a:0,
h:['Bandingkan low setiap hari: Isnin 56.2, Selasa 55.8, Rabu ...?','Isnin trending atau range?'],
e:['Isnin turun kuat 60 → 56.6: trending = X. Selasa kecil 55.8–57.6: range = A. Ini XAMD minggu.','Quarter selepas A = M = Rabu.','Rabu sweep low Selasa ke 54.2 (low minggu), tapi body close 56.8, balik dalam range.','Khamis dan Jumaat (D) naik ke 62.2. Low Isnin (56.2) bukan low minggu.']},

// 20. High sesi NY AM dalam blok 07:30 (bear)
{tag:['timing','profile'],one:true,
p:[{tf:'M30 · NY AM',d:[[50,50.8,49.6,50.4],[50.4,50.9,49.8,50],[50,50.7,49.7,50.3],[50.3,51.6,50.1,50.6],[50.6,51.9,50.4,50.5],[50.5,50.7,49.4,49.6],[49.6,49.8,48.2,48.4],[48.4,48.6,47,47.2],[47.2,47.5,46.2,46.4],[46.4,47,46,46.8],[46.8,47.2,46.3,46.5],[46.5,47,46.1,46.7]],
sess:[[0,3,'06:00'],[3,6,'07:30'],[6,9,'09:00'],[9,12,'10:30']],lines:[{p:50.9,l:'06:00 High',c:B}],hl:4}],
q:'Sesi NY AM bearish (M30). Blok mana buat HIGH sesi, dan apa fasanya?',
o:['07:30: M, sweep high blok 06:00','06:00: A, sebab ia blok pertama','09:00: D, sebab penurunan bermula dari situ','10:30: X'],a:0,
h:['Cari high tertinggi dalam chart. Candle tu dalam blok mana?','Blok 06:00 trending atau range?'],
e:['Blok 06:00 (candle 1–3) ulang-alik 49.6–50.9: range = A. Ini AMDX untuk sesi.','Blok 07:30: candle 4 dan 5 break 06:00 High dengan wick (51.6, 51.9), tapi body close 50.6 dan 50.5, balik dalam range: M.','High sesi = 51.9 (candle 5, blok 07:30).','Blok 09:00 (D) jatuh ke 46.2, dan blok 10:30 (X) bergerak sisi.']}

]});
})();
