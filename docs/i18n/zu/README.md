[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# I-DSH Board Club

I-plugin yomthombo ovulekile yokuzivocavoca umdlalo webhodi we-DeepSeek Harness (DSH) ohlanganisa i-Chess, Xiangqi (i-Chinese chess) neGomoku. Vula ibha eseceleni yeBhodi Club ukuze udlale ngokumelene nemodeli ye-DSH ehleliwe, undo, restart futhi ucele ukubuyekezwa komdlalo.

## Izici

- Injini yemithetho yendawo iqinisekisa konke ukunyakaza nesimo esiphuthumayo; i-AI ikhetha kuphela ukunyakaza okusemthethweni futhi ayikaze ibe umthombo weqiniso
- Funda ikhathalogi yomhlinzeki / imodeli esebenzayo, ukhetha umzamo omncane wokucabanga futhi usebenzise umkhawulo wamasekhondi angama-90 ngosuku lokubiza; bonisa izizathu ezifushane zokwehluleka
- Dlala njengohlangothini ngalunye, susa, uqale kabusha, gcina inothi lokuhamba, hlola imidlalo bese ugcina imidlalo engama-20 endaweni yesiphequluli
- Ukuvula ukubhekisela kwe-chess kusuka ku-CC0 Lichess Masters Opening Explorer nge-1s timeout, ukulondoloza isikhashana nokubuyela emuva okuzenzakalelayo
- Isondo le-mouse lihambisa ikhasi ngokujwayelekile phezu kwebhodi; kuphela i-Ctrl/ ⁇ +wheel zooms (75% ⁇ 150%).

## Qala Ngokushesha

Faka kusuka npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Thuthukisa kusuka umthombo:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Ukuhlola: i-`pnpm typecheck && pnpm test`.

## Izidingo

I-DeepSeek Harness ideskithophu enemodeli ekhethiwe; Node.js ne-pnpm yokuthuthukiswa.

## Amanothi

- I-AI isetshenziselwa ukukhetha kuphela ukunyakaza kwezomthetho nokukhiqiza izincazelo zokufundisa; iklayenti lifanisa nohlu lwendawo lwezokusebenza kwezomthetho ngaphambi kokudlala.
- Imidlalo egciniwe igcina kuphela uhlobo lomdlalo, ukunyakaza, uhlangothi, umphumela nesitembu sesikhathi ⁇ akukho okhiye noma izithombe zesikrini.

## Amalayisense Nezikweletu

GPL-3.0 noma kamuva. izinjini zomthetho: chess.js (BSD-2-Clause), elephantops (GPL-3.0-noma kamuva), @johnmorrisdotca/narabe (MIT); bheka THIRD-PARTY-NOTICES.md.

---

Ukuze uthole imininingwane eyengeziwe, izithombe zesikrini kanye nedokhumenti ephelele, bheka [INDLELA EYENZEKAYO Yokufunda IsiShayina Esenziwe Lula](../../../README.md)

