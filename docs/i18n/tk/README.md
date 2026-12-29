[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

DeepSeek Harness (DSH) üçin Chess, Xiangqi (Çin şahmatı) Gomoku 

## Öňki aýratynlyklar

- Yerli qaydalar motorı hər bir hərəkət və son halı təsdiqləyir; AI yalnız qəbul edilən hərəkətlərdən seçir və doğruluq kaynayılmaz
- Aktiv provider/model kataloğını okuyur, az düşünme çəkisini tənzimləyir və əmrlər üçün 90 saniyə limiti qoyur; qısa səbəblərni göstərir
- Yg, 
- CC0 Lichess Masters Opening Explorer 1 -, - 
- Mous wheel sayı 100%-150% arası 75%-150% təşkil edir; Xiangqi yaxın təşkil edilir və qırmızı/qırmızı qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qələm qələmli qə

## Tizden başlamak

npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Kaynaqdan təşkil et:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Yekinlər: `pnpm typecheck && pnpm test`.

## Çykgytlar

DeepSeek Harness desktop, model qurulmuş; əməliyyat üçün Node.js və pnpm.

## Ýapyklamalar

- AI yalnız qanunlar üzrə hərəkətləri seçib və təlim məlumatlarını yaratır; oynama öncə lokal qanun hərəkət listi ilə müqayisə olunur.
- Saqlanmış oyunlar yalnız oyun növü, hərəkətlər, tərəf, nəticə və saat məlumatlarını saxlayır — klawish və ya qurultu şəkiləri yoxdur.

## Lisans we kreditler

GPL-3.0 və ya daha sonrayı. Qaydalar motorları: chess.js (BSD-2-Clause), elephantops (GPL-3.0 və ya daha sonrayı), @johnmorrisdotca/narabe (MIT); ən çox istifadə olunan üçün THIRD-PARTY-NOTICES.md.

---

Galyberse - de, bu barada köpräk bilmek üçin [Gümraçlanan Çinçe okamak](../../../README.md)

