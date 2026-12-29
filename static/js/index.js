/* ProSEC Project Page — Lightweight Vanilla JS (Tabs, BibTeX Copy, Figure Lightbox, Scroll-to-Top) */
(function () {
  'use strict';

  // 1. Generic interactive tab groups
  document.querySelectorAll('[data-tab-group]').forEach(function (group) {
    var buttons = group.querySelectorAll('.tab-btn');
    var panels = group.querySelectorAll('.tab-panel');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetId = btn.getAttribute('data-tab-target');
        buttons.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        panels.forEach(function (p) {
          p.classList.toggle('is-active', p.id === targetId);
        });
      });
    });
  });

  // 2. One-click BibTeX copy
  window.copyBibTeX = function () {
    var codeEl = document.getElementById('bibtex-code');
    var btn = document.getElementById('copy-bibtex-btn');
    if (!codeEl || !btn) return;
    var text = codeEl.textContent.trim();

    function markCopied() {
      btn.classList.add('copied');
      btn.innerHTML = '<i class="fas fa-check"></i><span>Copied</span>';
      setTimeout(function () {
        btn.classList.remove('copied');
        btn.innerHTML = '<i class="fas fa-copy"></i><span>Copy</span>';
      }, 1800);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markCopied).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }

    function fallbackCopy() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); markCopied(); } catch (e) {}
      document.body.removeChild(ta);
    }
  };

  // 3. Click-to-zoom figure lightbox
  var backdrop = document.getElementById('lightbox-backdrop');
  var lbImg = document.getElementById('lightbox-img');
  if (backdrop && lbImg) {
    document.querySelectorAll('.fig-card img').forEach(function (img) {
      img.addEventListener('click', function () {
        lbImg.src = img.src;
        lbImg.alt = img.alt || '';
        backdrop.classList.add('is-open');
      });
    });
    backdrop.addEventListener('click', function () {
      backdrop.classList.remove('is-open');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') backdrop.classList.remove('is-open');
    });
  }

  // 4. Scroll-to-top visibility
  var topBtn = document.getElementById('scroll-top-btn');
  if (topBtn) {
    window.addEventListener('scroll', function () {
      topBtn.classList.toggle('visible', window.scrollY > 360);
    }, { passive: true });
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
