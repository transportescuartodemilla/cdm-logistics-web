/* ==========================================================================
   CDM Coverage Module — Interactive Chiapas & Coatzacoalcos Corridors Map
   ========================================================================== */
(function (global) {
  'use strict';

  var CDM = (global.CDM = global.CDM || {});

  var CORRIDORS = {
    tuxtla: {
      title: 'Hub Tuxtla Gutiérrez, Chiapas',
      meta: 'Base operativa principal · Despacho diario hacia todo el estado de Chiapas y ruta directa a Coatzacoalcos, Veracruz. Unidades 3.5 ton, rabón, torton y tráiler.',
      routes: ['route-tuxtla-coatzacoalcos', 'route-tuxtla-tapachula', 'route-tuxtla-altos'],
      origin: 'Tuxtla Gutiérrez, Chiapas',
      destination: 'Coatzacoalcos, Veracruz'
    },
    coatzacoalcos: {
      title: 'Ruta Chiapas ↔ Coatzacoalcos, Veracruz',
      meta: 'Corredor directo vía autopista Ocozocoautla – Las Choapas hacia el nodo industrial y comercial de Coatzacoalcos, Veracruz. Transporte dedicado y consolidado.',
      routes: ['route-tuxtla-coatzacoalcos'],
      origin: 'Tuxtla Gutiérrez, Chiapas',
      destination: 'Coatzacoalcos, Veracruz'
    },
    tapachula: {
      title: 'Corredor Tuxtla Gutiérrez ↔ Tapachula y Soconusco',
      meta: 'Cobertura en Arriaga, Tonalá, Pijijiapan, Huixtla y Tapachula · Ideal para distribución regional, última milla y entregas a cadenas comerciales en Chiapas.',
      routes: ['route-tuxtla-tapachula'],
      origin: 'Tuxtla Gutiérrez, Chiapas',
      destination: 'Tapachula, Chiapas'
    },
    interior: {
      title: 'Cobertura Estatal: Altos, Fronteriza y Norte de Chiapas',
      meta: 'Operación programada en San Cristóbal de las Casas, Comitán de Domínguez, Ocosingo, Palenque y zonas productivas dentro de Chiapas.',
      routes: ['route-tuxtla-altos', 'route-altos-palenque'],
      origin: 'Tuxtla Gutiérrez, Chiapas',
      destination: 'San Cristóbal de las Casas, Chiapas'
    }
  };

  function initCoverage() {
    var hubCards = document.querySelectorAll('[data-hub]');
    var mapNodes = document.querySelectorAll('[data-map-node]');
    var routePaths = document.querySelectorAll('.route-path');
    var detailTitle = document.getElementById('corridor-title');
    var detailMeta = document.getElementById('corridor-meta');
    var quoteRouteBtn = document.getElementById('corridor-quote-btn');

    if (!hubCards.length) return;

    var activeKey = 'tuxtla';

    function selectHub(key) {
      var data = CORRIDORS[key];
      if (!data) return;
      activeKey = key;

      hubCards.forEach(function (card) {
        var isMatch = card.getAttribute('data-hub') === key;
        card.classList.toggle('is-active', isMatch);
        card.setAttribute('aria-pressed', String(isMatch));
      });

      mapNodes.forEach(function (node) {
        var isMatch = node.getAttribute('data-map-node') === key;
        node.classList.toggle('is-active', isMatch);
      });

      routePaths.forEach(function (path) {
        var isActive = data.routes.indexOf(path.id) !== -1;
        path.classList.toggle('is-active', isActive);
      });

      if (detailTitle) detailTitle.textContent = data.title;
      if (detailMeta) detailMeta.textContent = data.meta;
    }

    hubCards.forEach(function (card) {
      card.addEventListener('click', function () {
        selectHub(card.getAttribute('data-hub'));
      });
    });

    mapNodes.forEach(function (node) {
      node.addEventListener('click', function () {
        selectHub(node.getAttribute('data-map-node'));
      });
      node.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          selectHub(node.getAttribute('data-map-node'));
        }
      });
    });

    if (quoteRouteBtn) {
      quoteRouteBtn.addEventListener('click', function () {
        var current = CORRIDORS[activeKey];
        if (current && CDM.prefillQuote) {
          CDM.prefillQuote({
            origin: current.origin,
            destination: current.destination
          });
        }
      });
    }

    selectHub('tuxtla');
  }

  CDM.initCoverage = initCoverage;
})(window);
