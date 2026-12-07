/* ==========================================================================
   CDM Quote Form Module — 5-Field B2B Conversion & Direct WhatsApp Handoff
   ========================================================================== */
(function (global) {
  'use strict';

  var CDM = (global.CDM = global.CDM || {});

  // Reemplazar con el número oficial de WhatsApp Business (formato internacional sin +)
  var WHATSAPP_NUMBER = '529610000000';

  function buildWhatsAppUrl(data) {
    var lines = [
      'Hola equipo de Transportes Cuarto de Milla / CDM Logistics, deseo cotizar un flete:',
      '• Origen: ' + (data.origin || 'Por definir'),
      '• Destino: ' + (data.destination || 'Por definir'),
      '• Unidad / Carga: ' + (data.unit || 'Por definir'),
      '• Nombre / Empresa: ' + (data.company || 'No especificado'),
      '• Contacto: ' + (data.contact || 'No especificado')
    ];
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
  }

  function initQuoteForm() {
    var form = document.getElementById('quote-form');
    if (!form) return;

    var fields = {
      origin: document.getElementById('q-origen'),
      destination: document.getElementById('q-destino'),
      unit: document.getElementById('q-unidad'),
      company: document.getElementById('q-empresa'),
      contact: document.getElementById('q-contacto')
    };

    var feedbackBox = document.getElementById('quote-feedback');
    var feedbackSummary = document.getElementById('quote-feedback-summary');
    var feedbackWaBtn = document.getElementById('quote-feedback-whatsapp');

    function setFieldError(inputEl, message) {
      if (!inputEl) return;
      var errorEl = document.getElementById(inputEl.id + '-error');
      inputEl.classList.toggle('is-invalid', Boolean(message));
      inputEl.setAttribute('aria-invalid', message ? 'true' : 'false');
      if (errorEl) {
        errorEl.textContent = message || '';
      }
    }

    function validateField(key) {
      var el = fields[key];
      if (!el) return true;
      var val = el.value.trim();

      if (!val) {
        setFieldError(el, 'Este campo es obligatorio para cotizar.');
        return false;
      }

      if (key === 'contact') {
        var looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
        var digitCount = (val.match(/\d/g) || []).length;
        if (!looksLikeEmail && digitCount < 8) {
          setFieldError(el, 'Ingresa un teléfono (mín. 8 dígitos) o correo electrónico válido.');
          return false;
        }
      }

      setFieldError(el, '');
      return true;
    }

    Object.keys(fields).forEach(function (key) {
      var el = fields[key];
      if (!el) return;
      el.addEventListener('input', function () {
        if (el.classList.contains('is-invalid')) {
          validateField(key);
        }
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var firstInvalid = null;
      var isValid = true;

      ['origin', 'destination', 'unit', 'company', 'contact'].forEach(function (key) {
        if (!validateField(key)) {
          isValid = false;
          if (!firstInvalid) firstInvalid = fields[key];
        }
      });

      if (!isValid) {
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var payload = {
        origin: fields.origin.value.trim(),
        destination: fields.destination.value.trim(),
        unit: fields.unit.value.trim(),
        company: fields.company.value.trim(),
        contact: fields.contact.value.trim()
      };

      var folio = 'COT-' + String(Math.floor(10000 + Math.random() * 90000));

      if (feedbackSummary) {
        feedbackSummary.textContent =
          'Referencia ' +
          folio +
          ' registrada para ' +
          payload.company +
          ' (' +
          payload.origin +
          ' → ' +
          payload.destination +
          ' · ' +
          payload.unit +
          '). Un ejecutivo de CDM Logistics le contactará a la brevedad en ' +
          payload.contact +
          '.';
      }

      if (feedbackWaBtn) {
        feedbackWaBtn.href = buildWhatsAppUrl(payload);
      }

      if (feedbackBox) {
        feedbackBox.hidden = false;
        feedbackBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });

    // Expose prefill helper for Services & Coverage CTAs
    CDM.prefillQuote = function (opts) {
      if (!opts) return;
      if (opts.origin && fields.origin) {
        fields.origin.value = opts.origin;
        setFieldError(fields.origin, '');
      }
      if (opts.destination && fields.destination) {
        fields.destination.value = opts.destination;
        setFieldError(fields.destination, '');
      }
      if (opts.unit && fields.unit) {
        fields.unit.value = opts.unit;
        setFieldError(fields.unit, '');
      }

      var quoteSection = document.getElementById('cotizar');
      if (quoteSection) {
        quoteSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      setTimeout(function () {
        if (!opts.origin && fields.origin) {
          fields.origin.focus({ preventScroll: true });
        } else if (fields.company) {
          fields.company.focus({ preventScroll: true });
        }
      }, 420);
    };
  }

  CDM.initQuoteForm = initQuoteForm;
})(window);
