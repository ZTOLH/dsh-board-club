[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH valdes klubs

Atvērtā pirmkoda galda spēļu prakses spraudnis DeepSeek Harness (DSH), kas aptver šahu, Xiangqi (ķīniešu šahu) un Gomoku. Atveriet Board Club sānjoslu, lai spēlētu ar konfigurētiem DSH modeļiem, atsauktu, restartētu un pieprasītu spēļu apskatus.

## Īpaši

- Vietējo noteikumu dzinējs apstiprina katru kustību un gala stāvokli; AI izvēlas tikai no likumīgām darbībām un nekad nav patiesības avots
- Izlasa aktīvo pakalpojumu sniedzēju/modeļu katalogu, dod priekšroku zemam argumentācijas piepūlei un piemēro 90 s ierobežojumu vienam zvanam; parāda īsus neveiksmju iemeslus
- Spēlējiet kā abās pusēs, atsaukiet, restartējiet, saglabājiet kustības pierakstus, pārskatiet spēles un saglabājiet līdz 20 spēlēm lokāli pārlūkprogrammā
- Šaha sākuma atsauce no CC0 Lichess Masters Opening Explorer ar 1 s taimautu, kešatmiņu un klusu atkāpšanos
- Peles ritenītis parasti ritina lapu virs tāfeles; tikai Ctrl/⌘+riteņa tālummaiņa (75%–150%). Xiangqi izmanto koka dēli un iegultos sarkanos/melnos sprites

## Spiediet ātri

Instalēšana no npm:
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

DeepSeek Harness darbvirsma ar konfigurētu modeli; Node.js un pnpm izstrādei.

## Piezīmes

- AI tiek izmantots tikai, lai atlasītu likumīgas darbības un sagatavotu mācību paskaidrojumus; pirms spēlēšanas klients sakrīt ar vietējo likumīgo gājienu sarakstu.
- Saglabātajās spēlēs tiek glabāti tikai spēles veidi, kustības, sāni, rezultāts un laikspiedols — nav taustiņu vai galda momentuzņēmumu.

## Licences & Kredīti

GPL-3.0 vai jaunāka versija. Noteikumu dzinēji: chess.js (BSD-2-Clause), elephantops (GPL-3.0 vai jaunāka versija), @johnmorrisdotca/narabe (MIT); skatiet TREŠĀS PERSONAS-NOTICES.md.

---

Vairāk informācijas, ekrāna attēlus un pilnu dokumentāciju [Vispārējais vienkāršots ķīniešu skaitlis](../../../README.md)

