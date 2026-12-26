[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · **لہندا پنجابی** · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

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

مکمل تفصیل، سکرین شاٹ تے تکنیکی نوٹس واسطے ویکھو [مکمل چینی دستاویزات](README.md)

