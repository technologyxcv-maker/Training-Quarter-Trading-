# AMDX Trainer

App latihan peribadi untuk AMDX / XAMD, CISD, liquidity dan top-down (Daily → H1 → M5/M1), menggunakan chart candle.
Ia dibina untuk dibuka dari phone, dan dikembangkan dengan Claude Code.

> Ini latihan pembelajaran dengan chart ilustrasi, bukan nasihat kewangan.

## Cara pasang (sekali sahaja)

1. **Repo GitHub.** Buat repo baru bernama `amdx-trainer`, kemudian masukkan semua fail ni (termasuk folder `.claude`, `sets` dan `tools`).
   - Dari komputer: buka repo, pilih **Add file → Upload files**, kemudian seret semua fail dan folder.
   - Atau minta Claude push terus ke repo kosong kau.
2. **GitHub Pages.** Dalam repo, pergi ke **Settings → Pages**, pilih **Source: Deploy from a branch**, pilih **Branch: main / (root)**, kemudian tekan **Save**.
   Selepas 1–2 minit, app boleh dibuka di `https://<username-kau>.github.io/amdx-trainer/`.
   (GitHub Pages percuma untuk repo public. Untuk repo private, kau perlukan pelan GitHub berbayar.)
3. **Skrin utama phone.** Buka link tu dalam Safari atau Chrome, pilih **Share → Add to Home Screen**. Sekarang app ni ada ikon sendiri.

## Cara guna setiap hari (dari phone)

1. Buka app, kemudian pilih satu set, mod **Campur 10 soalan**, atau mod **Ulang soalan yang pernah salah**.
2. Sebelum jawab, cuba fikir sendiri dulu. Tekan **Petunjuk berfikir** hanya bila kau buntu.
3. Di hujung latihan, tekan **Salin keputusan**.
4. Buka **Claude app → Code**, kemudian pilih repo `amdx-trainer` dan taip:
   - `/semak-keputusan` dan tampal keputusan kau. Claude akan rekod keputusan, terangkan soalan yang salah, dan nilai tahap kau.
   - `/soalan-baru 20 fokus CISD M5`. Claude akan jana set baru, semak sendiri, dan push. Refresh app selepas 1–2 minit.

## Struktur
| Fail | Fungsi |
|---|---|
| `index.html` | App latihan |
| `sets/*.js` | Bank soalan (satu fail untuk setiap set) |
| `sets/manifest.js` | Senarai set yang dimuat |
| `tools/validate.js` | Semak format dan jawapan CISD (`node tools/validate.js`) |
| `tools/cisd.js` | Kira level CISD dan candle confirmation |
| `progress.md` | Rekod markah dan kelemahan |
| `CLAUDE.md` | Arahan tutor untuk Claude Code |
| `.claude/skills/` | Skill `soalan-baru` dan `semak-keputusan` |

## Uji di komputer
Buka `index.html` terus dalam browser. Tak perlu server.
