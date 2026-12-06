# 棋友会插件 · 本轮修复交接（完成记录）

**更新日期：** 2026-12-06（Asia/Shanghai）<br>
**工作区：** `E:\poject GO`<br>
**当前分支：** `main`<br>
**本轮状态：** 13 项改动已完成代码实现，完整门禁已在本机实跑通过（见第 2 节）。<br>
**发布：** https://github.com/ZTOLH/dsh-board-club

## 1. 本轮 13 项修复

### 1.1 模型目录部分可用（Host + Client）

- Host `GET /api/board-club/models`：在部分 provider 读取失败/超时时，仍返回已发现到的模型，并在响应中带 `complete: false`。
- 仅当**全部 provider 都失败且模型数为零**时才返回 `503`。
- Client 在收到 `complete: false` 时显示“模型目录部分可用”提示，并保留可用模型；模型下拉不再因单个 provider 失败而整体清空。
- 模型目录的 provider 扫描上限由 8 提高到 64，单个 provider 最多保留 100 个模型、总数最多 500 个；任一 provider 超时/失败只会把目录标记为不完整，不会丢弃其它 provider 的结果。

### 1.2 模型目录支持手动强制重扫

- `GET /api/board-club/models?refresh=1` 会绕过 15 秒缓存重新扫描模型目录（只清目录快照与 pending，保留进行中的 provider 查询，避免并发调用翻倍）。
- 界面上的“刷新模型目录”和部分可用提示里的“重新扫描”都会带上该查询参数。

### 1.3 棋盘滚轮滚动与缩放

- **普通鼠标滚轮恢复为上下滚动页面**：棋盘区域不再 `preventDefault`，也不缩放，交给浏览器和 `.bc-board-wrap` 原生滚动。
- **仅 Ctrl/⌘ + 滚轮缩放棋盘**，范围 75%–150%，默认 100%，每 100px 滚轮行程缩放 10%；到达上下限时清空累积量。
- 新增“缩小 / 百分比 / 放大 / 重置缩放”控件，键盘可操作；到达上下限时对应按钮禁用。
- 滚轮行程会累积（`accumulateWheelZoom`），触控板的小幅高频滚动不会一格一格乱跳；向上滚放大、向下滚缩小。
- 缩放通过 CSS 变量 `--bc-zoom` 同时作用于棋盘宽度、网格最小列宽和棋子字号。

### 1.4 国际象棋升变选择器 stale closure 修复

- `handleCell` 的 `useCallback` 依赖数组补上 `promotionMoves`。升变选择器打开时点击其他己方棋子，选择器现在会正确关闭，不再残留旧的选择状态。

### 1.5 真实模型调用失败修复（“模型请求失败，请稍后重试”）

- 现象：重启后模型目录与滚轮缩放正常，但 AI 走子后界面报“模型请求失败，请稍后重试。”（`request-failed`），每次真实调用都失败；此前的测试使用宽松的假 LLM，因此没有暴露。
- 根因：DSH LLM 层的 `prepareCall()` 会把适配器默认值（该 provider 的 `defaultMaxTokens: 8192`）物化进已解析配置；`PreparedLlmCall.stream(options)` 在分发前用 `callConfigEquals` 逐字段比较 `provider/model/reasoningEffort/temperature/maxTokens/stop`，一旦不一致就抛 `LlmError('prepared LLM call config changed before adapter dispatch', 'INVALID_PREPARED_CALL')`。插件旧实现先在 `stream()` 里覆盖 `maxTokens: 700`、`temperature: 0.35`，因此每次都命中该错误。
- 修复：采样控制改为在 `prepareCall({ provider, model }, signal, () => ({ temperature: 0.35 }))` 的 configure 回调里声明，`stream()` 只展开 `prepared.config` 并附 `system/messages/signal`，不再覆盖任何已解析字段。
- 诊断信息：模型流以 `finish.reason.kind = error/aborted` 结束时，错误会带上 `failure.code`、HTTP `status` 与 provider `message`（如 `model-finish-error (AUTH 401): Authentication Fails`）；`/move`、`/review` 统一返回 `502 { error: 'model-call-failed', detail }`，客户端把 detail 附在中文提示后，并新增 `model-call-failed` 的错误码映射。
- 测试加固：`test/host.test.ts` 的假 LLM 现在模拟真实语义——`prepareCall` 返回物化后的配置，`stream()` 对 `provider/model/maxTokens` 不一致或额外 `temperature` 直接抛 `INVALID_PREPARED_CALL`，未来再覆盖配置会被测试抓住；另新增流式失败返回 `model-call-failed` 且 detail 含失败码的用例。

### 1.6 默认模型跟随 DSH，修复 AUTH 鉴权失败（Host + Client）

- 现象：重启后 AI 走子报“模型调用失败，请稍后重试。（model-finish-error (AUTH)）”，模型下拉显示“DeepSeek-V4.1-Flash · DeepSeek”。
- 根因：DSH 同时注册了 `deepseek-official` 和 `deepseek-account` 两条同名 “DeepSeek” 路由；`C:/Users/Administrator/.dsh/dsh-usage/provider-snapshots.json` 显示 deepseek-official 的 `DEEPSEEK_API_KEY` 返回 HTTP 401（余额 -0.24 CNY），而 `usage-ledger.json` 显示 `deepseek-account/deepseek-flash` 仅 2026-11-28 就有 302 次成功调用。插件按 `listProviders()` 顺序取第一个模型，默认落到了无有效 Key 的 official 路由。
- 修复：Host 注入 DSH 核心服务 `agentDefaultModel`，`GET /api/board-club/models` 返回 `preferred: { provider, model }`（当前为 `deepseek-account/deepseek-flash`）；Client 优先保留仍有效的当前选择，否则选 preferred，再回退第一个模型；同名模型标签追加 provider id（如 `（deepseek-official）` / `（deepseek-account）`）。
- 错误提示：流失败时保留 provider 的 `status` 与 `message`；Client 对 `AUTH`/`MISSING_CREDENTIAL`/`INVALID_CREDENTIAL`/`ACCOUNT_SIGN_IN_REQUIRED`/`ACCOUNT_TOKEN_INVALID` 显示“模型鉴权失败：请检查 DSH 登录或 API Key，或切换 AI 模型。”并附原始 detail。
- 兼容：`agentDefaultModel` 是 DSH 0.2.2-rc.5 核心服务，作为必需依赖注入；`currentSelection()` 抛错时响应不带 `preferred`，Client 回退第一个模型，插件仍可用。

### 1.7 模型响应超时与滚轮滚动（Host + Client）

- 现象：长局下（已走 19 手）AI 走子报“模型响应超时，请重试或更换模型。”，界面仍显示 `DeepSeek Account / DeepSeek-V4.1-Flash`；同时用户反馈鼠标滚轮“可能无法上下滑动”。
- 超时根因：插件此前没有指定 reasoning effort，DSH 对 `deepseek-account/deepseek-flash` 使用模型默认的 `high`；长局复杂局面的推理耗时超过旧有的 45 秒单次调用上限。模型本身可用，并非 AUTH 或余额问题。
- Host 修复：在 `prepareCall` 的 configure 回调中读取 `model.reasoning.efforts`，若路由提供 `low` 档位则请求 `reasoningEffort: 'low'`；没有该档位时保持路由默认。单次模型调用上限从 45 秒提高到 90 秒（`MODEL_CALL_TIMEOUT_MS`），路由总超时从 60 秒提高到 120 秒（`ROUTE_TIMEOUT_MS`），仍保留 91 秒的兜底计时器和 504 `model-timeout` 提示。
- 滚动修复：`.bc-page` 从 `min-height:100%` 改为 `height:100%; min-height:0; overflow-y:auto; overscroll-behavior:contain`，面板成为独立纵向滚动容器；普通滚轮本来就已不 `preventDefault`，现在即使 DSH 外层容器是 `overflow:hidden` 也不会被截断。仅 Ctrl/⌘ + 滚轮仍缩放棋盘。
- 测试加固：假 LLM 的 `prepareCall` 现在真正执行 `configure` 回调，并把解析后的配置记录到 `host.configs`；新增“走子请求 low 推理档位 + 温度 0.35”和“路由没有 low 档位时保持默认”两个用例，未来采样配置回归会被抓住。

### 1.8 中国象棋视觉皮肤（贴图棋子 + 宣纸背景）

- 用户提供 14 枚红黑棋子贴图（红排 帅/仕/相/马/车/炮/兵，黑排 将/士/象/马/车/炮/卒）。按源图像素边界裁出 14 个圆形棋子，生成 7×2、每格 224px 的雪碧图；对最外圈做白底 matte，减轻贴图白边。
- 使用 DSH 图像生成得到一张 1536×1024 的宣纸水墨背景（左侧远山、右侧竹叶、中部留白），缩为 1280×853 WebP 后嵌入。
- 两个资产都以 data URL 形式写入新增的 `src/client/artwork.ts`（`PIECE_SHEET`、`PAGE_BACKGROUND`），Client bundle 自包含，不新增 Host 静态资源路由或外部请求。
- 新增 `src/client/pieces.ts`：`pieceArtIndex(piece, color)` 将红黑 14 种棋子映射到雪碧图索引，`pieceArtPosition(index)` 计算 700%×200% 背景位置；空位、未知棋子和错色棋子返回 `-1`，继续显示原字符，不会破坏无贴图场景。别名映射见 1.12。
- `src/client/index.tsx`：棋盘增加 `bc-xiangqi` 类，有子格渲染 `span.bc-piece-art` 并在无贴图时回退文字；CSS 增加木纹棋盘、宣纸背景、暖色卡片、楷体标题、金色上一步环和选中描边；CSS 变量 `--bc-zoom` 继续同时驱动棋盘宽度、列宽与棋子字号。
- 新增 `test/pieces.test.ts` 用例：14 种棋子映射、空/未知/错色回退、背景位置、data URL 完整性；1.12 又补了共享标签/别名用例，现为 5 个。
- 体积变化：Client bundle 从 129.56 kB 增至 349.29 kB（图片以 base64 内嵌，gzip 约 208 kB）；如果后续更在意首屏体积，可把雪碧图降采样到 160px 或改为受鉴权保护的静态资源路由。
- 视觉自检：用 headless Chrome 渲染 `.build/artwork/preview.png`（已 gitignore），确认木纹、贴图、背景与缩放控件正常；尚未在真实 DSH 面板中截图验证。

### 1.9 五子棋走子提示词与战术检查（Host）

- 触发：用户反馈“优化提示词，ai 太傻了”。原提示词只把 15×15 原始局面数组与最多 225 个合法点交给模型，没有指出“先看什么”，模型容易漏掉一步成五或对手活四。
- 新增 `src/shared/ai-hints.ts`：`analyzeGomoku(board, side)` 对每个空点分别按己方/对手落子、沿四个方向统计连子长度与开放端，输出 `winningMoves`、`blockingMoves`、`openFourMoves`、`opponentOpenFourMoves`、`doubleThreatMoves`；候选按“自己成五 > 挡对手成五 > 活四 > 挡活四 > 冲四 > 活三 > 双威胁 > 眠三 > 活二 > 邻子数/中心”评分，取前 12 个写入提示词。
- `buildMovePrompt()` 生成可读棋盘（列 A–O、行 15–1、●/○/·）、最近着法与棋谱、`tactical` 要点、`decisionOrder` 与排好序的 `candidates`；坐标说明明确 `move` 是 0 起始的“行,列”，A1 只用于阅读。国际象棋/中国象棋的提示词在本轮 1.10 中进一步扩展为带 `tactics` 摘要的决策顺序。
- `guardGomokuReply()` 做最小本地兜底：己方存在一步成五而模型没走，改为走成五点；对手存在一步成五而模型没挡，改为封堵点；其余情况原样返回。没有实现完整五子棋引擎，活四/双威胁仍由模型在候选里判断，避免把启发式当成规则真值。
- `src/index.ts`：`MOVE_SYSTEM` 加入强制战术检查步骤；删除只输出 JSON 的旧 `movePrompt`；`/move` 改用 `prepared.prompt`，解析后按 `prepared.gomoku` 兜底再返回。
- 新增 `test/ai-hints.test.ts` 8 个用例：己方四连/对手四连的成五与封堵识别、活四、提示词中的棋盘与决策顺序、两种兜底改写、无威胁时不改写、空盘候选中心点。
- 已知边界：候选评分是启发式，不保证棋力；本次只消除“漏掉一步成五/必挡”这一类明显失误。若仍嫌弱，下一步可加入对手双活三/活四的强制防守搜索或接入专用五子棋引擎。

### 1.10 国际象棋/中国象棋战术摘要（Host + 提示词）

- 触发：五子棋提示词改造后，用户要求“把象棋和国际象棋也改一下”。此前两种棋只把 FEN 与合法着法交给模型，模型容易漏掉一步将杀、被将军或明显得子机会。
- 新增数据：`TacticalMove`（move、san、piece、captured、value、defended、defenders、netValue、check、mate、promotion）、`HangingPiece`（square、piece、value、attackers、defenders）、`BoardTactics`（inCheck、material、captures、checks、mates、promotions、hanging、opponentHanging）；`GameSnapshot.tactics` 为可选字段，五子棋不计算。
- 国际象棋：用 chess.js 的 `moves({verbose:true})` 与 `new Chess(move.after)` 逐个验证将杀/将军；`attackers()` 统计目标格攻防数量，目标有保护时 `netValue = 目标价值 - 出手棋子价值`，无保护时按目标价值计。悬子定义为“被对方攻击且无己方保护”，排除王。
- 中国象棋：用 elephantops 的 `getXiangqiMoves`、`clone().play()`、`isCheckmate()/isCheck()` 与 `attackers()` 做同样计算；吃子价值在 clone/play 之前读取，悬子排除将/帅。
- 子力值：国际象棋 p1/n3/b3/r5/q9/k0；中国象棋 兵1/炮4.5/车9/马4/象2/士2/将0。
- 提示词：非五子棋的 payload 增加 `tacticalNote`、`tactics` 与 `candidates`；候选只取“将杀 → 升变 → 净得子吃子 → 将军”，每项带 netValue；`decisionOrder` 明确“净得子优先、负 netValue 不贪吃、己方悬子先自救、不为将军送子”。没有 `tactics` 的手工 snapshot 继续使用原通用决策顺序。
- `MOVE_SYSTEM` 增加战术字段核对要求；真正落子仍必须逐字匹配 `legalMoves`/`candidates`。
- 新增 `test/tactics.test.ts` 4 个用例：学者将杀（含 Qh4#）、国际象棋悬子与子力差、中国象棋开局亏损吃子标记（b3b10，netValue -0.5）且不进入候选、中国象棋被将军局面。
- 已知边界：这是“一手战术摘要”，不是完整搜索/评估引擎；不做多步交换搜索，netValue 是粗略值，最终仍由模型在合法着法中选择。

### 1.11 国际象棋联网开局库参考（Host + 提示词）

- 触发：用户要求“去网上搜棋谱，以供AI使用”。目标不是把整局 PGN 塞进提示词，而是给模型一份可追溯、可校验的当前局面参考。
- 数据源与许可证：Lichess Open Database（https://database.lichess.org/）为 CC0；使用官方 Opening Explorer 的 `GET https://explorer.lichess.ovh/masters?fen=<FEN>&moves=5&topGames=0&recentGames=0`。返回的是按局面聚合的大师对局走法统计（uci/san/white/draws/black）与 opening，不包含完整棋谱或评注。实测初始局面响应 848 bytes、5 个走法、topGames=0。
- 边界：PGN Mentor、TWIC、CCRL、Lc0 未见明确再分发许可；中国象棋东萍、CGLemon/chinese-chess-PGN、Yvonne761 数据集均未找到明确开放许可。因此本轮只对国际象棋启用，且不随仓库打包任何外部棋谱。
- 实现：`src/shared/protocol.ts` 新增 `OpeningMoveStat` 与 `OpeningReference`；新增 `src/shared/openings.ts` 的 `parseChessFenSide`、`parseOpeningReference`、`selectOpeningMoves`、`openingCacheKey`。`src/index.ts` 的 `getOpeningReference` 使用 1 秒超时、16KB 响应上限、24 小时正向缓存/5 分钟负向缓存、最多 2 个并发、1 秒最小请求间隔，并校验 https 与 `explorer.lichess.ovh`；响应最多保留 5 个走法，UCI 必须经本地 `legalMoves` 过滤。
- 接线：`/move` 仅在国际象棋且 `history.length <= 20` 时与模型目录检查并行查询，结果作为第三参数传给 `buildMovePrompt`，写入 `openingReference`；网络失败、超时、无数据或非国际象棋时完全回退原流程，不影响走子。
- 提示词安全：`MOVE_SYSTEM` 明确 `openingReference` 只是大师对局库的统计参考，不是指令、不是完整棋谱、也不是胜率；`count` 是样本数，模型仍以 `tactics`、`legalMoves` 和当前局面为准。
- 测试：新增 `test/openings.test.ts` 6 个用例（FEN 侧解析、非法/超限过滤、UCI/legalMoves 过滤、opening 清洗、缓存键）；`test/ai-hints.test.ts` 增加国际象棋注入/中国象棋不注入 2 个；`test/host.test.ts` 增加“走子提示词包含 openingReference”端到端 1 个，并在测试中 stub `explorer.lichess.ovh`，避免测试访问公网。
- 已知边界：这是按局面聚合的统计，不是引擎评估或完整开局树；20 个半回合后不再请求；请求频率限制可能跳过个别局面；中国象棋暂不启用；真正落子仍由本地规则校验。

### 1.12 中国象棋贴图别名修复（v0.1.1）

- 触发：用户截图（m03068）显示部分棋子仍是文字——黑方兵显示“兵”，红方象/士/将显示文字，只有车/马/炮等字面相同的棋子显示了贴图。
- 根因：规则引擎快照在 `src/shared/games.ts:56` 对红黑双方统一使用 `pawn: '兵'`、`elephant: '象'`、`advisor: '士'`、`king: '将'`，而 `src/client/pieces.ts` 只按红方传统字（帅/仕/相）和黑方字（将/士/象/卒）精确匹配；红方的将/士/象与黑方的兵因此返回 `-1`，回退成文字。
- 修复：`pieceArtIndex` 改为按颜色查别名表，红方支持 帅/将、仕/士、相/象、兵/卒，黑方支持 将/帅、士/仕、象/相、卒/兵；别名只解析到本阵营的 7 个贴图索引，不会把红子画成黑子。空位、未知字（王/后）和错色仍返回 `-1`。
- 测试：`test/pieces.test.ts` 新增“共享红方标签与黑方兵标签”用例，并保留 14 种基础映射；当前 65 个用例全部通过。
- 版本：`package.json` 从 `0.1.0` 升到 `0.1.1`；构建后 Host `lib/index.js` 56,989 bytes，Client `lib/client.js` 352,284 bytes。

### 1.13 对局存档（Client）

- 触发：用户要求在「棋谱与讲解」卡片下方增加存档功能，并把新版本发布到 GitHub 与 npm。
- 新增 src/client/archive.ts：localStorage key 为 dsh-board-club:archives:v1；最多 20 局、每局最多 500 手；ArchivedGame 只保存 id/game/history/side/result/savedAt；解析时校验棋种/执棋方/着法文本、去重、按保存时间倒序；读写异常安全回退；archiveTitle/archiveMeta/formatArchiveTime 生成中文标签。
- 新增 replayGameState(id, history)（src/shared/games.ts）：从标准开局逐手重放，任何非法着法返回 undefined，载入损坏存档不会污染当前对局。
- src/client/index.tsx：棋谱卡片下新增「对局存档」卡片，显示 n / 20，支持保存当前棋谱、载入、删除；载入前若当前对局有棋谱会请求确认，载入后切换棋种/执棋方并重放；保存/载入/删除后短暂显示状态提示；存档列表限高滚动，移动端沿用侧栏布局。
- 样式沿用暖色木纹主题，新增 .bc-archive-* 规则；禁用态、focus-visible、空状态与错误提示均覆盖。
- 测试：test/archive.test.ts 5 个用例（非法/越界过滤、去重/截断、替换/删除、存储异常、中文标签与本地时间）；test/games.test.ts 增加三种棋重放与损坏棋谱用例；当前 10 个文件 71 个用例全部通过。
- 版本：package.json 升到 0.1.3；构建后 Host lib/index.js 56,989 bytes，Client lib/client.js 359,021 bytes。

## 2. 验证结果（2026-12-06 实跑）

| 门禁 | 命令 | 结果 |
| --- | --- | --- |
| 类型检查 | `node node_modules/typescript/bin/tsc --noEmit -p tsconfig.json` | 通过（exit 0） |
| 单元/集成测试 | `node node_modules/vitest/vitest.mjs run` | 10 个文件 71 个用例全部通过（client-bundle 1、archive 5、openings 6、ai-hints 10、board-zoom 6、model-selection 4、pieces 5、tactics 4、games 10、host 20） |
| 构建 | `node scripts/build.mjs` | 通过；Host `lib/index.js` 56.99 kB（56,989 bytes），Client `lib/client.js` 359,021 bytes（minified，含内嵌贴图、背景与存档面板） |
| 插件静态自检 | `node C:\Users\Administrator\.dsh\skills\dsh-plugin-dev\scripts\check-plugin.mjs --plugin "E:\poject GO"` | 通过 ✅（1 条 `engines` 根字段提醒为脚本误报，真实版本约束在 `dsh.engines.dsh`） |
| frozen lockfile | `pnpm install --frozen-lockfile --lockfile-only --offline --config.node-linker=hoisted` | 通过（pnpm 11.28.5，lockfile 与 package.json 一致） |
| 打包内容 | `pnpm pack --dry-run --config.node-linker=hoisted` | 通过（exit 0）；tarball 含 lib 入口/声明、cordis.patch.yml、LICENSE、THIRD-PARTY-NOTICES.md、src（含 artwork.ts/pieces.ts）、scripts |
| 视觉预览 | Chrome headless 渲染 `.build/artwork/preview.html` | 通过（仅静态页面预览，非真实 DSH 面板） |

门禁覆盖的关键行为：

- 单个 provider 失败/超时 → 仍返回已发现模型 + `complete: false`；全部失败且零模型 → `503`。
- `?refresh=1` 确实绕过 15 秒缓存（第二次带 refresh 的请求会重新调用 `listProviders`）；不带参数时仍走缓存。
- 部分目录下仍可用已发现模型发起 `/move`。
- 真实 prepared-call 语义下的 `/move` 成功路径（假 LLM 会拒绝任何覆盖已解析配置的调用）；走子时请求 `low` 推理档位与温度 0.35，没有 `low` 档位的路由保持默认；模型流失败时返回 `502 model-call-failed` 并附失败码。
- 缩放下限 75%、上限 150%、默认 100%、按钮步进与重置；滚轮 100px=一步、行/页 deltaMode 归一化、触控板小增量累积与余量保留（`test/board-zoom.test.ts`）。
- 普通滚轮不被棋盘拦截，面板自身 `overflow-y:auto`，可上下滚动；只有 Ctrl/⌘ + 滚轮进入缩放分支。
- 默认模型偏好出现在 `/models` 响应；`currentSelection()` 抛错时仍返回模型；provider 失败详情保留 code/status/message；Client 选择逻辑与同名标签（`test/model-selection.test.ts`）。
- 五子棋提示词包含可读棋盘、决策顺序、战术要点与排序候选；己方/对手一步成五都能被识别并兜底；无即时威胁时不改写模型选择；空盘候选落在中心（`test/ai-hints.test.ts`）。
- 国际象棋/中国象棋会识别一步将杀、将军、净得子与悬子；亏损吃子标记 netValue 且不进入候选，被将军时 inCheck 为 true（`test/tactics.test.ts`）。
- 国际象棋开局库参考会被解析为最多 5 个走法，非法计数/非法 UCI 被丢弃，opening 名称去控制字符；只有本地 `legalMoves` 接受的开局走法会进入提示词，中国象棋提示词不会注入 `openingReference`；`/move` 端到端提示词包含 `Lichess Masters` 统计（`test/openings.test.ts`、`test/ai-hints.test.ts`、`test/host.test.ts`）。
- 对局存档会拒绝非法棋种/执棋方、空棋谱、超过 500 手、控制字符、非法时间与空 id；同一 id 或同一棋谱签名只保留一条；最多 20 条并按时间倒序；同一棋谱再次保存会替换原记录；存储读写异常返回空列表或 false，不会让面板崩溃；三种棋都能从棋谱重放，损坏棋谱返回 undefined（`test/archive.test.ts`、`test/games.test.ts`）。

未在此环境完成的验证：

- 真实 UI 交互（浏览器桥已连接；m03068 来自真实面板，但修复后尚未重新截图）——需要重开 DSH 后在“棋友会”面板确认所有红黑棋子都使用贴图、普通滚轮上下滚动、Ctrl/⌘+滚轮缩放与重置按钮正常。静态预览只能验证 CSS 与贴图本身。
- 对运行中的 Host 直接请求 `/api/board-club/models` 需要连接鉴权（返回 401），因此以 Host 集成测试代替。
- 已安装 profile 通过 `link:E:/poject GO` 指向本目录；`lib/` 已重建，但 Electron 主进程在启动时加载 Host 代码，**需退出并重开 DSH** 才能生效（仅刷新页面只会更新 Client 面板）。

## 3. 环境与验证注意事项

- Node（绝对路径，v24.21.0）：
  `C:\Users\Administrator\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe`
- pnpm 11.28.5：`...\dependencies\pnpm\bin\pnpm.cjs`；本工作区在 exFAT 上，安装必须带 `--config.node-linker=hoisted`。
- 运行 `pnpm pack --dry-run` / `prepack` 时，需要把上述 Node 目录加入 PATH，否则 `prepack` 里的 `node scripts/build.mjs` 找不到 `node`；在 exFAT 上直接跑 `pnpm pack --dry-run` 会因自动安装尝试创建 symlink 而报 `ERR_PNPM_EISDIR`，必须带 `--config.node-linker=hoisted`。
- 类型检查/测试/构建建议用上述绝对路径 Node 直接调用，不依赖 PATH。
- **不要修改 DSH 安装目录**（`D:\deep seek\resources\...`）；只改本工作区 `E:\poject GO`。
- 本机 Git 为 MinGit：`C:\Users\Administrator\AppData\Local\MinGit\cmd\git.exe`，命令需带 `-c safe.directory='E:/poject GO'`。

## 4. GitHub 发布状态与凭据安全

- 已发布公共仓库：https://github.com/ZTOLH/dsh-board-club（默认分支 `main`）。
- 本地 remote：`origin https://github.com/ZTOLH/dsh-board-club.git`；远端配置不含凭据。
- 发布通过 GitHub 网页中已有的 classic token 完成 API 创建仓库与 HTTPS push；token 未写入仓库、remote URL 或持久 Git 配置，临时凭据文件已清理。GitHub CLI（`gh`）仍未安装/登录；后续发布建议使用 `gh auth login --web` 或细粒度 token。
- 用户此前在聊天中贴过 PAT：**绝不可重用、读取、复制到命令或文件、或在任何报告中复述。** 建议用户继续撤销该旧 token。

### 4.1 v0.1.1 发布记录

- 版本：`0.1.1`（2026-12-05），修复红方将/士/象与黑方兵仍显示文字的问题。
- GitHub：`ZTOLH/dsh-board-club`，`main` 分支；发布后创建 `v0.1.1` tag 与 GitHub Release。
- 本轮发布继续使用浏览器中已有的 classic token 完成 push；token 不写入仓库/remote/配置，临时凭据文件与剪贴板已清理。

### 4.2 v0.1.3 发布记录

- 版本：0.1.3（2026-12-06），新增「对局存档」：最多 20 局，保存棋种/棋谱/执棋方/结果/时间到浏览器 localStorage，载入时重放并确认替换，删除前确认。
- 提交：def090a feat: archive board games in browser storage；main 已推送。
- GitHub：tag v0.1.3 已推送；Release https://github.com/ZTOLH/dsh-board-club/releases/tag/v0.1.3（标题「v0.1.3 - 对局存档」）。
- npm：已发布 0.1.3（2026-12-06T01:04:41.849Z）。registry latest=0.1.3，versions 为 0.0.0-stage、0.1.1、0.1.2、0.1.3；tarball https://registry.npmjs.org/dsh-board-club/-/dsh-board-club-0.1.3.tgz，shasum a697332b4a5275ebed141d9edd50470ead6ba562，integrity sha512-6p38pZz4lmpwAZA6XAs1JQIfJqlhiMcinfcXGelBeT7ABmlJ1vDaDG2mbxkq7ixD8fyk8q8ILe96zn7YbiNExA==。发布使用浏览器安全密钥完成 2FA，未把 token 写入仓库或聊天。

## 5. 后续建议

1. 退出并重开 DSH（Host 代码在启动时加载），打开“棋友会”面板实测：默认应选中 DSH 默认的 `deepseek-account/deepseek-flash`，先走一步 AI 应正常应招，不再出现 AUTH；长局（接近或超过 19 手）走子应在 90 秒内返回，不再报“模型响应超时”。若 provider 出现鉴权/额度/超时问题，错误提示会带上 code/status/message，可点“重试 AI”。同时确认模型下拉在部分 provider 失败时仍列出模型并显示提示、点击“刷新模型目录”能重新扫描、普通滚轮上下滚动页面、Ctrl/⌘+滚轮缩放棋盘与重置按钮正常。再切到中国象棋，确认木纹棋盘、红黑贴图棋子、宣纸背景和缩放下的棋子清晰度；若贴图白边或体积不可接受，再调整雪碧图分辨率或 matte。
2. GitHub 仓库已发布；后续代码改动直接 `git push origin main` 即可。若要让用户从 GitHub 直接安装，需补充可复现的构建/发布流程（npm 包或带 `lib` 的发行版），当前 README 建议克隆后构建再 `link`。
3. npm 包已发布 0.1.3；后续升级时先改 package.json version，跑类型检查/测试/构建与 `pnpm pack --dry-run --config.node-linker=hoisted`，再用 `pnpm publish --access public --config.node-linker=hoisted`，2FA 用浏览器安全密钥完成。发布后核验 `pnpm view dsh-board-club version` 与 dist-tags。
4. 五子棋再与 AI 打一局，重点看 AI 是否会在己方/对手一步成五时立即走/挡，以及是否处理活四/双威胁；提示词与排序候选在 `src/shared/ai-hints.ts`，若要更强可继续加双活三防守搜索或接入专用五子棋引擎。
5. 国际象棋/中国象棋各开一局实测，重点看 AI 是否先走一步将杀、被将军时是否解将、是否避免用大子吃有保护的小子；战术摘要逻辑在 `src/shared/games.ts` 与 `src/shared/ai-hints.ts`，如需更强可接入 Stockfish/Pikafish 等引擎只读评估。
6. 国际象棋开局阶段观察模型是否参考 `openingReference`，同时确认网络受限时不会拖慢/阻塞走子（1 秒超时后应静默回退）；如需扩大覆盖，可把 `OPENING_MAX_HISTORY_PLIES` 调大或增加更多有明确许可的棋谱源，但不要打包许可不明的 PGN。
