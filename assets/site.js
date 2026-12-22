document.querySelectorAll('.pair').forEach(p => { const i = p.querySelector('input'); const s = () => p.style.setProperty('--x', i.value + '%'); i.addEventListener('input', s); s(); });
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const seen = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; if (!still) v.play().catch(() => {}); } else v.pause(); }), { rootMargin: '200px' });
document.querySelectorAll('video[data-src]').forEach(v => seen.observe(v));
const q = document.getElementById('q'), hits = document.getElementById('hits');
q.addEventListener('input', () => { const w = q.value.trim().toLowerCase(); hits.textContent = '';
  if (w.length > 1) { const r = SETTINGS.filter(s => (s.n + ' ' + s.t).toLowerCase().includes(w)).sort((a, b) => b.n.toLowerCase().includes(w) - a.n.toLowerCase().includes(w)).slice(0, 12);
    r.forEach(s => { const a = document.createElement('a'); a.href = s.u; a.textContent = s.n; const d = document.createElement('small'); d.textContent = s.t; a.append(d); hits.append(a); }); if (!r.length) hits.textContent = 'No setting with that name.'; }
  hits.hidden = w.length < 2; });
hits.addEventListener('click', () => { hits.hidden = true; });
document.addEventListener('keydown', e => { if (e.key === 'Escape') hits.hidden = true; });
