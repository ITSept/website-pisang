// File: script.js (Versi Diperbarui)

// 1. Deklarasi Elemen DOM
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navLinks = document.getElementById('main-nav');
const iconMenuBar = document.querySelector('.icon-menu-bar');
const iconMenuClose = document.querySelector('.icon-menu-close');
const header = document.querySelector('header');
// Ambil tinggi header secara dinamis (lebih akurat)
let headerHeight = 0; 

// 2. Fungsi Toggle Menu Mobile
function toggleMobileMenu() {
    // Gunakan class 'active' yang harus Anda definisikan di CSS untuk tampilan mobile/desktop
    const isExpanded = navLinks.classList.contains('active'); 
    
    // Toggle class untuk menampilkan/menyembunyikan menu
    navLinks.classList.toggle('active');
    mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
    
    // Toggle visibilitas SVG ikon menu (lebih baik pakai class di CSS, tapi cara ini valid)
    if (navLinks.classList.contains('active')) {
        iconMenuBar.style.display = 'none';
        iconMenuClose.style.display = 'block'; 
    } else {
        iconMenuBar.style.display = 'block';
        iconMenuClose.style.display = 'none';
    }
}

// Listener untuk Toggle Menu Mobile
if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
}

// 3. Update Tinggi Header (penting saat resize)
function updateHeaderHeight() {
    headerHeight = header ? header.offsetHeight : 0;
}
// Panggil saat dimuat dan saat di-resize
window.addEventListener('load', updateHeaderHeight);
window.addEventListener('resize', updateHeaderHeight);


// 4. Smooth Scrolling untuk Link Anchor
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            
            // Hitung posisi scroll: posisi target dikurangi tinggi header dinamis
            const scrollPosition = targetElement.offsetTop - headerHeight;
            
            window.scrollTo({
                top: scrollPosition,
                behavior: 'smooth'
            });
            
            // Tutup menu mobile jika sedang terbuka, tanpa perlu cek window.innerWidth
            // Cukup cek apakah menu sedang aktif
            if (navLinks.classList.contains('active')) {
                toggleMobileMenu();
            }
        }
    });
});

// 5. Penanda Header "Sticky" (Opsional: Tambahkan bayangan saat scroll)
window.addEventListener('scroll', () => {
    if (header) {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
});

/*
CATATAN: 
Untuk Lazy Load (Bagian 4 pada kode Anda), penambahan kode JS sudah tidak diperlukan 
karena Anda sudah menggunakan atribut loading="lazy" yang didukung oleh browser modern. 
Kode fallback manual hanya menambah kompleksitas.
*/