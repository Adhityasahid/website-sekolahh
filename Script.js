// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });

  // Sembunyikan menu saat link diklik (untuk mobile)
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        navLinks.classList.remove('show');
      }
    });
  });
}

// Filter Ekstrakurikuler
const filterButtons = document.querySelectorAll('.filter-btn');
const ekskulCards = document.querySelectorAll('.ekskul-card');

filterButtons.forEach(btn => {
  btn.addEventListener('click', function() {
    // Hapus active dari semua btn
    filterButtons.forEach(b => b.classList.remove('active'));
    this.classList.add('active');

    const filterValue = this.getAttribute('data-filter');

    ekskulCards.forEach(card => {
      if (filterValue === 'all') {
        card.style.display = 'block';
      } else {
        const category = card.getAttribute('data-category');
        if (category === filterValue) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      }
    });
  });
});

// Smooth scroll untuk link navbar (semua)
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Tombol di hero (Info PPDB)
const heroBtn = document.querySelector('.hero .btn');
if (heroBtn) {
  heroBtn.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector('#spmb');
    target.scrollIntoView({ behavior: 'smooth' });
  });
}

// Tutup menu mobile jika resize ke desktop
window.addEventListener('resize', function() {
  if (window.innerWidth > 768) {
    navLinks.classList.remove('show');
  }
});