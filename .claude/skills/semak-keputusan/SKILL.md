---
name: semak-keputusan
description: Rekod dan analisis keputusan latihan yang pengguna tampal dari app (baris bermula "AMDX-KEPUTUSAN"), terangkan soalan yang salah, dan cadangkan langkah seterusnya. Guna bila pengguna tampal keputusan atau tanya tahap mereka.
---

# Semak keputusan latihan

Input: satu atau lebih baris macam ni, yang disalin dari app:
`AMDX-KEPUTUSAN | set=topdown-1 | tarikh=2026-12-13 | markah=15/20 | salah=topdown-1#3,topdown-1#7 | topik_salah=cisd:1,sl:1`

Baris dari **Mod Ujian** (tiada petunjuk dan tiada penerangan semasa menjawab) berakhir dengan ` | mod=ujian`:
`AMDX-KEPUTUSAN | set=xau-cisd | tarikh=2026-12-14 | markah=14/20 | salah=xau-cisd#3,xau-cisd#9 | topik_salah=cisd:2 | mod=ujian`
Medan lain dan susunannya sama. Baris tanpa `mod` ialah latihan biasa.

## Langkah
1. **Rekod** setiap baris dalam `progress.md`, di bawah "Log keputusan" (satu baris jadual setiap keputusan). Untuk baris `mod=ujian`, tulis mod dalam lajur Set, contohnya `xau-cisd (ujian)`.
2. **Kemas kini "Kekuatan dan kelemahan"** dalam `progress.md`: kira jumlah salah ikut tag dari SEMUA log, dan susun dari yang paling lemah.
3. **Terangkan soalan yang salah.** Untuk setiap id (contohnya `topdown-1#7`), baca soalan dari `sets/<set>.js` (nombor = indeks + 1), kemudian terangkan:
   - apa yang soalan tu uji
   - kesilapan berfikir yang paling mungkin berlaku
   - langkah berfikir yang betul, dengan nombor candle
   - satu peraturan ringkas untuk diingat
   Guna bahasa mudah. Kalau pengguna minta visual, lukis chart candle dengan HTML/SVG kecil (atau rujuk app).
4. **Nilai tahap** secara jujur, menggunakan skala ni:
   - Tahap 1, *Kenal konsep*: < 60% secara konsisten
   - Tahap 2, *Faham konsep*: 60–80%
   - Tahap 3, *Tepat pada chart ilustrasi*: > 85% dalam 3 set berturut-turut, termasuk set baru
   - Tahap 4 dan ke atas memerlukan **backtest chart sebenar**, bukan kuiz. Ingatkan pengguna tentang ni bila mereka sampai Tahap 3.
5. **Cadangkan langkah seterusnya**: contohnya jana set fokus untuk 2 tag paling lemah (tawarkan untuk jalankan skill `soalan-baru`), ulang mod "soalan yang pernah salah" dalam app, atau mula backtest.
6. Commit dan push `progress.md`.
