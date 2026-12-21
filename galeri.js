// Oyun simgesine basınca ekran görüntülerini açar. Görseller: gorsel/ekran/<oyun>-<sıra>.webp
const kutu = document.getElementById('galeri');
const serit = document.getElementById('serit');
const yonler = [...kutu.querySelectorAll('[data-yon]')];

function dugmeleriGuncelle() {
  const son = serit.scrollWidth - serit.clientWidth;
  yonler[0].disabled = serit.scrollLeft <= 4;
  yonler[1].disabled = serit.scrollLeft >= son - 4;
  yonler.forEach(b => { b.hidden = son <= 4; });
}

document.querySelectorAll('[data-oyun]').forEach(dugme => {
  dugme.addEventListener('click', () => {
    const { oyun, ad, link } = dugme.dataset;
    document.getElementById('galeri-ad').textContent = ad;
    const git = document.getElementById('galeri-link');
    git.hidden = !link;
    if (link) git.href = link;
    serit.replaceChildren(...EKRAN[oyun].map(([en, boy], i) => {
      const img = new Image(en, boy);
      img.src = `gorsel/ekran/${oyun}-${i + 1}.webp`;
      img.alt = `${ad} ekran görüntüsü ${i + 1}`;
      if (en > boy) img.className = 'yatay';
      return img;
    }));
    kutu.showModal();
    document.documentElement.style.overflow = 'hidden';
    serit.scrollLeft = 0;
    serit.focus();
    dugmeleriGuncelle();
  });
});

yonler.forEach(b => b.addEventListener('click', () => {
  const adim = serit.firstElementChild.getBoundingClientRect().width + 16;
  const kac = Math.max(1, Math.floor(serit.clientWidth / adim));
  const yumusak = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  serit.scrollBy({ left: b.dataset.yon * adim * kac, behavior: yumusak ? 'smooth' : 'auto' });
}));
serit.addEventListener('scroll', dugmeleriGuncelle, { passive: true });
addEventListener('resize', () => { if (kutu.open) dugmeleriGuncelle(); });

kutu.querySelector('[data-kapat]').addEventListener('click', () => kutu.close());
kutu.addEventListener('click', e => { if (e.target === kutu) kutu.close(); });
kutu.addEventListener('close', () => { document.documentElement.style.overflow = ''; });
