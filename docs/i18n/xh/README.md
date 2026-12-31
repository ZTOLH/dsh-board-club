[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Iqela leBhodi yeDSH

Umthombo ovulekileyo womdlalo webhodi yebhodi yokuziqhelanisa ne-DeepSeek Harness (DSH) egubungela i-Chess, Xiangqi (i-chess yaseTshayina) kunye neGomoku. Vula ibha esecaleni yeBhodi yeKlabhu ukuze udlale ngokuchasene neemodeli ze-DSH ezilungelelanisiweyo, urhoxise, uqalise kwakhona kwaye ucele uphononongo lomdlalo.

## Iimpawu

- Injini yemithetho yendawo iqinisekisa intshukumo nganye kunye nemeko yesiphelo; I-AI ikhetha kuphela kwiintshukumo zomthetho kwaye ayisoze ibe ngumthombo wenyaniso
- Ufunda ikhathalogu yomnikezeli/umzekelo osebenzayo, ukhetha umzamo ophantsi wokuqiqa kwaye usebenzise umda we-90 s ngefowuni nganye; ubonisa izizathu zokungaphumeleli ngokucacileyo
- Dlala njengalo naliphi icala, phinda, qalisa kwakhona, gcina intshukumo yokubhalwa, uphonononge imidlalo kwaye ugcine ukuya kuthi ga kwimidlalo engama-20 ekuhlaleni kwisikhangeli
- Isalathiso sokuvula i-chess esivela kwiCC0 Lichess Masters Opening Explorer kunye ne-1 s yexesha lokuphumla, ukugcinwa kwe-caching kunye nokubuyela umva okuthuleyo
- Isondo legundwane ligqogqa iphepha ngesiqhelo phezu kwebhodi; kuphela i-Ctrl / ⁇ + isondo lisondeza (75% ⁇ 150%). I-Xiangqi isebenzisa ibhodi yeplanga kunye neziqwenga ezibomvu / ezimnyama

## Qalisa Ngokukhawuleza

Faka ukusuka kwi npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Ukuphuhlisa ukusuka kumthombo:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Uvavanyo: `pnpm typecheck && pnpm test`.

## Iimfuno

Idesktop ye-DeepSeek Harness kunye nemodeli ehleliweyo; i-Node.js kunye ne-pnpm yophuhliso.

## Amanqaku

- I-AI isetyenziselwa kuphela ukukhetha iintshukumo ezisemthethweni kunye nokuvelisa iinkcazo zokufundisa; umxhasi uhambelana noluhlu lwasekhaya olusemthethweni ngaphambi kokudlala.
- Imidlalo egciniweyo igcina kuphela uhlobo lomdlalo, iintshukumo, icala, isiphumo kunye nesitampu sexesha ⁇ akukho ziqhosha okanye iifoto zebhodi.

## Iilayisensi & iikhredithi

GPL-3.0-okanye kamva. Iinjini zokulawula: chess.js (BSD-2-Clause), elephantops (GPL-3.0 okanye kamva), @johnmorrisdotca/narabe (MIT); jonga THIRD-PARTY-NOTICES.md.

---

Ukuze ufumane iinkcukacha ezingakumbi, imifanekiso yesikrini kunye namaxwebhu apheleleyo, bona [INDLELA Yokufunda IsiTshayina EYONKE](../../../README.md)

