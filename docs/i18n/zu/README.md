[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Iqembu leBhodi ye-DSH

I-plugin yomthombo ovulekile yokuzijwayeza umdlalo webhodi ye-DeepSeek Harness (DSH) ehlanganisa i-Chess, Xiangqi (chess yaseChina) neGomoku. Vula ibha eseceleni yeBhodi Club ukuze udlale ngokumelene namamodeli we-DSH ahleliwe, ukhansele, uqale kabusha futhi ucele ukubuyekezwa komdlalo.

## Izici

- Injini yemithetho yendawo iqinisekisa konke ukunyakaza nesimo sokugcina; I-AI ikhetha kuphela kusuka ekuhambeni okusemthethweni futhi ayikaze ibe ngumthombo weqiniso
- Ifunda ikhathalogi yomhlinzeki / imodeli esebenzayo, ithanda umzamo ophansi wokucabanga futhi isebenzisa umkhawulo wamasekhondi angama-90 ngokubiza ngakunye; ikhombisa izizathu ezifingqiwe zokwehluleka
- Dlala noma yiluphi uhlangothi, phenduka, qala kabusha, gcina inothi lokuhamba, ubuyekeze imidlalo bese ugcine kuze kufike emidlalweni engama-20 endaweni yangakini kusiphequluli
- I-CC0 Lichess Masters Opening Explorer enesikhathi sokuphumula esingu-1 s, ukulondolozwa kwesikhashana kanye nokubuyela emuva okuthulile
- Isondo legundane liskrola ikhasi ngokujwayelekile phezu kwebhodi; kuphela Ctrl/⌘+ukusondeza kwamasondo (75%–150%). I-Xiangqi isebenzisa ibhodi lokhuni kanye nezingcezu ezibomvu/ezimnyama ezishunyekiwe

## Qala Ngokushesha

Faka kusuka ku-npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Ukuthuthukisa kusukela emthonjeni:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Ukuhlola: `pnpm typecheck && pnpm test`.

## Izidingo

Ideskithophu ye-DeepSeek Harness enesimodeli esihleliwe; i-Node.js ne-pnpm yokuthuthukiswa.

## Amanothi

- I-AI isetshenziselwa kuphela ukukhetha ukunyakaza okusemthethweni nokukhiqiza izincazelo zokufundisa; iklayenti lihambisana nohlu lwasendaweni lokuhamba ngokusemthethweni ngaphambi kokudlala.
- Imidlalo elondoloziwe igcina kuphela uhlobo lomdlalo, ukunyakaza, uhlangothi, umphumela kanye nesitembu sesikhathi — abekho okhiye noma izifinyezo zebhodi.

## Amalayisense Nezikweletu

I-GPL-3.0 noma kamuva. Izinjini zokulawula: chess.js (BSD-2-Clause), elephantops (GPL-3.0, noma kamuva), @johnmorrisdotca/narabe (MIT); bheka i-THIRD-PARTY-NOTICES.md.

---

Ukuze uthole imininingwane eyengeziwe, izithombe zesikrini kanye nedokhumenti ephelele, bheka [INDLELA EYENZEKAYO Yokufunda IsiShayina Esenziwe Lula](../../../README.md)

