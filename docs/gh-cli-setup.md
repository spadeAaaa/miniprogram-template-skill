# gh CLI 写操作通路

本仓库的读写操作除 GitHub 网页与连接器外，另有一条本地 CLI 通路。

## 安装

- 版本：gh 2.108.0（macOS arm64 官方 release 包，sha256 与官方 checksums 校验一致）
- 位置：`~/.local/bin/gh`（已在交互式 zsh 的 PATH 中）
- 配置：`~/.config/gh/hosts.yml`，凭据存 macOS 钥匙串（keyring）

## 授权

`gh auth login --web -s repo -p https -c`，登录账号 `spadeAaaa`，作用域 `repo` / `read:org` / `gist`。
访问令牌约 8 小时过期，由 gh 自动刷新；刷新令牌有效期 6 个月。

## 常用操作

```bash
gh repo view <owner>/<repo>                 # 查看仓库
gh api repos/<owner>/<repo>/contents/<path> # 读文件
gh repo create <name> --public              # 建仓
gh repo clone <owner>/<repo>                # 克隆后本地 git push
```

## 说明

- 模板内不内置任何 AppID、密钥、云环境 ID，一律走环境变量。
- 每次写入后做落盘/读回校验。
