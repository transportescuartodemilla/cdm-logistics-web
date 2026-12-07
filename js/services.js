/* ==========================================================================
   CDM Services Module — Apple Sliding Segmented Control & Unit Quote Bridge
   ========================================================================== */
(function (global) {
  'use strict';

  var CDM = (global.CDM = global.CDM || {});

  function initServices() {
    var tablist = document.querySelector('[data-services-tabs]');
    if (tablist) {
      var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));
      var slider = tablist.querySelector('.segmented__slider');
      var panels = tabs.map(function (tab) {
        return document.getElementById(tab.getAttribute('aria-controls'));
      });

      var activeIdx = 0;

      function positionSlider(index) {
        if (!slider || !tabs[index]) return;
        var activeTab = tabs[index];
        var offsetLeft = activeTab.offsetLeft - 4;
        slider.style.width = activeTab.offsetWidth + 'px';
        slider.style.transform = 'translateX(' + offsetLeft + 'px)';
      }

      function activateTab(index, shouldFocus) {
        activeIdx = index;
        tabs.forEach(function (tab, i) {
          var isSelected = i === index;
          tab.setAttribute('aria-selected', String(isSelected));
          tab.setAttribute('tabindex', isSelected ? '0' : '-1');
          if (panels[i]) {
            panels[i].hidden = !isSelected;
          }
        });
        positionSlider(index);
        if (shouldFocus && tabs[index]) {
          tabs[index].focus();
        }
      }

      tabs.forEach(function (tab, idx) {
        tab.addEventListener('click', function () {
          activateTab(idx, false);
        });

        tab.addEventListener('keydown', function (event) {
          var nextIndex = null;
          if (event.key === 'ArrowRight') {
            nextIndex = (idx + 1) % tabs.length;
          } else if (event.key === 'ArrowLeft') {
            nextIndex = (idx - 1 + tabs.length) % tabs.length;
          } else if (event.key === 'Home') {
            nextIndex = 0;
          } else if (event.key === 'End') {
            nextIndex = tabs.length - 1;
          }

          if (nextIndex !== null) {
            event.preventDefault();
            activateTab(nextIndex, true);
          }
        });
      });

      positionSlider(activeIdx);
      window.addEventListener('resize', function () {
        positionSlider(activeIdx);
      });
    }

    var unitButtons = document.querySelectorAll('[data-quote-unit]');
    unitButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var unitValue = btn.getAttribute('data-quote-unit');
        if (CDM.prefillQuote) {
          CDM.prefillQuote({ unit: unitValue });
        }
      });
    });
  }

  CDM.initServices = initServices;
})(window);
