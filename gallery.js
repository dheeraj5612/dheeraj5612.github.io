(() => {
  const root = document.querySelector('#mac-apps');
  const filters = root.querySelector('.filters');
  const gallery = root.querySelector('.gallery');
  const cards = Array.from(gallery.children);
  const dialog = root.querySelector('dialog');
  const [prev, next, close] = dialog.querySelectorAll('button');
  let visible = cards;
  let index = 0;
  filters.hidden = false;
  filters.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    for (const option of filters.children) option.setAttribute('aria-pressed', String(option === button));
    const group = button.textContent;
    for (const card of cards) card.hidden = group !== 'All' && group !== card.dataset.group;
    visible = cards.filter(card => !card.hidden);
  });
  if (!dialog.showModal) return;
  function show(i) {
    index = (i + visible.length) % visible.length;
    const card = visible[index];
    const name = card.querySelector('h3').textContent;
    dialog.querySelector('h3').textContent = name;
    dialog.querySelector('p').textContent = card.querySelector('p').textContent;
    const shot = dialog.querySelector('img');
    shot.alt = name + ' window';
    shot.src = card.querySelector('a').href;
    if (!dialog.open) dialog.showModal();
  }
  gallery.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(visible.indexOf(link.closest('li')));
  });
  prev.onclick = () => show(index - 1);
  next.onclick = () => show(index + 1);
  close.onclick = () => dialog.close();
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
})();
