(function (Drupal, once) {
  'use strict';

  Drupal.behaviors.gsapSplitTextAnimation = {
    attach(context) {
      // Ensure GSAP plugins are registered once globally
      if (typeof gsap !== 'undefined') {
        gsap.registerPlugin(SplitText, ScrollTrigger);
      }
      
      // Apply once per element (important for AJAX / LB re-renders)
      once('gsap-split', context.querySelectorAll('.split')).forEach((el) => {

        // Wait for fonts before splitting (prevents broken line calculations)
        document.fonts.ready.then(() => {

          // Make sure element is visible
          gsap.set(el, { opacity: 1 });

          SplitText.create(el, {
            type: 'words,lines',
            linesClass: 'line',
            autoSplit: true,
            mask: 'lines',

            onSplit(self) {
              // Initial state (hidden below)
              gsap.set(self.lines, {
                yPercent: 100,
                opacity: 0,
              });

              // Scroll-triggered animation
              ScrollTrigger.create({
                trigger: el,
                start: 'top 70%',
                once: true,

                onEnter() {
                  gsap.to(self.lines, {
                    duration: 1.0, // Reduced from 6s → better UX
                    yPercent: 0,
                    opacity: 1,
                    stagger: 0.1,
                    ease: 'expo.out',
                  });
                },
              });
            },
          });

        });
      });
    },
  };

})(Drupal, once);