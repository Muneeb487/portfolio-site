/* Small, dismissible "get a custom version" pill. Appears after a short delay,
   never inside an embedded preview, and stays closed for the session once dismissed. */
(function () {
  try { if (window.self !== window.top) return; if (sessionStorage.getItem('cta_off')) return; } catch (e) { return; }
  var slug = location.pathname.split('/').filter(Boolean).slice(-2, -1)[0] || '';
  var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function show() {
    if (document.getElementById('mm-cta')) return;
    var b = document.createElement('aside');
    b.id = 'mm-cta';
    b.setAttribute('aria-label', 'Custom version offer');
    b.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:99999;display:flex;align-items:center;gap:10px;max-width:calc(100vw - 32px);padding:8px 8px 8px 16px;border-radius:999px;background:rgba(12,14,20,.92);color:#eceef4;border:1px solid rgba(255,255,255,.14);box-shadow:0 12px 40px rgba(0,0,0,.35);font:500 13.5px/1.3 system-ui,-apple-system,Segoe UI,Arial,sans-serif;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);opacity:0;transform:translateY(16px);transition:opacity .5s cubic-bezier(.2,.7,.2,1),transform .5s cubic-bezier(.2,.7,.2,1)';
    b.innerHTML = '<span>Want this for your own data?</span><a href="../../#/hire?from=' + encodeURIComponent(slug) + '" style="background:#eceef4;color:#0a0b0f;padding:7px 14px;border-radius:999px;text-decoration:none;font-weight:600;white-space:nowrap">Get a quote</a><button type="button" aria-label="Close" style="background:none;border:0;color:#9299ab;font-size:18px;line-height:1;cursor:pointer;padding:4px 8px">×</button>';
    b.querySelector('button').onclick = function () { b.style.opacity = '0'; b.style.transform = 'translateY(16px)'; setTimeout(function () { b.remove(); }, 400); try { sessionStorage.setItem('cta_off', '1'); } catch (e) {} };
    document.body.appendChild(b);
    requestAnimationFrame(function () { requestAnimationFrame(function () { b.style.opacity = '1'; b.style.transform = 'none'; }); });
  }
  function arm() { setTimeout(show, rm ? 0 : 6000); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arm); else arm();
})();
