(() => {
  const setItemState = (item, trigger, panel, isOpen) => {
    item.classList.toggle('is-open', isOpen);
    trigger.setAttribute('aria-expanded', String(isOpen));
    panel.setAttribute('aria-hidden', String(!isOpen));
    panel.classList.toggle('is-open', isOpen);
  };

  const initFaqAccordions = (root = document) => {
    const sections = root.querySelectorAll('.nw-faq');

    sections.forEach((section) => {
      if (section.dataset.nwFaqBound === 'true') return;
      section.dataset.nwFaqBound = 'true';

      section.addEventListener('click', (event) => {
        const trigger = event.target.closest('.nw-faq__trigger');
        if (!trigger || !section.contains(trigger)) return;

        const item = trigger.closest('.nw-faq__item');
        const panelId = trigger.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        if (!item || !panel) return;

        const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
        setItemState(item, trigger, panel, !isExpanded);
      });
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initFaqAccordions());
  } else {
    initFaqAccordions();
  }

  document.addEventListener('shopify:section:load', (event) => {
    initFaqAccordions(event.target);
  });

  document.addEventListener('shopify:block:select', (event) => {
    const item = event.target.closest('.nw-faq__item');
    if (!item) return;

    const trigger = item.querySelector('.nw-faq__trigger');
    const panelId = trigger ? trigger.getAttribute('aria-controls') : null;
    const panel = panelId ? document.getElementById(panelId) : null;
    if (trigger && panel) {
      setItemState(item, trigger, panel, true);
    }
  });
})();
