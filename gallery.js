(() => {
  for (const filters of document.querySelectorAll('.filters')) {
    const cards = filters.closest('section').querySelectorAll('.gallery > li');
    filters.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      for (const option of filters.children) {
        option.setAttribute('aria-pressed', String(option === button));
      }
      const group = button.textContent;
      for (const card of cards) card.hidden = group !== 'All' && card.dataset.group !== group;
    });
    filters.hidden = false;
  }
  const dialog = document.querySelector('#viewer');
  const [prev, next, close] = dialog.querySelectorAll('button');
  let visible = [];
  let index = 0;
  if (!dialog.showModal) return;
  function show(i) {
    index = (i + visible.length) % visible.length;
    const link = visible[index];
    const card = link.closest('li');
    const title = card ? card.querySelector('h3').textContent : 'CommandGate';
    const caption = card ? card.querySelector('p') : link.closest('article').querySelector('.project-description');
    const name = card ? title : title + ': ' + (link.textContent.trim() || 'Work queue');
    dialog.querySelector('h3').textContent = name;
    dialog.querySelector('p').textContent = caption.textContent;
    const shot = dialog.querySelector('img');
    shot.alt = name + ' screenshot';
    shot.src = link.href;
    if (!dialog.open) dialog.showModal();
  }
  for (const group of document.querySelectorAll('.gallery, .cg-shots')) {
    group.addEventListener('click', event => {
      const link = event.target.closest('a[href$=".webp"]');
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      visible = Array.from(group.querySelectorAll('a[href$=".webp"]')).filter(a => !a.closest('[hidden]'));
      dialog.classList.toggle('extension-view', group.classList.contains('extension-grid'));
      show(visible.indexOf(link));
    });
  }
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
