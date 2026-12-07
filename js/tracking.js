/* ==========================================================================
   CDM Tracking Preview Module — Interactive GPS & Digital POD Simulator
   ========================================================================== */
(function (global) {
  'use strict';

  var CDM = (global.CDM = global.CDM || {});

  var SAMPLE_SHIPMENTS = {
    'CDM-2026-8412': {
      folio: 'CDM-2026-8412',
      statusLabel: 'En tránsito · GPS Activo',
      route: 'Tuxtla Gutiérrez → Coatzacoalcos, Ver.',
      unit: 'Tráiler 53\' Caja Seca · Transporte Dedicado',
      location: 'Km 142 · Autopista Ocozocoautla – Las Choapas',
      eta: 'Hoy · 14:30 hrs',
      pod: 'POD Digital programado al arribo · CFDI Carta Porte emitida',
      steps: [
        { label: 'Recolección en planta Tuxtla Gutiérrez, Chis.', time: '07:15 hrs', state: 'done' },
        { label: 'Despacho y sello digital verificado', time: '08:00 hrs', state: 'done' },
        { label: 'Tránsito monitoreado hacia Coatzacoalcos, Ver.', time: 'En ruta', state: 'current' },
        { label: 'Entrega en zona industrial Coatzacoalcos + POD', time: 'Est. 14:30', state: 'pending' }
      ]
    },
    'CDM-2026-8419': {
      folio: 'CDM-2026-8419',
      statusLabel: 'Entregado · POD Verificado',
      route: 'Tuxtla Gutiérrez → Tapachula, Chis.',
      unit: 'Camioneta 3.5 Toneladas · Última Milla',
      location: 'Zona Comercial Tapachula, Chiapas',
      eta: 'Entregado a tiempo',
      pod: 'Acuse POD #99184 firmado digitalmente · Foto georreferenciada adjunta',
      steps: [
        { label: 'Carga y validación en Hub Tuxtla Gutiérrez', time: '06:30 hrs', state: 'done' },
        { label: 'Paso por corredor Arriaga – Pijijiapan', time: '10:05 hrs', state: 'done' },
        { label: 'Arribo a punto de entrega en Tapachula', time: '13:18 hrs', state: 'done' },
        { label: 'Entrega confirmada + Facturación CFDI 4.0', time: '13:32 hrs', state: 'done' }
      ]
    },
    'CDM-2026-8425': {
      folio: 'CDM-2026-8425',
      statusLabel: 'En reparto estatal · GPS Activo',
      route: 'Tuxtla Gutiérrez → Comitán, Chis.',
      unit: 'Camión Rabón · Distribución Regional',
      location: 'Tramo San Cristóbal de las Casas – Teopisca',
      eta: 'Hoy · 12:15 hrs',
      pod: 'Notificación automática al cliente habilitada · Carta Porte activa',
      steps: [
        { label: 'Consolidación en base Tuxtla Gutiérrez', time: '07:40 hrs', state: 'done' },
        { label: 'Primera entrega en San Cristóbal de las Casas', time: '09:35 hrs', state: 'done' },
        { label: 'En camino hacia Comitán de Domínguez', time: 'En ruta', state: 'current' },
        { label: 'Entrega final en Comitán + Evidencia POD', time: 'Est. 12:15', state: 'pending' }
      ]
    }
  };

  function initTracking() {
    var form = document.getElementById('tracking-demo-form');
    var input = document.getElementById('tracking-folio-input');
    var chips = document.querySelectorAll('[data-sample-folio]');
    var folioEl = document.getElementById('track-folio');
    var statusEl = document.getElementById('track-status');
    var routeEl = document.getElementById('track-route');
    var unitEl = document.getElementById('track-unit');
    var locationEl = document.getElementById('track-location');
    var etaEl = document.getElementById('track-eta');
    var timelineEl = document.getElementById('track-timeline');
    var podEl = document.getElementById('track-pod');
    var noticeEl = document.getElementById('tracking-notice');

    if (!form || !timelineEl) return;

    function renderShipment(code) {
      var normalized = (code || '').trim().toUpperCase();
      var shipment = SAMPLE_SHIPMENTS[normalized];

      chips.forEach(function (chip) {
        chip.classList.toggle('is-active', chip.getAttribute('data-sample-folio') === normalized);
      });

      if (!shipment) {
        if (noticeEl) {
          noticeEl.textContent =
            'Folio "' +
            normalized +
            '" no encontrado en la vista previa. Para consultar un envío activo en producción, contacte a su ejecutivo de tráfico CDM Logistics.';
          noticeEl.hidden = false;
        }
        return;
      }

      if (noticeEl) noticeEl.hidden = true;
      if (input) input.value = shipment.folio;
      if (folioEl) folioEl.textContent = 'Guía ' + shipment.folio;
      if (statusEl) statusEl.textContent = shipment.statusLabel;
      if (routeEl) routeEl.textContent = shipment.route;
      if (unitEl) unitEl.textContent = shipment.unit;
      if (locationEl) locationEl.textContent = shipment.location;
      if (etaEl) etaEl.textContent = shipment.eta;
      if (podEl) podEl.textContent = shipment.pod;

      timelineEl.innerHTML = '';
      shipment.steps.forEach(function (step) {
        var li = document.createElement('li');
        li.className = 'timeline-step is-' + step.state;

        var dot = document.createElement('span');
        dot.className = 'timeline-step__dot';
        dot.setAttribute('aria-hidden', 'true');

        var text = document.createElement('span');
        text.className = 'timeline-step__text';
        text.textContent = step.label;

        var time = document.createElement('span');
        time.className = 'timeline-step__time tabular-nums';
        time.textContent = step.time;

        li.appendChild(dot);
        li.appendChild(text);
        li.appendChild(time);
        timelineEl.appendChild(li);
      });
    }

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        renderShipment(chip.getAttribute('data-sample-folio'));
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!input) return;
      renderShipment(input.value || 'CDM-2026-8412');
    });

    renderShipment('CDM-2026-8412');
  }

  CDM.initTracking = initTracking;
})(window);
