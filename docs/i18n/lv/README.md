[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH valdes klubi

Atvērtā burtiskajā klubā spēlē pret konfigurētiem DSH modeļiem, atceļ, atjaunot un pieprasīt spēles pārskatos.

## Īpaši

- Lokālās regulēšanas mehānisms apstiprina katru kustību un terminālu stāvokli; AI izvēlas tikai no juridiskajām kustībām un nekad nav patiesības avots
- Skaidro aktīvo pakalpojumu sniedzēja/modela katalogu, izvēlas nelielu pamatojumu un piemēro 90 sekundes robežvērtību par dzēngu; norāda īpatnīgus kļūdas iemeslus
- Spēlēt kā divi puses, atcelt, atjaunot, saglabāt kustības notāciju, pārskatīt spēles un uzglabāt līdz 20 spēles vietējā brauzē
- Šahas atvēršanas atsauce no CC0 Lichess Masters Opening Explorer ar 1 s timesaudu, kaseru un klusā atkāpi
- Pērka velosipēds parasti pārklā platformu; tikai Ctrl/ ⁇ +velosipēda zooms (75% ⁇ 150%). Xiangqi izmanto koksnes velosipēdu un iesildītu sarkano/slauku stiklu spritu

## Spiediet ātri

Installacija no npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Izveido no avots:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
`pnpm typecheck && pnpm test`.

## Prasības

DeepSeek Harness dators ar konfigurētu modeli; Node.js un pnpm izstrādei.

## Piezīmes

- AI tiek izmantota tikai juridisko kustību atlasīšanai un mācības izskaidrojumiem; klientam pirms spēlēšanas ir jāpiemēro vietējā juridiskā kustības saraksts.
- Izsludinātas spēles glabā tikai spēle tipa, kustības, puses, rezultāta un laika zīmju ⁇ bez klavieru vai skrīves.

## Licences & Kredīti

GPL-3.0 vai vēlāk. Regulācijas motori: chess.js (BSD-2-Clause), elephantops (GPL-3.0- vai vēlāk), @johnmorrisdotca/narabe (MIT); skatīt THIRD-PARTY-NOTICES.md.

---

Vairāk informācijas, ekrāna attēlus un pilnu dokumentāciju [Vispārējais vienkāršots ķīniešu skaitlis](../../../README.md)

