[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · **اردو** · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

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

مکمل تفصیلات، اسکرین شاٹس اور تکنیکی معلومات کے لیے دیکھیں [مکمل چینی دستاویزات](README.md)

