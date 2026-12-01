(() => {
  const initBenefitsAccordions = (root = document) => {
    const sections = root.querySelectorAll('.nw-benefit');

    sections.forEach((section) => {
      if (section.dataset.nwBenefitsBound === 'true') return;
      section.dataset.nwBenefitsBound = 'true';

      section.addEventListener('click', (event) => {
        const trigger = event.target.closest('.nw-benefit__trigger');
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
    document.addEventListener('DOMContentLoaded', () => initBenefitsAccordions());
  } else {
    initBenefitsAccordions();
  }

  document.addEventListener('shopify:section:load', (event) => {
    initBenefitsAccordions(event.target);
  });

  document.addEventListener('shopify:block:select', (event) => {
    const card = event.target.closest('.nw-benefit__card');
    if (!card) return;
    const trigger = card.querySelector('.nw-benefit__trigger');
    const panelId = trigger ? trigger.getAttribute('aria-controls') : null;
    const panel = panelId ? document.getElementById(panelId) : null;
    if (trigger && panel) {
      trigger.setAttribute('aria-expanded', 'true');
      panel.setAttribute('aria-hidden', 'false');
      panel.classList.add('is-open');
    }
  });
})();
