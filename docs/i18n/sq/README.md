[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Klubi i Bordit të DSH

Një shtojcë praktike e lojës në tabelë me burim të hapur për DeepSeek Harness (DSH) që mbulon Chess, Xiangqi (shah kinez) dhe Gomoku. Hapni shiritin anësor të Board Club për të luajtur kundër modeleve të konfiguruara DSH, zhbëni, rinisni dhe kërkoni rishikime të lojës.

## Karakteristikat

- Motori i rregullave lokale vërteton çdo lëvizje dhe gjendje terminale; UA zgjedh vetëm nga lëvizjet ligjore dhe nuk është kurrë burimi i së vërtetës
- Lexon katalogun aktiv të ofruesit/modelit, preferon përpjekjet e ulëta të arsyetimit dhe zbaton një kufi prej 90 sekondash për telefonatë; tregon arsyet koncize të dështimit
- Luaj në secilën anë, zhbë, rinis, mbaj shënimin e lëvizjes, rishiko lojërat dhe ruaj deri në 20 lojëra në nivel lokal në shfletues
- Referenca e hapjes së shahut nga CC0 Lichess Masters Opening Explorer me afat 1 s, caching dhe rikthim të heshtur
- Rrota e miut e rrotullon faqen normalisht mbi tabelë; vetëm Ctrl/⌘+zmadhimet e rrotave (75%–150%). Xiangqi përdor një dërrasë druri dhe sprites të ngulitur me pjesë të kuqe/zi

## Filloni shpejt

Instaloni nga npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Zhvilloni nga burimi:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Kontrollet: `pnpm typecheck && pnpm test`.

## Kërkesat

DeepSeek Harness desktop me një model të konfiguruar; Node.js dhe pnpm për zhvillim.

## Notat

- AI përdoret vetëm për të përzgjedhur lëvizjet ligjore dhe për të prodhuar shpjegime mësimore; klienti përputhet me listën lokale të lëvizjes ligjore përpara se të luajë.
- Lojërat e ruajtura ruajnë vetëm llojin e lojës, lëvizjet, anën, rezultatin dhe vulën kohore - pa çelësa ose fotografi të tabelës.

## Licenca & Kredite

GPL-3.0-ose më vonë. Motorët e rregullave: chess.js (BSD-2-Klause), elefantops (GPL-3.0-ose më vonë), @johnmorrisdotca/narabe (MIT); shih NJOFTIMET E PALËS SË TRETË.md.

---

Për më shumë detaje, fotografi të ekranit dhe dokumentim të plotë, shihni [README e plotë i Shqipërisë së Shqipshme](../../../README.md)

