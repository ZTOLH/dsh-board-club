[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · **Čeština** · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# DSH Klub deskových her

Open-source plugin pro trénink deskových her v DeepSeek Harness (DSH): šachy, xiangqi (čínské šachy) a gomoku. Otevřete postranní panel Klubu a hrajte proti nastaveným modelům DSH, vracejte tahy, začínejte znovu a vyžadujte rozbor partie.

## Hlavní funkce

- Místní pravidlový engine ověřuje každý tah a koncový stav; AI vybírá pouze legální tahy a nikdy není zdrojem pravdy
- Čte aktivní katalog poskytovatelů/modelů, upřednostňuje nízkou míru uvažování a uplatňuje limit 90 s na volání; zobrazuje stručné důvody chyb
- Hra za obě strany, vracení tahů, restart, zápis notace, rozbor partií a místní uložení až 20 partií v prohlížeči
- Reference šachových zahájení z CC0 Lichess Masters Opening Explorer s časovým limitem 1 s, mezipamětí a tichým záložním řešením
- Kolečko myši nad deskou běžně posouvá stránku; pouze Ctrl/⌘+kolečko přibližuje (75 %–150 %). Xiangqi používá dřevěnou desku a vestavěné červené/černé figurky

## Rychlý start

Instalace z npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Vývoj ze zdrojů:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Kontroly: `pnpm typecheck && pnpm test`.

## Systémové požadavky

DeepSeek Harness Desktop s nastaveným modelem; Node.js a pnpm pro vývoj.

## Poznámky

- AI slouží pouze k výběru legálního tahu a tvorbě výukového vysvětlení; klient porovnává tah s místním seznamem legálních tahů.
- Uložené partie obsahují jen typ hry, tahy, stranu, výsledek a časové razítko — bez klíčů či snímků desky.

## Licence a poděkování

GPL-3.0-or-later. Pravidlové enginy: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); viz THIRD-PARTY-NOTICES.md.

---

Podrobnosti, snímky obrazovky a technické poznámky najdete v [Úplná čínská dokumentace](README.md)

