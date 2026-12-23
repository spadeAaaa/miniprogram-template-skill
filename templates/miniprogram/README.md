# 微信小程序端模板

原生微信小程序 + 云开发基础工程骨架，与 `templates/cloudfunctions/` 配套使用。

## 结构

```
templates/miniprogram/
├── project.config.json      项目配置（appid 为占位符）
├── config/index.js          配置占位，生成时由环境变量注入
├── app.js / app.json / app.wxss
├── sitemap.json
├── pages/index/             示例页：登录 + 列表 + 新增
└── utils/cloud.js           云函数调用封装
```

## 使用

1. 把本目录内容复制到生成工程的 `miniprogram/`（或工程根）目录。
2. 用环境变量 `WECHAT_APPID`、`CLOUDBASE_ENV_ID` 替换 `__WECHAT_APPID__`、`__CLOUDBASE_ENV_ID__` 两个占位符。
3. `project.config.json` 的 `cloudfunctionRoot` 指向 `../cloudfunctions/`：生成时三端需平铺在同一工程根目录下。
4. 微信开发者工具导入工程，选择对应 AppID，开启云开发并创建环境。
5. 上传部署 `cloudfunctions/login` 与 `cloudfunctions/crud` 两个云函数，创建 `demo` 集合。
6. 编译预览，示例页会展示 OpenID 并读写 `demo` 集合。

## 约定

- 模板内不内置任何真实 AppID、密钥、云环境 ID。
- 云函数统一返回 `{ ok, data?, message? }`，前端由 `utils/cloud.js` 统一解包与抛错。
