const audio = document.querySelector('.ambience');
const button = document.querySelector('.sound-toggle');

if (audio instanceof HTMLAudioElement && button instanceof HTMLButtonElement) {
  const target = 0.15;
  const duration = 1600;
  const step = 50;
  let fade = 0;
  let resume = false;

  function setState(on) {
    button.setAttribute('aria-pressed', String(on));
    button.setAttribute('aria-label', on ? 'Turn off ambient sound' : 'Play ambient sound');
  }

  function fadeTo(value, done) {
    clearInterval(fade);
    const from = audio.volume;
    const steps = Math.max(1, Math.round(duration / step));
    let current = 0;

    fade = setInterval(() => {
      current += 1;
      audio.volume = from + ((value - from) * current) / steps;
      if (current < steps) return;
      clearInterval(fade);
      audio.volume = value;
      if (done) done();
    }, step);
  }

  async function start() {
    setState(true);

    try {
      await audio.play();
    } catch {
      setState(false);
      audio.volume = 0;
      return;
    }

    fadeTo(target);
  }

  function stop() {
    setState(false);
    fadeTo(0, () => audio.pause());
  }

  button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') stop();
    else start();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      resume = !audio.paused;
      if (resume) audio.pause();
      return;
    }

    if (!resume) return;
    resume = false;
    audio.play().catch(() => setState(false));
  });
}
