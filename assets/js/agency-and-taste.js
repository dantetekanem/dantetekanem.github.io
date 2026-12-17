// Without motion or JS both figures show their final values.
const chartMotion = window.matchMedia?.('(prefers-reduced-motion: no-preference)');
if ('IntersectionObserver' in window && chartMotion?.matches) {
  const frames = new WeakMap();
  const ticks = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });

  const climb = plot => {
    cancelAnimationFrame(frames.get(plot));
    const top = plot.querySelector('.ability-top');
    const half = plot.querySelector('.ability-half');
    const start = performance.now();

    const paint = now => {
      const progress = chartMotion.matches ? Math.min(1, Math.max(0, (now - start) / 4900)) : 1;
      // Keep the first climb and the pause at 100. Then widen the axis from 250 to 10,000.
      const human = Math.min(1, progress / .4);
      const agents = Math.max(0, (progress - .5) * 2);
      const zoom = 40 ** (1 - agents);
      plot.style.setProperty('--zoom', zoom);
      plot.style.setProperty('--front', (human + agents) * 50 + '%');
      if (agents > 0 || now === start) {
        top.textContent = ticks.format(10000 / zoom);
        half.textContent = ticks.format(5000 / zoom);
      }
      if (progress < 1) frames.set(plot, requestAnimationFrame(paint));
      else frames.delete(plot);
    };
    paint(start);
  };

  const threshold = 0.3;
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.intersectionRatio >= threshold) drawChart(entry.target);
    }
  }, { threshold });

  const drawChart = figure => {
    reveal.unobserve(figure);
    figure.dataset.reveal = 'draw';
    const plot = figure.querySelector('.ability-plot');
    if (plot) climb(plot);
  };

  for (const figure of document.querySelectorAll('.agency-chart')) {
    figure.dataset.reveal = 'waiting';
    reveal.observe(figure);

    const replay = figure.querySelector('.chart-replay');
    replay.addEventListener('click', () => {
      figure.dataset.reveal = 'waiting';
      // Commit the reset so a second click also restarts a running animation.
      void figure.offsetWidth;
      drawChart(figure);
    });
    replay.hidden = false;
  }
}
