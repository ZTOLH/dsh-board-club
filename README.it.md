[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · **Italiano** · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# DSH Board Club — circolo di giochi da tavolo

Plugin open source per DeepSeek Harness (DSH) con scacchi, xiangqi (scacchi cinesi) e gomoku. Dalla barra laterale puoi giocare contro i modelli configurati in DSH, annullare, ricominciare e chiedere l'analisi della partita.

## Funzionalità principali

- Motore di regole locale valida ogni mossa e la fine della partita; l'IA sceglie solo tra mosse legali
- Legge provider e modello attivi, preferisce un livello di ragionamento basso, limite di 90 s per chiamata e mostra la causa dell'errore
- Scegliere il lato, annullare, ricominciare, registrare le mosse, rivedere la partita e salvarne fino a 20 nel browser
- Riferimento aperture scacchi da Lichess Masters Opening Explorer (CC0) con timeout 1 s, cache e fallback silenzioso
- La rotella sulla scacchiera scorre la pagina; solo Ctrl/⌘+rotella modifica lo zoom (75%–150%). Xiangqi con tavola in legno e pezzi integrati

## Avvio rapido

Installazione npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Sviluppo dal sorgente:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<percorso assoluto del clone>"
```
Verifiche: `pnpm typecheck && pnpm test`.

## Requisiti

DeepSeek Harness Desktop con un modello configurato; Node.js e pnpm per lo sviluppo.

## Note

- L'IA serve solo a scegliere mosse legali e generare spiegazioni; il client esegue la mossa solo dopo corrispondenza esatta con l'elenco locale.
- I salvataggi contengono solo tipo di gioco, mosse, lato, risultato e data — nessuna chiave né istantanea della scacchiera.

## Licenza e crediti

GPL-3.0-or-later. Motori: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); vedi THIRD-PARTY-NOTICES.md.

---

Per dettagli completi, screenshot e note tecniche, consultare [Documentazione completa in cinese](README.md)
