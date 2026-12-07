/* ==========================================================================
   CDM Logistics Main Entrypoint — Glass Nav, Hero Scroll Motion & Modals
   ========================================================================== */
(function (global) {
  'use strict';

  var CDM = (global.CDM = global.CDM || {});

  function initHeaderAndDrawer() {
    var header = document.querySelector('.site-header');
    var toggle = document.getElementById('mobile-menu-toggle');
    var drawer = document.getElementById('mobile-drawer');

    if (header) {
      var onScroll = function () {
        header.classList.toggle('is-scrolled', window.scrollY > 12);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    if (!toggle || !drawer) return;

    function setDrawerOpen(open) {
      drawer.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    }

    toggle.addEventListener('click', function () {
      var isOpen = drawer.classList.contains('is-open');
      setDrawerOpen(!isOpen);
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
        setDrawerOpen(false);
        toggle.focus();
      }
    });
  }

  function initHeroScrollMotion() {
    var stage = document.querySelector('.hero__stage');
    if (!stage) return;

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    var ticking = false;
    function updateScale() {
      ticking = false;
      var scrollY = Math.min(window.scrollY, 520);
      var progress = scrollY / 520;
      var scale = 1 - progress * 0.035;
      stage.style.setProperty('--hero-scale', scale.toFixed(4));
    }

    window.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateScale);
        }
      },
      { passive: true }
    );
  }

  function initLegalModals() {
    var triggers = document.querySelectorAll('[data-open-modal]');
    var backdrop = document.getElementById('legal-modal-backdrop');
    var titleEl = document.getElementById('legal-modal-title');
    var bodyEl = document.getElementById('legal-modal-body');
    var closeBtn = document.getElementById('legal-modal-close');

    if (!backdrop || !titleEl || !bodyEl || !closeBtn) return;

    var LEGAL_CONTENT = {
      privacidad: {
        title: 'Aviso de Privacidad Integral',
        paragraphs: [
          'Grupo Empresarial Cuarto de Milla S.A. de C.V. (operando comercialmente como Transportes Cuarto de Milla / CDM Logistics), con domicilio operativo en Tuxtla Gutiérrez, Chiapas, México, es responsable del tratamiento y protección de sus datos personales conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP).',
          'Los datos proporcionados en nuestro cotizador B2B (nombre, empresa, teléfono, correo electrónico y detalles logísticos de origen/destino) se utilizan exclusivamente para elaborar cotizaciones de flete, coordinar recolecciones y entregas, emitir documentación fiscal (CFDI 4.0 y Complemento Carta Porte) y brindar seguimiento operativo.',
          'Usted puede ejercer sus derechos ARCO (Acceso, Rectificación, Cancelación u Oposición) enviando una solicitud a contacto@cdmlogistics.com.mx.'
        ]
      },
      legal: {
        title: 'Aviso Legal y Términos de Operación',
        paragraphs: [
          'Sitio web corporativo operado por Grupo Empresarial Cuarto de Milla S.A. de C.V. ("Transportes Cuarto de Milla" / "CDM Logistics"). Actualmente nuestros servicios de transporte de carga, distribución regional y logística de última milla operan dentro del estado de Chiapas y en la ruta directa hacia Coatzacoalcos, Veracruz, sujetos a disponibilidad operativa y Carta Porte correspondiente.',
          'Las capacidades por tipo de unidad (camioneta 3.5 toneladas, camión rabón, camión torton y tráiler 53\') y tiempos de tránsito publicados son de carácter referencial y se confirman de forma precisa en la cotización formal emitida por nuestro departamento de tráfico.',
          'Queda prohibida la reproducción total o parcial de la identidad visual, textos y arquitectura de este portal sin autorización previa por escrito.'
        ]
      }
    };

    var lastFocused = null;

    function openModal(type) {
      var data = LEGAL_CONTENT[type];
      if (!data) return;
      lastFocused = document.activeElement;
      titleEl.textContent = data.title;
      bodyEl.innerHTML = '';
      data.paragraphs.forEach(function (text) {
        var p = document.createElement('p');
        p.textContent = text;
        bodyEl.appendChild(p);
      });
      backdrop.hidden = false;
      closeBtn.focus();
    }

    function closeModal() {
      backdrop.hidden = true;
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    triggers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        openModal(btn.getAttribute('data-open-modal'));
      });
    });

    closeBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', function (event) {
      if (event.target === backdrop) closeModal();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !backdrop.hidden) {
        closeModal();
      }
    });
  }

  function initReveal() {
    var nodes = document.querySelectorAll('.js-reveal');
    if (!nodes.length) return;

    if (!('IntersectionObserver' in window)) {
      nodes.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
    );

    nodes.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initYear() {
    var yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initHeaderAndDrawer();
    initHeroScrollMotion();
    initLegalModals();
    initReveal();
    initYear();

    if (CDM.initServices) CDM.initServices();
    if (CDM.initCoverage) CDM.initCoverage();
    if (CDM.initTracking) CDM.initTracking();
    if (CDM.initQuoteForm) CDM.initQuoteForm();
  });
})(window);
