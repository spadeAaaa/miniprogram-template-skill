const { ENV_ID } = require('./config/index')

App({
  globalData: {},

  onLaunch() {
    if (!wx.cloud) {
      console.error('请使用 2.2.3 及以上基础库以使用云能力')
      return
    }
    wx.cloud.init({
      env: ENV_ID,
      traceUser: true
    })
  }
})
