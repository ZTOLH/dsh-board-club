[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · **Bahasa Indonesia** · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# DSH Board Club — Klub Permainan Papan

Plugin latihan permainan papan sumber terbuka untuk DeepSeek Harness (DSH): Catur, Xiangqi (catur Tiongkok), dan Gomoku. Buka bilah samping Board Club untuk bermain melawan model DSH yang dikonfigurasi, mundur, mulai ulang, dan meminta ulasan pertandingan.

## Fitur Utama

- Mesin aturan lokal memvalidasi setiap langkah dan kondisi akhir; AI hanya memilih dari langkah sah dan bukan sumber kebenaran
- Membaca katalog penyedia/model aktif, mengutamakan reasoning effort rendah, batas 90 s per panggilan; menampilkan alasan kegagalan ringkas
- Bermain di kedua sisi, mundur, mulai ulang, menyimpan notasi langkah, mengulas pertandingan, dan menyimpan hingga 20 pertandingan secara lokal di browser
- Referensi pembukaan catur dari CC0 Lichess Masters Opening Explorer dengan batas waktu 1 s, cache, dan fallback senyap
- Roda mouse di atas papan menggulir halaman seperti biasa; hanya Ctrl/⌘+roda yang memperbesar (75%–150%). Xiangqi memakai papan kayu dan bidak merah/hitam bawaan

## Mulai Cepat

Pasang dari npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Pengembangan dari sumber:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Pemeriksaan: `pnpm typecheck && pnpm test`.

## Persyaratan Sistem

DeepSeek Harness desktop dengan model terkonfigurasi; Node.js dan pnpm untuk pengembangan.

## Catatan

- AI hanya digunakan untuk memilih langkah sah dan memberi penjelasan pengajaran; klien mencocokkan dengan daftar langkah sah lokal sebelum memainkannya.
- Pertandingan tersimpan hanya berisi jenis permainan, langkah, sisi, hasil, dan stempel waktu — tanpa kunci atau snapshot papan.

## Lisensi & Kredit

GPL-3.0-or-later. Mesin aturan: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); lihat THIRD-PARTY-NOTICES.md.

---

Untuk detail lengkap, tangkapan layar dan catatan teknis, lihat [Dokumentasi lengkap bahasa Mandarin](README.md)

