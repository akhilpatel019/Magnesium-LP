(() => {
  const initOriginAccordions = (root = document) => {
    const sections = root.querySelectorAll('.nw-origin-accordion');

    sections.forEach((section) => {
      if (section.dataset.nwOriginBound === 'true') return;
      section.dataset.nwOriginBound = 'true';

      section.addEventListener('click', (event) => {
        const trigger = event.target.closest('.nw-origin-accordion__trigger');
        if (!trigger || !section.contains(trigger)) return;

        const panelId = trigger.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        if (!panel) return;

        const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
        const nextState = !isExpanded;

        trigger.setAttribute('aria-expanded', String(nextState));
        panel.setAttribute('aria-hidden', String(!nextState));
        panel.classList.toggle('is-open', nextState);
      });
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initOriginAccordions());
  } else {
    initOriginAccordions();
  }

  document.addEventListener('shopify:section:load', (event) => {
    initOriginAccordions(event.target);
  });

  document.addEventListener('shopify:block:select', (event) => {
    const item = event.target.closest('.nw-origin-accordion__item');
    if (!item) return;
    const trigger = item.querySelector('.nw-origin-accordion__trigger');
    const panelId = trigger ? trigger.getAttribute('aria-controls') : null;
    const panel = panelId ? document.getElementById(panelId) : null;
    if (trigger && panel) {
      trigger.setAttribute('aria-expanded', 'true');
      panel.setAttribute('aria-hidden', 'false');
      panel.classList.add('is-open');
    }
  });
})();
