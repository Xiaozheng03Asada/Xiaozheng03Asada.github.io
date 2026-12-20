(() => {
  const rail = document.querySelector('.diary-rail')
  const compact = matchMedia('(max-width:900px)')
  const adapt = () => { rail.open = !compact.matches }
  adapt()
  compact.addEventListener('change', adapt)
  const calendar = rail.querySelector('.diary-calendar')
  const [older, newer] = calendar.querySelectorAll('button')
  const grid = calendar.querySelector('.cal-days')
  const months = [...document.querySelectorAll('.diary-stream [data-month]')]
  const links = [...rail.querySelectorAll('nav a')]
  let current = 0
  function show(i) {
    const section = months[i]
    if (!section) return
    current = i
    const [year, month] = section.dataset.month.split('-').map(Number)
    const first = (new Date(year, month - 1, 1).getDay() + 6) % 7
    const length = new Date(year, month, 0).getDate()
    calendar.querySelector('strong').textContent = section.querySelector('h2').textContent
    older.disabled = i === months.length - 1
    newer.disabled = i === 0
    links.forEach((a, n) => n === i ? a.setAttribute('aria-current', 'date') : a.removeAttribute('aria-current'))
    grid.replaceChildren()
    for (let day = 1; day <= length; day++) {
      const key = section.dataset.month + '-' + String(day).padStart(2,'0')
      const entry = document.getElementById(key)
      const el = document.createElement(entry ? 'a' : 'span')
      el.textContent = day
      if (day === 1) el.style.gridColumnStart = first + 1
      if (entry) {
        el.href = '#' + key
        el.setAttribute('aria-label', '跳到 ' + key + ' 的日记')
      }
      grid.append(el)
    }
    calendar.hidden = false
  }
  function sync() {
    const i = months.findIndex(m => m.id === location.hash.slice(1) || m.contains(document.getElementById(location.hash.slice(1))))
    show(i < 0 ? 0 : i)
  }
  older.onclick = () => show(current + 1)
  newer.onclick = () => show(current - 1)
  rail.addEventListener('click', e => {
    const link = e.target.closest('a')
    if (!link || e.metaKey || e.ctrlKey) return
    if (compact.matches) rail.open = false
    if (link.hash === location.hash) sync()
  })
  window.addEventListener('hashchange', sync)
  sync()
})()
