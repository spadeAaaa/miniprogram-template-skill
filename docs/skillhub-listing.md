# SkillHub 上架规范核对

> 核对时间：2026-12-23。方法：本机 `skillhub` CLI 实跑 `publish --dry-run` 逐项探测校验链；解析 skillhub.cn 官网前端 `skill-hub.*.js` 的上传实现；按官网 `publishSkill` 的 FormData 契约真实调用 `POST /api/v1/community/skills/publish` 做 6 组对照探测；并对照官方文档与已发布技能样例。
> 结论：**本地预检已通过，官网发布接口实测跑通**；`450019` 不会在 skillhub.cn 这条链路出现。尚未正式提审本仓库。
>
> 注意：腾讯云《Skills 文件规范》里的 `450019` 属于 **ADP 控制台「Skills 广场」ZIP 上传**（`CreateSkill` / `FileUrl` 链路），与 skillhub.cn 社区发布是两个不同入口，错误码体系不通用。

## 一、发布 frontmatter 硬门槛（CLI 实测）

`skillhub publish --dry-run` 按顺序报出的必填字段，逐项补齐后才通过：

| 顺序 | 字段 | 报错 | 本仓库 |
| --- | --- | --- | --- |
| 1 | `slug` | `SKILL.md 缺少 slug` | 已补 `miniprogram-template-skill` |
| 2 | `version` | `SKILL.md 缺少 version` | 已补 `0.1.0`（SemVer） |
| 3 | `displayName` | `SKILL.md 缺少 displayName` | 已补 `小程序模板 Skill` |

补齐后实跑输出：`{"dryRun": true, "slug": "miniprogram-template-skill", "version": "0.1.0"}`（exit 0）。

其余字段按官方规范与已发布技能样例补齐，降低解析/审核风险：

| 字段 | 约束 | 本仓库 |
| --- | --- | --- |
| `name` | 3–64 字符，仅小写字母/数字/连字符，不以 `-` 首尾，不含 `--` | `miniprogram-template-skill`，合法 |
| `description` | 1–1024 字符，需含「做什么 + 何时用」 | 已含功能与触发场景 |
| `display_name` / `display_name_en` | 中英文展示名 | 已补 |
| `description_zh` / `description_en` | 中英文描述 | 已补 |
| `summary` | 一句话简介 | 已补 |
| `license` | SPDX 标识或包内许可证文件名 | `MIT` |

**YAML 注意**：单行值避免「半角冒号 + 空格」与未转义英文双引号，长描述用 `>-` 折叠块；元数据区只用一对 `---`，闭合后直接写正文。

## 二、ZIP 包硬性约束（ADP 控制台 ZIP 上传时适用）

来源：腾讯云《Skills 文件规范》（`cloud.tencent.cn/document/product/1759/134602`），遵循 Agent Skills 开放规范，硬性校验不满足即上传失败。**适用入口**：ADP 控制台 Skills 广场本地打包 ZIP 上传，非 skillhub.cn 社区发布。

| 要求项 | 限制 | 本仓库实测 |
| --- | --- | --- |
| 格式 | 仅 `.zip` | ✅ |
| 大小 | ≤ 10 MB | 约 18 KB |
| 文件数 | ≤ 300 | 31 个 |
| 文件类型 | 仅纯文本（.md/.py/.js/.json/.yaml 等），禁二进制/图片/媒体/压缩包/可执行文件 | 全部文本 |
| 根目录 | `SKILL.md` 必须直接位于 ZIP 根目录，不可套外层文件夹 | 见下方注意 |
| 文件名 | 精确 `SKILL.md` | ✅ |
| 正文 | 建议 ≤ 500 行，超出拆到 `references/` | ✅ |

常见错误码（仅 ADP 控制台链路）：`450019` 缺 SKILL.md 或位置不对 / 同层多个 SKILL.md；`450020` 缺 name 或 description；`450033` 含不支持文件；`450034` 超 300 文件。

会被自动过滤、不计入文件数：`.git/`、`__MACOSX/`、`._*`、`.DS_Store`、`Thumbs.db`、`__pycache__/`、`*.pyc`、`.idea/`、`.vscode/`。

### 2.1 官网上传实测：`450019` 会不会报

**结论：不会。** 2026-12-23 真实跑了一遍，6 组对照如下（用官网 `publishSkill` 的 FormData 契约：`payload` JSON part + 多个 `files` part，filename 为相对路径；Bearer 为账号 `user_b09450f0` 的 API Token）。

| 组 | files 形态 | 结果 |
| --- | --- | --- |
| A | 全部 31 文件，无外层目录 | `400 {"error":"不允许的文件类型: .gitignore"}` |
| B | 全部 31 文件，filename 加 `miniprogram-template-skill/` 外层目录 | `400 {"error":"不允许的文件类型: miniprogram-template-skill/.gitignore"}` |
| C | 白名单内 25 文件，无外层目录 | **`201` 创建成功**（`ok:true`, `fileCount:25`, `reviewStatus:pending`） |
| D | 白名单内 25 文件，带外层目录 | `400 {"error":"SKILL.md 文件为必须项"}` |
| E | 只有 `README.md`（无 SKILL.md） | `400 {"error":"SKILL.md 文件为必须项"}` |
| F | 只有 `miniprogram-template-skill/SKILL.md` | `400 {"error":"SKILL.md 文件为必须项"}` |

**原因（官网前端实现）**：skillhub.cn 发布页并不把 ZIP 传给后端。`skill-hub.*.js` 用 JSZip `loadAsync` 在浏览器内解包，经 `stripCommonPrefix` 自动剥离共同顶层目录，再按 `displayPath` 逐个文件构造 `File`；校验只认 `displayPath === "SKILL.md"`；提交走 `POST /api/v1/community/skills/publish` 的 multipart（与 CLI 完全一致）。所以：

- `package_skill.py` 打出的带外层目录 ZIP，在官网上传时会被前端自动 unwrap，**不会**触发 `450019`，也不会触发「必须包含 SKILL.md 文件」；
- 只有绕过前端、直接按「带外层目录的 filename」打 API 才会被后端拒，报错是 `SKILL.md 文件为必须项`（400），**不是** `450019`；
- 该端点的错误码体系是 400 / 401 / 403 / 409 / 429 / `RATE_LIMITED`，与 `4500xx` 无关。

**实测副作用已清理**：C 组用了一个探测用 slug 并产生了一个 `pending` 版本（`skillId 388757` / `versionId 640340`），随后用 `DELETE /api/v1/community/skills/<slug>?namespace=user_b09450f0` 删除，复核账号技能列表已恢复为 1 个（`canteen-meal-miniprogram`）。未对他人技能造成影响。

### 2.2 真正会卡住上架的：文件类型白名单

官网发布接口实测只允许扩展名 `md / py / js / json / svg / html / kt / sh / xml / yaml / yml`，超出的直接报 `不允许的文件类型: <filename>`。本仓库 31 个文件中有 **6 个**在白名单外：

```
.gitignore                                   (无扩展名)
templates/admin-console/.env.example          (.example)
templates/miniprogram/app.wxss                (.wxss)
templates/miniprogram/pages/index/index.wxss  (.wxss)
templates/miniprogram/pages/index/index.wxml  (.wxml)
templates/admin-console/src/styles.css        (.css)
```

排除这 6 个后（25 文件）发布接口返回 201。**正式提审前需处理**：把 `.wxss`/`.wxml`/`.css` 的示例内容并入 `.md` 说明文件、或改用平台接受的扩展名承载；`.gitignore` 与 `.env.example` 从发布包中排除（保留在 GitHub 仓库里即可）。

**打包建议**：走 CLI 发布目录（CLI 自行收集文件，不受 ZIP 结构影响）；若走 ADP 控制台 ZIP 上传，在 skill 目录内执行 `zip -r ../skill.zip . -X`，保证 `SKILL.md` 在根目录，并先剔除白名单外文件。

## 三、审核与内容规范（经验性，来源见文末）

- `description` 不放联系方式、价格/支付渠道、外链 URL、第三方付费 API 名、夸大数字（如「效率提升 10 倍」）；不放部署实现细节，这些放正文。
- 触发词要窄且与描述一致，避免与平台已有技能撞车；描述真实、不过度承诺。
- 包内绝不出现密钥、`.env`、`*.pem`、私钥内容；权限最小化；中文文档与中文界面。
- 平台侧：三线并行安全审核（内容合规、漏洞扫描、模型安全评估）与 TRACE 评测（Trust / Reliability / Adaptability 等）。
- 功能可运行：正文写到的能力需真实存在，不能只写「调用某 API」而无实现。

## 四、发布流程

**CLI（推荐）**

```bash
skillhub login                                  # 浏览器 OAuth，凭据在 ~/.skillhub/auth.json
skillhub publish --dry-run --json <skill 目录>    # 本地预检，不发 HTTP
skillhub publish --version <新版本> --changelog "..." <skill 目录>
```

**官网**：skillhub.cn → `/dashboard/publish` → 拖拽文件夹或 ZIP（浏览器内 JSZip 解包，自动剥离共同顶层目录）→ 填信息 / 分类 / 图标 → 提交审核。底层是 `POST https://api.skillhub.cn/api/v1/community/skills/publish`，`payload` + 多个 `files` multipart，与 CLI 同一端点；不上传 ZIP 文件本身。

**ADP 控制台 ZIP 上传**（`450019` 等 `4500xx` 错误码所属链路）：Skills 广场创建自定义 Skill → 上传本地 ZIP → `CreateSkill`（`FileUrl` 指向已上传的 zip）。规范要求 ZIP 根目录直接含 `SKILL.md`。

**版本与 slug 规则**：版本号必须严格高于该 slug 上次发布版本（SemVer）；slug 由上传到的列表项决定，与本地文件夹名无关；换 slug 会丢下载历史；下架 ≠ 删除，slug 仍被占用；审核通过 ≠ 已上架，必要时手动点一次上架。

## 五、当前差距与下一步

| 项目 | 状态 |
| --- | --- |
| frontmatter 发布字段 | 已补齐，dry-run 通过 |
| 三端模板内容 | 完成（可运行骨架） |
| 文档与目录一致性 | 已校验（31 文件逐字一致） |
| 官网发布接口连通与 `450019` 判定 | 已实测（6 组对照，见 2.1） |
| 文件类型白名单适配（6 个白名单外文件） | **待处理，提审前的硬门槛**（见 2.2） |
| 示例工程（基于模板生成的完整可运行案例） | 待补充 |
| 演示截图 / 录屏 | 待补充 |
| `LICENSE` 文件（当前仅 frontmatter 声明 MIT） | 待补充 |
| CHANGELOG / 版本记录 | 待补充 |
| 平台正式提审 | 未开始（需 `skillhub login` 后发布） |

## 六、发布前自检

- [x] `skillhub publish --dry-run --json` 返回 exit 0
- [x] name 为 kebab-case、description 含功能与触发场景
- [x] 包内无二进制、无密钥、无 `.env`
- [x] 模板占位符不含真实 AppID / 云环境 ID
- [x] 官网发布接口实测通过（25 文件白名单内 → 201）；`450019` 已判定不适用
- [ ] 处理 6 个白名单外文件，或构建单独的发布包
- [ ] 用另一账号实跑一次生成流程，验证三端可联调
- [ ] 补齐 LICENSE / CHANGELOG / 演示素材后提审

## 来源

- 本机 `skillhub` CLI（`publish --dry-run` 实测，API host 默认 `https://api.skillhub.cn`）
- 官网前端 `skill-hub.lj11lnv6.js`（`useFileUpload` / `stripCommonPrefix` / `publishSkill` / `authFetch` 实现）
- 官网发布接口 6 组真实对照探测（2026-12-23，`POST /api/v1/community/skills/publish`）
- 腾讯云《Skills 文件规范》 `https://cloud.tencent.cn/document/product/1759/134602`
- 腾讯云 ADP `CreateSkill` API `https://cloud.tencent.com/document/api/1759/133496`
- 腾讯云开发者社区《SkillHub》词条 `https://cloud.tencent.com/developer/techpedia/2618`
- 《SkillHub 作者主页上线》《Skill 上架避坑指南》《技能工坊 Skill Lab》等社区文章（经验性条款，非硬性校验）
- 本机已发布技能样例 `~/.workbuddy/skills/totorosir-workbuddy-score__skillhub/SKILL.md`
