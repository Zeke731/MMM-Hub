document.addEventListener('DOMContentLoaded', () => {
    // Mobile Toggle
    const toggle = document.getElementById('mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (toggle) {
        toggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            toggle.classList.toggle('open');
        });
    }

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
                // Close mobile menu if open
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    toggle.classList.remove('open');
                }
            }
        });
    });

    // Reveal Animations on Scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.agency-card, .timeline-step, .feature-item, .testimonial-card').forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });

    // Testimonial Carousel
    const track = document.getElementById('carouselTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dotsContainer = document.getElementById('carouselDots');
    
    if (track && prevBtn && nextBtn && dotsContainer) {
        const slides = Array.from(track.children);
        let currentIndex = 0;

        const getVisibleCount = () => {
            if (window.innerWidth > 992) return 3;
            if (window.innerWidth > 768) return 2;
            return 1;
        };

        const updateCarousel = () => {
            const visibleCount = getVisibleCount();
            const maxIndex = slides.length - visibleCount;
            
            if (currentIndex > maxIndex) currentIndex = 0;
            if (currentIndex < 0) currentIndex = maxIndex;

            const slideWidth = slides[0].getBoundingClientRect().width + 30; // slide + margin
            track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
            
            // Update Dots
            updateDots(maxIndex);
        };

        const updateDots = (maxIndex) => {
            dotsContainer.innerHTML = '';
            for (let i = 0; i <= maxIndex; i++) {
                const dot = document.createElement('div');
                dot.classList.add('dot');
                if (i === currentIndex) dot.classList.add('active');
                dot.addEventListener('click', () => {
                    currentIndex = i;
                    updateCarousel();
                });
                dotsContainer.appendChild(dot);
            }
        };

        nextBtn.addEventListener('click', () => {
            const visibleCount = getVisibleCount();
            if (currentIndex >= slides.length - visibleCount) {
                currentIndex = 0; // Loop back
            } else {
                currentIndex++;
            }
            updateCarousel();
        });

        prevBtn.addEventListener('click', () => {
            const visibleCount = getVisibleCount();
            if (currentIndex <= 0) {
                currentIndex = slides.length - visibleCount; // Loop to end
            } else {
                currentIndex--;
            }
            updateCarousel();
        });

        window.addEventListener('resize', updateCarousel);
        
        // Initial call
        updateCarousel();
    }
// Contact Form Status Handling
const formStatus = document.getElementById('form-status');
if (formStatus) {
    const urlParams = new URLSearchParams(window.location.search);
    const status = urlParams.get('status');

    if (status === 'success') {
        formStatus.innerText = 'Thank you. Your free business review request was sent successfully.';
        formStatus.classList.add('success');
        formStatus.style.display = 'block';
    } else if (status === 'error') {
        formStatus.innerText = 'Sorry, something went wrong. Please try again or contact us directly.';
        formStatus.classList.add('error');
        formStatus.style.display = 'block';
    }

    // Clean URL after displaying status
    if (status) {
        const cleanUrl = window.location.protocol + "//" + window.location.host + window.location.pathname + window.location.hash;
        window.history.replaceState({path: cleanUrl}, '', cleanUrl);
    }
}

console.log('MediaMasterMarketing Hub Initialized');
});
