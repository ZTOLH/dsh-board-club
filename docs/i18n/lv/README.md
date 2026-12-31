[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH valdes klubs

Atvērtas kodola spēle par DeepSeek Harness (DSH), kas aptver šahs, Xiangqi (kīnīšu šahs) un Gomoku. Atveriet Bordkluba sānu lādi, lai spēlētu pret konfigurētiem DSH modeļiem, atcelt, atsākt un pieprasīt spēles pārskatus.

## Īpaši

- Vietējo noteikumu dzinējs apstiprina katru kustību un termināla stāvokli; AI izvēlas tikai no likumīgām kustībām un nekad nav patiesības avots
- Lasīt aktīvo pakalpojumu sniedzēja/modelu katalogu, dod priekšroku nelielai domāšanas spējai un piemēro 90 sekundes maksimumu uz vienu zvanu; skaidri norāda kļūdas iemeslus
- Spēlējiet kā jebkura puse, atkārtot, atsākt, saglabāt kustības atzīmēšanu, pārskatīt spēles un saglabāt līdz 20 spēļu vietējā brauciena
- Šahs atklāšanas atsauce no CC0 Lichess Masters Opening Explorer ar 1 s laika beigu, kašēšanu un klusīgu atlaižu
- Siangqi izmanto koka plāksni un iespiestu sarkanu / melno gabaliņu sprites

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
Pārbaudes: `pnpm typecheck && pnpm test`.

## Prasības

DeepSeek Harness darba pults ar konfigurētu modeli; Node.js un pnpm attīstībai.

## Piezīmes

- AI tiek izmantots tikai, lai izraudzītu likumīgas kustības un ražotu mācību paskaidrojumus; klients pirms spēles atbilst vietējam likumīgo kustību sarakstam.
- Uzglabātās spēles glabā tikai spēles tipu, kustības, pusi, rezultātu un laika zīmogu ⁇ nav atslēgas vai spēļu galda attēlus.

## Licences & Kredīti

GPL-3.0-vai vēlāk. Noteikumu dzinēji: chess.js (BSD-2-Clause), elephantops (GPL-3.0 vai vēlāk), @johnmorrisdotca/narabe (MIT); skatīt THIRD-PARTY-NOTICES.md.

---

Vairāk informācijas, ekrāna attēlus un pilnu dokumentāciju [Vispārējais vienkāršots ķīniešu skaitlis](../../../README.md)

