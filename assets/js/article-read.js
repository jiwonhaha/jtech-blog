(() => {
  const article = document.querySelector("article.page .page__content");
  if (!article || typeof window.gtag !== "function") return;

  const requiredTime = 60_000;
  let remainingTime = requiredTime;
  let visibleSince = null;
  let timer;
  let reachedDepth = false;
  let reported = false;

  function checkReading() {
    if (reported || visibleSince === null || document.hidden) return;

    const { top, height } = article.getBoundingClientRect();
    if (height > 0 && window.innerHeight >= top + height * 0.75) {
      reachedDepth = true;
    }

    if (!reachedDepth || performance.now() - visibleSince < remainingTime) return;

    reported = true;
    clearTimeout(timer);
    window.removeEventListener("scroll", checkReading);
    window.removeEventListener("resize", checkReading);
    document.removeEventListener("visibilitychange", updateVisibility);
    window.gtag("event", "article_read");
  }

  function updateVisibility() {
    clearTimeout(timer);
    if (visibleSince !== null) {
      remainingTime = Math.max(0, remainingTime - (performance.now() - visibleSince));
      visibleSince = null;
    }
    if (document.hidden) return;

    visibleSince = performance.now();
    // Round up so the timer cannot truncate a fractional millisecond on resume.
    timer = setTimeout(checkReading, Math.ceil(remainingTime) + 1);
    checkReading();
  }

  window.addEventListener("scroll", checkReading, { passive: true });
  window.addEventListener("resize", checkReading);
  document.addEventListener("visibilitychange", updateVisibility);
  updateVisibility();
})();
