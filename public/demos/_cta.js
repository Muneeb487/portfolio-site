(function(){try{if(sessionStorage.getItem('cta_off'))return}catch(e){}
var slug=location.pathname.split('/').filter(Boolean).slice(-2,-1)[0]||'';
var b=document.createElement('div');b.setAttribute('role','complementary');
b.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#111827;color:#fff;font:14px/1.4 system-ui,Segoe UI,Arial,sans-serif;padding:10px 14px;display:flex;gap:12px;align-items:center;justify-content:center;flex-wrap:wrap;box-shadow:0 -4px 16px #0004';
b.innerHTML='<span>Need this built around your own data or workflow?</span><a href="../../#/hire?from='+encodeURIComponent(slug)+'" style="background:#fbbf24;color:#111;padding:6px 14px;border-radius:8px;text-decoration:none;font-weight:700">Get a quote</a><a href="../../#/projects" style="color:#cbd5e1">More tools</a><button aria-label="Close" style="background:none;border:0;color:#9ca3af;font-size:18px;cursor:pointer">×</button>';
b.querySelector('button').onclick=function(){b.remove();try{sessionStorage.setItem('cta_off','1')}catch(e){}};
document.addEventListener('DOMContentLoaded',function(){document.body.appendChild(b);document.body.style.paddingBottom='64px'});
if(document.readyState!=='loading'){document.body.appendChild(b);document.body.style.paddingBottom='64px'}})();
