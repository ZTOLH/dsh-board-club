# 棋友会插件 · 本轮修复交接（完成记录）

**更新日期：** 2026-11-28（Asia/Shanghai）  
**工作区：** `E:\poject GO`  
**当前分支：** `main`  
**本轮状态：** 5 项改动已完成代码实现，完整门禁已在本机实跑通过（见第 2 节）。

## 1. 本轮 5 项修复

### 1.1 模型目录部分可用（Host + Client）

- Host `GET /api/board-club/models`：在部分 provider 读取失败/超时时，仍返回已发现到的模型，并在响应中带 `complete: false`。
- 仅当**全部 provider 都失败且模型数为零**时才返回 `503`。
- Client 在收到 `complete: false` 时显示“模型目录部分可用”提示，并保留可用模型；模型下拉不再因单个 provider 失败而整体清空。
- 模型目录的 provider 扫描上限由 8 提高到 64，单个 provider 最多保留 100 个模型、总数最多 500 个；任一 provider 超时/失败只会把目录标记为不完整，不会丢弃其它 provider 的结果。

### 1.2 模型目录支持手动强制重扫

- `GET /api/board-club/models?refresh=1` 会绕过 15 秒缓存重新扫描模型目录（只清目录快照与 pending，保留进行中的 provider 查询，避免并发调用翻倍）。
- 界面上的“刷新模型目录”和部分可用提示里的“重新扫描”都会带上该查询参数。

### 1.3 棋盘滚轮缩放

- 鼠标滚轮**直接**在棋盘区域缩放（无需 Ctrl/⌘），范围 75%–150%，默认 100%，每 100px 滚轮行程缩放 10%。
- 新增“缩小 / 百分比 / 放大 / 重置缩放”控件，键盘可操作；到达上下限时对应按钮禁用。
- 滚轮行程会累积（`accumulateWheelZoom`），触控板的小幅高频滚动不会一格一格乱跳；向上滚放大、向下滚缩小。
- Shift+滚轮滚动页面；缩放到 75%/150% 边界后继续朝同方向滚动，也会改为滚动页面，避免滚轮被“卡住”。
- 缩放通过 CSS 变量 `--bc-zoom` 同时作用于棋盘宽度、网格最小列宽和棋子字号；只拦截棋盘区域内的滚轮。

### 1.4 国际象棋升变选择器 stale closure 修复

- `handleCell` 的 `useCallback` 依赖数组补上 `promotionMoves`。升变选择器打开时点击其他己方棋子，选择器现在会正确关闭，不再残留旧的选择状态。

### 1.5 真实模型调用失败修复（“模型请求失败，请稍后重试”）

- 现象：重启后模型目录与滚轮缩放正常，但 AI 走子后界面报“模型请求失败，请稍后重试。”（`request-failed`），每次真实调用都失败；此前的测试使用宽松的假 LLM，因此没有暴露。
- 根因：DSH LLM 层的 `prepareCall()` 会把适配器默认值（该 provider 的 `defaultMaxTokens: 8192`）物化进已解析配置；`PreparedLlmCall.stream(options)` 在分发前用 `callConfigEquals` 逐字段比较 `provider/model/reasoningEffort/temperature/maxTokens/stop`，一旦不一致就抛 `LlmError('prepared LLM call config changed before adapter dispatch', 'INVALID_PREPARED_CALL')`。插件旧实现先在 `stream()` 里覆盖 `maxTokens: 700`、`temperature: 0.35`，因此每次都命中该错误。
- 修复：采样控制改为在 `prepareCall({ provider, model }, signal, () => ({ temperature: 0.35 }))` 的 configure 回调里声明，`stream()` 只展开 `prepared.config` 并附 `system/messages/signal`，不再覆盖任何已解析字段。
- 诊断信息：模型流以 `finish.reason.kind = error/aborted` 结束时，错误会带上 `failure.code`（如 `model-finish-error (AUTH)`）；`/move`、`/review` 统一返回 `502 { error: 'model-call-failed', detail }`，客户端把 detail 附在中文提示后，并新增 `model-call-failed` 的错误码映射。
- 测试加固：`test/host.test.ts` 的假 LLM 现在模拟真实语义——`prepareCall` 返回物化后的配置，`stream()` 对 `provider/model/maxTokens` 不一致或额外 `temperature` 直接抛 `INVALID_PREPARED_CALL`，未来再覆盖配置会被测试抓住；另新增流式失败返回 `model-call-failed` 且 detail 含失败码的用例。

## 2. 验证结果（2026-11-28 实跑）

| 门禁 | 命令 | 结果 |
| --- | --- | --- |
| 类型检查 | `node node_modules/typescript/bin/tsc --noEmit -p tsconfig.json` | 通过（exit 0） |
| 单元/集成测试 | `node node_modules/vitest/vitest.mjs run` | 4 个文件 31 个用例全部通过（client-bundle 1、board-zoom 6、games 9、host 15） |
| 构建 | `node scripts/build.mjs` | 通过；Host `lib/index.js` 27.68 kB，Client `lib/client.js` 128.89 kB（minified） |
| 插件静态自检 | `node C:\Users\Administrator\.dsh\skills\dsh-plugin-dev\scripts\check-plugin.mjs --plugin "E:\poject GO"` | 通过 ✅（1 条 `engines` 根字段提醒为脚本误报，真实版本约束在 `dsh.engines.dsh`） |
| frozen lockfile | `pnpm install --frozen-lockfile --lockfile-only --offline --config.node-linker=hoisted` | 通过（pnpm 11.28.5，lockfile 与 package.json 一致） |
| 打包内容 | `pnpm pack --dry-run` | 通过；tarball 含 lib 入口/声明、cordis.patch.yml、LICENSE、THIRD-PARTY-NOTICES.md、src、scripts |

门禁覆盖的关键行为：

- 单个 provider 失败/超时 → 仍返回已发现模型 + `complete: false`；全部失败且零模型 → `503`。
- `?refresh=1` 确实绕过 15 秒缓存（第二次带 refresh 的请求会重新调用 `listProviders`）；不带参数时仍走缓存。
- 部分目录下仍可用已发现模型发起 `/move`。
- 真实 prepared-call 语义下的 `/move` 成功路径（假 LLM 会拒绝任何覆盖已解析配置的调用）；模型流失败时返回 `502 model-call-failed` 并附失败码。
- 缩放下限 75%、上限 150%、默认 100%、按钮步进与重置；滚轮 100px=一步、行/页 deltaMode 归一化、触控板小增量累积与余量保留（`test/board-zoom.test.ts`）。

未在此环境完成的验证：

- 真实 UI 交互（浏览器桥未连接）——需要重开 DSH 后在“棋友会”面板实测两处修复。
- 对运行中的 Host 直接请求 `/api/board-club/models` 需要连接鉴权（返回 401），因此以 Host 集成测试代替。
- 已安装 profile 通过 `link:E:/poject GO` 指向本目录；`lib/` 已重建，但 Electron 主进程在启动时加载 Host 代码，**需退出并重开 DSH** 才能生效（仅刷新页面只会更新 Client 面板）。

## 3. 环境与验证注意事项

- Node（绝对路径，v24.21.0）：
  `C:\Users\Administrator\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe`
- pnpm 11.28.5：`...\dependencies\pnpm\bin\pnpm.cjs`；本工作区在 exFAT 上，安装必须带 `--config.node-linker=hoisted`。
- 运行 `pnpm pack --dry-run` / `prepack` 时，需要把上述 Node 目录加入 PATH，否则 `prepack` 里的 `node scripts/build.mjs` 找不到 `node`。
- 类型检查/测试/构建建议用上述绝对路径 Node 直接调用，不依赖 PATH。
- **不要修改 DSH 安装目录**（`D:\deep seek\resources\...`）；只改本工作区 `E:\poject GO`。
- 本机 Git 为 MinGit：`C:\Users\Administrator\AppData\Local\MinGit\cmd\git.exe`，命令需带 `-c safe.directory='E:/poject GO'`。

## 4. GitHub 发布状态与凭据安全

- 本地 Git 仓库**没有配置 remote**，GitHub CLI（`gh`）**尚未登录**，因此仍未创建公共仓库、未推送。
- 用户此前在聊天中贴过 PAT：**绝不可重用、读取、复制到命令或文件、或在任何报告中复述。** 建议用户先在 GitHub 撤销该 token，再用 `gh auth login --web` 安全登录，然后配置 remote 并推送。

## 5. 后续建议

1. 退出并重开 DSH（Host 代码在启动时加载），打开“棋友会”面板实测：先走一步，AI 应正常应招；若 provider 出现鉴权/额度/超时问题，错误提示会带上简短原因，可点“重试 AI”。同时确认模型下拉在部分 provider 失败时仍列出模型并显示提示、点击“刷新模型目录”能重新扫描、滚轮在棋盘上直接缩放（Shift+滚轮滚动页面）与重置按钮正常。
2. GitHub 发布需用户先完成安全认证并提供仓库/remote；在此之前保持本地开发目录安装（`dsh plugin --profile desktop add "link:E:/poject GO"`）。
3. 如需发布 npm 包，确认 `dsh.engines.dsh` 版本范围与目标 DSH 一致后再 `pnpm publish`。
