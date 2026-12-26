[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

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

Pour tous les détails, captures et notes techniques, voir [Documentation complète en chinois](README.md)
