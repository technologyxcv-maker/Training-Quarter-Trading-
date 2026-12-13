// Set cisd-2: fokus CISD (kelemahan utama dalam progress.md) + ulangkaji SL, target, Turtle Soup, liquidity.
(function () {
SETS.push({id:'cisd-2',nama:'CISD tepat: level, confirmation & kualiti',soalan:[

// 1. Paras: candle hijau kecil memutuskan siri (bull)
{check:[{panel:1,dir:'bull',sweep:6,paras:56.4,sahkan:8}],tag:['cisd'],
p:[{tf:'M5 · London',d:[[58.5,60.8,58,60],[60,60.5,57.5,58],[58,58.5,55.5,56],[56,56.8,55.6,56.4],[56.4,56.6,53.5,54],[54,54.3,51,51.5],[51.5,55,51.2,54.6],[54.6,57.5,54.2,57.2],[57.2,59,56.8,58.6]],
lines:[{p:52,l:'Asia Low',c:B}],rl:[{p:56.4,l:'Level CISD',c:A}],hl:4}],
q:'Bias bullish. Candle 6 sweep Asia Low. Level CISD bullish yang betul ialah...?',
o:['Open candle 2 (60)','Open candle 5 (56.4)','Open candle 6 (54)','High candle 4 (56.8)'],a:1,
h:['Siri merah TERAKHIR bermula di mana? Satu candle hijau, walaupun kecil, memutuskan siri.','Lihat warna candle 4 betul-betul.'],
e:['Candle 2 dan 3 merah, tapi candle 4 hijau (open 56, close 56.4). Candle kecil ni memutuskan siri.','Siri merah terakhir = candle 5–6. Level CISD = open candle 5 = 56.4.','Candle 7 close 54.6, masih bawah level. Belum valid.','Candle 8 close 57.2, melepasi 56.4, jadi CISD confirm. Kalau guna open candle 2 (60), confirmation datang terlalu lewat.']},

// 2. Confirmation: wick break, body tidak (bear)
{check:[{panel:1,dir:'bear',sweep:4,paras:48,sahkan:7}],tag:['cisd'],
p:[{tf:'M5 · NY AM',d:[[50,50.5,47.5,48],[48,50,47.8,49.6],[49.6,52,49.2,51.6],[51.6,54.6,51.4,52.4],[52.4,52.6,47.6,48.6],[48.6,50.2,48.2,49.8],[49.8,50,46.5,47],[47,47.4,44.5,45]],
lines:[{p:53.8,l:'London High',c:B}],rl:[{p:48,l:'Level CISD',c:A}],hl:6}],
q:'Bias bearish. Candle 4 sweep London High dan close balik di bawahnya. Candle mana yang CONFIRM CISD bearish?',
o:['Candle 5','Candle 6','Candle 7','Candle 8'],a:2,
h:['Confirmation dikira guna BODY (close) atau wick?','Bandingkan close candle 5 dengan open candle 2.'],
e:['Candle 1 merah, kemudian candle 2–4 hijau. Siri hijau terakhir bermula di candle 2, jadi level CISD = open candle 2 = 48.','Candle 5 jatuh dengan wick sampai 47.6 (bawah level), tapi body close 48.6, masih di atas. Wick tak kira.','Candle 6 hijau, close 49.8.','Candle 7 close 47, bawah 48. Inilah confirmation CISD bearish.']},

// 3. CISD tanpa sweep (bull) – kualiti
{check:[{panel:1,dir:'bull',sweep:4,paras:56,sahkan:5},{panel:1,dir:'bull',sweep:8,paras:57.5,sahkan:10}],tag:['cisd','liquidity'],one:true,
p:[{tf:'M15 · London',d:[[54,56.2,53.8,56],[56,56.3,54,54.4],[54.4,54.6,52.6,53],[53,53.3,51.4,51.8],[51.8,57.8,51.6,57.5],[57.5,57.7,54,54.2],[54.2,54.4,51,51.3],[51.3,51.5,49,49.5],[49.5,54,49.3,53.8],[53.8,58.5,53.5,58.2]],
cut:5,lines:[{p:50,l:'Asia Low',c:B}],rl:[{p:57.5,l:'CISD selepas sweep',c:A}],hl:9}],
q:'Bias bullish. Candle 5 close di atas open candle 2 (CISD bullish). Asia Low di bawah belum disentuh. Bacaan terbaik?',
o:['CISD lemah: tiada sweep. Asia Low masih jadi magnet, jadi tunggu sweep dan CISD baru','CISD valid, buy penuh sekarang','Sell, sebab harga masih di atas Asia Low','Bias dah bertukar bearish'],a:0,
h:['Apa dua unsur CISD yang berkualiti?','Liquidity mana yang paling dekat di bawah? Dah diambil belum?'],
e:['Siri merah candle 2–4, level = open candle 2 = 56. Candle 5 close 57.5, jadi CISD valid dari segi teknikal.','Tapi tiada sweep: low candle 4 (51.4) tak sentuh Asia Low (50). Kualiti CISD = sweep + displacement; ini hanya separuh.','Liquidity bawah Asia Low masih belum diambil, jadi ia magnet. Tengok: candle 8 sweep Asia Low (low 49).','Siri merah baru = candle 6–8, level = open candle 6 = 57.5. Candle 10 close 58.2: CISD berkualiti selepas sweep. Itu setup sebenar.']},

// 4. Level siri terakhir vs permulaan pergerakan (bear)
{check:[{panel:1,dir:'bear',sweep:6,paras:57.7,sahkan:7}],tag:['cisd'],one:true,
p:[{tf:'M5',d:[[55,55.3,53.6,54],[54,56.2,53.8,56],[56,58.2,55.8,58],[58,58.3,57.5,57.7],[57.7,60,57.5,59.6],[59.6,62.5,59.4,60.2],[60.2,60.4,57,57.2],[57.2,57.5,55,55.4],[55.4,55.6,53,53.3]],
cut:7,lines:[{p:61,l:'Asia High',c:B}],rl:[{p:57.7,l:'Level CISD',c:A}],hl:6}],
q:'Bias bearish. Candle 6 sweep Asia High dan close balik di bawah. Candle 7 baru close di 57.2. CISD bearish dah valid?',
o:['Ya: close bawah open candle 5 (57.7), permulaan siri hijau terakhir','Belum: perlu close bawah open candle 2 (54), permulaan pergerakan naik','Belum: level ialah open candle 3 (56)','Ya: sebab wick atas candle 6 panjang'],a:0,
h:['Ada candle merah dalam pergerakan naik?','Siri hijau TERAKHIR sebelum high bermula di candle mana?'],
e:['Candle 4 merah kecil (open 58, close 57.7). Ia memutuskan siri hijau.','Siri hijau terakhir = candle 5–6. Level CISD = open candle 5 = 57.7.','Candle 7 close 57.2, bawah 57.7. CISD bearish valid.','Kalau guna open candle 2 (54), confirmation hanya datang pada candle 9 (close 53.3), selepas sebahagian besar pergerakan dah berlaku. Wick panjang sahaja pula bukan confirmation.']},

// 5. Top-down H1 > M5 (bear)
{check:[{panel:2,dir:'bear',sweep:5,paras:68.8,sahkan:8}],tag:['cisd','topdown'],
p:[{tf:'H1',d:[[60,61.5,59.5,61],[61,62.5,60.5,62],[62,63,61,61.5],[61.5,64,61.2,63.6],[63.6,66,63.4,65.5],[65.5,67.5,65,67],[67,69,66.5,68.5],[68.5,71.8,67.8,69],[69,69.4,64.5,65]],
lines:[{p:70.5,l:'PDH',c:P}],hl:7},
{tf:'M5 (zoom candle 8–9 H1)',d:[[68.5,69.2,68.2,69],[69,69.6,68.6,68.8],[68.8,70,68.6,69.8],[69.8,71,69.6,70.8],[70.8,71.8,70.6,71.2],[71.2,71.4,69.9,70.1],[70.1,70.4,69,69.2],[69.2,69.5,68,68.3],[68.3,68.6,66.5,66.8],[66.8,67,65,65.3]],
lines:[{p:70.5,l:'PDH',c:P}],rl:[{p:68.8,l:'Level CISD',c:A}],hl:7}],
q:'Bias bearish. H1: candle 8 sweep PDH dan close balik di bawah. M5 (zoom ke candle 8–9 H1): candle M5 mana yang CONFIRM CISD bearish?',
o:['Candle 6','Candle 7','Candle 8','Candle 9'],a:2,
h:['Mula dari H1: lokasi apa yang dah berlaku?','Di M5, cari candle merah terakhir sebelum siri hijau yang sweep PDH.'],
e:['H1 beri lokasi: sweep PDH (wick 71.8, close 69). M5 beri confirmation.','M5: candle 2 merah memutuskan siri. Siri hijau terakhir = candle 3–5, jadi level CISD = open candle 3 = 68.8.','Candle 7 close 69.2: bawah open candle 4 (69.8) tapi masih di atas 68.8. Belum valid.','Candle 8 close 68.3, bawah 68.8. CISD bearish confirm.']},

// 6. Siri satu candle (bull, M1)
{check:[{panel:1,dir:'bull',sweep:4,paras:48.6,sahkan:6}],tag:['cisd'],
p:[{tf:'M1',d:[[50,50.3,48.6,48.8],[48.8,49,47.2,47.5],[47.5,48.8,47.3,48.6],[48.6,48.9,45.6,46.8],[46.8,48.2,46.5,48],[48,49.4,47.8,49.2],[49.2,50.5,49,50.2],[50.2,51,49.8,50.8]],
lines:[{p:46.2,l:'Asia Low',c:B}],rl:[{p:48.6,l:'Level CISD',c:A}],hl:5}],
q:'Bias bullish (M1). Candle 4 sweep Asia Low. Level CISD bullish ialah...?',
o:['Open candle 4 (48.6)','Open candle 1 (50)','Open candle 2 (48.8)','Close candle 4 (46.8)'],a:0,
h:['Siri boleh terdiri daripada SATU candle sahaja.','Apa warna candle 3?'],
e:['Candle 3 hijau, jadi siri merah candle 1–2 dah terputus.','Siri merah terakhir hanya SATU candle: candle 4 (candle sweep). Level = open candle 4 = 48.6.','Candle 5 close 48, belum. Candle 6 close 49.2, CISD confirm.','Kalau guna open candle 1 (50), kau hanya confirm pada candle 7 (close 50.2), lebih lewat dan RR lebih buruk.']},

// 7. Close TEPAT pada level (bear)
{check:[{panel:1,dir:'bear',sweep:4,paras:59,sahkan:7}],tag:['cisd'],one:true,
p:[{tf:'M5',d:[[60,60.4,58.6,59],[59,60.8,58.8,60.5],[60.5,62.2,60.3,61.8],[61.8,63.4,61.5,62],[62,62.2,58.6,59],[59,60,58.8,59.6],[59.6,59.8,57,57.4],[57.4,57.6,55.5,55.8]],
lines:[{p:63,l:'London High',c:B}],rl:[{p:59,l:'Level CISD',c:A}],hl:6}],
q:'Bias bearish. Candle 4 sweep London High. Candle 5 close TEPAT pada level CISD (59). Bila CISD bearish confirm?',
o:['Candle 5: close sama dengan level dah cukup','Candle 7: body close MELEPASI level','Candle 6: candle hijau selepas tolakan','Candle 5: sebab wick break bawah level'],a:1,
h:['Confirmation perlu body close MELEPASI level. Adakah "sama dengan" dikira melepasi?'],
e:['Siri hijau terakhir = candle 2–4. Level CISD = open candle 2 = 59.','Candle 5 close 59, sama dengan level, bukan melepasi. Wick ke 58.6 tak dikira.','Candle 6 hijau naik ke 59.6 (harga uji semula).','Candle 7 close 57.4, bawah 59. Barulah CISD valid.']},

// 8. Dua CISD: premium vs discount (bull)
{check:[{panel:1,dir:'bull',sweep:2,paras:55,sahkan:3},{panel:1,dir:'bull',sweep:9,paras:53.2,sahkan:11}],tag:['cisd','premium-discount','timing'],one:true,
p:[{tf:'M15 · NY AM',d:[[55,55.4,53.6,54],[54,54.2,52.6,53],[53,55.8,52.8,55.5],[55.5,56,54.6,54.8],[54.8,55,52.4,52.8],[52.8,53.4,52.5,53.2],[53.2,53.3,50,50.4],[50.4,50.6,48.4,48.8],[48.8,49,46.4,47.4],[47.4,51,47.2,50.8],[50.8,54,50.5,53.8],[53.8,56.5,53.1,56.2],[56.2,58.5,56,58.2],[58.2,59.5,57.8,59.2]],
sess:[[0,6,'06:00'],[6,12,'07:30'],[12,14,'09:00']],
lines:[{p:54.3,l:'Daily Open',c:A},{p:47,l:'London Low',c:B}],
mk:[{k:3,p:55,l:'E1'},{k:11,p:53.3,l:'E2',b:1}]}],
q:'Bias bullish, NY AM (M15). Ada dua CISD bullish: candle 3 dan candle 11. Entry retest mana yang lebih berkualiti?',
o:['E2: CISD selepas sweep London Low, entry di bawah Daily Open (discount)','E1: CISD pertama, lebih awal','Kedua-dua sama kuat','Tiada: dua CISD dalam satu sesi bermakna pasaran keliru'],a:0,
h:['Untuk buy, kau nak beli di premium atau discount?','CISD mana yang datang SELEPAS sweep liquidity?'],
e:['CISD candle 3 tiada sweep liquidity, dan E1 (55) berada di ATAS Daily Open (54.3): premium. Buy di premium = beli mahal.','Harga turun semula dan kena stop loss E1 (candle 5 low 52.4, bawah low candle 2). Candle 9 sweep London Low (wick 46.4, close 47.4).','Candle 6 hijau, jadi siri merah terakhir = candle 7–9, level = open candle 7 = 53.2. Candle 11 close 53.8, CISD confirm dalam blok 07:30.','E2 (53.3) berada di bawah Daily Open (discount), selepas sweep. Semua unsur lengkap.']},

// 9. Level bukan open candle sweep (bull)
{check:[{panel:1,dir:'bull',sweep:5,paras:56.8,sahkan:8}],tag:['cisd'],
p:[{tf:'M5',d:[[56,57,55.6,56.8],[56.8,57,54.6,55],[55,55.3,53.2,53.5],[53.5,53.8,51.5,52],[52,52.3,49.4,50.6],[50.6,53,50.4,52.6],[52.6,55.5,52.4,55.2],[55.2,57.8,55,57.5],[57.5,58.6,57.2,58.3]],
cut:6,lines:[{p:50,l:'PDL',c:P}],rl:[{p:56.8,l:'Level CISD',c:A}],hl:7}],
q:'Bias bullish. Candle 5 sweep PDL. Candle 6 close 52.6, di atas open candle 5 (52), dan ramai anggap itu CISD. Apa level CISD yang betul?',
o:['Open candle 2 (56.8)','Open candle 5 (52)','Open candle 4 (53.5)','High candle 1 (57)'],a:0,
h:['Level CISD ialah open candle PERTAMA dalam siri, bukan candle terakhir.','Candle 1 warna apa?'],
e:['Candle 1 hijau. Siri merah terakhir = candle 2–5, jadi level = open candle 2 = 56.8.','Open candle sweep (52) bukan level CISD. Ia hanya candle terakhir dalam siri.','Candle 6 (52.6) dan candle 7 (55.2) belum close atas 56.8.','Candle 8 close 57.5, CISD confirm. Level diambil dari OPEN, bukan high/wick.']},

// 10. Stop loss selepas CISD (bear)
{check:[{panel:1,dir:'bear',sweep:4,paras:49,sahkan:5}],tag:['sl','cisd'],one:true,
p:[{tf:'M5',d:[[50,50.5,48.6,49],[49,51,48.8,50.8],[50.8,52.6,50.6,52.3],[52.3,54.8,52,52.6],[52.6,52.8,48.4,48.6],[48.6,49.6,48.3,49.3],[49.3,49.5,46.5,46.8],[46.8,47,44.5,44.8]],
lines:[{p:54,l:'Asia High',c:B}],rl:[{p:49,l:'Level CISD',c:A},{p:55.1,l:'Stop loss',c:R}],
mk:[{k:5,p:49,l:'E'}],hl:3}],
q:'Bias bearish. Kau sell masa retest (E, candle 6) selepas CISD candle 5. Di mana stop loss yang logik?',
o:['Di atas wick sweep 54.8, contohnya 55.1','Di atas Asia High (54)','Di atas high candle 5 (52.8)','Di atas high candle 6 (49.6)'],a:0,
h:['Apa yang membatalkan idea sell ni?','Di mana titik paling tinggi sweep?'],
e:['Titik ekstrem sweep = wick candle 4, high 54.8.','Stop loss di luar titik tu dengan sedikit buffer: sekitar 55.1.','Asia High (54) terlalu rapat: wick candle 4 dah buktikan harga boleh sampai 54.8.','High candle 5 atau 6 terlalu dekat dengan entry. Sedikit pergerakan rawak dah kena stop loss.']},

// 11. Banding kualiti A vs B (bull)
{check:[{panel:1,dir:'bull',sweep:3,paras:55,sahkan:4},{panel:2,dir:'bull',sweep:3,paras:55,sahkan:4}],tag:['cisd'],one:true,
p:[{tf:'Senario A (M5)',d:[[55,55.4,53.8,54],[54,54.3,52.8,53],[53,53.2,51.8,52.2],[52.2,55.4,52,55.2],[55.2,55.6,54,54.4]],
lines:[{p:50,l:'Asia Low',c:B}],rl:[{p:55,l:'Level CISD',c:A}],hl:3},
{tf:'Senario B (M5)',d:[[55,55.4,53.8,54],[54,54.3,52,52.4],[52.4,52.6,49.2,50.6],[50.6,58,50.4,57.6],[57.6,59,57.3,58.6]],
lines:[{p:50,l:'Asia Low',c:B}],rl:[{p:55,l:'Level CISD',c:A}],hl:3}],
q:'Bias bullish. Dua senario CISD bullish, kedua-duanya valid pada candle 4. Mana yang lebih berkualiti?',
o:['B: ada sweep Asia Low dan body besar close jauh atas level','A: lebih awal, jadi risiko lebih kecil','Sama sahaja, kedua-duanya valid','A: sebab harga tak turun terlalu dalam'],a:0,
h:['Kualiti CISD = dua unsur. Apa dia?','Berapa jauh body candle 4 close melepasi level dalam setiap senario?'],
e:['Kedua-dua level CISD = open candle 1 = 55.','A: low candle 3 (51.8) tak sentuh Asia Low. Candle 4 close 55.2, cuma 0.2 atas level. Tiada sweep, displacement lemah.','B: candle 3 sweep Asia Low (wick 49.2). Candle 4 close 57.6, 2.6 atas level, body besar.','Kualiti CISD = sweep sebelumnya + displacement. B ada kedua-duanya.']},

// 12. Candle sweep hijau (hammer) bukan sebahagian siri (bull)
{check:[{panel:1,dir:'bull',sweep:5,paras:58,sahkan:8}],tag:['cisd','turtle-soup'],
p:[{tf:'M15',d:[[56.6,58.4,56.4,58],[58,58.5,56.6,57],[57,57.3,55,55.4],[55.4,55.6,53.4,53.8],[53.8,54.4,51,54.2],[54.2,56,54,55.8],[55.8,57.6,55.5,57.4],[57.4,59,57,58.7],[58.7,60,58.3,59.6]],
lines:[{p:52,l:'Asia Low',c:B}],rl:[{p:58,l:'Level CISD',c:A}],hl:7}],
q:'Bias bullish. Candle 5 sweep Asia Low dengan wick panjang tapi close HIJAU. Candle mana yang CONFIRM CISD bullish?',
o:['Candle 5','Candle 6','Candle 7','Candle 8'],a:3,
h:['Candle sweep berwarna hijau. Adakah ia sebahagian siri merah?','Siri merah terakhir bermula di mana?'],
e:['Candle 5 hijau, jadi ia bukan sebahagian siri merah.','Siri merah terakhir = candle 2–4. Level = open candle 2 = 58.','Candle 6 close 55.8 dan candle 7 close 57.4, kedua-duanya bawah 58.','Candle 8 close 58.7, CISD confirm. Candle 5 ialah Turtle Soup yang cantik, tapi Turtle Soup belum sama dengan CISD.']},

// 13. Target selepas CISD (bear)
{check:[{panel:1,dir:'bear',sweep:4,paras:60,sahkan:5}],tag:['target','liquidity'],
p:[{tf:'M15',d:[[61.5,61.8,59.8,60],[60,61.2,59.6,61],[61,62.8,60.8,62.5],[62.5,64.6,62.3,63],[63,63.2,59.2,59.5],[59.5,60,57.5,57.8],[57.8,58,55.6,56.2],[56.2,56.8,54.5,55],[55,55.3,52.5,52.8],[52.8,53,50.6,51.2]],
cut:5,lines:[{p:64,l:'Asia High',c:B},{p:56,l:'Equal lows',c:G},{p:51,l:'PDL',c:P}],rl:[{p:60,l:'Level CISD',c:A}],hl:6}],
q:'Bias bearish. CISD bearish confirm pada candle 5. Apa TP1 yang logik?',
o:['Equal lows 56 (pool terdekat)','PDL 51 (DOL)','Level CISD 60','Low candle 5 (59.2)'],a:0,
h:['Harga bergerak dari satu liquidity pool ke pool seterusnya.','Pool mana yang paling DEKAT di bawah?'],
e:['Asia High dah di-sweep (candle 4), dan CISD bearish valid pada candle 5 (close 59.5, bawah open candle 2 = 60).','Liquidity terdekat di bawah = equal lows 56. Itu TP1.','PDL (51) lebih jauh, jadi TP2 (DOL).','Tengok: candle 7 sentuh equal lows (low 55.6), dan candle 10 sampai PDL (low 50.6).']},

// 14. Turtle Soup vs breakout (bear)
{tag:['turtle-soup','liquidity'],one:true,
p:[{tf:'Senario A (M15)',d:[[56,57.5,55.8,57.2],[57.2,59,57,58.6],[58.6,61.2,58.4,59.4],[59.4,59.6,57,57.3]],lines:[{p:60,l:'Asia High',c:B}],hl:2},
{tf:'Senario B (M15)',d:[[56,57.5,55.8,57.2],[57.2,59,57,58.6],[58.6,61.8,58.4,61.5],[61.5,62.8,61,62.4]],lines:[{p:60,l:'Asia High',c:B}],hl:2}],
q:'Bias bearish. Asia High = 60. Dalam senario mana Turtle Soup berlaku (calon untuk cari sell)?',
o:['A: wick break 60, body close balik di bawah','B: body close di atas 60','Kedua-duanya','Tiada satu pun'],a:0,
h:['Turtle Soup = wick atau body yang break?','Selepas break, harga balik ke dalam range atau bertahan di luar?'],
e:['A: candle 3 wick ke 61.2, tapi body close 59.4, balik dalam range. Itu Turtle Soup.','B: candle 3 body close 61.5, di luar range, dan candle 4 bertahan (close 62.4). Itu breakout sebenar.','Kalau body close di luar dan bertahan, jangan lawan.','Walaupun A ialah Turtle Soup, kau masih perlu tunggu CISD bearish sebelum sell.']},

// 15. Invalidation (bear)
{check:[{panel:1,dir:'bear',sweep:3,paras:49,sahkan:4}],tag:['invalidation','sl'],one:true,
p:[{tf:'M5',d:[[50,50.3,48.6,49],[49,51,48.8,50.8],[50.8,53.5,50.6,52],[52,52.2,48.4,48.7],[48.7,49.4,48.5,49.2],[49.2,52,49,51.8],[51.8,54.4,51.6,54],[54,55.6,53.8,55.3]],
cut:7,lines:[{p:53,l:'London High',c:B}],rl:[{p:53.8,l:'Stop loss',c:R}],mk:[{k:4,p:49,l:'E',b:1}],hl:6}],
q:'Bias bearish. Kau sell masa retest (E) selepas CISD candle 4. Candle 7 close 54, di ATAS high sweep candle 3 (53.5). Apa maksudnya?',
o:['Idea sell batal: sweep dah diatasi, keluar (stop loss kena)','Tambah sell, sebab harga lebih mahal','Tunggu, mungkin harga turun balik','Alihkan stop loss lebih tinggi'],a:0,
h:['Idea sell ni bergantung pada titik apa?','Apa jadi kalau body close melepasi titik tu?'],
e:['Setup sell bergantung pada high sweep candle 3 (53.5) sebagai titik ekstrem.','Candle 7 body close 54, di atas titik tu. Sweep tu rupanya breakout, jadi idea sell batal.','Stop loss sepatutnya di atas 53.5 dengan buffer (contohnya 53.8). Ia dah kena.','Jangan tambah posisi atau alih stop loss. Tengok: candle 8 sambung naik ke 55.3.']},

// 16. CISD selepas sweep pool kecil, pool besar belum (bull)
{check:[{panel:1,dir:'bull',sweep:8,paras:55.6,sahkan:9},{panel:1,dir:'bull',sweep:11,paras:55.8,sahkan:13}],tag:['liquidity','cisd'],one:true,
p:[{tf:'M15',d:[[52,53,49,52.6],[52.6,55,52.4,54.6],[54.6,54.8,50.6,51],[51,53.6,49,53.2],[53.2,56,53,55.6],[55.6,55.8,53.4,53.8],[53.8,54,51.6,52],[52,52.2,50.2,50.8],[50.8,56,50.6,55.8],[55.8,56,52,52.4],[52.4,52.6,48.2,49.4],[49.4,53.6,49.2,53.4],[53.4,56.6,53.2,56.3]],
cut:9,lines:[{p:50.6,l:'A: swing low',c:G},{p:49,l:'B: equal lows',c:G}],rl:[{p:55.8,l:'CISD selepas B',c:A}],hl:12}],
q:'Bias bullish. Candle 8 sweep A (swing low tunggal), dan candle 9 buat CISD bullish. Patut buy sekarang?',
o:['Berhati-hati: equal lows B (pool lebih besar) belum di-sweep, jadi harga mungkin turun ambil B dulu','Ya, buy penuh. Sweep + CISD dah lengkap','Sell, sebab harga masih di atas B','Buy hanya bila harga pecah high candle 5'],a:0,
h:['Ada berapa low pada level B?','Pool mana yang lebih besar: A atau B? Berapa jauh candle 9 close melepasi level?'],
e:['A hanya satu swing low (candle 3). B ialah equal lows (candle 1 dan 4), dan stop loss bertimbun di bawahnya.','CISD candle 9 close 55.8, hanya 0.2 atas level (open candle 6 = 55.6), selepas sweep pool kecil sahaja.','Harga turun, dan candle 11 sweep B (wick 48.2, close 49.4 balik atas).','Candle 13 close 56.3, atas open candle 10 (55.8). Itu CISD selepas pool utama di-sweep.']},

// 17. Stop loss (bull, M1)
{check:[{panel:1,dir:'bull',sweep:4,paras:50.4,sahkan:5}],tag:['sl','cisd'],one:true,
p:[{tf:'M1',d:[[49,50.6,48.8,50.4],[50.4,50.6,48.8,49],[49,49.2,47.4,47.7],[47.7,48,45.2,46.4],[46.4,50.9,46.2,50.7],[50.7,50.9,50.2,50.5],[50.5,52.4,50.3,52.1],[52.1,53.6,51.9,53.3]],
lines:[{p:46,l:'Asia Low',c:B}],rl:[{p:50.4,l:'Level CISD',c:A},{p:44.9,l:'Stop loss',c:R}],mk:[{k:5,p:50.4,l:'E',b:1}],hl:3}],
q:'Bias bullish (M1). Kau buy masa retest (E, candle 6) selepas CISD candle 5. Di mana stop loss yang logik?',
o:['Bawah wick sweep 45.2, contohnya 44.9','Bawah Asia Low (46)','Bawah low candle 5 (46.2)','Bawah low candle 6 (50.2)'],a:0,
h:['Titik mana yang, kalau di-break, membatalkan idea buy?'],
e:['Siri merah terakhir = candle 2–4, level = open candle 2 = 50.4. Candle 5 close 50.7, CISD valid.','Titik ekstrem sweep = wick candle 4, low 45.2.','Stop loss di bawah titik tu dengan sedikit buffer: sekitar 44.9.','Asia Low (46) dan low candle 5 (46.2) masih di atas wick sweep, jadi terlalu rapat. Low candle 6 pula hampir sama dengan entry.']},

// 18. Kenapa CISD pertama gagal (bear, premium/discount)
{check:[{panel:1,dir:'bear',sweep:2,paras:51,sahkan:4},{panel:1,dir:'bear',sweep:9,paras:55.6,sahkan:10}],tag:['premium-discount','cisd'],one:true,
p:[{tf:'M5 · London',d:[[52,52.4,50.6,51],[51,52.8,50.8,52.6],[52.6,53,51.6,52],[52,52.2,50.2,50.5],[50.5,51.2,50.2,50.4],[50.4,53.8,50.2,53.5],[53.5,56.2,53.3,56],[56,56.3,55.4,55.6],[55.6,58,55.4,57.2],[57.2,57.4,54.8,55.2],[55.2,55.8,55,55.5],[55.5,55.7,52.6,52.9],[52.9,53.1,50.4,50.8]],
lines:[{p:54.6,l:'Daily Open',c:A},{p:57.5,l:'Asia High',c:B}],mk:[{k:4,p:51,l:'E1'},{k:10,p:55.6,l:'E2'}]}],
q:'Bias bearish. E1 = sell selepas CISD candle 4. E2 = sell selepas CISD candle 10. Kenapa E1 gagal (kena stop loss di candle 6)?',
o:['E1 sell di discount (bawah Daily Open) dan tiada liquidity di-sweep sebelum CISD','Stop loss E1 terlalu jauh','Level CISD E1 salah dikira','Bias bearish salah'],a:0,
h:['E1 berada di atas atau bawah Daily Open?','Apa yang di-sweep sebelum CISD candle 4? Sebelum CISD candle 10?'],
e:['E1: CISD candle 4 (close 50.5, bawah open candle 2 = 51) berlaku di bawah Daily Open (54.6), iaitu discount, tanpa sweep.','Harga naik semula, candle 6 break high candle 2 (52.8), jadi E1 kena stop loss.','Candle 9 sweep Asia High (wick 58, close 57.2). Candle 8 merah, jadi siri hijau terakhir = candle 9 sahaja, level = 55.6. Candle 10 close 55.2, CISD valid.','E2 (55.6) berada di atas Daily Open (premium), selepas sweep. Untuk sell, jual di tempat mahal. Level CISD E1 betul, dan bias memang bearish (harga jatuh ke 50.4).']},

// 19. Wick melepasi level, body tidak (bull, M1)
{check:[{panel:1,dir:'bull',sweep:4,paras:58,sahkan:7}],tag:['cisd'],
p:[{tf:'M1',d:[[57,58.2,56.8,58],[58,58.2,56.4,56.7],[56.7,57,55,55.3],[55.3,55.5,53.4,54.2],[54.2,58.6,54,57.6],[57.6,57.9,56.6,56.9],[56.9,58.8,56.7,58.5],[58.5,59.6,58.3,59.4]],
lines:[{p:53.8,l:'London Low',c:B}],rl:[{p:58,l:'Level CISD',c:A}],hl:6}],
q:'Bias bullish (M1). Candle 4 sweep London Low. Candle mana yang CONFIRM CISD bullish?',
o:['Candle 5','Candle 6','Candle 7','Candle 8'],a:2,
h:['Lihat close candle 5, bukan high dia.'],
e:['Siri merah terakhir = candle 2–4. Level = open candle 2 = 58.','Candle 5 naik kuat dengan wick ke 58.6, tapi body close 57.6, bawah level. Belum valid.','Candle 6 merah, tarik balik ke 56.9.','Candle 7 close 58.5, atas 58. CISD confirm.']},

// 20. Level dikemas kini selepas CISD gagal (bear)
{check:[{panel:1,dir:'bear',sweep:3,paras:48.8,sahkan:4},{panel:1,dir:'bear',sweep:8,paras:50.7,sahkan:10}],tag:['cisd'],
p:[{tf:'M15',d:[[50,50.4,48.4,48.8],[48.8,51,48.6,50.7],[50.7,53,50.5,52.7],[52.7,53,48.2,48.5],[48.5,51.4,48.3,51.2],[51.2,51.4,50.4,50.7],[50.7,53.6,50.5,53.3],[53.3,55.6,53.1,54.7],[54.7,54.9,51.2,51.5],[51.5,51.8,49.9,50.2],[50.2,50.5,47.6,47.9]],
lines:[{p:52.6,l:'Asia High',c:B},{p:55,l:'PDH',c:P}],rl:[{p:50.7,l:'CISD baru',c:A}],hl:9}],
q:'Bias bearish. CISD pertama (candle 4) gagal: harga naik semula dan sweep PDH (candle 8). Apa level CISD BARU?',
o:['Open candle 7 (50.7)','Open candle 2 (48.8, level lama)','Open candle 5 (48.5)','High candle 8 (55.6)'],a:0,
h:['Siri hijau yang mana yang TERAKHIR sekarang?','Candle 6 warna apa?'],
e:['Selepas CISD candle 4 gagal, harga naik semula dan sweep PDH.','Candle 6 merah kecil (open 51.2, close 50.7) memutuskan siri hijau. Siri hijau terakhir = candle 7–8.','Level CISD baru = open candle 7 = 50.7. Bila sweep berulang, level CISD dikemas kini.','Candle 9 close 51.5, belum. Candle 10 close 50.2, CISD baru confirm.']}

]});
})();
