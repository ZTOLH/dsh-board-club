[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · **Azərbaycan** · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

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

Bütün detallar, ekran görüntüləri və texniki qeydlər üçün baxın [Tam Çin sənədləri](README.md)

