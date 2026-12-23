import cloudbase from '@cloudbase/js-sdk'

// 环境 ID 由构建期环境变量注入，模板内不内置真实值
const app = cloudbase.init({ env: import.meta.env.VITE_CLOUDBASE_ENV_ID })
const auth = app.auth({ persistence: 'local' })

async function ensureLogin() {
  if (!auth.hasLoginState()) {
    await auth.signInAnonymously()
  }
  return app
}

/** 调用云函数并解包统一的 { ok, data } 结构 */
async function call(name, data) {
  const c = await ensureLogin()
  const res = await c.callFunction({ name, data: data || {} })
  const result = res.result || {}
  if (result.ok === false) throw new Error(result.message || '云函数返回失败')
  return result.data !== undefined ? result.data : result
}

export function listDemo() {
  return call('crud', { action: 'list', collection: 'demo' })
}

export function addDemo(title) {
  return call('crud', {
    action: 'add',
    collection: 'demo',
    data: { title }
  })
}
