[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# DSH Board Club — clube de jogos de tabuleiro

Plugin de código aberto para o DeepSeek Harness (DSH) com xadrez, xiangqi (xadrez chinês) e gomoku. Pela barra lateral você joga contra modelos configurados no DSH, desfaz, reinicia e pede análise da partida.

## Recursos principais

- Motor de regras local valida cada lance e o fim da partida; a IA escolhe apenas entre lances legais
- Lê o provedor/modelo ativo, prioriza esforço de raciocínio baixo, limite de 90 s por chamada e mostra o motivo da falha
- Escolher lado, desfazer, reiniciar, registrar lances, revisar partidas e salvar até 20 partidas no navegador
- Referência de aberturas de xadrez do Lichess Masters Opening Explorer (CC0), com timeout de 1 s, cache e fallback silencioso
- A roda sobre o tabuleiro rola a página; apenas Ctrl/⌘+roda ajusta o zoom (75%–150%). Xiangqi com tabuleiro de madeira e peças embutidas

## Início rápido

Instalar via npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Desenvolver do código-fonte:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<caminho absoluto do clone>"
```
Verificações: `pnpm typecheck && pnpm test`.

## Requisitos

DeepSeek Harness Desktop com um modelo configurado; Node.js e pnpm para desenvolvimento.

## Observações

- A IA apenas escolhe lances legais e gera explicações; o cliente só joga após correspondência exata com a lista local de lances legais.
- Os salvamentos guardam só tipo de jogo, lances, lado, resultado e data — sem chaves nem capturas do tabuleiro.

## Licença e créditos

GPL-3.0-or-later. Motores: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); ver THIRD-PARTY-NOTICES.md.

---

Para detalhes completos, capturas de tela e notas técnicas, consulte [Documentação completa em chinês](README.md)
