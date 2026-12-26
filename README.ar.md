[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · **مصرى** · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# DSH Board Club — نادي ألعاب الطاولة

إضافة مفتوحة المصدر للتدريب على ألعاب الطاولة لـ DeepSeek Harness (DSH): الشطرنج، شيانغتشي (الشطرنج الصيني) وغوموكو. افتح الشريط الجانبي Board Club للعب ضد نموذج DSH المُعدّ، والتراجع، وإعادة البدء، وطلب مراجعة المباراة.

## المميزات الرئيسية

- محرك قواعد محلي يتحقق من كل نقلة والحالة النهائية؛ الذكاء الاصطناعي يختار فقط من النقلات القانونية وليس مصدر الحقيقة
- يقرأ قائمة المزودين/النماذج النشطة، يفضّل جهد reasoning الأقل ويضع حداً 90 s لكل استدعاء؛ يعرض سبب الفشل باختصار
- اللعب من أي جانب، التراجع، إعادة البدء، حفظ تدوين النقلات، مراجعة المباريات وحفظ حتى 20 مباراة محلياً في المتصفح
- مرجع افتتاحيات الشطرنج من CC0 Lichess Masters Opening Explorer مع مهلة 1 s وتخزين مؤقت وتراجع صامت
- عجلة الفأرة فوق اللوحة تمرر الصفحة بشكل طبيعي؛ فقط Ctrl/⌘+عجلة للتكبير (75%–150%). شيانغتشي بلوحة خشبية وقطع حمراء/سوداء مدمجة

## البدء السريع

التثبيت من npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
التطوير من المصدر:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
الفحوص: `pnpm typecheck && pnpm test`.

## متطلبات النظام

DeepSeek Harness سطح المكتب مع نموذج مُعدّ؛ Node.js وpnpm للتطوير.

## ملاحظات

- يُستخدم الذكاء الاصطناعي فقط لاختيار نقلة قانونية وتقديم شرح تعليمي؛ يطابق العميل القائمة المحلية للنقلات القانونية قبل اللعب.
- المباريات المحفوظة تحتوي فقط على نوع اللعبة والنقلات والجانب والنتيجة والطابع الزمني — بلا مفاتيح أو لقطات للوحة.

## الترخيص والحقوق

GPL-3.0-or-later. محركات القواعد: chess.js (BSD-2-Clause)، elephantops (GPL-3.0-or-later)، @johnmorrisdotca/narabe (MIT)؛ راجع THIRD-PARTY-NOTICES.md.

---

للتفاصيل الكاملة واللقطات والملاحظات التقنية، راجع [التوثيق الصيني الكامل](README.md)

