(() => {
  const MOBILE_QUERY = '(max-width: 749px)';
  const instances = new WeakMap();

  const destroySlider = (sliderEl) => {
    const existing = instances.get(sliderEl);
    if (existing) {
      existing.destroy(true, true);
      instances.delete(sliderEl);
    }
  };

  const syncSlider = (sliderEl, isMobile) => {
    if (!sliderEl) return;

    if (!isMobile) {
      destroySlider(sliderEl);
      return;
    }

    if (instances.has(sliderEl)) return;

    const slides = sliderEl.querySelectorAll('.swiper-slide');
    if (slides.length <= 1) return;

    const paginationEl = sliderEl.querySelector('.nw-review-card__pagination');

    const swiper = new Swiper(sliderEl, {
      slidesPerView: 1,
      spaceBetween: 16,
      watchOverflow: true,
      pagination: paginationEl
        ? {
            el: paginationEl,
            clickable: true,
          }
        : false,
    });

    instances.set(sliderEl, swiper);
  };

  const initReviewCardSliders = (root = document) => {
    const mediaQuery = window.matchMedia(MOBILE_QUERY);
    const sections = root.querySelectorAll('.nw-review-card');

    sections.forEach((section) => {
      const sliderEl = section.querySelector('.nw-review-card__slider');
      if (!sliderEl) return;

      const handleMediaChange = () => syncSlider(sliderEl, mediaQuery.matches);

      window.nwWhenSwiperReady(() => {
        handleMediaChange();
      });

      if (section.dataset.nwReviewCardBound !== 'true') {
        section.dataset.nwReviewCardBound = 'true';
        mediaQuery.addEventListener('change', handleMediaChange);
      }
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initReviewCardSliders());
  } else {
    initReviewCardSliders();
  }

  document.addEventListener('shopify:section:load', (event) => {
    initReviewCardSliders(event.target);
  });

  document.addEventListener('shopify:block:select', (event) => {
    const slide = event.target.closest('.nw-review-card__item');
    const sliderEl = slide ? slide.closest('.nw-review-card__slider') : null;
    const swiper = sliderEl ? instances.get(sliderEl) : null;
    if (!slide || !swiper) return;

    const slides = Array.from(sliderEl.querySelectorAll('.nw-review-card__item'));
    const index = slides.indexOf(slide);
    if (index >= 0) {
      swiper.slideTo(index);
    }
  });
})();
