# PC 管理后台模板

Vite + 原生 JS 的轻量管理后台骨架，通过 `@cloudbase/js-sdk` 复用同一套云函数与数据库。

## 结构

```
templates/admin-console/
├── package.json / vite.config.js / index.html
├── .env.example
└── src/
    ├── api.js         CloudBase 初始化、匿名登录、云函数调用
    ├── main.js        示例列表与新增
    └── styles.css
```

## 使用

1. `cp .env.example .env.local`，把 `VITE_CLOUDBASE_ENV_ID` 换成实际云环境 ID（`.env.local` 不入库）。
2. `npm install && npm run dev`，打开 `http://localhost:5173`。
3. 需先在 CloudBase 控制台开启匿名登录，并部署 `crud` 云函数、创建 `demo` 集合。
4. `npm run build` 产出 `dist/`，可部署到静态托管。

## 约定

- 环境 ID 走构建期环境变量，密钥/AppSecret 不进前端代码。
- 匿名登录仅用于模板联调；生产环境应接入管理员身份认证与权限校验。
