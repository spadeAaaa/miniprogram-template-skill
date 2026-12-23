const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

/** 换取当前用户身份，不写库，可直接用于联调验证云环境是否打通 */
exports.main = async () => {
  const ctx = cloud.getWXContext()
  return {
    ok: true,
    data: {
      openid: ctx.OPENID,
      appid: ctx.APPID,
      unionid: ctx.UNIONID || ''
    }
  }
}
