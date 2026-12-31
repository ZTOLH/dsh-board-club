[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Mokhatlo oa DSH Board

Plugin ea papali e bulehileng ea papali ea boto bakeng sa DeepSeek Harness (DSH) e koahelang Chess, Xiangqi (Chess ea China) le Gomoku. Bula lehlakore la lehlakoreng la Club ho bapala khahlanong le mefuta ea DSH e hlophisitsoeng, hlakola, qala bocha le ho kopa litlhahlobo tsa papali.

## Likarolo

- Enjene ea melao ea lehae e netefatsa motsamao o mong le o mong le boemo ba ho qetela; AI e khetha feela ho tloha metsamaong ea molao mme ha ho mohla e leng mohloli oa 'nete
- Bala e sebetsang mofani wa thepa / ea mohlala thathamisang boitsebiso, o khetha ho tlaase mabaka boiteko le e sebelisa 90 metsotsoana ka pitso moedi; bontša khutšoanyane hloleha mabaka a
- Bapala ka lehlakoreng le leng, hlakola, qala bocha, boloka notation ea motsamao, hlahloba lipapali 'me u boloke ho fihlela lipapali tse 20 sebakeng sa heno ho sebatli
- Ho bula chess ho tsoa CC0 Lichess Masters Opening Explorer ka 1 s timeout, caching le silent fallback
- Mouse wheel e phetla leqephe ka tloaelo ho feta boto; ke Ctrl / ⁇ + li-zoom tsa lebili feela (75% ⁇ 150%). Xiangqi o sebelisa boto ea lehong mme a kenya likotoana tse khubelu / tse ntšo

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

- AI e sebelisoa feela ho khetha mehato ea molao le ho hlahisa litlhaloso tsa thuto; moreki o bapisa khahlanong le lenane la sebaka sa molao pele a bapala.
- Lipapali tse bolokiloeng li boloka feela mofuta oa papali, ho tsamaea, lehlakore, sephetho le setempe sa nako ⁇ ha ho na linotlolo kapa litšoantšo tsa boto.

## Laesense & Likoloto

GPL-3.0-kapa hamorao. Melao ea melao: chess.js (BSD-2-Clause), elephantops (GPL-3.0 kapa hamorao), @johnmorrisdotca/narabe (MIT); bona THIRD-PARTY-NOTICES.md.

---

Bakeng sa lintlha tse eketsehileng, litšoantšo tsa skrini le litokomane tse feletseng, sheba [README e Feletseng ea Sechaena se Bonolo](../../../README.md)

