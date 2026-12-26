[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · **Français** · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club — club de jeux de plateau

Plugin open source pour DeepSeek Harness (DSH) : échecs, xiangqi (échecs chinois) et gomoku. Le panneau latéral permet de jouer contre les modèles configurés de DSH, d'annuler, de recommencer et de demander une analyse de partie.

## Fonctionnalités principales

- Moteur de règles local valide chaque coup et la fin de partie ; l'IA ne choisit que parmi les coups légaux
- Lit le fournisseur et le modèle actifs, privilégie un effort de raisonnement faible, limite à 90 s par appel et affiche la cause de l'échec
- Choisir son camp, annuler, recommencer, conserver la notation, analyser et sauvegarder jusqu'à 20 parties dans le navigateur
- Référence d'ouvertures d'échecs via Lichess Masters Opening Explorer (CC0), timeout 1 s, cache et repli silencieux
- La molette sur le plateau fait défiler la page ; seul Ctrl/⌘+molette zoome (75 %–150 %). Xiangqi avec plateau en bois et pièces intégrées

## Démarrage rapide

Installation npm :
```sh
dsh plugin --profile desktop add dsh-board-club
```
Développement depuis les sources :
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<chemin absolu du clone>"
```
Vérifications : `pnpm typecheck && pnpm test`.

## Prérequis

DeepSeek Harness desktop avec un modèle configuré ; Node.js et pnpm pour le développement.

## Notes

- L'IA ne sert qu'à choisir un coup légal et à produire des explications ; le client ne joue qu'après correspondance exacte avec la liste locale.
- Les sauvegardes contiennent uniquement type de jeu, coups, camp, résultat et date — aucune clé ni capture du plateau.

## Licence et crédits

GPL-3.0-or-later. Moteurs : chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT) ; voir THIRD-PARTY-NOTICES.md.

---

Pour tous les détails, captures et notes techniques, voir [Documentation complète en chinois](../../../README.md)
