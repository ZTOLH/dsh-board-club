[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# DSH Board Club — club de juegos de mesa

Plugin de código abierto para DeepSeek Harness (DSH) con ajedrez, xiangqi (ajedrez chino) y gomoku. Desde la barra lateral puedes jugar contra los modelos configurados en DSH, deshacer, reiniciar y pedir un análisis de la partida.

## Funciones principales

- Motor de reglas local valida cada jugada y el final; la IA solo elige entre movimientos legales
- Lee el proveedor y modelo activos, solicita el nivel de razonamiento bajo, límite de 90 s por llamada y muestra el motivo del fallo
- Elegir lado, deshacer, reiniciar, registrar jugadas, revisar partidas y guardar hasta 20 partidas en el navegador
- Referencia de aperturas de ajedrez de Lichess Masters Opening Explorer (CC0) con 1 s de timeout, caché y retroceso silencioso
- La rueda sobre el tablero desplaza la página; solo Ctrl/⌘+rueda ajusta el zoom (75%–150%). Xiangqi usa tablero de madera y fichas integradas

## Inicio rápido

Instalar desde npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Desarrollo desde el código:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<ruta absoluta del clon>"
```
Comprobaciones: `pnpm typecheck && pnpm test`.

## Requisitos

DeepSeek Harness escritorio con un modelo configurado; Node.js y pnpm para desarrollo.

## Notas

- La IA solo selecciona jugadas legales y genera explicaciones; el cliente ejecuta la jugada únicamente tras coincidir con la lista local de movimientos legales.
- Los archivos guardan solo tipo de juego, jugadas, bando, resultado y fecha; nunca claves ni instantáneas del tablero.

## Licencia y créditos

GPL-3.0-or-later. Motores: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); ver THIRD-PARTY-NOTICES.md.

---

Para detalles completos, capturas y notas técnicas, consulte [Documentación completa en chino](README.md)
