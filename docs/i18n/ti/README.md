[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH ቦርድ ክለብ

ን DeepSeek Harness (DSH) ዝተዳለወ ናይ ክፉት ምንጪ ናይ ሰሌዳ-ጸወታ ልምምድ ፕለጊን ኮይኑ፡ ሻዕብያ፡ ዢያንግኪ (ቻይናዊ ሻዕብያን ጎሞኩ) ዝሽፍን እዩ። ምስ ዝተዳለዉ DSH ሞዴላት ንምጽዋት ኣብ'ቲ ሳይድ ባር ናይ ቦርድ ክለብ ይኽፈቱ፣ ዳግም ይጅምሩ ከምኡ'ውን ናይ ጸወታ ገምጋማት ይሓቱ።

## ባህርያት

- ናይ ከባቢ ሕጊታት ሞተር ንነፍሲ ወከፍ ምንቅስቓስን ተርሚናል ኩናትን የረጋግጽ፤ እቲ AI ካብ ሕጋዊ ምንቅስቓሳት ጥራይ እዩ ዝመርጽ፡ ምንጪ ሓቂ ግን ኣይኮነን።
- ንጡፍ ናይ ወሃቢ/ሞዴል ካታሎግ የንብብ፡ ትሑት ናይ መረዳእታ ጻዕሪ ይመርጽ ከምኡ'ውን ኣብ ሓደ ጻውዒት 90 ሰከንድ ገደብ ይጥቀም፣ ሓጺር ዝኾነ ናይ ውድቀት ምኽንያታት የርኢ
- ከም ክልቲኡ ወገን ተጻወት፡ ኣቋርጽ፡ ዳግም ጀምር፡ ናይ ምንቅስቓስ ምልክታ ሓሉ፡ ጸወታታት ገምግምን ክሳብ 20 ጸወታታትን ኣብ'ቲ ብራውዘር ዓቅብ
- ካብ CC0 Lichess Masters Opening Explorer ምስ 1 ሰከንድ ናይ ግዜ ገደብ፣ መሸጎጢ (caching) ከምኡ'ውን ጸጥታ ዝመልኦ ምምላስ
- መንኰርኰር ማውስ ነቲ ገጽ ብንቡር ኣብ ልዕሊ እቲ ሰሌዳ ይዘውሮ፤ Ctrl/⌘+wheel zooms ጥራይ (75%–150%)። ሺያንግኪ ዕንጨይቲ ቦርድን ዝተሰረተ ቀይሕ/ጸሊም ቁራጽ ስፕራይትን ይጥቀም

## ቀልጢፍካ ምጅማር

ካብ npm ትኽተል:
```sh
dsh plugin --profile desktop add dsh-board-club
```
ካብ ምንጪ:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
`pnpm typecheck && pnpm test` ይፈትሽ።

## ብቕዓታት

DeepSeek Harness ዴስክቶፕ ምስ ዝተዋደደ ሞዴል; Node.js and pnpm ን ልምዓት።

## ትሕዝቶ

- AI ን ሕጋዊ ምንቅስቓሳት ንምምራጽን መማህራን ዝህብዎ መብርሂታት ንምፍጣርን ጥራይ እዩ ዝውዕል። እቲ ዓማዊል ቅድሚ ጸወታኡ ምስ ናይ ከባቢ ሕጋዊ-ምንቅስቓስ ዝርዝር ይቃዶ።
- ዝተዓቀቡ ጸወታታት ዓይነት ጸወታ፡ ምንቅስቓሳት፡ ጎኒ፡ ውጽኢትን ማሕተም ግዜን ጥራይ እዮም ዝዕቅቡ — መፍትሕ ወይ ቅጽበታዊ ስእሊ ሰሌዳ የለን።

## ፍቃድ & ክሬዲት

GPL-3.0-or-later. rule engines: chess.js (BSD-2-Clause), elephantops (GPL-3.0 -or-later) ፣ @johnmorrisdotca/narabe (MIT) ፡ ናይ ሳልሳይ ወገን ምልክታታት ተመልከት።

---

ንዝያዳ ዝርዝር ሓበሬታ፡ ስክሪን ምስረታትን ምሉእ ሰነድን፡ ኣብ [ምሉእ ቀሊል ቻይንኛ README](../../../README.md)

