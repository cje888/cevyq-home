window.CQ = (function(){
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const WA = t => 'https://wa.me/66631101888?text=' + encodeURIComponent(t);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, fine = matchMedia('(pointer:fine)').matches;
  const waIcon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.6-4.7A8.5 8.5 0 1 1 20.5 11.6z"/></svg>';

  const PRICES = {UK:['£65','United Kingdom'],US:['US$85','United States'],AU:['A$120','Australia'],SA:['R1600','South Africa'],TH:['฿1850','Thailand']};
  let country = 'US';
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (/^Europe\/(London|Belfast)|^Europe\/Guernsey|^Europe\/Jersey|^Europe\/Isle_of_Man/.test(tz)) country='UK';
    else if (/^Australia\/|^Pacific\/(Auckland|Chatham)/.test(tz)) country='AU';
    else if (/^Africa\/Johannesburg/.test(tz)) country='SA';
    else if (/^Asia\/(Bangkok)/.test(tz)) country='TH';
  } catch(e) {}

  function initReveal(){
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.12, rootMargin:'0px 0px -40px 0px'});
    $$('.rv').forEach(el=>io.observe(el));
  }
  function initNav(){
    const nav = $('#nav'); if (!nav) return;
    const onScroll = () => nav.classList.toggle('solid', scrollY>30);
    addEventListener('scroll', onScroll, {passive:true}); onScroll();
  }
  function initNavToggle(){
    const btn = $('#navToggle'), drop = $('#navDrop'); if (!btn || !drop) return;
    const close = () => { drop.classList.remove('open'); btn.setAttribute('aria-expanded','false'); };
    btn.addEventListener('click', () => {
      const open = drop.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    drop.addEventListener('click', e => { if (e.target.closest('a')) close(); });
    addEventListener('resize', () => { if (innerWidth > 980) close(); });
  }

  return {$, $$, WA, esc, calm, fine, waIcon, PRICES, country, initReveal, initNav, initNavToggle};
})();
