# 云函数端模板

腾讯云开发（CloudBase）云函数骨架，供小程序端与 PC 后台共用。

## 结构

```
templates/cloudfunctions/
├── login/          身份获取示例（index.js + package.json）
└── crud/           数据读写示例（index.js + package.json）
```

## 部署

1. 生成工程后把本目录平铺到工程根的 `cloudfunctions/`。
2. 每个云函数目录内执行 `npm install`（依赖 `wx-server-sdk`）。
3. 微信开发者工具 / CloudBase CLI 中上传部署，选择 `DYNAMIC_CURRENT_ENV` 对应的云环境。
4. 在云数据库中创建 `demo` 集合，并按需配置集合权限（建议仅云函数可写）。

## 约定

- 统一返回 `{ ok: boolean, data?: any, message?: string }`，前端与后台共用解包逻辑。
- `crud` 用 `ALLOWED_COLLECTIONS` 白名单限制集合，生产环境应再叠加用户身份与权限校验。
- 密钥、AppSecret、环境 ID 一律走云函数环境变量 / CloudBase 控制台配置，不入库、不写进前端代码。
