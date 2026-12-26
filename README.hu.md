[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · **Magyar** · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# DSH Táblásjáték Klub

Nyílt forráskódú táblásjáték-gyakorló bővítmény a DeepSeek Harnesshez (DSH): sakktábla, xiangqi (kínai sakk) és gomoku. Nyissa meg a Táblásjáték Klub oldalsávot, hogy a beállított DSH-modellek ellen játsszon, lépéseket vonjon vissza, újrakezdjen és elemzést kérjen.

## Fő funkciók

- Helyi szabálymotor ellenőriz minden lépést és végállapotot; az AI csak legális lépéseket választ, és soha nem az igazság forrása
- Beolvassa az aktív szolgáltató-/modellkatalógust, alacsony érvelési szintet részesít előnyben, és 90 s híváskorlátot alkalmaz; rövid hibaokokat mutat
- Játék mindkét oldalon, visszalépés, újraindítás, lépésjegyzés, játszmaelemzés és legfeljebb 20 játszma helyi mentése a böngészőben
- Sakk-nyitási referencia a CC0 Lichess Masters Opening Explorerből 1 s időkorlátral, gyorsítótárral és csendes tartalékkal
- Az egérgörgő a tábla felett normálisan görgeti az oldalt; csak Ctrl/⌘+görgő nagyít (75 %–150 %). Az xiangqi fa táblát és beágyazott piros/fekete bábukat használ

## Gyors indítás

Telepítés npm-ből:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Fejlesztés forráskódból:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Ellenőrzések: `pnpm typecheck && pnpm test`.

## Rendszerkövetelmények

DeepSeek Harness Desktop beállított modellel; Node.js és pnpm a fejlesztéshez.

## Megjegyzések

- Az AI csak legális lépések kiválasztására és tanító magyarázatra szolgál; a kliens a helyi legális lépések listájával egyezteti a lépést.
- A mentett játszmák csak játéktípust, lépéseket, oldalt, eredményt és időbélyeget tárolnak — kulcsokat vagy tábla-pillanatképeket nem.

## Licenc és köszönetnyilvánítás

GPL-3.0-or-later. Szabálymotorok: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); lásd THIRD-PARTY-NOTICES.md.

---

A részletekért, képernyőképekért és műszaki megjegyzésekért lásd [Teljes kínai dokumentáció](README.md)

