# miniprogram-template-skill

一套「微信小程序 + 云函数 + PC 管理后台」的一体化小程序模板 Skill，目标是在腾讯 SkillHub 上架，让使用者一句话拉起一套可运行的小程序工程骨架。

> 当前状态：仓库骨架与三端模板可运行骨架已完成；SkillHub 上架规范已核对并完成官网发布接口实测。正式提审前需处理文件类型白名单（见 `docs/skillhub-listing.md` 2.2）。

## 它能做什么

- 生成原生微信小程序基础工程（页面、组件、配置、云开发初始化）
- 生成配套云函数模板（登录、数据读写、文件存储、免密钥大模型调用等）
- 生成 PC 管理后台（数据管理、用户与权限、内容配置）
- 提供统一目录约定与部署说明，三端可对齐联调

## 目录结构

```
miniprogram-template-skill/
├── README.md                      项目说明（本文件）
├── SKILL.md                       Skill 入口定义与工作流
├── .gitignore
├── docs/
│   ├── architecture.md            三端架构与数据流
│   └── skillhub-listing.md        上架材料清单
└── templates/
    ├── miniprogram/               微信小程序模板
    ├── cloudfunctions/            云函数模板
    └── admin-console/             PC 管理后台模板
```

## 快速开始

> 待补充：Skill 安装方式、SkillHub 上架后的调用方式、本地预览命令。

## 约定

- 云侧统一使用腾讯云开发 CloudBase
- AppID 与云环境 ID 由使用方在初始化时注入，模板内不内置任何真实值
- 密钥、Token、AppSecret 一律走环境变量 / 云函数环境变量，不入库、不写进前端代码
- 每次生成后做落盘校验：复读生成文件、确认目录结构与配置占位完整

## 上架状态

| 项目 | 状态 |
| --- | --- |
| 仓库骨架 | 完成 |
| 三端模板内容 | 完成（可运行骨架） |
| SkillHub 上架规范核对 | 完成（本地预检 + 官网发布接口实测，见 `docs/skillhub-listing.md`） |
| 示例工程与截图 | 待补充 |
