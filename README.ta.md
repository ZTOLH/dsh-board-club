[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · **தமிழ்** · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# DSH Board Club — பலகை விளையாட்டு கழகம்

DeepSeek Harness (DSH)-க்கான திறந்த மூல பலகை விளையாட்டு பயிற்சி செருகு நிரல்: சதுரங்கம், சியாங்கி (சீன சதுரங்கம்), கோமோகு. Board Club பக்கப்பட்டியைத் திறந்து அமைக்கப்பட்ட DSH மாதிரியுடன் விளையாடுங்கள், திருப்பி, மீண்டும் தொடங்கி, விளையாட்டு மதிப்பாய்வைக் கோருங்கள்.

## முக்கிய அம்சங்கள்

- உள்ளூர் விதிகள் இயந்திரம் ஒவ்வொரு நகர்வையும் இறுதி நிலையையும் சரிபார்க்கிறது; AI சட்டபூர்வமான நகர்வுகளிலிருந்து மட்டுமே தேர்வு செய்கிறது, உண்மையின் மூலம் அல்ல
- செயலில் உள்ள வழங்குநர்/மாதிரி பட்டியலைப் படிக்கிறது, குறைந்த reasoning effort-ஐ விரும்புகிறது, அழைப்புக்கு 90 s வரம்பு; சுருக்கமான தோல்வி காரணத்தைக் காட்டும்
- இரு பக்கங்களிலும் விளையாடுதல், திருப்புதல், மீண்டும் தொடங்குதல், நகர்வுக் குறிப்பு, மதிப்பாய்வு மற்றும் உலாவியில் உள்ளூராக 20 விளையாட்டுகள் வரை சேமித்தல்
- CC0 Lichess Masters Opening Explorer-லிருந்து சதுரங்க தொடக்கக் குறிப்புகள், 1 s காலக்கெடு, இடையகம் மற்றும் அமைதி மாற்று வழி
- பலகையில் சுட்டி சக்கரம் பக்கத்தை இயல்பாக உருட்டுகிறது; Ctrl/⌘+சக்கரம் மட்டுமே பெரிதாக்குகிறது (75%–150%). சியாங்கியில் மரப் பலகையும் சிவப்பு/கருப்பு காய்களும்

## விரைவுத் தொடக்கம்

npm-லிருந்து நிறுவவும்:
```sh
dsh plugin --profile desktop add dsh-board-club
```
மூலத்திலிருந்து உருவாக்கவும்:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
சோதனை: `pnpm typecheck && pnpm test`.

## கணினி தேவைகள்

அமைக்கப்பட்ட மாதிரியுடன் DeepSeek Harness டெஸ்க்டாப்; உருவாக்கத்திற்கு Node.js மற்றும் pnpm.

## குறிப்புகள்

- AI சட்டபூர்வமான நகர்வைத் தேர்ந்தெடுக்கவும் கற்பிப்பு விளக்கம் தரவும் மட்டுமே பயன்படுத்தப்படுகிறது; உள்ளூர் சட்டபூர்வ நகர்வுகளுடன் பொருத்திய பின்னரே விளையாடுகிறது.
- சேமிக்கப்பட்ட விளையாட்டுகளில் விளையாட்டு வகை, நகர்வுகள், பக்கம், முடிவு, நேர முத்திரை மட்டுமே — முக்கிய குறியீடுகளோ பலகைப் படங்களோ இல்லை.

## உரிமம் & நன்றி

GPL-3.0-or-later. விதி இயந்திரம்கள்: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); காண்க THIRD-PARTY-NOTICES.md.

---

முழு விவரங்கள், திரைச் சித்திரங்கள் மற்றும் தொழில்நுட்ப குறிப்புகளுக்கு பார்க்கவும் [முழு சீன ஆவணம்](README.md)

