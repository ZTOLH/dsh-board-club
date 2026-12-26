[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · **मराठी** · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# DSH Board Club — बोर्ड गेम क्लब

DeepSeek Harness (DSH) साठी ओपन-सोर्स बोर्ड गेम सराव प्लगिन: बुद्धिबळ, श्यांगची (चीनी बुद्धिबळ) व गोमोकू. Board Club साइडबार उघडून कॉन्फिगर केलेल्या DSH मॉडलशी खेळा, अंडू करा, पुन्हा सुरू करा व सामन्याचे पुनरावलोकन मागा.

## मुख्य वैशिष्ट्ये

- स्थानिक नियम इंजिन प्रत्येक चाल व अंतिम स्थिती तपासते; AI केवळ वैध चालींमधून निवडतो आणि सत्याचा स्रोत नाही
- सक्रिय प्रदाता/मॉडल सूची वाचते, कमी reasoning effort पसंत करते व प्रति कॉल 90 s मर्यादा लावते; संक्षिप्त अपयश कारण दाखवते
- दोन्ही बाजूंनी खेळा, अंडू, पुन्हा सुरू, चाल-नोंद ठेवा, पुनरावलोकन करा व ब्राउझरमध्ये स्थानिकपणे जास्तीत जास्त 20 सामने जतन करा
- CC0 Lichess Masters Opening Explorer मधून बुद्धिबळ उद्घाटन संदर्भ, 1 s टाइमआउट, कॅशिंग व शांत फॉलबॅकसह
- बोर्डवर माउस व्हील सामान्यपणे पान स्क्रोल करते; फक्त Ctrl/⌘+व्हील झूम (75%–150%). श्यांगचीत लाकडी बोर्ड व लाल/काळी मोहरे

## झटपट सुरुवात

npm वरून इन्स्टॉल करा:
```sh
dsh plugin --profile desktop add dsh-board-club
```
स्रोतातून विकास:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
तपासणी: `pnpm typecheck && pnpm test`.

## सिस्टम आवश्यकता

कॉन्फिगर केलेल्या मॉडलसह DeepSeek Harness डेस्कटॉप; विकासासाठी Node.js व pnpm.

## टिपा

- AI केवळ वैध चाल निवडण्यासाठी व शिक्षणात्मक स्पष्टीकरणासाठी वापरला जातो; क्लायंट चाल चालवण्यापूर्वी स्थानिक वैध-चाल यादीशी जुळवतो.
- जतन केलेल्या सामन्यांत फक्त सामन्याचा प्रकार, चाली, बाजू, निकाल व वेळ-चिन्ह असते — की किंवा बोर्ड स्नॅपशॉट नाही.

## परवाना व श्रेय

GPL-3.0-or-later. नियम इंजिन: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); पहा THIRD-PARTY-NOTICES.md.

---

संपूर्ण तपशील, स्क्रीनशॉट आणि तांत्रिक माहितीसाठी पहा [संपूर्ण चीनी दस्तऐवज](README.md)

