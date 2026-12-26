[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · **Hausa** · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# DSH Board Club — Kulob ɗin Wasannin Allo

Kayan aiki na buɗaɗɗen tushe don horar da wasannin allo don DeepSeek Harness (DSH): Chess, Xiangqi (chess na Sin) da Gomoku. Buɗe gefen Board Club don wasa da samfurin DSH da aka saita, soke mataki, sake farawa da neman bitar wasan.

## Manyan Siffofi

- Injin dokokin gida yana tabbatar da kowane mataki da yanayin ƙarshe; AI yana zaɓar daga matakan halal kawai kuma ba shi ne tushen gaskiya ba
- Yana karanta jerin mai bayarwa/samfurin da ke aiki, yana fifita ƙarancin reasoning effort kuma yana sanya iyakar 90 s kowace kira; yana nuna dalilin gazawar a takaice
- Wasa a kowace gefe, soke mataki, sake farawa, adana rubutun matakai, bitar wasanni da adana wasanni har 20 a gida a cikin burauza
- Nassoshin buɗewar Chess daga CC0 Lichess Masters Opening Explorer tare da lokacin jira na 1 s, ajiya da maye gurbin shiru
- Gurin linjila a kan allo yana gungura shafuwa yadda ya saba; kawai Ctrl/⌘+guri yana ƙarawa (75%–150%). Xiangqi yana da allon itace da guntunan ja/baki da aka haɗa

## Fara Da Sauri

Shigar daga npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Haɓaka daga tushe:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Dubawa: `pnpm typecheck && pnpm test`.

## Abubuwan Da Ake Bukata

DeepSeek Harness na kwamfuta tare da samfurin da aka saita; Node.js da pnpm don haɓakawa.

## Bayanan Kula

- AI ana amfani da shi ne kawai don zaɓar mataki na halal da bayanin koyarwa; shirin yana daidaita da jerin matakan halal na gida kafin ya buga.
- Wasannin da aka adana suna ɗauke da nau'in wasa, matakai, gefe, sakamako da lokaci kawai — babu maɓalli ko hoton allo.

## Lasisi da Godiya

GPL-3.0-or-later. Injin dokoki: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); duba THIRD-PARTY-NOTICES.md.

---

Don cikakkun bayanai, hotunan allo da bayanan fasaha, duba [Cikakken Takardar Sinanci](README.md)

