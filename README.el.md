[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · **Ελληνικά** · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# DSH Λέσχη Επιτραπέζιων Παιχνιδιών

Ένα plugin ανοικτού κώδικα για εξάσκηση σε επιτραπέζια παιχνίδια στο DeepSeek Harness (DSH): σκάκι, xiangqi (κινέζικο σκάκι) και gomoku. Ανοίξτε την πλαϊνή λέσχη για να παίξετε με τα ρυθμισμένα μοντέλα DSH, να ανακαλέσετε κινήσεις, να ξαναρχίσετε και να ζητήσετε ανάλυση παρτίδας.

## Κύρια χαρακτηριστικά

- Τοπική μηχανή κανόνων επικυρώνει κάθε κίνηση και τελική κατάσταση· η AI επιλέγει μόνο νόμιμες κινήσεις και δεν είναι ποτέ η πηγή της αλήθειας
- Διαβάζει τον ενεργό κατάλογο παρόχων/μοντέλων, προτιμά χαμηλό επίπεδο συλλογισμού και εφαρμόζει όριο 90 s ανά κλήση· δείχνει σύντομες αιτίες αποτυχίας
- Παίξτε και στις δύο πλευρές, ανακάλεση, επανεκκίνηση, σημειώσεις κινήσεων, ανάλυση και τοπική αποθήκευση έως 20 παρτίδων στον περιηγητή
- Αναφορά σκακιστικών ανοιγμάτων από το CC0 Lichess Masters Opening Explorer με χρονικό όριο 1 s, προσωρινή μνήμη και σιωπηλή εναλλακτική
- Ο τροχός του ποντικιού κυλά κανονικά τη σελίδα πάνω από το ταμπλό· μόνο Ctrl/⌘+τροχός μεγεθύνει (75 %–150 %). Το xiangqi χρησιμοποιεί ξύλινο ταμπλό και ενσωματωμένα κόκκινα/μαύρα κομμάτια

## Γρήγορη εκκίνηση

Εγκατάσταση από npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Ανάπτυξη από πηγαίο κώδικα:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Έλεγχοι: `pnpm typecheck && pnpm test`.

## Απαιτήσεις συστήματος

DeepSeek Harness Desktop με ρυθμισμένο μοντέλο· Node.js και pnpm για ανάπτυξη.

## Σημειώσεις

- Η AI χρησιμοποιείται μόνο για επιλογή νόμιμων κινήσεων και διδακτικές επεξηγήσεις· ο πελάτης ελέγχει την κίνηση με τον τοπικό κατάλογο νόμιμων κινήσεων.
- Οι αποθηκευμένες παρτίδες περιέχουν μόνο τύπο παιχνιδιού, κινήσεις, πλευρά, αποτέλεσμα και χρονοσφραγίδα — όχι κλειδιά ή στιγμιότυπα ταμπλό.

## Άδεια και ευχαριστίες

GPL-3.0-or-later. Μηχανές κανόνων: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT)· δείτε THIRD-PARTY-NOTICES.md.

---

Για όλες τις λεπτομέρειες, στιγμιότυπα και τεχνικές σημειώσεις, δείτε [Πλήρης τεκμηρίωση στα κινεζικά](README.md)

