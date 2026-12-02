// Preencha o número do WhatsApp da clínica (só dígitos, com DDD). Ex.: "11999999999". Vazio = botões ocultos.
const WHATSAPP = "";
const MSG = "Olá! Vim pelo site da VetLike.";
document.documentElement.classList.add('js');
document.querySelectorAll('.wa').forEach(a=>{
  if(!WHATSAPP){a.classList.add('hide');return}
  a.href='https://wa.me/55'+WHATSAPP.replace(/\D/g,'')+'?text='+encodeURIComponent(MSG);a.target='_blank';a.rel='noopener';
});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('[data-count]').forEach(el=>{
  const end=parseFloat(el.dataset.count),dec=el.dataset.dec|0,fmt=v=>v.toFixed(dec).replace('.',',');
  if(still){el.textContent=fmt(end);return}
  const co=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;co.disconnect();const t0=performance.now();
    (function f(t){const p=Math.min((t-t0)/1200,1),v=end*(1-Math.pow(1-p,3));el.textContent=fmt(v);if(p<1)requestAnimationFrame(f)})(t0)},{threshold:.5});
  co.observe(el);
});
