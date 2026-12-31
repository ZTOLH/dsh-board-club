[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# ڊي ايس ايڇ بورڊ ڪلب

DeepSeek Harness (DSH) لاءِ هڪ اوپن سورس بورڊ گيم جي مشق پلگ ان شطرنج ، شيانگچي (چيني شطرنج) ۽ گوموڪو کي coveringڪيندي. ترتيب ڏنل ڊي ايس ايڇ ماڊلز سان کيڏڻ لاءِ بورڊ ڪلب سائڊبار کوليو ، رد ڪريو ، ٻيهر شروع ڪريو ۽ راند جو جائزو وٺو.

## خاصيتون

- مقامي ضابطن جي انجڻ هر حرڪت ۽ ٽرمينل اسٽيٽ کي درست ڪري ٿو ؛ اي آءِ صرف قانوني حرڪتن مان چونڊيندي آهي ۽ ڪڏهن به سچائي جو ذريعو ناهي
- فعال فراهم ڪندڙ / ماڊل فهرست پڙهي، گهٽ دليل ڪوشش prefers ۽ 90 سيڪنڊن في سڏ حد لاڳو؛ concise ناڪامي سبب ڏيکاري
- ڪنهن به پاسي جي طور تي کيڏيو ، واپس وٺو ، ٻيهر شروع ڪريو ، حرڪت جو نوٽ رکو ، راندين جو جائزو وٺو ۽ برائوزر ۾ 20 تائين رانديون محفوظ ڪريو
- شطرنج جي افتتاح جو حوالو CC0 Lichess Masters Opening Explorer کان 1 s ٽائم آئوٽ ، ڪيچنگ ۽ خاموش فالو بیک سان
- ماؤس جو ڦيٿي صفحو عام طور تي بورڊ مٿان هلندو آهي ؛ صرف Ctrl / + wheel zooms (75% 150٪) شيانگچي ڪاٺ جي بورڊ ۽ ڳاڙهو / ڪارو ٽڪرا اسپرٽ استعمال ڪندو آهي

## جلدي شروع

npm کان انسٽال ڪريو:
```sh
dsh plugin --profile desktop add dsh-board-club
```
ذريعن کان ترقي ڪريو:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
چڪاس: `pnpm typecheck && pnpm test`.

## ضرورتون

DeepSeek Harness ڊيسڪ ٽاپ هڪ ترتيب ڏنل ماڊل سان؛ ترقي لاءِ Node.js ۽ pnpm.

## نوٽ

- AI صرف قانوني حرڪتن کي چونڊڻ ۽ تعليم جي وضاحت پيدا ڪرڻ لاءِ استعمال ڪيو ويندو آهي ؛ گراهڪ راند کان اڳ مقامي قانوني حرڪت واري فهرست سان ملي ٿو.
- محفوظ ڪيل رانديون صرف راند جو قسم، حرڪت، پاسي، نتيجو ۽ ٽائم اسٽيمپ اسٽور ڪن ٿيون - ڪي ڪي يا بورڊ سنيپ شاٽ نه.

## لائسنس ۽ ڪريڊٽ

GPL-3.0-يا بعد ۾. قاعدي جا انجڻ: chess.js (BSD-2-Clause) ، elephantops (GPL-3.0 يا بعد ۾) ، @johnmorrisdotca/narabe (MIT) ؛ ڏسو THIRD-PARTY-NOTICES.md.

---

وڌيڪ تفصيل، اسڪرين شاٽ ۽ مڪمل دستاويز لاءِ ڏسو [مڪمل آسان ٿيل چيني README](../../../README.md)

