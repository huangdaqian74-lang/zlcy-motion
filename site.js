(() => {
  // Every work is a silent H.264 video for smooth mobile playback. The six
  // GIF originals and the full-size reel are archived privately.
  const motion = document.querySelector('[data-motion]');
  const replayButton = document.querySelector('[data-replay]');
  if (motion) {
    motion.muted = true;
    motion.defaultMuted = true;
    if (replayButton) {
      replayButton.addEventListener('click', () => {
        try { motion.currentTime = 0; motion.muted = true; } catch (e) {}
        const playing = motion.play();
        if (playing && typeof playing.catch === 'function') playing.catch(() => {});
        replayButton.classList.add('is-spinning');
        window.setTimeout(() => replayButton.classList.remove('is-spinning'), 500);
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
