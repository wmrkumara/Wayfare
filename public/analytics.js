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
          box.innerHTML = '<p style="margin:0 0 10px">May we use Google Analytics cookies to count visits and improve this site?</p><button type="button" data-c="yes" style="background:#0b3d6e;color:#fff;border:1px solid #0b3d6e;border-radius:8px;padding:8px 18px;margin-right:8px;cursor:pointer">Accept</button><button type="button" data-c="no" style="background:#fff;color:#0b3d6e;border:1px solid #0b3d6e;border-radius:8px;padding:8px 18px;cursor:pointer">Decline</button>';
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
