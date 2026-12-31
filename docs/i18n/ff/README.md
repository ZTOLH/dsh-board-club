[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Ɗuum woni ɓesngu-ɓesngu-ngurgal jokkondiral jokkondiral dowla ngam DeepSeek Harness (DSH) hawtaade Chess, Xiangqi (Chess Chinese) e Gomoku. Furu jokkondiral boordi Club to jokkondirgol modelle DSH haɓɓiiɗe, firo, fuɗɗitaaki e ɗaɓɓude no ɓe njotiri jokkondire.

## Feddeeji

- L' mootore e nder nokku ɗon holla ko fuɗɗii e dowla; AI ɗon suɓo tan daga nder kuuɗe ɗe sariya waɗi, nden walaa gooŋgaaku
- Njaɓɓo ko'e jaaynde/maandu ɗon huutora, o yiɗi ɓesngu faamuki e waɗugo dabare 90 s ngam nodda; holla daliilaji ɗi mbaawataa
- Play dow go'o, reboot, jaɓɓude, jokkude notation, reviewing games e rokkata haa 20 game ha nokku nder browser
- Firo fuɗugo fuɗugo daga CC0 Lichess Masters Opening Explorer bee 1 s timeout, caching e silent fallback
- Mouse wheel scrolls page dow laamaare; Ctrl/ ⁇ +wheel zooms tan (75% ⁇ 150%). Xiangqi huutoroo laamaare wood e ɓesngu cembiɗɗo/leɓu

## Fedde fuɗɗam

Wondirde diga npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Ɓamta diga fuɗɗam:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Cekki: `pnpm typecheck && pnpm test`.

## Kootol

DeepSeek Harness desktop be model haɓɓii; Node.js e pnpm ngam ɓamtaare.

## Nootaaji

- AI huutoroo tan ngam suɓugo jokkondirɗe kiita e waɗugo baylitol ekkitinol; jaayndiyanke ɗon haɓa dow limgal jokkondirɗum kiita yeeso.
- Ciwɗi ɗi ɗon hoola tan ko no ciwri, jokkondirɗe, ɓaawo, jaaynde e sahaa ⁇ walaa keyji koo fotooji dow laato.

## License & Credits

GPL-3.0 ko ɓaawo. Lataji jannde: chess.js (BSD-2-Clause), elephantops (GPL-3.0-ko ɓaawo), @johnmorrisdotca/narabe (MIT); ndaari THIRD-PARTY-NOTICES.md.

---

Ngam ɓeydiindi, fotooji e dokimintaaji fuu, ndaaruki [Fulfulde README Chinese Simplified](../../../README.md)

