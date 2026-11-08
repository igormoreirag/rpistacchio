/**
 * @file
 * Rpistacchio Hero Slider Container enhancements.
 *
 * - Flattens carousel items so they are direct children of .carousel-inner.
 * - Ensures only one .carousel-item is active.
 * - Builds and syncs indicators from the rendered slides.
 * - Tracks the active slide layout on the carousel for responsive CSS.
 */

(function (Drupal, once) {
  'use strict';

  function qsa(root, selector) {
    return Array.prototype.slice.call(root.querySelectorAll(selector));
  }

  // Bootstrap expects .carousel-item to be a direct child of .carousel-inner.
  function flattenCarouselItems(carouselEl) {
    const inner = carouselEl.querySelector('.carousel-inner');
    if (!inner) {
      return;
    }

    qsa(inner, '.carousel-item').forEach(function (item) {
      if (item.parentElement !== inner) {
        inner.appendChild(item);
      }
    });
  }

  function ensureSingleActive(carouselEl) {
    const items = qsa(carouselEl, '.carousel-item');
    if (!items.length) {
      return;
    }

    const active = qsa(carouselEl, '.carousel-item.active');
    if (active.length === 0) {
      items[0].classList.add('active');
      return;
    }

    for (let i = 1; i < active.length; i++) {
      active[i].classList.remove('active');
    }
  }

  function getActiveIndex(carouselEl) {
    const items = qsa(carouselEl, '.carousel-item');
    for (let i = 0; i < items.length; i++) {
      if (items[i].classList.contains('active')) {
        return i;
      }
    }
    return 0;
  }

  function setActiveLayout(carouselEl) {
    const active = carouselEl.querySelector('.carousel-item.active');
    let layout =
      (active && active.getAttribute('data-hero-layout')) ||
      carouselEl.getAttribute('data-hero-media-position') ||
      'overlay';

    layout = String(layout).trim().toLowerCase();
    if (['no_media', 'no-media', 'nomedia'].indexOf(layout) !== -1) {
      layout = 'none';
    }
    if (!layout) {
      layout = 'overlay';
    }
    carouselEl.setAttribute('data-hero-active-layout', layout);

    // Overlay slides default the controller color to white.
    try {
      if (!carouselEl.__heroDefaultControllerColor) {
        const computed = window
          .getComputedStyle(carouselEl)
          .getPropertyValue('--hero-controller-color');
        carouselEl.__heroDefaultControllerColor = String(computed).trim();
      }
      if (layout === 'overlay') {
        carouselEl.style.setProperty('--hero-controller-color', '#fff');
      } else if (carouselEl.__heroDefaultControllerColor) {
        carouselEl.style.setProperty(
          '--hero-controller-color',
          carouselEl.__heroDefaultControllerColor,
        );
      }
    } catch (e) {
      // Ignore environments without getComputedStyle.
    }

    const navCol = carouselEl.querySelector('[data-hero-nav-col]');
    if (navCol) {
      if (layout === 'start') {
        navCol.className =
          'col-12 col-lg-6 offset-lg-6 hero-slider__nav-col--offset';
      } else {
        navCol.className = 'col-12 col-lg-6';
      }
    }
  }

  function buildIndicators(carouselEl, indicatorsEl) {
    if (!indicatorsEl) {
      return;
    }

    const items = qsa(carouselEl, '.carousel-item');
    const id = carouselEl.getAttribute('id');
    if (!items.length || !id) {
      return;
    }

    indicatorsEl.innerHTML = '';

    const activeIndex = getActiveIndex(carouselEl);
    for (let i = 0; i < items.length; i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('data-bs-target', '#' + id);
      btn.setAttribute('data-bs-slide-to', String(i));
      btn.setAttribute('aria-label', 'Slide ' + (i + 1));
      if (i === activeIndex) {
        btn.classList.add('active');
        btn.setAttribute('aria-current', 'true');
      }
      indicatorsEl.appendChild(btn);
    }
  }

  function syncIndicators(carouselEl, indicatorsEl) {
    if (!indicatorsEl) {
      return;
    }

    const buttons = qsa(indicatorsEl, 'button[data-bs-slide-to]');
    if (!buttons.length) {
      return;
    }

    const activeIndex = getActiveIndex(carouselEl);
    for (let i = 0; i < buttons.length; i++) {
      if (i === activeIndex) {
        buttons[i].classList.add('active');
        buttons[i].setAttribute('aria-current', 'true');
      } else {
        buttons[i].classList.remove('active');
        buttons[i].removeAttribute('aria-current');
      }
    }
  }

  function initCarousel(carouselEl) {
    flattenCarouselItems(carouselEl);
    ensureSingleActive(carouselEl);
    setActiveLayout(carouselEl);

    if (window.bootstrap && window.bootstrap.Carousel) {
      window.bootstrap.Carousel.getOrCreateInstance(carouselEl);
    }

    const indicatorsEl = carouselEl.querySelector('[data-hero-indicators]');
    buildIndicators(carouselEl, indicatorsEl);

    carouselEl.addEventListener('slid.bs.carousel', function () {
      setActiveLayout(carouselEl);
      syncIndicators(carouselEl, indicatorsEl);
    });
  }

  Drupal.behaviors.rpistacchioHeroSliderContainer = {
    attach: function (context) {
      once(
        'rpistacchio-hero-slider-container',
        '.hero-slider .carousel, .carousel.hero-slider',
        context,
      ).forEach(initCarousel);
    },
  };
})(Drupal, once);
