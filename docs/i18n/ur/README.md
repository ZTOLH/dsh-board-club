[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club — بورڈ گیم کلب

DeepSeek Harness (DSH) کے لیے اوپن سورس بورڈ گیم مشقتی پلگ اِن: شطرنج، شیانگچی (چینی شطرنج) اور گوموکو۔ Board Club سائیڈ بار کھول کر ترتیب دیے گئے DSH ماڈل کے خلاف کھیلیں، واپس لیں، دوبارہ شروع کریں اور گیم کا جائزہ مانگیں۔

## اہم خصوصیات

- مقامی قواعد انجن ہر چال اور آخری حالت کی تصدیق کرتا ہے؛ AI صرف درست چالوں میں سے منتخب کرتا ہے اور حقیقت کا ماخذ نہیں ہے
- فعال فراہم کنندہ/ماڈل فہرست پڑھتا ہے، کم reasoning effort ترجیح دیتا ہے اور ہر کال پر 90 s کی حد لگاتا ہے؛ مختصر ناکامی کی وجہ دکھاتا ہے
- دونوں طرف سے کھیلیں، چال واپس لیں، دوبارہ شروع کریں، چال نوٹیشن رکھیں، جائزہ لیں اور براؤزر میں مقامی طور پر زیادہ سے زیادہ 20 گیمز محفوظ کریں
- CC0 Lichess Masters Opening Explorer سے شطرنج کے افتتاحی حوالے، 1 s ٹائم آؤٹ، کیشنگ اور خاموش فال بیک کے ساتھ
- بورڈ پر ماؤس وہیل معمول کے مطابق صفحہ اسکرول کرتی ہے؛ صرف Ctrl/⌘+وہیل زوم (75%–150%)۔ شیانگچی میں لکڑی کا بورڈ اور سرخ/سیاہ مہرے شامل

## فوری آغاز

npm سے انسٹال کریں:
```sh
dsh plugin --profile desktop add dsh-board-club
```
سورس سے ترقی:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
جانچ: `pnpm typecheck && pnpm test`۔

## سسٹم کی ضروریات

ترتیب دیے گئے ماڈل کے ساتھ DeepSeek Harness ڈیسک ٹاپ؛ ترقی کے لیے Node.js اور pnpm۔

## نوٹس

- AI صرف درست چال منتخب کرنے اور تعلیمی وضاحت دینے کے لیے استعمال ہوتا ہے؛ کلائنٹ چال چلانے سے پہلے مقامی درست چالوں کی فہرست سے ملاپ کرتا ہے۔
- محفوظ گیمز میں صرف گیم کی قسم، چالیں، طرف، نتیجہ اور وقت کا نشان ہوتا ہے — نہ کوئی کلید نہ بورڈ اسنیپ شاٹ۔

## لائسنس اور سہرا

GPL-3.0-or-later۔ قواعد انجن: chess.js (BSD-2-Clause)، elephantops (GPL-3.0-or-later)، @johnmorrisdotca/narabe (MIT)؛ دیکھیں THIRD-PARTY-NOTICES.md۔

---

مکمل تفصیلات، اسکرین شاٹس اور تکنیکی معلومات کے لیے دیکھیں [مکمل چینی دستاویزات](../../../README.md)

