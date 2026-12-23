/**
 * 云函数调用封装：统一处理返回结构与错误。
 * 云函数约定返回 { ok: boolean, data?: any, message?: string }
 */
function callFunction(name, data) {
  return wx.cloud.callFunction({ name: name, data: data || {} }).then(function (res) {
    var result = res.result || {}
    if (result.ok === false) {
      throw new Error(result.message || '云函数返回失败')
    }
    return result.data !== undefined ? result.data : result
  })
}

module.exports = { callFunction: callFunction }
