[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Plugin e bulehileng ea papali ea boto bakeng sa DeepSeek Harness (DSH) e koahelang Chess, Xiangqi (Chess ea Chaena) le Gomoku. Bula lehlakore la lehlakoreng la Board Club ho bapala khahlanong le mefuta ea DSH e hlophisitsoeng, hlakola, qala bocha 'me u kope litlhahlobo tsa papali.

## Likarolo

- Enjene ea melao ea lehae e netefatsa motsamao o mong le o mong le boemo ba ho qetela; AI e khetha feela ho tloha metsamaong ea molao mme ha ho mohla e leng mohloli oa 'nete
- E bala lethathamo le sebetsang la mofani/mohlala, e khetha boiteko bo fokolang ba ho beha mabaka 'me e sebelisa moeli oa metsotsoana e 90 ka mohala; e bonts'a mabaka a hlakileng a ho hloleha
- Bapala ka lehlakoreng le leng, hlakola, qala bocha, boloka notation ea motsamao, hlahloba lipapali 'me u boloke lipapali tse fihlang ho 20 sebakeng sa heno ho sebatli
- Chess bula ya referense ho tloha CC0 Lichess Masters Opening Explorer le 1 s nako, caching le se khutsitseng fallback
- Mouse wheel e phetla leqephe ka mokhoa o tloaelehileng holim'a boto; ke Ctrl / ⁇ + li-zoom tsa lebili feela (75% ⁇ 150%). Xiangqi o sebelisa boto ea lehong mme a kenya likotoana tse khubelu / tse ntšo

## Qala ka Potlako

Kenya ho tloha npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Ntlafatsa ho tloha mohloling:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Litlhahlobo: `pnpm typecheck && pnpm test`.

## Litlhoko

DeepSeek Harness desktop e nang le mohlala o hlophisitsoeng; Node.js le pnpm bakeng sa nts'etsopele.

## Litokomane

- AI e sebelisetsoa feela ho khetha mehato ea molao le ho hlahisa litlhaloso tsa thuto; moreki o bapisa khahlanong le lenane la lehae la ho tsamaea ka molao pele a bapala.
- Lipapali tse bolokiloeng li boloka feela mofuta oa papali, motsamao, lehlakore, sephetho le setempe sa nako ⁇ ha ho na linotlolo kapa litšoantšo tsa boto.

## Laesense & Likoloto

GPL-3.0-or-later. Rule engines: chess.js (BSD-2-Clause), elephantops (GPL-3.0 -or-later), @johnmorrisdotca/narabe (MIT); bona THIRD-PARTY-NOTICES.md.

---

Bakeng sa lintlha tse eketsehileng, litšoantšo tsa skrini le litokomane tse feletseng, sheba [README e Feletseng ea Sechaena se Bonolo](../../../README.md)

