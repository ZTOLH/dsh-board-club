[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Şahmat və Oyun Klubu

DeepSeek Harness (DSH) üçün açıq mənbəli masaüstü oyun məşq plaqini: Şahmat, Syanqi (Çin şahmatı) və Qomoku. Klubun yan panelini açaraq konfiqurasiya edilmiş DSH modelləri ilə oynaya, gedişi geri ala, yenidən başlaya və oyun təhlili tələb edə bilərsiniz.

## Əsas Xüsusiyyətlər

- Yerli qayda mühərriki hər gedişi və son vəziyyəti yoxlayır; AI yalnız qanuni gedişlər seçir və heç vaxt həqiqət mənbəyi deyil
- Aktiv provayder/model kataloqunu oxuyur, aşağı əql səyinə üstünlük verir və hər çağırış üçün 90 s limit tətbiq edir; qısa xəta səbəblərini göstərir
- İki tərəfdən oynama, gedişi geri alma, yenidən başlatma, gediş qeydi, oyun təhlili və brauzerdə 20 oyunadək yerli saxlama
- CC0 Lichess Masters Opening Explorer-dən şahmat açılışları istinadı, 1 s vaxt aşımı, keş və səssiz ehtiyatla
- Taxta üzərində siçan təkəri səhifəni normal sürüşdürür; yalnız Ctrl/⌘+təkər yaxınlaşdırır (75 %–150 %). Syanqi taxta lövhə və qırmızı/qara daşlar istifadə edir

## Sürətli Başlanğıc

npm-dən quraşdırın:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Mənbədən inkişaf etdirin:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Yoxlamalar: `pnpm typecheck && pnpm test`.

## Sistem Tələbləri

Model konfiqurasiya edilmiş DeepSeek Harness Desktop; inkişaf üçün Node.js və pnpm.

## Qeydlər

- AI yalnız qanuni gediş seçmək və tədris izahı vermək üçün istifadə olunur; klient gedişi yerli qanuni gediş siyahısı ilə yoxlayır.
- Saxlanılan oyunlarda yalnız oyun növü, gedişlər, tərəf, nəticə və vaxt damğası var — açarlar və ya lövhə görüntüləri yoxdur.

## Lisenziya və Kreditlər

GPL-3.0-or-later. Qayda mühərrikləri: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); THIRD-PARTY-NOTICES.md-ə baxın.

---

Bütün detallar, ekran görüntüləri və texniki qeydlər üçün baxın [Tam Çin sənədləri](../../../README.md)

