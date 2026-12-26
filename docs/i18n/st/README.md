[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Sehlopha sa Boto ea DSH

Phallo e bulehileng ea papali ea boikoetliso bakeng sa DeepSeek Harness (DSH) e koahelang Chess, Xiangqi (Chinese chess) le Gomoku. Bula bareng ea lehlakore la Board Club ho bapala khahlanong le mefuta e hlophisitsoeng ea DSH, hlakola, qala bocha le ho kopa litlhahlobo tsa papali.

## Likarolo

- Enjene ea melao ea sebakeng seo e tiisa motsamao o mong le o mong le boemo bo ka sehloohong; AI e khetha feela ho tloha mekhoeng ea molao 'me ha ho mohla e leng mohloli oa' nete
- Bala lethathamo la mofani/moetso o sebetsang, khetha boiteko bo fokolang ba ho nahana le ho sebelisa moeli oa metsotsoana e 90 ka mohala; bontša mabaka a hlakileng a ho hloleha
- Bapala ka lehlakoreng le leng, hlakola, qala bocha, boloka lintlha tsa ho tsamaea, hlahloba lipapali 'me u boloke lipapali tse 20 sebakeng sa hau sebatli
- Referense ea ho bula chess ho tsoa ho CC0 Lichess Masters Opening Explorer e nang le nako ea 1 s, caching le silent fallback
- Mouse wheel e phetla leqephe ka tloaelo holim'a boto; ke Ctrl/ ⁇ +wheel zooms feela (75% ⁇ 150%). Xiangqi o sebelisa boto ea lehong le li-sprites tse khubelu / tse ntšo tse kenyelelitsoeng

## Qala ka Potlako

Ho kenya ho tloha npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Ho ntshetsa pele ho tloha mohloling:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Litlhahlobo: `pnpm typecheck && pnpm test`.

## Litlhoko

DeepSeek Harness desktop e nang le mohlala o hlophisitsoeng; Node.js le pnpm bakeng sa nts'etsopele.

## Litokomane

- AI e sebelisoa feela ho khetha mehato ea molao le ho hlahisa litlhaloso tsa thuto; moreki o bapisa lethathamo la lehae la ho tsamaea ka molao pele a bapala.
- Lipapali tse bolokiloeng li boloka feela mofuta oa papali, ho tsamaea, lehlakore, sephetho le nako ea nako ⁇ ha ho na linotlolo kapa litšoantšo tsa boto.

## Laesense & Likoloto

GPL-3.0 kapa hamorao. li-engines tsa molao: chess.js (BSD-2-Clause), elephanttops (GPL-3.0-kapa hamorao), @johnmorrisdotca/narabe (MIT); bona THIRD-PARTY-NOTICES.md.

---

Bakeng sa lintlha tse eketsehileng, litšoantšo tsa skrini le litokomane tse feletseng, sheba [README e Feletseng ea Sechaena se Bonolo](../../../README.md)

