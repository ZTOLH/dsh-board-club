[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# ДШХ-м и зэгухьэныгъэм

Iэмал имыIэу плIанэт- блэкIаджэ щызыгъэхьэзыр DeepSeek Harness (DSH) -м и деж, щэхухэр, Xiangqi (щыхуэжыж) икIи Gomoku. Дыгъуасэ дригъэблэгъащ Board Club sidebar -р зэдагъэкIыну DSH-м я къэхутэныгъэхэр, зэран зэрыхуэхъуну, къызэрызэдгъэпэщынрэ зыхищIэ джэгукIэм теухуа рецензиехэр.

## Iэмалхэр

- Локальнэ уэрамхэм я Iэмалхэр зыIэригъэхьам ипкъ иткIэ, зэIущIэ-зэIузыужь псори икIи терминалым щыIэ щIыкIэр къалъытэ; AI-р текIуэныгъэ зиIэ зэIукIэхэм ящыщщ къигъэувыр икIэ абы фIыуэ елъагъу
- ЩIэупщIэхэр
- Зэдахьэх 20-м нэс зиIэ джэгугъуэхэм, яужь итщ, ебгъэрыкIуэщ, зыхищIэн хуейщ зэIущIэр, къэбгъэлъэгъуэну
- Шахмат ужькIэ и Iуэхутхьэбзэр CC0 Lichess Masters Opening Explorer-м щыщщ, 1 с-рэ зи фIэщ мыхъуу, зыхищIэу икIи тынш дыдэу
- Маус ужькIэ пэжагъым щIэкIын хуейщ, ауэ Ctrl/⌘+уэскIэ ужькъыкIыу зегъэужьынущ (75%-150%). Xiangqi-м и Iэмалхэр: шыу бгъуфIэ, цIыIукIа/зэшхауэ пычыгъуэхэм я шприты

## ПIалъэ кIэщIым и щыхьэт

Инсталлировать с npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
IуэрыIуатэм щыщ:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
ТекIуэныгъэщ: `pnpm typecheck && pnpm test`.

## Iэмалхэр

DeepSeek IэщIагъэлIым и лэжьэкIэ щIыIэр зыIыгъа модель-кIэ; Node.js икIи pnpm дэзыужьынымкIэ.

## НэхъыщIэ

- AI-р щылажьэрт текIуэныгъэ хуитхэр зыхищIэн папщIэ икIи щыхьэт техъуэ хъыбархэм ягъэхьэзырын щхьэкIэ; клиентыр зэхыхьэрт екIуэкIым и тетыгъуэм и дежкIэ.
- Зэувэ джэдыкIэхэр яхъумэ Iыхьэ, зэIущIэм и лъэныкъуэкIэ, и ехъулIэныгъэкIи икIи и зэманыр — кIуэцIхэр е борд щыхьэт тохъуэхэри.

## Лицензэ & Iуэхутхьэбзэхэр

GPL-3.0-or-later. Rule engines: chess.js (BSD-2-Clause), elephantops (GPL- 3. 0- or later), @johnmorrisdotca/narabe (MIT); see THIRD-PARTY-NOTICES.md

---

Iэмал куэдкIэ, щыхьэт техъуэ документацием и здымахуэм папщIэ пхигъэкIын хуейщ [IэщIагъэлIхэр](../../../README.md)

