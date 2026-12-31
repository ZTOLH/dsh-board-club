[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Odporni plugin za prakso igre na ploščah za DeepSeek Harness (DSH), ki vključuje šah, xiangqi (kineski šah) in gomoku. Odpri stran Board Club za igro proti konfiguriranim DSH modelom, ponovite, ponovno začnite in zahtevajte pregled igre.

## Značilnosti

- Lokalni pravilni motor preverja vsak pohod in konec igre; AI izbere le legalne poteze in nikoli ni izvor resnosti
- Prebere katalog aktivnega posrednika/načina, prednostno uporablja manjši razlog za razmišljanje in vključuje limit 90 sekund po povzročanju; prikazuje koncizne razloge neuspeha
- Igrajte kot eno stran, ponovite, ponovno začnite, shranite notacijo potez, pregledajte igre in shranite do 20 lokalnih igr v brskalniku
- Vodnik za odprto počasno začetek iz CC0 Lichess Masters Opening Explorer z 1 s časovnim limitom, predvidenim cache in nezaznanim prehodom
- Zavrti miške normalno prehaja po strani nad ploščo; le s Ctrl/⌘+zavrti se zmanjša (75%–150%). Xiangqi uporablja drevo in vgrajene črtovalne slike rdečih in modrih kamenov

## Hitro začetek

Namestite iz npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Razvijte iz viru:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Preverjanje: `pnpm typecheck && pnpm test`.

## Zahteve

DeepSeek Harness desktop s konfiguriranim modelom; Node.js in pnpm za razvoj.

## Opombe

- AI se uporablja le za izbiro pravilnih potez in ustvarjanje objašnjevanj za učenje; klient primerjava z lokalno seznamom pravilnih potez pred igro.
- Shranih igr sprožajo samo tip igre, poteze, stran, rezultat in časovni žarek — brez ključev ali snimki plošč.

## Licenca in krediti

GPL-3.0 ali kasnejše. Vodilni sistemi: chess.js (BSD-2-Clause), elephantops (GPL-3.0 ali kasnejše), @johnmorrisdotca/narabe (MIT); glej THIRD-PARTY-NOTICES.md.

---

Za več podrobnosti, zaslone in celotno dokumentacijo glejte [Celotna preprosta kitajska README](../../../README.md)

