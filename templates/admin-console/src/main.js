import './styles.css'
import { listDemo, addDemo } from './api.js'

const root = document.getElementById('app')
root.innerHTML = `
  <main class="wrap">
    <h1>模板管理后台</h1>
    <p class="muted">与小程序端共用 CloudBase 云函数与数据库</p>
    <section class="panel">
      <button id="add">新增示例数据</button>
      <button id="refresh" class="ghost">刷新</button>
      <div id="list" class="list">加载中...</div>
    </section>
  </main>
`

async function render() {
  const el = document.getElementById('list')
  try {
    const items = await listDemo()
    el.innerHTML = items.length
      ? items.map((i) => '<div class="row">' + (i.title || i._id) + '</div>').join('')
      : '<div class="muted">暂无数据</div>'
  } catch (e) {
    el.innerHTML = '<div class="error">' + e.message + '</div>'
  }
}

document.getElementById('add').addEventListener('click', async () => {
  try {
    await addDemo('后台示例 ' + new Date().toLocaleTimeString())
    await render()
  } catch (e) {
    alert(e.message)
  }
})
document.getElementById('refresh').addEventListener('click', render)

render()
