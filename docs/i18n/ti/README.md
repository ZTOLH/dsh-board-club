[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# ናይ DSH ቦርድ ክለብ

ናይ ቼስ፣ ሺያንግኪ (ቻይናዊ ቼስ) ከምኡውን ጎሞኩ ዝሽፍን DeepSeek Harness (DSH) ን ዝምልከት ክፉት ምንጪ ዘለዎ ፕለጊን ናይ ቦርድ-ጨዋታ ልምምድ። ምስ ዝተቐየሩ ሞዴላት DSH ንምጻወታ ኣብ ጐድኒ ሰሌዳ ቦርድ ክለብ ተኸፊቱ፡ ዳግም ምጅማር ከምኡ'ውን ናይ ጸወታ ርእይቶታት ክትሓትት ትኽእል ኢኻ።

## ባህርያት

- ናይ ከባቢ ሕግታት ሞተር ንነፍሲ ወከፍ ምንቅስቓስን መደምደምታውን ኩነታት ይእዝዝ፣ AI ካብ ሕጋዊ ምንቅስቓሳት ጥራይ እዩ ዝመርጽ፡ ከምኡ'ውን ምንጪ ሓቂ ኣይኮነን።
- ንጡፍ ኣገልጋሊ/ሞዴል ካታሎግ ይንብብ፡ ነቲ ውሑድ ናይ ምኽርታት ጻዕሪ ይመርጽ፣ ኣብ ሓደ ጻውዒት 90 ሰከንድ ገደብ ይጥቀም፤ ቅሉዕ ምኽንያት ምቅላስ የርኢ
- ከም ክልቲኡ ወገን ግበር፡ ኣሰሪሕካ፣ ዳግም ከተስጉም፡ ናይ ምንቅስቓስ ምልክት ሓልው፡ ጸወታታት ጠመተ፡ ኣብ መርመርቲ ድማ ክሳብ 20 ጸወታታት፡ ብደረጃ ቦታኻ ኣድሕን
- ናይ ቼክ ክፉት ጠውቑ ካብ CC0 Lichess Masters Opening Explorer ምስ 1 ሰከንድ ግዜ፣ ካሽንግን ስቕታዊ ውድቀት
- ሳንጊ፡ ብወገኑ ኣብ ልዕሊ ሰሌዳ እታ ገጽ ትጐዓዝ፣ Ctrl/ ⁇ +wheel zooms ጥራይ (75% ⁇ 150%)

## ቀልጢፍካ ምጅማር

ካብ npm ምትካል
```sh
dsh plugin --profile desktop add dsh-board-club
```
ካብ ምንጪ ተበጊሱ
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
ቼክ: `pnpm typecheck && pnpm test`

## ብቕዓታት

DeepSeek Harness ዴስክቶፕ ምስ ዝተቐየረ ሞዴል; Node.js ከምኡ'ውን pnpm ንፍራይ።

## ትሕዝቶ

- AI ንሕግን ምንቅስቓሳትን ንምምራጽ ጥራይ እዩ ዝጥቀም፤ እቲ ክሊየን ቅድሚ ምጻው ምስታ ከባቢኣዊ ሕጊ-ምንቅስቓስ ዝርዝር ይወዳደር።
- ዝተሓድሩ ጸወታታት ናይ ጸወታ ዓይነት፡ ምንቅስቓሳት፡ ጎኒ፡ ውጽኢት ከምኡ'ውን ግዜ ⁇ ቁልፊ ወይ ናይ ሰሌዳ ቅጽበታዊ ስእሊ ጥራይ እዮም ዚእከቡ።

## ፍቃድ & ክሬዲት

GPL-3.0 ወይ ዝሓሸ። መትከላት ሕጊ: chess.js (BSD-2-Clause), elephanttops (GPL-3.0-or later), @johnmorrisdotca/narabe (MIT); Third-PARTY-NOTICES.md ርአ

---

ንዝያዳ ዝርዝር ሓበሬታ፡ ስክሪን ምስረታትን ምሉእ ሰነድን፡ ኣብ [ምሉእ ቀሊል ቻይንኛ README](../../../README.md)

