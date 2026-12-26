[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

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

للتفاصيل الكاملة واللقطات والملاحظات التقنية، راجع [التوثيق الصيني الكامل](../../../README.md)

