// Menunggu seluruh halaman web selesai dimuat
document.addEventListener('DOMContentLoaded', function () {

    // --- KUMPULKAN SEMUA ELEMEN DOM DI SATU TEMPAT ---
    const elements = {
        openButton: document.getElementById('open-invitation'),
        cover: document.getElementById('cover'),
        mainContent: document.getElementById('main-content'),
        backgroundMusic: document.getElementById('background-music'),
        days: document.getElementById('days'),
        hours: document.getElementById('hours'),
        minutes: document.getElementById('minutes'),
        seconds: document.getElementById('seconds'),
        countdownTimer: document.getElementById('countdown-timer'),
        hiddenSections: document.querySelectorAll('.hidden-section')
    };

    // --- PENGATURAN & KONFIGURASI ---
    const weddingDate = new Date('2025-11-06T09:00:00'); // Sesuaikan tanggal pernikahan

    // --- FUNGSI-FUNGSI ---

    function handleOpenInvitation() {
        elements.cover.classList.add('slide-up');
        elements.mainContent.classList.add('visible');
        elements.backgroundMusic.play().catch(error => console.log("Gagal memutar musik:", error));

        setTimeout(() => {
            elements.cover.style.display = 'none';
        }, 1200);

        setTimeout(initScrollObserver, 1600);
    }

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = weddingDate.getTime() - now;

        if (distance < 0) {
            elements.countdownTimer.innerHTML = "Acara Telah Berlangsung";
            clearInterval(countdownInterval);
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        elements.days.innerText = String(days).padStart(2, '0');
        elements.hours.innerText = String(hours).padStart(2, '0');
        elements.minutes.innerText = String(minutes).padStart(2, '0');
        elements.seconds.innerText = String(seconds).padStart(2, '0');
    }

    /**
     * Menginisialisasi Intersection Observer untuk animasi saat scroll.
     */
    function initScrollObserver() {
        elements.hiddenSections.forEach((el, index) => {
            el.style.transitionDelay = `${index * 150}ms`;
        });

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                // --- INI LOGIKA BARUNYA ---
                if (entry.isIntersecting) {
                    // Elemen masuk ke layar -> TAMPILKAN
                    entry.target.classList.add('show-section');
                } else {
                    // Elemen keluar dari layar -> SEMBUNYIKAN KEMBALI
                    entry.target.classList.remove('show-section');
                }
            });
        });

        elements.hiddenSections.forEach(el => observer.observe(el));
    }

    // --- EKSEKUSI AWAL ---
    elements.openButton.addEventListener('click', handleOpenInvitation);
    const countdownInterval = setInterval(updateCountdown, 1000);
});