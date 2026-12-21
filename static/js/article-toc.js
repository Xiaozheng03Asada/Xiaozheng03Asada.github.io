(() => {
  const panel = document.querySelector('.article-toc')
  if (!panel) return
  const branches = []
  const links = new Map()
  const all = panel.querySelector('.toc-toggle')
  const setOpen = (item, open) => {
    item.list.hidden = !open
    item.button.setAttribute('aria-expanded', String(open))
    item.button.setAttribute('aria-label', (open ? '收起' : '展开') + item.link.textContent)
  }
  const refresh = () => {
    all.textContent = branches.some(item => item.list.hidden) ? '全部展开' : '全部收起'
  }
  for (const link of panel.querySelectorAll('nav a[href^="#"]')) {
    const id = decodeURIComponent(link.hash.slice(1))
    const heading = document.getElementById(id)
    if (!heading) continue
    links.set(id, link)
    const row = link.parentElement
    const level = Number(heading.tagName.slice(1))
    row.dataset.level = level
    const list = row.querySelector(':scope > ul')
    if (!list) continue
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'toc-branch'
    row.prepend(button)
    const item = {list, button, link}
    branches.push(item)
    setOpen(item, level < 4)
    button.onclick = () => { setOpen(item, list.hidden); refresh() }
  }
  if (branches.length) {
    all.hidden = false
    refresh()
    all.onclick = () => {
      const open = branches.some(item => item.list.hidden)
      for (const item of branches) setOpen(item, open)
      refresh()
    }
  }
  function reveal() {
    panel.querySelector('[aria-current]')?.removeAttribute('aria-current')
    const link = links.get(location.hash.slice(1))
    let target = link
    if (!target) {
      try { target = links.get(decodeURIComponent(location.hash.slice(1))) } catch { return }
    }
    if (!target) return
    for (const item of branches) {
      if (item.list.contains(target)) setOpen(item, true)
    }
    target.setAttribute('aria-current', 'location')
    refresh()
    const rect = target.getBoundingClientRect()
    const bounds = panel.getBoundingClientRect()
    if (rect.top < bounds.top + 44 || rect.bottom > bounds.bottom)
      panel.scrollTop += rect.top - bounds.top - 55
  }
  window.addEventListener('hashchange', reveal)
  reveal()
})()
