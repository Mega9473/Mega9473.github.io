(() => {
  const video = document.querySelector('.profile-demo video');
  if (!video || !('IntersectionObserver' in window)) return;

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let inView = false;
  let resumeWhenVisible = true;

  function syncPlayback() {
    if (document.fullscreenElement === video || document.pictureInPictureElement === video) return;

    if (!inView || document.hidden) {
      if (!video.paused) {
        resumeWhenVisible = true;
        video.pause();
      }
      return;
    }

    if (resumeWhenVisible && !motion.matches) {
      resumeWhenVisible = false;
      video.play().catch(() => { /* The native controls remain available when autoplay is blocked. */ });
    }
  }

  function updateMotionPreference() {
    video.loop = !motion.matches;
    if (motion.matches) video.pause();
    syncPlayback();
  }

  updateMotionPreference();
  new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= .5;
    syncPlayback();
  }, {threshold: .5}).observe(video);

  document.addEventListener('visibilitychange', syncPlayback);
  motion.addEventListener('change', updateMotionPreference);
})();
