(() => {
  const activateTab = (section, targetTab) => {
    const targetId = targetTab.dataset.tabTarget;
    if (!targetId) return;

    const tabs = section.querySelectorAll('.nw-review-tabs__tab');
    const panels = section.querySelectorAll('.nw-review-tabs__panel');

    tabs.forEach((tab) => {
      const isSelected = tab === targetTab;
      tab.classList.toggle('is-active', isSelected);
      tab.setAttribute('aria-selected', String(isSelected));
    });

    panels.forEach((panel) => {
      const isMatch = panel.id === targetId;
      panel.classList.toggle('is-active', isMatch);
      panel.hidden = !isMatch;
    });
  };

  const initReviewTabs = (root = document) => {
    const sections = root.querySelectorAll('.nw-review-tabs');

    sections.forEach((section) => {
      if (section.dataset.nwTabsBound === 'true') return;
      section.dataset.nwTabsBound = 'true';

      section.addEventListener('click', (event) => {
        const tab = event.target.closest('.nw-review-tabs__tab');
        if (!tab || !section.contains(tab)) return;
        activateTab(section, tab);
      });
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initReviewTabs());
  } else {
    initReviewTabs();
  }

  document.addEventListener('shopify:section:load', (event) => {
    initReviewTabs(event.target);
  });

  document.addEventListener('shopify:block:select', (event) => {
    const tab = event.target.closest('.nw-review-tabs__tab');
    const section = tab ? tab.closest('.nw-review-tabs') : null;
    if (tab && section) {
      activateTab(section, tab);
    }
  });
})();
