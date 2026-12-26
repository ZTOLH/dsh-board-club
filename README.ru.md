[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · **Русский** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# DSH Board Club — клуб настольных игр

Плагин с открытым исходным кодом для DeepSeek Harness (DSH): шахматы, сянци (китайские шахматы) и гомоку. Панель в боковой строке позволяет играть с настроенными моделями DSH, отменять ходы, начинать заново и запрашивать разбор партии.

## Ключевые возможности

- Локальный движок правил проверяет каждый ход и конец игры; ИИ выбирает только из легальных ходов
- Читает активного провайдера и модели, запрашивает низкий уровень рассуждений, лимит 90 с на вызов и показывает краткую причину ошибки
- Игра за любую сторону, отмена хода, рестарт, запись партии, разбор и сохранение до 20 партий в браузере
- Справочник дебютов в шахматах из CC0-базы Lichess Masters Opening Explorer с таймаутом 1 с, кэшем и тихим откатом
- Колесо мыши над доской обычно прокручивает страницу; масштаб 75%–150% меняется только Ctrl/⌘+колесом. В сянци деревянная доска и встроенные спрайты фигур

## Быстрый старт

Установка через npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Разработка из исходников:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<абсолютный путь к клону>"
```
Проверки: `pnpm typecheck && pnpm test`.

## Требования

DeepSeek Harness Desktop с настроенной моделью; для разработки Node.js и pnpm.

## Примечания

- ИИ используется только для выбора легального хода и учебных пояснений; клиент делает ход лишь после точного совпадения со списком легальных ходов.
- В сохранениях хранятся только вид игры, ходы, сторона, результат и время — без ключей и снимков доски.

## Лицензия и авторство

GPL-3.0-or-later. Движки: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); см. THIRD-PARTY-NOTICES.md.

---

Полные детали, скриншоты и технические заметки см. в [Полная документация на китайском](README.md)
