[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# باشگاه هیئت مدیره DSH

یک افزونه تمرین بازی های متن باز برای DeepSeek Harness (DSH) که شامل شطرنج ، Xiangqi (شطرنج چینی) و Gomoku است. نوار کناری باشگاه هیئت مدیره را برای بازی با مدل های DSH پیکربندی شده باز کنید ، از سر بگیرید ، دوباره راه اندازی کنید و بررسی بازی را درخواست کنید.

## ځانګړتياوې

- موتور قوانین محلی هر حرکت و وضعیت نهایی را تأیید می کند؛ هوش مصنوعی فقط از حرکات قانونی انتخاب می کند و هرگز منبع حقیقت نیست
- کاتالوگ ارائه دهنده / مدل فعال را می خواند ، تلاش استدلال کم را ترجیح می دهد و محدودیت 90 ثانیه در هر تماس را اعمال می کند ؛ دلایل شکست مختصر را نشان می دهد
- به عنوان هر دو طرف بازی کنید، برگردانید، دوباره شروع کنید، حرکت را حفظ کنید، بازی ها را مرور کنید و تا 20 بازی را در مرورگر ذخیره کنید
- مرجع افتتاحیه شطرنج از CC0 Lichess Masters Opening Explorer با زمان بندی 1 ثانیه ای ، حافظه پنهان و عقب نشینی خاموش
- د ماوس څرخ په معمول ډول د بورډ پر سر مخ ته ځي؛ یوازې Ctrl / ⌘ + څرخ زوم (75٪ -150%). Xiangqi یو لرګی بورډ او پوښل شوي سور / تور ټوټه sprites کاروي

## چټک پېل

نصب از npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
از منبع توسعه:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
چک: `pnpm typecheck && pnpm test`.

## اړتياوې

دسکتاپ DeepSeek Harness با یک مدل پیکربندی شده؛ Node.js و pnpm برای توسعه.

## يادښتونه

- هوش مصنوعی فقط برای انتخاب حرکت های قانونی و تولید توضیحات آموزشی استفاده می شود؛ مشتری قبل از بازی با لیست حرکات قانونی محلی مطابقت دارد.
- ساتل شوې لوبې يوازې د لوبې ډول، حرکتونه، خوا، پایله او وخت ټاپ ذخيره کوي - نه کيلې یا بورډ سناپشوټ.

## منښتليک او شکريه

GPL-3.0-یا بعدتر. موتورهای قاعده: chess.js (BSD-2-Clause) ، elephantops (GPL-3.0 یا بعدتر) ، @johnmorrisdotca/narabe (MIT) ؛ به THIRD-PARTY-NOTICES.md مراجعه کنید.

---

د نورو معلوماتو لپاره، screenshots او بشپړ اسناد، وګورئ [بشپړ ساده چينايي README](../../../README.md)

