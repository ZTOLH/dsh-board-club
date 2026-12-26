[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club — بورڈ کھیل کلب

DeepSeek Harness (DSH) واسطے کھلا سورس بورڈ کھیل مشق پلگ اِن: شطرنج، شیانگ چی (چینی شطرنج) تے گوموکو۔ Board Club سائیڈ بار کھول کے ترتیب دتے ہوئے DSH ماڈل نال کھیلو، چال موڑو، مڑ شروع کرو تے کھیل دا جائزہ منگو۔

## اہم خصوصیتاں

- مقامی قاعدہ انجن ہر چال تے آخری حالت دی تصدیق کردا اے؛ AI صرف درست چالاں وچوں چُندا اے تے سچ دا ماخذ نئیں
- فعال فراہم کنندہ/ماڈل لسٹ پڑھدا اے، گھٹ reasoning effort نوں ترجیح دیندا اے تے ہر کال اُتے 90 s حد لاؤندا اے؛ مختصر ناکامی دا کارن دکھاؤندا اے
- دونے پاسوں کھیڈن، چال موڑن، مڑ شروع کرن، چال نوٹیشن رکھن، جائزہ لین تے براؤزر وچ مقامی طور اُتے 20 تک کھیل محفوظ کرن
- CC0 Lichess Masters Opening Explorer توں شطرنج دے افتتاحی حوالے، 1 s ٹائم آؤٹ، کیشنگ تے چپ چاپ فال بیک نال
- بورڈ اُتے ماؤس وہیل عام طور اُتے صفحہ سکرول کردی اے؛ صرف Ctrl/⌘+وہیل زوم (75%–150%)۔ شیانگ چی وچ لکڑی دا بورڈ تے لال/کالے مہرے شامل

## جلدی شروعات

npm توں انسٹال کرو:
```sh
dsh plugin --profile desktop add dsh-board-club
```
سورس توں ترقی:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
جانچ: `pnpm typecheck && pnpm test`۔

## سسٹم دیاں لوڑاں

ترتیب دتے ماڈل نال DeepSeek Harness ڈیسک ٹاپ؛ ترقی واسطے Node.js تے pnpm۔

## نوٹس

- AI صرف درست چال چُنن تے تعلیمی وضاحت واسطے ورتیا جاندا اے؛ کلائنٹ چال چلاؤن توں پہلاں مقامی درست چالاں نال ملاپ کردا اے۔
- محفوظ کھیلاں وچ صرف کھیل دی قسم، چالاں، پاسہ، نتیجہ تے وقت دا نشان ہُندا اے — نہ کوئی کلید نہ بورڈ سنیپ شاٹ۔

## لائسنس تے شکریہ

GPL-3.0-or-later۔ قاعدہ انجن: chess.js (BSD-2-Clause)، elephantops (GPL-3.0-or-later)، @johnmorrisdotca/narabe (MIT)؛ ویکھو THIRD-PARTY-NOTICES.md۔

---

مکمل تفصیل، سکرین شاٹ تے تکنیکی نوٹس واسطے ویکھو [مکمل چینی دستاویزات](../../../README.md)

