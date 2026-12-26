[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# מועדון משחקי הלוח של DSH

תוסף קוד פתוח לאימון משחקי לוח ב־DeepSeek Harness (DSH): שחמט, שיאנגצ׳י (שחמט סיני) וגומוקו. פתחו את סרגל הצד כדי לשחק מול מודלי DSH מוגדרים, לבטל מהלכים, להתחיל מחדש ולבקש ניתוח משחק.

## תכונות עיקריות

- מנוע כללים מקומי מאמת כל מהלך ומצב סיום; ה־AI בוחר רק מהלכים חוקיים ואינו מקור האמת
- קורא את קטלוג הספקים/המודלים הפעיל, מעדיף רמת חשיבה נמוכה ומפעיל מגבלה של 90 שנ׳ לקריאה; מציג סיבות כשל קצרות
- שחקו בשני הצדדים, ביטול מהלך, התחלה מחדש, שמירת תיווי, ניתוח משחקים ושמירה מקומית של עד 20 משחקים בדפדפן
- הפניה לפתיחות שחמט מ־CC0 Lichess Masters Opening Explorer עם פסק זמן של 1 שנ׳, מטמון ומעבר שקט לחלופה
- גלגל העכבר גולל את הדף כרגיל מעל הלוח; רק Ctrl/⌘+גלגל מגדיל (75%–150%). בשיאנגצ׳י לוח עץ וכלים אדומים/שחורים מוטמעים

## התחלה מהירה

התקנה מ־npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
פיתוח מהמקור:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
בדיקות: `pnpm typecheck && pnpm test`.

## דרישות מערכת

DeepSeek Harness Desktop עם מודל מוגדר; Node.js ו־pnpm לפיתוח.

## הערות

- ה־AI משמש רק לבחירת מהלכים חוקיים ולמתן הסברים לימודיים; הלקוח משווה את המהלך לרשימת המהלכים החוקיים המקומית.
- משחקים שנשמרו כוללים רק סוג משחק, מהלכים, צד, תוצאה וחותמת זמן — ללא מפתחות או תמונות מצב הלוח.

## רישיון וקרדיטים

GPL-3.0-or-later. מנועי כללים: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); ראו THIRD-PARTY-NOTICES.md.

---

לכל הפרטים, צילומי מסך והערות טכניות ראו ב [תיעוד מלא בסינית](../../../README.md)

