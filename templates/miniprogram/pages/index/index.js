const { callFunction } = require('../../utils/cloud')

Page({
  data: {
    openid: '',
    items: [],
    loading: false
  },

  async onLoad() {
    await this.loadOpenId()
    await this.loadItems()
  },

  async loadOpenId() {
    try {
      const res = await callFunction('login')
      this.setData({ openid: res.openid || '' })
    } catch (e) {
      wx.showToast({ title: '登录失败', icon: 'none' })
    }
  },

  async loadItems() {
    this.setData({ loading: true })
    try {
      const res = await callFunction('crud', { action: 'list', collection: 'demo' })
      this.setData({ items: res || [] })
    } catch (e) {
      wx.showToast({ title: e.message || '加载失败', icon: 'none' })
    } finally {
      this.setData({ loading: false })
    }
  },

  async onAdd() {
    try {
      await callFunction('crud', {
        action: 'add',
        collection: 'demo',
        data: { title: '示例 ' + new Date().toLocaleTimeString() }
      })
      await this.loadItems()
    } catch (e) {
      wx.showToast({ title: e.message || '新增失败', icon: 'none' })
    }
  }
})
