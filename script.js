document.addEventListener('DOMContentLoaded', () => {

    // --- 1. NAVBAR SCROLL EFFECT ---
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('header-scrolled');
            header.classList.remove('header-transparent');
        } else {
            header.classList.remove('header-scrolled');
            header.classList.add('header-transparent');
        }
    });

    // --- 2. SMOOTH SCROLLING & MOBILE MENU TOGGLE ---
    const menuToggle = document.querySelector('.menu-toggle');
    const navUl = document.querySelector('nav ul');

    menuToggle.addEventListener('click', () => {
        navUl.classList.toggle('active');
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

            // Tutup menu mobile setelah klik
            if (navUl.classList.contains('active')) {
                navUl.classList.remove('active');
            }
        });
    });

    // --- 3. PRODUCT CARD 3D TILT EFFECT ---
    // Inisialisasi Vanilla-Tilt pada semua kartu produk
    VanillaTilt.init(document.querySelectorAll(".product-card"), {
        max: 8, // Maksimal kemiringan
        speed: 400, // Kecepatan transisi
        glare: true, // Efek kilau
        'max-glare': 0.5, // Intensitas kilau
        perspective: 1000,
    });

    // --- 4. PURCHASE MODAL & ADD TO CART (Dummy) ---
    const modal = document.getElementById('purchaseModal');
    const buyButtons = document.querySelectorAll('.buy-button');
    const closeButton = document.querySelector('.close-button');
    const modalProductName = document.getElementById('modalProductName');

    buyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productName = this.closest('.product-card').getAttribute('data-product-name');
            
            modalProductName.textContent = `Produk: ${productName}`;
            modal.style.display = 'block';

            // Efek simulasi "Added to Cart"
            button.textContent = '✓ Added!';
            button.classList.add('primary'); // Tetap aktif
            setTimeout(() => {
                button.textContent = 'Beli Sekarang';
            }, 2000);
        });
    });

    closeButton.addEventListener('click', () => modal.style.display = 'none');
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });

    // --- 5. TESTIMONIAL SLIDER ---
    const slider = document.querySelector('.testimonial-slider');
    const dotsContainer = document.querySelector('.slider-dots');
    const cards = document.querySelectorAll('.testimonial-card');
    let currentIndex = 0;

    // Buat dots
    cards.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => moveSlider(index));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');

    function moveSlider(index) {
        currentIndex = index;
        slider.style.transform = `translateX(-${currentIndex * 100}%)`;
        dots.forEach(dot => dot.classList.remove('active'));
        dots[currentIndex].classList.add('active');
    }

    // Slider otomatis
    setInterval(() => {
        let nextIndex = (currentIndex + 1) % cards.length;
        moveSlider(nextIndex);
    }, 5000); // Ganti slide setiap 5 detik

    // --- 6. GALLERY LIGHTBOX ---
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const closeLightbox = document.querySelector('.close-lightbox');

    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            lightbox.style.display = 'block';
            lightboxImage.src = this.src;
            lightboxImage.alt = this.alt;
        });
    });

    closeLightbox.addEventListener('click', () => lightbox.style.display = 'none');
    window.addEventListener('click', (event) => {
        if (event.target === lightbox) {
            lightbox.style.display = 'none';
        }
    });
    
    // --- 7. CONTACT FORM (Success Animation) ---
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nama = document.getElementById('nama').value;
        
        formMessage.innerHTML = `<i class="fas fa-check-circle"></i> Terima kasih, ${nama}! Permintaan Layanan Anda telah kami terima. Kami akan segera menghubungi Anda.`;
        
        formMessage.classList.add('show');

        // Reset form setelah 3 detik dan sembunyikan pesan
        setTimeout(() => {
            contactForm.reset();
        }, 3000); 

        setTimeout(() => {
            formMessage.classList.remove('show');
            formMessage.innerHTML = '';
        }, 5000); 
    });
});