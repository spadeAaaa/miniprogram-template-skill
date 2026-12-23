// 配置占位：真实值由 Skill 在生成工程时从环境变量注入，不写入模板仓库。
// 对应环境变量：WECHAT_APPID、CLOUDBASE_ENV_ID
// 生成后的工程应把这两个占位符替换为实际值，或改为构建期注入。
module.exports = {
  APPID: '__WECHAT_APPID__',
  ENV_ID: '__CLOUDBASE_ENV_ID__'
}
