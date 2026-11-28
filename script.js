document.addEventListener('DOMContentLoaded', () => {
  /* Menu mobile */
  const btn = document.querySelector('.menu-btn');
  const menu = document.getElementById('menu');
  if (btn && menu) {
    btn.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
  }

  /* Animasi muncul saat scroll */
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    items.forEach(el => io.observe(el));
  } else {
    items.forEach(el => el.classList.add('show'));
  }

  /* Placeholder untuk gambar yang belum ditambahkan */
  document.querySelectorAll('img').forEach(img => {
    const mark = () => img.classList.add('img-missing');
    img.addEventListener('error', mark);
    if (img.complete && img.naturalWidth === 0) mark();
  });

  /* Slider testimoni */
  const slides = document.querySelectorAll('.slide');
  if (slides.length) {
    let i = 0, timer;
    const show = n => {
      slides[i].classList.remove('active');
      i = (n + slides.length) % slides.length;
      slides[i].classList.add('active');
    };
    const auto = () => { clearInterval(timer); timer = setInterval(() => show(i + 1), 6000); };
    document.querySelector('.arrow.prev').addEventListener('click', () => { show(i - 1); auto(); });
    document.querySelector('.arrow.next').addEventListener('click', () => { show(i + 1); auto(); });
    auto();
  }

  /* Form booking -> WhatsApp */
  const form = document.getElementById('form-booking');
  if (form) {
    const WA_NUMBER = '6281200000000'; // GANTI dengan nomor WhatsApp asli
    const tgl = document.getElementById('tanggal');
    if (tgl) tgl.min = new Date().toISOString().split('T')[0];
    form.addEventListener('submit', e => {
      e.preventDefault();
      const d = new FormData(form);
      const pesan =
        `Halo Klinik Complex, saya ingin booking konsultasi.%0A` +
        `Nama: ${encodeURIComponent(d.get('nama'))}%0A` +
        `No. WhatsApp: ${encodeURIComponent(d.get('wa'))}%0A` +
        `Keluhan: ${encodeURIComponent(d.get('keluhan'))}%0A` +
        `Tanggal Kunjungan: ${encodeURIComponent(d.get('tanggal'))}`;
      window.open(`https://wa.me/${WA_NUMBER}?text=${pesan}`, '_blank', 'noopener');
    });
  }
});