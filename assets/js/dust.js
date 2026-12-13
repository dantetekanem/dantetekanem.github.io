// Sample the visible titles once. Text nodes stay in place for focus, selection and links.
function gatherTitles() {
  const width = document.documentElement.clientWidth;
  const height = Math.min(innerHeight, 1200);
  if (!width || !height || scrollY || location.hash || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ink = canvas.getContext('2d');
  if (!ink) return;

  const range = document.createRange();
  let hasText = false;
  // Word ranges preserve the author's line breaks, even on a narrow screen.
  for (const title of document.querySelectorAll('main h1:not(.visually-hidden), .post-line .post-title, .experiment-title')) {
    const box = title.getBoundingClientRect();
    if (box.top >= height) break;
    if (box.bottom <= 0 || title.childElementCount || !title.firstChild) continue;
    const style = getComputedStyle(title);
    ink.font = style.fontWeight + ' ' + style.fontSize + ' ' + style.fontFamily;
    ink.letterSpacing = style.letterSpacing;
    ink.textBaseline = 'middle';
    const node = title.firstChild;
    for (const word of node.textContent.matchAll(/\S+/g)) {
      range.setStart(node, word.index);
      range.setEnd(node, word.index + word[0].length);
      const rect = range.getBoundingClientRect();
      ink.fillText(word[0], rect.left, rect.top + rect.height / 2);
    }
    hasText = true;
  }
  if (!hasText) return;

  const mask = ink.getImageData(0, 0, width, height).data;
  const source = document.querySelector('header').getBoundingClientRect().bottom;
  const grains = [];
  const limit = width < 680 ? 3200 : 6800;
  let seen = 0;
  for (let y = 0; y < height; y++) {
    for (let x = y % 2; x < width; x += 2) {
      if (mask[(y * width + x) * 4 + 3] < 75) continue;
      // Reservoir sampling keeps the last headline represented when the budget is full.
      seen++;
      const slot = seen <= limit ? seen - 1 : Math.floor(Math.random() * seen);
      if (slot >= limit) continue;
      const spread = Math.random() - .5;
      const fromRibbon = Math.random() < .32;
      grains[slot] = {
        x, y, dx: spread * Math.min(width * .68, 560),
        dy: fromRibbon ? source + 25 - y : (Math.random() - .5) * 160,
        curl: (Math.random() - .5) * 100, size: .8 + Math.random() * .9,
        lag: 180 * y / height + Math.random() * 160
      };
    }
  }
  if (!grains.length) return;

  ink.clearRect(0, 0, width, height);
  ink.fillStyle = '#242725';
  canvas.className = 'dust';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.append(canvas);

  const start = performance.now();
  function draw(now) {
    const elapsed = now - start;
    if (elapsed >= 1120 || width !== document.documentElement.clientWidth) {
      canvas.remove();
      return;
    }
    ink.clearRect(0, 0, width, height);
    for (const grain of grains) {
      const t = (elapsed - grain.lag) / 780;
      if (t <= 0 || t >= 1) continue;
      const flight = (1 - t) ** 3;
      const bend = grain.curl * Math.sin(t * Math.PI) * (1 - t);
      ink.globalAlpha = Math.min(t * 4, .68, (1 - t) * 2);
      ink.fillRect(grain.x + grain.dx * flight + bend, grain.y + grain.dy * flight - bend * .45, grain.size, grain.size);
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}

document.fonts?.ready.then(gatherTitles);
