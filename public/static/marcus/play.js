const motion = matchMedia('(prefers-reduced-motion: reduce)');
let poses;
let loading = false;
let dispose = () => {};

function init() {
  dispose();

  const portrait = document.querySelector('.portrait pre');
  if (!portrait) return;

  const original = portrait.textContent;
  const container = portrait.closest('.portrait');
  let visible = false;
  let request = 0;
  let elapsed = 0;
  let lastTime;
  let previous = -1;

  function tick(now) {
    elapsed += lastTime === undefined ? 0 : now - lastTime;
    lastTime = now;
    const middle = (poses.length - 1) / 2;
    const index = Math.round(middle * (1 + Math.sin((elapsed * 2 * Math.PI) / 8000)));
    if (index !== previous) portrait.textContent = poses[index];
    previous = index;
    request = requestAnimationFrame(tick);
  }

  async function update() {
    cancelAnimationFrame(request);
    lastTime = undefined;
    if (motion.matches) {
      portrait.textContent = original;
      previous = -1;
      elapsed = 0;
      return;
    }
    if (!visible || document.hidden) return;
    if (poses) {
      request = requestAnimationFrame(tick);
      return;
    }
    if (loading) return;
    loading = true;
    try {
      const response = await fetch(new URL('./poses.json', import.meta.url));
      if (!response.ok) return;
      poses = await response.json();
    } catch {
      return;
    } finally {
      loading = false;
    }
    update();
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  observer.observe(container);

  motion.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);

  dispose = () => {
    cancelAnimationFrame(request);
    observer.disconnect();
    motion.removeEventListener('change', update);
    document.removeEventListener('visibilitychange', update);
  };
}

document.addEventListener('page:load', init);
init();
