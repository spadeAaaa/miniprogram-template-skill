# SkillHub 上架规范核对

> 核对时间：2026-12-23。方法：本机 `skillhub` CLI 实跑 `publish --dry-run` 逐项探测校验链，并对照官方文档与已发布技能样例。
> 结论：**本地预检已通过**，尚未提交平台审核。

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

## 二、ZIP 包硬性约束（官网上传 ZIP 时适用）

来源：腾讯云《Skills 文件规范》（`cloud.tencent.cn/document/product/1759/134602`），遵循 Agent Skills 开放规范，硬性校验不满足即上传失败。

| 要求项 | 限制 | 本仓库实测 |
| --- | --- | --- |
| 格式 | 仅 `.zip` | ✅ |
| 大小 | ≤ 10 MB | 约 18 KB |
| 文件数 | ≤ 300 | 31 个 |
| 文件类型 | 仅纯文本（.md/.py/.js/.json/.yaml 等），禁二进制/图片/媒体/压缩包/可执行文件 | 全部文本 |
| 根目录 | `SKILL.md` 必须直接位于 ZIP 根目录，不可套外层文件夹 | 见下方注意 |
| 文件名 | 精确 `SKILL.md` | ✅ |
| 正文 | 建议 ≤ 500 行，超出拆到 `references/` | ✅ |

常见错误码：`450019` 缺 SKILL.md 或位置不对 / 同层多个 SKILL.md；`450020` 缺 name 或 description；`450033` 含不支持文件；`450034` 超 300 文件。

**注意（实测发现）**：本地 `package_skill.py` 打出的包带一层外层目录（`miniprogram-template-skill/SKILL.md`），按官网上传路径会触发 `450019`；而 `skillhub publish <目录>` 由 CLI 自行打包，不走这个包。因此**优先用 CLI 发布目录**，若要官网上传 ZIP，需在 skill 目录内执行 `zip -r ../skill.zip . -X` 保证 SKILL.md 在根目录。

会被自动过滤、不计入文件数：`.git/`、`__MACOSX/`、`._*`、`.DS_Store`、`Thumbs.db`、`__pycache__/`、`*.pyc`、`.idea/`、`.vscode/`。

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

**官网**：skillhub.cn → 发布 Skill → 填信息 / 上传技能文件 → 可用 AI 辅助生成名称、描述、分类、标签 → 提交审核。

**版本与 slug 规则**：版本号必须严格高于该 slug 上次发布版本（SemVer）；slug 由上传到的列表项决定，与本地文件夹名无关；换 slug 会丢下载历史；下架 ≠ 删除，slug 仍被占用；审核通过 ≠ 已上架，必要时手动点一次上架。

## 五、当前差距与下一步

| 项目 | 状态 |
| --- | --- |
| frontmatter 发布字段 | 已补齐，dry-run 通过 |
| 三端模板内容 | 完成（可运行骨架） |
| 文档与目录一致性 | 已校验（31 文件逐字一致） |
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
- [ ] 用另一账号实跑一次生成流程，验证三端可联调
- [ ] 补齐 LICENSE / CHANGELOG / 演示素材后提审

## 来源

- 本机 `skillhub` CLI（`publish --dry-run` 实测，API host 默认 `https://api.skillhub.cn`）
- 腾讯云《Skills 文件规范》 `https://cloud.tencent.cn/document/product/1759/134602`
- 腾讯云开发者社区《SkillHub》词条 `https://cloud.tencent.com/developer/techpedia/2618`
- 《SkillHub 作者主页上线》《Skill 上架避坑指南》《技能工坊 Skill Lab》等社区文章（经验性条款，非硬性校验）
- 本机已发布技能样例 `~/.workbuddy/skills/totorosir-workbuddy-score__skillhub/SKILL.md`
