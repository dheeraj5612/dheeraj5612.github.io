// Orbit: render on scroll without intercepting touch, wheel or keyboard events.
(() => {
  const hero = document.querySelector('.hero');
  const grid = hero.querySelector('.hero-grid');
  const pinned = hero.querySelector('.hero-pin');
  const art = grid.querySelector('.machine');
  const canvas = art.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const controls = art.querySelector('.orbit-controls');
  const panel = art.querySelector('.orbit-panel');
  const toggle = art.querySelector('.orbit-toggle');
  const slider = controls.querySelector('input');
  const counter = controls.querySelector('output');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width:820px)');
  if (!ctx || !window.ResizeObserver || !Image.prototype.decode) return;

  const last = Number(slider.max) - 1;
  const loaded = new Map();
  const loading = new Set();
  const failed = new Set();
  let start, distance, target = 0, position = 0, drawn = -1, raf = 0;
  let active = false, direction = 1;
  function draw(frame) {
    if (!active || frame === drawn) return;
    const page = loaded.get(frame >> 2);
    if (!page && frame !== 0) return;
    if (frame) ctx.drawImage(page, frame % 2 * 640, (frame >> 1) % 2 * 640, 640, 640, 0, 0, 640, 640);
    canvas.hidden = !frame;
    drawn = frame;
  }

  // Four frames per WebP. Retain at most five decoded sheets, even after a full scrub.
  function fill() {
    if (!active) return;
    const key = Math.round(position) >> 2;
    const dir = direction;
    const wanted = [key, target >> 2, key + dir, key - dir, key + 2 * dir];
    if (navigator.connection?.saveData) wanted.splice(2);
    for (const i of loaded.keys()) if (!wanted.includes(i)) loaded.delete(i);
    for (const i of wanted) {
      if (loading.size >= 3) break;
      if (i < 0 || i > (last >> 2) || loading.has(i) || loaded.has(i) || failed.has(i)) continue;
      const img = new Image();
      loading.add(i);
      img.decoding = 'async';
      img.src = 'assets/orbit/' + String(i).padStart(2,'0') + '.webp?v=2';
      img.decode().then(() => {
        if (!active) return;
        loaded.set(i, img);
        draw(Math.round(position));
      }).catch(() => { failed.add(i); }).finally(() => {
        loading.delete(i);
        if (failed.size > 2) disable();
        else fill();
      });
    }
  }
  function tick() {
    raf = 0;
    if (!active) return;
    const delta = target - position;
    position = reduce.matches || Math.abs(delta) < .5 ? target : position + delta * .4;
    fill();
    draw(Math.round(position));
    if (target !== position) raf = requestAnimationFrame(tick);
  }
  function seek(frame) {
    if (frame !== target) direction = Math.sign(frame - target);
    target = frame;
    slider.value = frame + 1;
    slider.style.setProperty('--at', (frame / last * 100) + '%');
    counter.textContent = String(frame + 1).padStart(3,'0') + ' / 096';
    if (!raf) raf = requestAnimationFrame(tick);
  }
  function scroll() {
    if (!active) return;
    seek(Math.round(last * Math.max(0, Math.min(1, (scrollY - start) / distance))));
  }
  function measure() {
    if (!active) return;
    const mobile = narrow.matches;
    const height = mobile ? art.offsetHeight : pinned.offsetHeight;
    const pin = (document.documentElement.clientHeight - (mobile ? height : grid.offsetHeight)) / 2;
    const top = mobile ? Math.max(0, pin) : Math.min(0, pin);
    hero.style.setProperty('--pin', top + 'px');
    distance = (mobile ? grid : hero).offsetHeight - height;
    start = hero.getBoundingClientRect().top + scrollY - top;
    if (mobile) {
      const copy = grid.querySelector('.hero-copy');
      start = copy.getBoundingClientRect().bottom + scrollY + parseFloat(getComputedStyle(art).marginTop) - top;
      distance = grid.getBoundingClientRect().bottom + scrollY - parseFloat(getComputedStyle(grid).paddingBottom) - start - top - height;
    }
    // Start moving as the header leaves, not only after the hero pins.
    const lead = Math.min(Math.max(0, start), mobile ? height * .65 : start);
    start -= lead;
    distance = Math.max(distance + lead, 1);
    scroll();
  }
  const resize = new ResizeObserver(measure);
  function showMode(on) {
    panel.hidden = failed.size > 2;
    toggle.setAttribute('aria-pressed', String(on));
    toggle.setAttribute('aria-label', on ? 'Pause scroll animation' : 'Resume scroll animation');
    toggle.textContent = on ? '' : 'Resume scroll animation';
    toggle.title = toggle.getAttribute('aria-label');
  }
  function disable() {
    showMode(false);
    active = false;
    resize.disconnect();
    hero.classList.remove('scrub');
    controls.hidden = canvas.hidden = true;
    loaded.clear();
    position = target = 0;
    drawn = -1;
  }
  function enable() {
    showMode(true);
    active = true;
    controls.hidden = false;
    hero.classList.add('scrub');
    resize.observe(pinned);
    resize.observe(grid);
    resize.observe(art);
    measure();
  }
  slider.addEventListener('input', () => seek(slider.valueAsNumber - 1));
  window.addEventListener('scroll', scroll, {passive:true});
  window.addEventListener('resize', measure);
  toggle.addEventListener('click', () => active ? disable() : enable());
  // Scroll is the only playback clock, including in reduced motion mode.
  enable();
})();
