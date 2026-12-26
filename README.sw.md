[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · **Kiswahili** · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# DSH Board Club — Klabu ya Michezo ya Bao

Programu-jalizi ya chanzo wazi ya kufanya mazoezi ya michezo ya bao kwa DeepSeek Harness (DSH): Chess, Xiangqi (chess ya Kichina) na Gomoku. Fungua upande wa Board Club kucheza dhidi ya modeli ya DSH iliyosanidiwa, kufuta hatua, kuanza upya na kuomba ukaguzi wa mchezo.

## Vipengele Vikuu

- Injini ya sheria za ndani huthibitisha kila hatua na hali ya mwisho; AI huchagua tu kati ya hatua halali na si chanzo cha ukweli
- Husoma orodha ya mtoaji/modeli inayotumika, hupendelea reasoning effort ya chini na kuweka kikomo cha 90 s kwa kila wito; huonyesha sababu fupi ya kushindwa
- Cheza upande wowote, futa hatua, anza upya, weka rekodi ya hatua, kagua michezo na hifadhi hadi michezo 20 kwenye kivinjari chako
- Rejea ya ufunguzi wa Chess kutoka CC0 Lichess Masters Opening Explorer ikiwa na muda wa 1 s, akiba na mwendelezo wa kimya
- Gurudumu la panya juu ya bao husogeza ukurasa kawaida; Ctrl/⌘+gurudumu pekee hukuza (75%–150%). Xiangqi ina bao la mbao na vipande vyekundu/nyeusi vilivyojumuishwa

## Kuanza Haraka

Sakinisha kutoka npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Endeleza kutoka chanzo:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Ukaguzi: `pnpm typecheck && pnpm test`.

## Mahitaji ya Mfumo

DeepSeek Harness ya kompyuta yenye modeli iliyosanidiwa; Node.js na pnpm kwa maendeleo.

## Maelezo

- AI hutumiwa tu kuchagua hatua halali na kutoa maelezo ya kufundisha; programu hulinganisha na orodha ya hatua halali za ndani kabla ya kucheza.
- Michezo iliyohifadhiwa ina aina ya mchezo, hatua, upande, matokeo na muda tu — hakuna funguo wala picha za bao.

## Leseni na Shukrani

GPL-3.0-or-later. Injini za sheria: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); angalia THIRD-PARTY-NOTICES.md.

---

Kwa maelezo yote, picha za skrini na maelezo ya kiufundi, angalia [Nyaraka kamili kwa Kichina](README.md)

