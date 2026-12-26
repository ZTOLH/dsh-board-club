[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · **فارسی (ایران)** · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# DSH Board Club — باشگاه بازی‌های رومیزی

افزونه متن‌باز تمرین بازی‌های رومیزی برای DeepSeek Harness (DSH): شطرنج، شیانگ‌چی (شطرنج چینی) و گوموکو. نوارکناری Board Club را باز کنید تا با مدل پیکربندی‌شده DSH بازی کنید، عقب‌گرد، شروع مجدد و درخواست بررسی بازی.

## ویژگی‌های اصلی

- موتور قواعد محلی هر حرکت و وضعیت پایانی را اعتبارسنجی می‌کند؛ AI تنها از حرکات مجاز انتخاب می‌کند و منبع حقیقت نیست
- فهرست ارائه‌دهنده/مدل فعال را می‌خواند، reasoning effort کمتر را ترجیح می‌دهد و محدودیت 90 s برای هر فراخوان می‌گذارد؛ دلیل کوتاه شکست را نشان می‌دهد
- بازی از هر دو طرف، عقب‌گرد، شروع مجدد، نگه‌داری یادداشت حرکات، بررسی بازی و ذخیره تا 20 بازی به‌صورت محلی در مرورگر
- مرجع افتتاحیه شطرنج از CC0 Lichess Masters Opening Explorer با مهلت 1 s، حافظه نهان و بازگشت بی‌صدا
- چرخ ماوس روی تخته به‌طور معمول صفحه را پیمایش می‌کند؛ تنها Ctrl/⌘+چرخ بزرگ‌نمایی می‌کند (75%–150%). شیانگ‌چی تخته چوبی و مهره‌های سرخ/سیاه داخلی دارد

## شروع سریع

نصب از npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
توسعه از منبع:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
بررسی‌ها: `pnpm typecheck && pnpm test`.

## نیازمندی‌های سیستم

DeepSeek Harness رومیزی با مدل پیکربندی‌شده؛ Node.js و pnpm برای توسعه.

## نکات

- AI تنها برای انتخاب حرکت مجاز و توضیح آموزشی به کار می‌رود؛ کارخواه پیش از اجرا با فهرست محلی حرکات مجاز مطابقت می‌دهد.
- بازی‌های ذخیره‌شده فقط نوع بازی، حرکات، طرف، نتیجه و برچسب زمانی دارند — بدون کلید یا تصویر تخته.

## مجوز و مشارکت‌کنندگان

GPL-3.0-or-later. موتورهای قواعد: chess.js (BSD-2-Clause)، elephantops (GPL-3.0-or-later)، @johnmorrisdotca/narabe (MIT)؛ رجوع کنید به THIRD-PARTY-NOTICES.md.

---

برای جزئیات کامل، تصاویر و نکات فنی به [مستندات کامل چینی](README.md)

