# Kemajuan latihan AMDX

## Tahap semasa
Tahap 2, *Faham konsep*, bahagian atas. Set lama: topdown-1 95%, candle-1 95%. Set baru: cisd-2 85% (belum lepas > 85%), profile-1 75%. Tahap 3 perlukan > 85% dalam 3 set berturut-turut TERMASUK set baru, jadi belum.
Corak kelemahan utama: semua 5 salah CISD ialah soalan "siri terakhir bermula di mana" (terlepas candle kecil warna lain yang putuskan siri, siri satu candle, siri baru selepas CISD gagal). Profil: True Open hari (00:00) dan sesi mana buat low/high hari.

## Kekuatan dan kelemahan (salah ikut tag, dari semua log)
| Tag | Jumlah salah |
|---|---|
| cisd | 6 |
| profile | 3 (+ hingga 3 lagi dari profile-1, id penuh belum diterima) |
| timing | 1 |

## Log keputusan
| Tarikh | Set | Markah | Soalan salah | Topik salah |
|---|---|---|---|---|
| 2026-12-13 | peringkat-2 (chat) | 8/10 | #1, #6 | cisd, profile |
| 2026-12-13 | campur (app) | 10/10 | - | - |
| 2026-12-13 | topdown-1 | 19/20 | topdown-1#16 | cisd |
| 2026-12-13 | ulang-salah | 1/1 | - | - |
| 2026-12-13 | candle-1 | 19/20 | candle-1#11 | cisd, timing |
| 2026-12-13 | ulang-salah | 1/1 | - | - |
| 2026-12-13 | cisd-2 | 17/20 | cisd-2#1, #6, #20 | cisd:3 |
| 2026-12-13 | ulang-salah | 3/3 | - | - |
| 2026-12-13 | profile-1 | 15/20 | profile-1#4, #6, +3 lagi (terpotong dalam screenshot) | profile:2+ |
| 2026-12-13 | ulang-salah | 5/5 | - | - |

## Set yang dibuat
Aktif (sejak 2026-12-13, set mencabar XAUUSD):
- `xau-cisd`: XAUUSD: CISD & entry di chart penuh (20 soalan)
- `xau-topdown`: XAUUSD: Top-down Daily → H1 → M5 tanpa bantuan (20 soalan)
- `xau-profil`: XAUUSD: Profil sesi, masa & liquidity (20 soalan)
- `xau-ujian`: Ujian Tahap 3: XAUUSD gabungan penuh (20 soalan, buka dalam Mod Ujian). Lulus > 85% di sini + 2 set lain = syarat Tahap 3.
- `xau-smc`: XAUUSD: MSS, FVG, rebalance & order block (20 soalan; konsep ditambah 2026-12-13 atas permintaan pengguna)

Diganti pada 2026-12-13 (masih ada dalam sejarah git): `topdown-1`, `candle-1`, `cisd-2`, `profile-1`, `mata-1`.
Reset dalam app pada tarikh sama: senarai salah dan statistik topik dikosongkan; XP/level, streak dan sejarah kekal.

## Nota pengguna
- Fokus: Daily → H1 → M1/M5.
- Belajar dari phone.
- Pasaran pilihan untuk soalan: XAUUSD (gold).
- Mahu soalan yang mencabar, chart macam platform sebenar, dan istilah trader dalam bahasa Inggeris.
