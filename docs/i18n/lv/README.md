[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Atvieglojuma plugins, kas palīdz veidot šahu, Xiangqi (kinesu šahu) un Gomoku spēles DeepSeek Harness (DSH) sistēmā. Atvērt Board Club pārēju sānu paneli, lai spēlētu pret konfigurētajiem DSH modeliem, atceltu, atkārtotu spēli un pieprasītu spēles novērtējumu.

## Īpaši

- Lokālā noteikumu sistēma pārbauda katru kārtu un beigu stāvokli; AI izvēlējas tikai no legalām kārtām un nevar būt patiesības avots
- Lasīt aktīvo nodrošinātāja/modelu katalogu, preferē nelielu izpratnes strādājumu un piešķir 90 sekundes uz apsvešanu; parāda vienkāršus neveiksmes iemeslus
- Spēlējiet abos puses, atceliet, atkārtojiet, saglabājiet kārtu notāciju, novērtējiet spēles un saglabājiet līdz 20 spēlēm vietējās brīvās izpildes
- Šahu atvēršanas referenca no CC0 Lichess Masters Opening Explorer ar 1 sekundes laiku, kā arī kārtošanu un tukšu atgriešanu
- Mīkla rādītājs normāli pārvieto lapu virzienā uz šahas plakni; tikai Ctrl/⌘+mīkla pārveido (75%–150%). Xiangqi izmanto dēļu plakni un ievietotus redzamos/sarkano kārtu sprite

## Spiediet ātri

Instalēt no npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Izstrādāt no avota:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Izmērījumi: `pnpm typecheck && pnpm test`.

## Prasības

DeepSeek Harness desktop ar iestatītu modelu; Node.js un pnpm attīstībai.

## Piezīmes

- AI tiek izmantots tikai lai izvēlētu juridiskos kārtības un veidotu mācību izskaidrojumus; klienta kārtība pārbauda pret vietējo juridisko kārtību sarakstu pirms spēles.
- Saturētās spēles saglabā tikai spēles veidu, kārtības, puses, rezultātu un laiku — nav atslēgu vai šķirņu sniepšanas attēliem.

## Licences & Kredīti

GPL-3.0 vai vēlāk. Regulas ieraksti: chess.js (BSD-2-Clause), elephantops (GPL-3.0 vai vēlāk), @johnmorrisdotca/narabe (MIT); skatīt THIRD-PARTY-NOTICES.md.

---

Vairāk informācijas, ekrāna attēlus un pilnu dokumentāciju [Vispārējais vienkāršots ķīniešu skaitlis](../../../README.md)

