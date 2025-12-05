document.addEventListener('DOMContentLoaded', () => {
    // Preloader
    window.addEventListener('load', () => {
        setTimeout(() => {
            const preloader = document.getElementById('preloader');
            if (preloader) {
                preloader.classList.add('fade-out');
                // Change text to "breathe out..." halfway through
                const text = preloader.querySelector('p');
                if (text) text.textContent = "breathe out...";
            }
        }, 1500); // Minimum wait time for effect
    });

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Scroll Animation (Intersection Observer)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Elements to animate
    document.querySelectorAll('.service-card, .about-img, .about-text, .section-title, .promise-item, .testimonial-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out'; // Slower transition
        observer.observe(el);
    });

    // Add class for animation when in view
    document.addEventListener('scroll', () => {
        document.querySelectorAll('.animate-in').forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        });
    });

    // Mood Picker Logic
    const moodBtns = document.querySelectorAll('.mood-btn');
    const moodResult = document.getElementById('mood-result');
    const resultTitle = document.getElementById('result-title');
    const resultDesc = document.getElementById('result-desc');

    const recommendations = {
        stressed: {
            title: "We Recommend: Aromatherapy Massage",
            desc: "Let the soothing scents of lavender and chamomile melt away your stress. This treatment focuses on calming the nervous system."
        },
        sore: {
            title: "We Recommend: Deep Tissue Massage",
            desc: "Target those knots and tight muscles. Our therapists will work on the deeper layers to release tension and improve mobility."
        },
        tired: {
            title: "We Recommend: Swedish Massage",
            desc: "Recharge your energy with a classic Swedish massage. Gentle, flowing strokes will improve circulation and leave you feeling revitalized."
        }
    };

    moodBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            moodBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked
            btn.classList.add('active');

            const mood = btn.getAttribute('data-mood');
            const rec = recommendations[mood];

            if (rec) {
                resultTitle.textContent = rec.title;
                resultDesc.textContent = rec.desc;
                moodResult.style.display = 'block';
                // Smooth scroll to result
                moodResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        });
    });

    // Virtual Tour Carousel
    const slides = document.querySelectorAll('.tour-slide');
    const nextBtn = document.querySelector('.tour-next');
    const prevBtn = document.querySelector('.tour-prev');
    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        slides[index].classList.add('active');
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    }

    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', nextSlide);
        prevBtn.addEventListener('click', prevSlide);

        // Auto advance every 5 seconds
        setInterval(nextSlide, 5000);
    }

    // Discount Popup Logic
    const popup = document.getElementById('discount-popup');
    const closePopup = document.querySelector('.close-popup');

    if (popup) {
        // Show after 15 seconds
        setTimeout(() => {
            popup.classList.add('active');
        }, 15000);

        closePopup.addEventListener('click', () => {
            popup.classList.remove('active');
        });

        // Close on click outside
        popup.addEventListener('click', (e) => {
            if (e.target === popup) {
                popup.classList.remove('active');
            }
        });
    }

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            // Toggle current
            item.classList.toggle('active');
        });
    });

    // Custom Cursor Logic
    document.addEventListener('mousemove', e => {
        const cursor = document.getElementById('cursor');
        if (cursor) {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        }
    });

    // Secret Menu Logic
    const secretMenu = document.getElementById('secret-menu');
    if (secretMenu) {
        setTimeout(() => {
            secretMenu.classList.add('visible');
        }, 10000); // Show after 10 seconds
    }

    // Floating Particles
    const p = document.getElementById('particles');
    if (p) {
        for (let i = 0; i < 40; i++) {
            let d = document.createElement('div');
            d.classList.add('particle');
            d.style.left = Math.random() * 100 + 'vw';
            d.style.animationDelay = Math.random() * 20 + 's';
            d.style.animationDuration = (20 + Math.random() * 20) + 's';
            p.appendChild(d);
        }
    }

    // --- Premium Hooks ---

    // 1. Dynamic Greeting
    const greetingEl = document.getElementById('dynamic-greeting');
    if (greetingEl) {
        const hour = new Date().getHours();
        let greeting = "Welcome";
        if (hour < 12) greeting = "Good Morning";
        else if (hour < 18) greeting = "Good Afternoon";
        else greeting = "Good Evening";
        greetingEl.textContent = greeting;
    }

    // 2. Scroll Reveal
    const reveals = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    reveals.forEach(el => revealObserver.observe(el));

    // 3. Magnetic Buttons
    const magnets = document.querySelectorAll('.magnetic-btn');
    magnets.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            // Move button slightly towards cursor (magnetic pull)
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0)';
        });
    });

    // 4. Parallax Depth
    const parallaxBgs = document.querySelectorAll('.parallax-bg');
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        parallaxBgs.forEach(bg => {
            // Move background slower (0.5 speed)
            bg.style.transform = `translate(-50%, calc(-50% + ${scrolled * 0.3}px))`;
        });
    });
});
