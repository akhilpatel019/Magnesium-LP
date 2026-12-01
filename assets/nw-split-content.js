(() => {
  const animateCounter = (el) => {
    if (el.dataset.counterAnimated === 'true') return;
    el.dataset.counterAnimated = 'true';

    const target = parseInt(el.dataset.counterTarget, 10);
    if (Number.isNaN(target)) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = `${target}%`;
      return;
    }

    const duration = 1200;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      el.textContent = `${current}%`;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = `${target}%`;
      }
    };

    el.textContent = '0%';
    requestAnimationFrame(step);
  };

  const initSplitCounters = (root = document) => {
    const counters = root.querySelectorAll('.nw-split-content__number[data-counter-target]');
    if (!counters.length) return;

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animateCounter);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    counters.forEach((counter) => {
      if (counter.dataset.counterAnimated === 'true') return;
      observer.observe(counter);
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initSplitCounters());
  } else {
    initSplitCounters();
  }

  document.addEventListener('shopify:section:load', (event) => {
    initSplitCounters(event.target);
  });
})();
