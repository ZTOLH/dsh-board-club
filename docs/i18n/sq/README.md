[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Klubi i Bordit DSH

Një shtojcë me burim të hapur për stërvitjen e lojës së bordit për DeepSeek Harness (DSH) që mbulon Shahu, Xiangqi (shahu kinez) dhe Gomoku. Hapeni shiritin anësor të Klubit të Bordit për të luajtur kundër modeleve të konfiguruara DSH, anuloni, rifillojeni dhe kërkoni rishikime të lojërave.

## Karakteristikat

- Motori i rregullave lokale validon çdo lëvizje dhe gjendje terminale; AI zgjedh vetëm nga lëvizjet ligjore dhe nuk është kurrë burimi i së vërtetës
- Lexon katalogun aktiv të ofruesit/modellit, preferon përpjekjen e ulët të arsyetimit dhe aplikon një limit prej 90 sekonda për thirrje; tregon arsyet e shkurtra të dështimit
- Luajnë si anën ose, anuloni, rifillojë, të mbajë lëvizje shënim, rishikimin e lojrave dhe të ruajë deri në 20 lojëra lokalisht në shfletues
- Referenca e hapjes së shahut nga CC0 Lichess Masters Opening Explorer me 1 s timeout, caching dhe fallback të heshtur
- Rrota e miut rrotullon faqen normalisht mbi bordin; vetëm Ctrl / ⁇ + rrotullat zmadhojnë (75% ⁇ 150%). Xiangqi përdor një bord druri dhe sprite të ngjitura të kuqe / të zeza

## Filloni shpejt

Instalo nga npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Zhvillimi nga burimi:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Kontrollohet: `pnpm typecheck && pnpm test`.

## Kërkesat

DeepSeek Harness desktop me një model të konfiguruar; Node.js dhe pnpm për zhvillim.

## Notat

- AI përdoret vetëm për të zgjedhur lëvizje ligjore dhe për të prodhuar shpjegime mësimore; klienti përputhet me listën lokale të lëvizjeve ligjore para se të luajë.
- Lojërat e ruajtura ruajnë vetëm llojin e lojës, lëvizjet, anën, rezultatin dhe kohëzgjatjen ⁇ nuk ka çelësat ose pamjet e bordit.

## Licenca & Kredite

GPL-3.0-ose më vonë. Mjetet e rregullave: chess.js (BSD-2-Clause), elephantops (GPL-3.0 ose më vonë), @johnmorrisdotca/narabe (MIT); shih THIRD-PARTY-NOTICES.md.

---

Për më shumë detaje, fotografi të ekranit dhe dokumentim të plotë, shihni [README e plotë i Shqipërisë së Shqipshme](../../../README.md)

