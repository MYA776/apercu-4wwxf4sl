(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const b = $('.burger'), menu = $('.menu');
  const fermer = () => { b.setAttribute('aria-expanded', 'false'); menu.classList.remove('ouvert'); document.body.style.overflow = ''; };
  b?.addEventListener('click', () => { const o = b.getAttribute('aria-expanded') !== 'true'; if (!o) return fermer(); b.setAttribute('aria-expanded', 'true'); menu.classList.add('ouvert'); document.body.style.overflow = 'hidden'; });
  addEventListener('keydown', e => e.key === 'Escape' && menu?.classList.contains('ouvert') && (fermer(), b.focus()));
  matchMedia('(min-width:1101px)').addEventListener('change', fermer);

  // Technique, tactique, physique : la photo suit le volet choisi
  $$('.volets').forEach(z => $$('.onglets button', z).forEach(x => x.addEventListener('click', () => {
    $$('.onglets button', z).forEach(y => { const on = y === x; y.setAttribute('aria-expanded', on); y.toggleAttribute('data-bouton-ok', on); $('#' + y.getAttribute('aria-controls')).hidden = !on; });
    $$('.ecran img', z).forEach(i => i.classList.toggle('vu', i.dataset.volet === x.dataset.volet));
  })));

  // Galerie : filtre par équipe et visionneuse
  const filtres = $$('.filtres button');
  filtres.forEach(f => f.addEventListener('click', () => {
    filtres.forEach(g => { g.setAttribute('aria-pressed', g === f); g.toggleAttribute('data-bouton-ok', g === f); });
    $$('[data-filtre]').forEach(e => { e.hidden = f.dataset.equipe !== '' && e.dataset.filtre !== f.dataset.equipe; });
  }));
  const d = $('.visionneuse');
  if (d) {
    let liste = [], i = 0;
    const montrer = n => { i = (n + liste.length) % liste.length; const im = $('img', liste[i]); const g = $('img', d); g.src = liste[i].dataset.grand; g.alt = im.alt; $('figcaption', d).textContent = im.alt; };
    $$('.mosaique button').forEach(x => x.addEventListener('click', () => { liste = $$('.mosaique button').filter(y => !y.hidden); d.showModal(); montrer(liste.indexOf(x)); }));
    $('.fermer', d).addEventListener('click', () => d.close());
    $('.avant', d).addEventListener('click', () => montrer(i - 1)); $('.apres', d).addEventListener('click', () => montrer(i + 1));
    d.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') montrer(i - 1); if (e.key === 'ArrowRight') montrer(i + 1); });
    d.addEventListener('click', e => e.target.tagName === 'FIGURE' && d.close());
  }

  // Inscription : le message est préparé, le parent l'envoie lui-même dans WhatsApp
  const f = $('#inscription');
  if (f) {
    const c = new URLSearchParams(location.search).get('equipe'); if (c && $(`option[data-id="${CSS.escape(c)}"]`, f)) $(`option[data-id="${CSS.escape(c)}"]`, f).selected = true;
    f.addEventListener('submit', e => {
      e.preventDefault(); let premier = null;
      $$('[required]', f).forEach(ch => { const er = $('#e-' + ch.id), ok = ch.value.trim() !== '' && ch.checkValidity(); er.hidden = ok; ch.setAttribute('aria-invalid', !ok); if (!ok && !premier) premier = ch; });
      if (premier) return premier.focus();
      const x = n => f.elements[n].value.trim();
      const m = [`Bonjour SOKO Académie, je souhaite inscrire ${x('nom')}, ${x('age')} ans, dans l'équipe ${x('equipe')}.`, x('poste') && `Poste : ${x('poste')}.`, x('parent') && `Contact : ${x('parent')}.`].filter(Boolean).join(' ');
      open(`https://wa.me/${f.dataset.wa}?text=${encodeURIComponent(m)}`, '_blank', 'noopener');
      $('#envoye').hidden = false;
    });
  }
})();
