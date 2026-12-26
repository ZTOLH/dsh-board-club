[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · **Українська** · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# DSH Клуб настільних ігор

Плаґін з відкритим кодом для тренування в настільні ігри в DeepSeek Harness (DSH): шахи, сянці (китайські шахи) і гомоку. Відкрийте панель Клубу, щоб грати проти налаштованих моделей DSH, скасовувати ходи, починати спочатку та запитувати розбір партії.

## Ключові можливості

- Локальний рушій правил перевіряє кожен хід і кінцевий стан; AI обирає лише легальні ходи й ніколи не є джерелом істини
- Читає активний каталог провайдерів/моделей, віддає перевагу низькому рівню міркувань і застосовує ліміт 90 с на виклик; показує стислі причини помилок
- Гра за будь-який бік, скасування ходу, перезапуск, нотація ходів, розбір партій і локальне збереження до 20 партій у браузері
- Довідник шахових дебютів із CC0 Lichess Masters Opening Explorer із тайм-аутом 1 с, кешуванням і тихим резервним варіантом
- Колесо миші звично прокручує сторінку над дошкою; лише Ctrl/⌘+колесо масштабує (75%–150%). Для сянці використовуються дерев'яна дошка та вбудовані зображення червоних/чорних фігур

## Швидкий старт

Встановлення з npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Розробка з джерел:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Перевірки: `pnpm typecheck && pnpm test`.

## Системні вимоги

DeepSeek Harness Desktop із налаштованою моделлю; Node.js і pnpm для розробки.

## Примітки

- AI використовується лише для вибору легальних ходів і навчальних пояснень; клієнт звіряє хід із локальним списком легальних ходів.
- Збережені партії містять лише тип гри, ходи, бік, результат і час — без ключів чи знімків дошки.

## Ліцензія та авторство

GPL-3.0-or-later. Рушії правил: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); див. THIRD-PARTY-NOTICES.md.

---

Усі деталі, скріншоти та технічні примітки див. у [Повна документація китайською](README.md)

