[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · **Română** · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# DSH Clubul Jocurilor de Masă

Un plugin open-source pentru antrenament la jocuri de masă în DeepSeek Harness (DSH): șah, xiangqi (șah chinezesc) și gomoku. Deschide panoul lateral Clubul Jocurilor pentru a juca cu modelele DSH configurate, a anula mutări, a reîncepe și a cere analiza partidei.

## Funcții principale

- Motorul local de reguli validează fiecare mutare și stare finală; AI alege doar mutări legale și nu este niciodată sursa adevărului
- Citește catalogul activ de furnizori/modele, preferă efort redus de raționament și aplică o limită de 90 s per apel; afișează motive scurte de eșec
- Joacă pe ambele părți, anulează, reîncepe, păstrează notația, analizează partide și salvează local până la 20 de partide în browser
- Referință de deschideri de șah din CC0 Lichess Masters Opening Explorer cu timeout de 1 s, cache și rezervă silențioasă
- Rotița mouse-ului derulează normal pagina peste tablă; doar Ctrl/⌘+rotiță mărește (75 %–150 %). Xiangqi folosește tablă de lemn și piese roșii/negre încorporate

## Pornire rapidă

Instalare din npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Dezvoltare din surse:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Verificări: `pnpm typecheck && pnpm test`.

## Cerințe de sistem

DeepSeek Harness Desktop cu un model configurat; Node.js și pnpm pentru dezvoltare.

## Note

- AI este folosit doar pentru alegerea mutărilor legale și explicații didactice; clientul verifică mutarea față de lista locală de mutări legale.
- Partidele salvate conțin doar tipul jocului, mutările, partea, rezultatul și marcajul de timp — fără chei sau imagini ale tablei.

## Licență și credite

GPL-3.0-or-later. Motoare de reguli: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); vezi THIRD-PARTY-NOTICES.md.

---

Pentru detalii complete, capturi de ecran și note tehnice, consultați [Documentație completă în chineză](README.md)

