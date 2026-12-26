[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club — बोर्ड गेम क्लब

DeepSeek Harness (DSH) के लिए ओपन-सोर्स बोर्ड गेम अभ्यास प्लगिन: शतरंज, श्यांगची (चीनी शतरंज) और गोमोकू। Board Club साइडबार खोलकर कॉन्फ़िगर किए गए DSH मॉडल के विरुद्ध खेलें, अंडू करें, फिर से शुरू करें और गेम की समीक्षा माँगें।

## मुख्य विशेषताएँ

- स्थानीय नियम इंजन हर चाल और अंतिम स्थिति की पुष्टि करता है; AI केवल वैध चालों में से चुनता है और सत्य का स्रोत कभी नहीं है
- सक्रिय प्रदाता/मॉडल सूची पढ़ता है, कम reasoning effort पसंद करता है और 90 s प्रति-कॉल सीमा लगाता है; संक्षिप्त विफलता कारण दिखाता है
- दोनों पक्षों से खेलें, अंडू, पुनः आरंभ, चाल-नोटेशन रखें, समीक्षा करें और ब्राउज़र में स्थानीय रूप से अधिकतम 20 गेम सहेजें
- CC0 Lichess Masters Opening Explorer से शतरंज ओपनिंग संदर्भ, 1 s टाइमआउट, कैशिंग और मौन फ़ॉलबैक सहित
- बोर्ड पर माउस व्हील सामान्य रूप से पेज स्क्रॉल करता है; केवल Ctrl/⌘+व्हील ज़ूम (75%–150%) करता है। श्यांगची में लकड़ी का बोर्ड और अंतःस्थापित लाल/काले मोहरे

## त्वरित आरंभ

npm से इंस्टॉल करें:
```sh
dsh plugin --profile desktop add dsh-board-club
```
स्रोत से विकास:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
जाँच: `pnpm typecheck && pnpm test`।

## सिस्टम आवश्यकताएँ

कॉन्फ़िगर किए गए मॉडल सहित DeepSeek Harness डेस्कटॉप; विकास के लिए Node.js और pnpm।

## नोट्स

- AI का उपयोग केवल वैध चाल चुनने और शिक्षणात्मक व्याख्या देने के लिए है; क्लाइंट चलाने से पहले स्थानीय वैध-चाल सूची से मिलान करता है।
- सहेजे गए गेम में केवल गेम प्रकार, चालें, पक्ष, परिणाम और समय-चिह्न रखे जाते हैं — कोई कुंजी या बोर्ड स्नैपशॉट नहीं।

## लाइसेंस और श्रेय

GPL-3.0-or-later। नियम इंजन: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); देखें THIRD-PARTY-NOTICES.md।

---

पूर्ण विवरण, स्क्रीनशॉट और तकनीकी जानकारी के लिए देखें [पूर्ण चीनी दस्तावेज़](../../../README.md)

