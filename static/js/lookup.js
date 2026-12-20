(() => {
  const box = document.querySelector('.lookup')
  const input = box.querySelector('input')
  const menu = box.querySelector('#matches')
  const links = [...menu.querySelectorAll('a')]
  function update() {
    const query = input.value.trim().toLowerCase()
    menu.hidden = !query
    let count = 0
    for (const a of links) {
      a.hidden = !(a.textContent + ' ' + a.dataset.tags).toLowerCase().includes(query)
      if (!a.hidden) count++
    }
    menu.querySelector('small').hidden = count > 0
  }
  input.addEventListener('input', update)
  input.addEventListener('focus', update)
  box.addEventListener('keydown', e => {
    if (e.key === 'Escape') { input.focus(); menu.hidden = true; return }
    if (menu.hidden) return
    const items = [input, ...links.filter(a => !a.hidden)]
    if (e.key === 'Enter' && e.target === input) items[1]?.click()
    if (['ArrowDown','ArrowUp'].includes(e.key)) {
      e.preventDefault()
      items[(items.indexOf(e.target) + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus()
    }
  })
  box.addEventListener('focusout', e => { if (!box.contains(e.relatedTarget)) menu.hidden = true })
  document.addEventListener('click', e => { if (!box.contains(e.target)) menu.hidden = true })
})()
