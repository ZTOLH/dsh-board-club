[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# د DSH بورډ کلب

د DeepSeek Harness (DSH) لپاره یو خلاص سرچینه بورډ لوبې تمرین پلگ ان چې شطرنج، Xiangqi (چینایی شطرنجی) او Gomoku پوښي. د بورډ کلب سایډ بار پرانیزئ ترڅو د DSH ماډلونو په وړاندې لوبه وکړي ، بیرته راستون کړئ ، بیا پیل کړئ او د لوبې بیاکتنې غوښتنه وکړئ.

## ځانګړتياوې

- د محلي قوانینو انجن هر حرکت او ټرمینل حالت تاییدوي؛ AI یوازې له قانوني حرکتونو څخه غوره کوي او هیڅکله د حقیقت سرچینه نه ده
- د فعال چمتو کونکي / ماډل کتلاګ لوستل، د ټیټ استدلال هڅه غوره کوي او په هر کال کې د 90 s حد تطبیقوي؛ لنډ ناکامي لاملونه ښیي
- د هرې خوا په توګه لوبیږئ، ناوړه وکاروئ، بیا پیل کړئ، حرکت نښه ساتل ، لوبه بیاکتنه او تر 20 پورې لوبې په محلي ډول په بریښنالیک کې خوندي کړئ
- د CC0 Lichess Masters Opening Explorer څخه د شطرنج خلاصولو حواله سره 1 s timeout، caching او خاموش fallback
- د ماوس څرخ په معمول ډول د بورډ پر سر مخ ته ځي؛ یوازې Ctrl / ⌘ + څرخ زوم (75٪ -150%). Xiangqi یو لرګی بورډ او پوښل شوي سور / تور ټوټه sprites کاروي

## چټک پېل

:له npm نه لګول
```sh
dsh plugin --profile desktop add dsh-board-club
```
:له سرچينې څخه پرمختللی
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
چکونه: `pnpm typecheck && pnpm test`.

## اړتياوې

DeepSeek د ډیسټاپ سره د جوړ شوي ماډل هارنس؛ Node.js او pnpm د پراختیا لپاره.

## يادښتونه

- AI یوازې د قانوني حرکتونو انتخابولو او ښوونیزو توضیحاتو تولید لپاره کارول کیږي؛ پیرودونکي له لوبې مخکې د محلي قانوني حرکت لیست سره مطابقت لري.
- ساتل شوې لوبې يوازې د لوبې ډول، حرکتونه، خوا، پایله او وخت ټاپ ذخيره کوي - نه کيلې یا بورډ سناپشوټ.

## منښتليک او شکريه

GPL-3.0-or-later. د قانون انجنونه: chess.js (BSD-2-Clause)، elephantops (GPL- 3. 0- or-later)، @johnmorrisdotca / narabe (MIT)؛ وګورئ THIRD-PARTY-NOTICES.md.

---

د نورو معلوماتو لپاره، screenshots او بشپړ اسناد، وګورئ [بشپړ ساده چينايي README](../../../README.md)

