[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Një plugin i përbërë me rregullime të ofertës së kësaj për DeepSeek Harness (DSH), që kryen Chess, Xiangqi (shqipja e kësaj) dhe Gomoku. Hyni në menyën e "Board Club" për të luajtur kontra modelëve të konfiguruar DSH, të anashkruheshin, të rikthyesin dhe të kërkojnë analizë të lëndës së luajtjes.

## Karakteristikat

- Motori i rregullimeve lokale verifikon çdo hyrje dhe vëllim të fundit; AI-i zgjedh vetëm nga hyrjet e lejuara dhe nuk është origjinali i vërtetës
- Lexon katalogun e provuesit/modelit aktiv, preferon rregullin e përbërës së vogël dhe aplikon limitin e 90 sekondëve për hyrjen; shfaq faqet të thjeshtë për marrjen e vërtetës
- Luajni si një nga këto lënde, anashkruheshini, rikthyeseni, ruajni notifikimin e hyrjes, analizoni luajtjen dhe ruajni deri te 20 luajtje lokale në browser
- Referenca e hyrjes së shkallës së shkallës nga CC0 Lichess Masters Opening Explorer me timeout i 1 sekunde, me këmbim dhe rrymë të thjeshtë
- Këmbi i mjedhës scrollon paginën normalisht mbi tabellën; vetëm Ctrl/⌘+këmbi i mjedhës zgjedh (75%–150%). Xiangqi përdor një tabellë e hollë dhe sprite të këndave të këndave të rrethuara të këndave të këndave të rrethuara

## Filloni shpejt

Instalo nga npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Zgjedhni nga origjinë:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Kontrollime: `pnpm typecheck && pnpm test`.

## Kërkesat

DeepSeek Harness desktop me modelin e konfiguruar; Node.js dhe pnpm për zhvillim.

## Notat

- AI është përdorur vetëm për selektimin e kryesoreve të lejuar dhe produksionin e shpjegimeve të mësimtarë; klienti bëhet në një listë lokale e kryesoreve të lejuar para se të luajë.
- Shkruarit e ruajtura thjeshtojnë tipin e lëndës, dhjetërat, anët, rezultatin dhe kohën — nuk kanë klave apo shkrimet e tabellës.

## Licenca & Kredite

GPL-3.0 ose më vonë. Gjendjet e rekomandimit: chess.js (BSD-2-Clause), elephantops (GPL-3.0 ose më vonë), @johnmorrisdotca/narabe (MIT); shih THIRD-PARTY-NOTICES.md.

---

Për më shumë detaje, fotografi të ekranit dhe dokumentim të plotë, shihni [README e plotë i Shqipërisë së Shqipshme](../../../README.md)

