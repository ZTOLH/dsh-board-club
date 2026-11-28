# DSH 棋友会

面向 DeepSeek Harness 的开源棋类学习插件，包含国际象棋、中国象棋和五子棋。侧栏「棋友会」入口打开练习面板，可与 DSH 已配置模型对弈、反复新开/悔棋，并请求逐局复盘。

## 能力

- 本地规则引擎验证每一步与终局；AI 只能从当前合法着法中选择，不能直接改写局面。
- 模型目录读取已激活 provider 和模型；推理走 Host 的 `llm` 服务，不接触或复制 API 密钥。
- 练习模式支持模型先手/后手、悔棋、重新开局、棋谱记录与复盘。
- 国际象棋、中国象棋、五子棋（15×15 自由规则）可切换；五子棋规则由 Narabe 引擎裁定。

## 安装

当前仓库尚未发布到 GitHub，请从本地开发目录安装：

```sh
dsh plugin --profile desktop add "link:E:/poject GO"
```

安装本地源码前需构建：

```sh
pnpm install --config.node-linker=hoisted
pnpm build
```

插件需要 DSH `0.2.2-rc.5` 或更新的 `0.2.x` 版本。初次使用前需在 DSH 设置中配置至少一个模型 provider 和模型。

## 开发

```sh
pnpm install --config.node-linker=hoisted
pnpm typecheck
pnpm test
pnpm build
```

## 规则引擎与许可证

本插件以 GPL-3.0-or-later 发布。规则依赖：`chess.js`（BSD-2-Clause）、`elephantops`（GPL-3.0-or-later）、`@johnmorrisdotca/narabe`（MIT）。第三方规则引擎的许可文本见随包文件 `THIRD-PARTY-NOTICES.md`。

AI 仅用于选取给定合法着法和生成教学说明。任何 AI 输出都不得被当作规则真值；客户端按当前引擎候选表精确匹配着法后才落子。
