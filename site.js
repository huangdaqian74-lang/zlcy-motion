(() => {
  const gif = document.querySelector('[data-gif]');
  const gifButton = document.querySelector('[data-replay-gif]');
  if (gif && gifButton) {
    gifButton.addEventListener('click', () => {
      const source = gif.dataset.source;
      gif.src = source + '?restart=' + Date.now();
      gifButton.classList.add('is-spinning');
      window.setTimeout(() => gifButton.classList.remove('is-spinning'), 500);
    });
  }

  const reel = document.querySelector('[data-reel]');
  const reelButton = document.querySelector('[data-replay-reel]');
  if (reel) {
    reel.muted = true;
    if (reelButton) {
      reelButton.addEventListener('click', () => {
        try { reel.currentTime = 0; reel.muted = true; } catch (e) {}
        const playing = reel.play();
        if (playing && typeof playing.catch === 'function') playing.catch(() => {});
        reelButton.classList.add('is-spinning');
        window.setTimeout(() => reelButton.classList.remove('is-spinning'), 500);
      });
    }
  }

  // Left/right arrows mirror the visible previous/next links.
  document.addEventListener('keydown', (event) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    const tag = (event.target && event.target.tagName) || '';
    if (/INPUT|TEXTAREA|SELECT|BUTTON|VIDEO/.test(tag)) return;
    if (event.key === 'ArrowLeft') {
      const prev = document.querySelector('[data-prev]');
      if (prev) window.location.href = prev.href;
    } else if (event.key === 'ArrowRight') {
      const next = document.querySelector('[data-next]');
      if (next) window.location.href = next.href;
    }
  });
})();
