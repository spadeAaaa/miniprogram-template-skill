const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
const db = cloud.database()

// 集合白名单：避免前端任意指定集合造成越权读写
const ALLOWED_COLLECTIONS = ['demo']

exports.main = async (event) => {
  const { action, collection, data, id } = event || {}

  if (!ALLOWED_COLLECTIONS.includes(collection)) {
    return { ok: false, message: 'collection not allowed' }
  }

  try {
    switch (action) {
      case 'list': {
        const r = await db.collection(collection)
          .orderBy('createdAt', 'desc').limit(20).get()
        return { ok: true, data: r.data }
      }
      case 'add': {
        const r = await db.collection(collection).add({
          data: Object.assign({}, data, { createdAt: Date.now() })
        })
        return { ok: true, data: r }
      }
      case 'remove': {
        if (!id) return { ok: false, message: 'id required' }
        await db.collection(collection).doc(id).remove()
        return { ok: true }
      }
      default:
        return { ok: false, message: 'unknown action' }
    }
  } catch (e) {
    return { ok: false, message: e.message }
  }
}
