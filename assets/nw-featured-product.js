(() => {
  const initThumbnailScroll = (root) => {
    const lists = root.querySelectorAll('.nw-featured-product .thumbnail-list');
    lists.forEach((list) => {
      if (list.dataset.nwThumbScrollInit === 'true') return;
      list.dataset.nwThumbScrollInit = 'true';

      let isDown = false;
      let hasMoved = false;
      let startX = 0;
      let startScrollLeft = 0;

      list.addEventListener('mousedown', (e) => {
        if (e.button !== 0) return;
        isDown = true;
        hasMoved = false;
        startX = e.pageX;
        startScrollLeft = list.scrollLeft;
        list.classList.add('is-dragging');
      });

      window.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        const dx = e.pageX - startX;
        if (Math.abs(dx) > 4) {
          hasMoved = true;
        }
        if (hasMoved) {
          e.preventDefault();
          list.scrollLeft = startScrollLeft - dx;
        }
      });

      window.addEventListener('mouseup', () => {
        if (!isDown) return;
        isDown = false;
        list.classList.remove('is-dragging');
      });

      list.addEventListener(
        'click',
        (e) => {
          if (hasMoved) {
            e.preventDefault();
            e.stopPropagation();
            hasMoved = false;
          }
        },
        true
      );

      list.addEventListener(
        'wheel',
        (e) => {
          if (list.scrollWidth <= list.clientWidth) return;
          if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
            e.preventDefault();
            list.scrollLeft += e.deltaY;
          }
        },
        { passive: false }
      );
    });
  };

  const initSubscriptionPlans = (root) => {
    const containers = root.querySelectorAll('.nw-plans');
    containers.forEach((container) => {
      if (container.dataset.nwPlansInit === 'true') return;
      container.dataset.nwPlansInit = 'true';

      const sectionId = container.dataset.sectionId;
      const formId = container.dataset.productFormId;
      const form = formId ? document.getElementById(formId) : null;
      const sellingPlanInput = container.querySelector('.nw-plans__selling-plan-input');
      const cards = container.querySelectorAll('.nw-plans__card');
      const submitBtnLabel = sectionId
        ? document.querySelector(`#ProductSubmitButton-${sectionId} > span`)
        : null;

      const applySelection = (card) => {
        if (!card) return;
        cards.forEach((c) => {
          const isMatch = c === card;
          c.classList.toggle('is-selected', isMatch);
          const radio = c.querySelector('.nw-plans__radio-input');
          if (radio) radio.checked = isMatch;
        });

        const variantId = card.dataset.variantId || '';
        const sellingPlanId = card.dataset.sellingPlanId || '';
        const priceText = card.dataset.priceText || '';

        if (form && variantId) {
          const variantInput = form.querySelector('input[name="id"]');
          if (variantInput) {
            variantInput.value = variantId;
          }
        }

        if (sellingPlanInput) {
          sellingPlanInput.value = sellingPlanId;
          sellingPlanInput.disabled = !sellingPlanId;
        }

        if (submitBtnLabel && priceText) {
          submitBtnLabel.textContent = `BUY NOW - ${priceText}`;
        }
      };

      cards.forEach((card) => {
        card.addEventListener('click', () => {
          applySelection(card);
        });
      });

      const initialCard = container.querySelector('.nw-plans__card.is-selected') || cards[0];
      if (initialCard) {
        applySelection(initialCard);
      }
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initThumbnailScroll(document);
      initSubscriptionPlans(document);
    });
  } else {
    initThumbnailScroll(document);
    initSubscriptionPlans(document);
  }

  document.addEventListener('shopify:section:load', (e) => {
    initThumbnailScroll(e.target);
    initSubscriptionPlans(e.target);
  });
})();
