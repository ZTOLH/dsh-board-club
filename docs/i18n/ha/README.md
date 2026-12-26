[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club — Kulob ɗin Wasannin Allo

Kayan aiki na buɗaɗɗen tushe don horar da wasannin allo don DeepSeek Harness (DSH): Chess, Xiangqi (chess na Sin) da Gomoku. Buɗe gefen Board Club don wasa da samfurin DSH da aka saita, soke mataki, sake farawa da neman bitar wasan.

## Manyan Siffofi

- Injin dokokin gida yana tabbatar da kowane mataki da yanayin ƙarshe; AI yana zaɓar daga matakan halal kawai kuma ba shi ne tushen gaskiya ba
- Yana karanta jerin mai bayarwa/samfurin da ke aiki, yana fifita ƙarancin reasoning effort kuma yana sanya iyakar 90 s kowace kira; yana nuna dalilin gazawar a takaice
- Wasa a kowace gefe, soke mataki, sake farawa, adana rubutun matakai, bitar wasanni da adana wasanni har 20 a gida a cikin burauza
- Nassoshin buɗewar Chess daga CC0 Lichess Masters Opening Explorer tare da lokacin jira na 1 s, ajiya da maye gurbin shiru
- Gurin linjila a kan allo yana gungura shafuwa yadda ya saba; kawai Ctrl/⌘+guri yana ƙarawa (75%–150%). Xiangqi yana da allon itace da guntunan ja/baki da aka haɗa

## Fara Da Sauri

Shigar daga npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Haɓaka daga tushe:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Dubawa: `pnpm typecheck && pnpm test`.

## Abubuwan Da Ake Bukata

DeepSeek Harness na kwamfuta tare da samfurin da aka saita; Node.js da pnpm don haɓakawa.

## Bayanan Kula

- AI ana amfani da shi ne kawai don zaɓar mataki na halal da bayanin koyarwa; shirin yana daidaita da jerin matakan halal na gida kafin ya buga.
- Wasannin da aka adana suna ɗauke da nau'in wasa, matakai, gefe, sakamako da lokaci kawai — babu maɓalli ko hoton allo.

## Lasisi da Godiya

GPL-3.0-or-later. Injin dokoki: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); duba THIRD-PARTY-NOTICES.md.

---

Don cikakkun bayanai, hotunan allo da bayanan fasaha, duba [Cikakken Takardar Sinanci](../../../README.md)

