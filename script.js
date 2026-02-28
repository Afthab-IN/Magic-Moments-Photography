// Force page to top on reload
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

document.addEventListener('DOMContentLoaded', () => {

    /* --- 1. Loader & Entrance --- */
    const loader = document.getElementById('loader');
    const body = document.body;

    // Simulate cinematic loading time
    setTimeout(() => {
        loader.classList.add('hidden');
        body.classList.remove('loading');

        // Trigger initial hero text reveal after loader fades
        setTimeout(() => {
            document.querySelectorAll('.hero-content .reveal-text').forEach(el => {
                el.classList.add('is-visible');
            });
        }, 500);
    }, 1500);


    /* --- 2. Custom Cinematic Cursor --- */
    const cursorDot = document.getElementById('cursorDot');
    const cursorRing = document.getElementById('cursorRing');

    // Interactive elements that trigger ring expansion
    const interactiveClasses = 'a, button, .frame, .service-card, .polaroid-wrap, i';
    const interactives = document.querySelectorAll(interactiveClasses);

    document.addEventListener('mousemove', (e) => {
        const x = e.clientX;
        const y = e.clientY;

        // Dot follows instantly
        cursorDot.style.left = `${x}px`;
        cursorDot.style.top = `${y}px`;

        // Ring follows with slight smooth delay
        cursorRing.animate({
            left: `${x}px`,
            top: `${y}px`
        }, { duration: 250, fill: "forwards" });
    });

    interactives.forEach(el => {
        el.addEventListener('mouseenter', () => {
            body.classList.add('cursor-hover');
        });
        el.addEventListener('mouseleave', () => {
            body.classList.remove('cursor-hover');
        });
    });


    /* --- 3. Navbar Scroll Effect --- */
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });


    /* --- 4. High-End Scroll Reveals (Observer) --- */
    const revealOptions = {
        root: null,
        rootMargin: '0px 0px -15% 0px', // Trigger slightly before element enters viewport
        threshold: 0.1
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Only reveal once for cinematic feel
            }
        });
    }, revealOptions);

    const fadeElements = document.querySelectorAll('.fade-in-scroll, .blur-reveal, .reveal-text:not(.hero-content .reveal-text)');
    fadeElements.forEach(el => scrollObserver.observe(el));


    /* --- 5. Floating Gallery Parallax Effect --- */
    const parallaxItems = document.querySelectorAll('.parallax-item');
    const heroImgWrap = document.querySelector('.hero-img-wrap');

    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;

        // Request animation frame for performance
        window.requestAnimationFrame(() => {
            // Apply gentle parallax to hero image
            if (heroImgWrap && scrolled < window.innerHeight) {
                heroImgWrap.style.transform = `translateY(${scrolled * 0.15}px)`;
            }

            // Apply different scroll speeds to gallery items based on their data attribute
            parallaxItems.forEach(item => {
                // Only animate if in viewport to save performance
                const rect = item.getBoundingClientRect();
                if (rect.top < window.innerHeight && rect.bottom > 0) {
                    const speed = item.getAttribute('data-speed');
                    // Calculate offset relative to viewport center
                    const yPos = (rect.top - window.innerHeight / 2) * speed;
                    item.style.transform = `translateY(${yPos}px)`;
                }
            });
        });
    });


    /* --- 6. Lightbox for Frames --- */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');
    const frames = document.querySelectorAll('.frame img');

    frames.forEach(img => {
        img.addEventListener('click', () => {
            lightboxImg.src = img.src;
            lightbox.classList.add('active');
            body.classList.add('loading'); // Disable bg scroll

            // Fix cursor ring color for lightbox (since bg is dark overlay)
            cursorRing.style.borderColor = 'white';
        });
    });

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        body.classList.remove('loading');
        cursorRing.style.borderColor = ''; // reset
    };

    lightboxClose.addEventListener('click', closeLightbox);

    // Close on background click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Close on Esc key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });

    /* --- 7. Cinematic Glance Carousel (Hero Right) --- */
    const carouselImgs = document.querySelectorAll('.carousel-img');
    let currentImgIndex = 0;

    if (carouselImgs.length > 0) {
        // Change image every 5 seconds
        setInterval(() => {
            // Remove active class from current
            carouselImgs[currentImgIndex].classList.remove('active');

            // Move to next image
            currentImgIndex = (currentImgIndex + 1) % carouselImgs.length;

            // Add active class to new
            carouselImgs[currentImgIndex].classList.add('active');
        }, 5000);
    }

    /* --- 8. Theme Switcher Logic --- */
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const themeMenu = document.getElementById('themeMenu');
    const themeOptions = document.querySelectorAll('.theme-option');

    // 1. Load saved theme or default
    const savedTheme = localStorage.getItem('magicMomentsTheme');
    if (savedTheme) {
        document.body.className = ''; // clear exiting body classes 
        if (savedTheme !== 'theme-cinematic-default') {
            document.body.classList.add(savedTheme);
        }

        // Update active class on options
        themeOptions.forEach(opt => {
            opt.classList.remove('active');
            if (opt.getAttribute('data-theme') === savedTheme) {
                opt.classList.add('active');
            }
        });
    }

    if (themeToggleBtn && themeMenu) {
        // Toggle menu open/close
        themeToggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            themeMenu.classList.toggle('active');
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!themeMenu.contains(e.target) && e.target !== themeToggleBtn) {
                themeMenu.classList.remove('active');
            }
        });

        // Handle option selection
        themeOptions.forEach(option => {
            option.addEventListener('click', () => {
                const selectedTheme = option.getAttribute('data-theme');

                // Update CSS classes
                document.body.className = ''; // remove current themes
                if (savedTheme !== 'theme-cinematic-default') {
                    // avoid applying loader classes again, just set the theme
                    document.body.classList.add(selectedTheme);
                }

                // Update active state in UI
                themeOptions.forEach(opt => opt.classList.remove('active'));
                option.classList.add('active');

                // Save to localStorage
                localStorage.setItem('magicMomentsTheme', selectedTheme);

                // Close menu
                themeMenu.classList.remove('active');
            });
        });
    }

    /* --- 9. WhatsApp Booking Form Handler --- */
    const waForm = document.getElementById('whatsappForm');
    if (waForm) {
        waForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('waName').value.trim();
            const event = document.getElementById('waEvent').value.trim();
            const date = document.getElementById('waDate').value.trim();
            const message = document.getElementById('waMessage').value.trim();

            // Construct the WhatsApp message
            let waText = `Hello, I would like to inquire about booking Magic Moments Photography.\n\n`;
            waText += `*Name:* ${name}\n`;
            waText += `*Event Type:* ${event}\n`;
            waText += `*Preferred Date:* ${date}\n`;

            if (message) {
                waText += `\n*Details:* ${message}`;
            }

            // Encode the text for URL
            const encodedText = encodeURIComponent(waText);

            // WhatsApp Phone Number (international format without +)
            const phoneNumber = "94767983831";

            // Redirect to WhatsApp
            const waUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;
            window.open(waUrl, '_blank');
        });
    }

    /* --- 10. Scroll Progress Indicator --- */
    const scrollProgress = document.getElementById('scrollProgress');
    window.addEventListener('scroll', () => {
        const totalScroll = document.documentElement.scrollTop;
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercent = `${(totalScroll / windowHeight) * 100}%`;
        if (scrollProgress) {
            scrollProgress.style.width = scrollPercent;
        }
    });

    /* --- 11. Floating Testimonials Slider --- */
    const reviewSlides = document.querySelectorAll('.review-slide');
    let currentSlide = 0;

    if (reviewSlides.length > 0) {
        setInterval(() => {
            reviewSlides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % reviewSlides.length;
            reviewSlides[currentSlide].classList.add('active');
        }, 5000);
    }

    /* --- 12. Back to Top Button --- */
    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

});
