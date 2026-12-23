---
name: miniprogram-template-skill
slug: miniprogram-template-skill
displayName: 小程序模板 Skill
display_name: 小程序模板 Skill
display_name_en: Mini Program Template Skill
description: 生成「微信小程序 + 云函数 + PC 管理后台」一体化工程模板。当用户要求新建小程序、搭小程序脚手架、生成云函数模板、配套管理后台或三端联调骨架时使用。
description_zh: 生成微信小程序 + 云函数 + PC 管理后台一体化工程模板，三端共用云函数与数据库，配置走环境变量。
description_en: Generate an integrated WeChat mini program, cloud functions and PC admin console scaffold from one prompt.
summary: 一句话生成三端可运行的小程序工程骨架
version: 0.1.0
license: MIT
---

# 小程序模板 Skill

## 适用触发

- 新建微信小程序 / 搭小程序脚手架
- 生成云函数与云开发配置
- 生成配套 PC 管理后台
- 需要三端对齐的联调与部署说明

## 工作流

1. 确认需求：小程序类型、是否需要云函数、是否需要 PC 后台、使用方 AppID 与云环境 ID
2. 从 `templates/` 取对应骨架，按项目名生成目录
3. 注入配置：AppID、云环境 ID、环境变量占位（不写入任何真实密钥）
4. 输出联调清单与部署说明
5. 落盘校验：复读生成文件、确认目录结构与配置占位完整

## 模板目录

| 路径 | 内容 | 状态 |
| --- | --- | --- |
| `templates/miniprogram/` | 原生微信小程序基础工程 | 可运行骨架 |
| `templates/cloudfunctions/` | 云函数与云开发配置 | 可运行骨架 |
| `templates/admin-console/` | PC 管理后台 | 可运行骨架 |

## 约束

- 不内置真实 AppID、AppSecret、云环境 ID
- 密钥统一走环境变量
- 生成前先检查目标目录，避免覆盖已有工程
