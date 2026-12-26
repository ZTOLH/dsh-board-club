[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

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

Pentru detalii complete, capturi de ecran și note tehnice, consultați [Documentație completă în chineză](../../../README.md)

