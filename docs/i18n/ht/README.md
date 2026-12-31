[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Plugin ouvèt pou pratik ak jwenn pou DeepSeek Harness (DSH) ki kapab jou Chess, Xiangqi (chess kòt) ak Gomoku. Ouvre kote Board Club pou jou kontra modèl konfigye nan DSH, annale, reanm, ak demande review pou jwenn.

## Karakteristik

- Mekanizm lokal pou validye tout mwa ak etat terminal; AI se genyen pou chwazi mwa lèt ak pa genyen kote sòt
- Lit nivo aktif pou provider/modèl, prèfere nivo ki genyen pase fòs ak limit 90 s pou kote, ak mèt konpren ak fèt konpren
- Jou ak lòt kote, annale, reanm, kote notasyon mwa, review jwenn ak genyen jwenn pou 20 jwenn nan navigasyon
- Referans pou ouverture Chess nan Lichess Masters Opening Explorer (CC0) ak timeout 1 s, kach pou fèt ak fèt silan
- Kòm kote mwa se genyen pou scroll page ak mwa nan jwenn; se kote Ctrl/⌘+mwa pou zoom (75%–150%). Xiangqi genyen pèmèt kote ak sprite kote red/black

## Kòmanse rapid

Instale nan npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Dévelopman nan sòs:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Kote: `pnpm typecheck && pnpm test`.

## Rechèch

DeepSeek Harness desktop ak yon modele konfigye; Node.js ak pnpm pou developman.

## Nòt

- AI te fèt pou seleksyonn mwa lègal ak prodwòs eksplanasyon pou ensi; klèyen kote te match ak liste mwa lègal lokal avan jwenn.
- Jèk mwa genyen se tip, mwa, kote, rezilta ak tèmpan — pase kòt oswa ekran.

## Lisans & Kredi

GPL-3.0 oswa plus. Sèl kote: chess.js (BSD-2-Clause), elephantops (GPL-3.0 oswa plus), @johnmorrisdotca/narabe (MIT); vèye THIRD-PARTY-NOTICES.md.

---

Pou plis detay, ekran ak dokiman konplè, gade [README Chinwa Senplifye konplè](../../../README.md)

