[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · **Português** · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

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

Para detalhes completos, capturas de tela e notas técnicas, consulte [Documentação completa em chinês](../../../README.md)
