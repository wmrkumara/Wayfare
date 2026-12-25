// Google Analytics 4: loads only after the visitor accepts
      (function () {
        var ID = 'G-60T9NLDHWC', KEY = 'qf_analytics_consent';
        function load() {
          var s = document.createElement('script');
          s.async = true;
          s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
          document.head.appendChild(s);
          window.dataLayer = window.dataLayer || [];
          window.gtag = function () { window.dataLayer.push(arguments); };
          window.gtag('js', new Date());
          window.gtag('config', ID);
        }
        var choice = null;
        try { choice = localStorage.getItem(KEY); } catch (e) {}
        if (choice === 'yes') return load();
        if (choice === 'no') return;
        document.addEventListener('DOMContentLoaded', function () {
          var box = document.createElement('div');
          box.setAttribute('role', 'region');
          box.setAttribute('aria-label', 'Cookie choice');
          box.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;max-width:520px;margin:0 auto;background:#fff;color:#1a2b3c;border:1px solid #d5dde6;border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.18);padding:14px;font:14px/1.45 system-ui,sans-serif';
          box.innerHTML = '<p style="margin:0 0 10px">May we use Google Analytics cookies to count visits and improve this site? <a href="/privacy/" style="color:#0b3d6e;text-decoration:underline">Privacy policy</a></p><button type="button" data-c="yes" style="background:#0b3d6e;color:#fff;border:1px solid #0b3d6e;border-radius:8px;padding:8px 18px;margin-right:8px;cursor:pointer">Accept</button><button type="button" data-c="no" style="background:#fff;color:#0b3d6e;border:1px solid #0b3d6e;border-radius:8px;padding:8px 18px;cursor:pointer">Decline</button>';
          box.addEventListener('click', function (e) {
            var c = e.target.getAttribute('data-c');
            if (!c) return;
            try { localStorage.setItem(KEY, c); } catch (err) {}
            box.remove();
            if (c === 'yes') load();
          });
          document.body.appendChild(box);
        });
      })();

// Count flight searches and partner link clicks. Sends nothing unless the visitor accepted (no gtag otherwise).
(function () {
  var PARTNERS = { '4114': 'Aviasales', '4115': 'Hotellook', '4110': 'Klook', '2018': 'Economybookings', '647': 'Kiwitaxi', '8310': 'Airalo' };
  function track(e) {
    if ((e.type === 'auxclick' && e.button !== 1) || !window.gtag) return;
    // Travelpayouts Drive can rewrite tp.media links to its own domain, so match on our partner ID.
    var link = e.target.closest && e.target.closest('a[href*="marker=248288"]');
    if (!link) return;
    var query = new URL(link.href).searchParams;
    var route = (query.get('u') || '').match(/aviasales\.com\/search\/([A-Z]{3})\d{4}([A-Z]{3})/);
    var area = link.closest('section[id], section[aria-labelledby], footer, article');
    var data = {
      partner: PARTNERS[query.get('p')] || query.get('p'),
      placement: area ? area.id || area.getAttribute('aria-labelledby') || area.tagName.toLowerCase() : 'other',
      link_text: (link.textContent || '').trim().slice(0, 100)
    };
    if (route) { data.origin = route[1]; data.destination = route[2]; }
    window.gtag('event', 'partner_click', data);
    if (route && link.hasAttribute('data-qf-search')) {
      window.gtag('event', 'flight_search', { origin: route[1], destination: route[2] });
    }
  }
  // Capture phase: the partner script may stop the event before it reaches the document.
  window.addEventListener('click', track, true);
  window.addEventListener('auxclick', track, true);
})();
