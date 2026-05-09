// ========================================
// Portfolio - عمر العدوان | الأردن
// Multi-Page Portfolio with Advanced JS
// ========================================

(function() {
    'use strict';

    // ========================================
    // DOM Elements
    // ========================================
    const navbar = document.getElementById('navbar');
    const themeToggle = document.getElementById('themeToggle');
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');
    const backToTop = document.getElementById('backToTop');
    const typingText = document.getElementById('typingText');
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const bgCanvas = document.getElementById('bgCanvas');

    // ========================================
    // Theme System
    // ========================================
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme');
            const next = current === 'light' ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', next);
            localStorage.setItem('theme', next);
            updateThemeIcon(next);
            initCanvas();
        });
    }

    function updateThemeIcon(theme) {
        if (!themeToggle) return;
        const icon = themeToggle.querySelector('i');
        icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }

    // ========================================
    // Canvas Background Animation
    // ========================================
    let canvas, ctx, particles = [];
    let animationId;

    function initCanvas() {
        if (!bgCanvas) return;
        canvas = bgCanvas;
        ctx = canvas.getContext('2d');
        resizeCanvas();
        createParticles();
        if (animationId) cancelAnimationFrame(animationId);
        animateCanvas();
    }

    function resizeCanvas() {
        if (!canvas) return;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function createParticles() {
        particles = [];
        const count = window.innerWidth < 768 ? 25 : 50;

        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.2,
                color: '99, 102, 241'
            });
        }
    }

    function animateCanvas() {
        if (!ctx) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((p, i) => {
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
            if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${p.color}, ${p.opacity})`;
            ctx.fill();

            for (let j = i + 1; j < particles.length; j++) {
                const p2 = particles[j];
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 150) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = `rgba(${p.color}, ${0.1 * (1 - dist / 150)})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        });

        animationId = requestAnimationFrame(animateCanvas);
    }

    window.addEventListener('resize', () => {
        resizeCanvas();
        createParticles();
    });

    initCanvas();

    // ========================================
    // Mobile Menu
    // ========================================
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileToggle.querySelector('.hamburger').classList.toggle('active');
        });
    }

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks) navLinks.classList.remove('active');
            if (mobileToggle) mobileToggle.querySelector('.hamburger').classList.remove('active');
        });
    });

    // ========================================
    // Navbar Scroll Effects
    // ========================================
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (navbar) {
            if (currentScroll > 100) {
                navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
            } else {
                navbar.style.boxShadow = 'none';
            }
        }

        if (backToTop) {
            if (currentScroll > 600) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }
    });

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ========================================
    // Typing Effect
    // ========================================
    if (typingText) {
        const texts = [
            'طالب هندسة البرمجيات',
            'مطور Full-Stack',
            'عاشق للتقنية',
            'أردني 🇯🇴'
        ];

        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;

        function typeEffect() {
            const current = texts[textIndex];

            if (isDeleting) {
                typingText.textContent = current.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50;
            } else {
                typingText.textContent = current.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 100;
            }

            if (!isDeleting && charIndex === current.length) {
                isDeleting = true;
                typingSpeed = 2000;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                typingSpeed = 500;
            }

            setTimeout(typeEffect, typingSpeed);
        }

        setTimeout(typeEffect, 1500);
    }

    // ========================================
    // Hero Stats Counter
    // ========================================
    const heroStats = document.querySelectorAll('.h-num');

    function animateHeroStats() {
        heroStats.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-count'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    stat.textContent = target + '+';
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(current);
                }
            }, 16);
        });
    }

    if (heroStats.length > 0) {
        setTimeout(animateHeroStats, 500);
    }

    // ========================================
    // Scroll Animations (Intersection Observer)
    // ========================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -80px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Animate skill circles
                if (entry.target.classList.contains('skill-group')) {
                    const circles = entry.target.querySelectorAll('.skill-item');
                    circles.forEach((item, i) => {
                        setTimeout(() => {
                            const level = item.getAttribute('data-level');
                            const progress = item.querySelector('.circle-progress');
                            const percent = item.querySelector('.circle-percent');
                            const circumference = 2 * Math.PI * 45;
                            const offset = circumference - (level / 100) * circumference;

                            if (progress) progress.style.strokeDashoffset = offset;

                            let current = 0;
                            const timer = setInterval(() => {
                                current += 2;
                                if (current >= level) {
                                    if (percent) percent.textContent = level + '%';
                                    clearInterval(timer);
                                } else {
                                    if (percent) percent.textContent = current + '%';
                                }
                            }, 20);
                        }, i * 150);
                    });
                }

                // Animate stat numbers
                if (entry.target.classList.contains('stat-box')) {
                    const numEl = entry.target.querySelector('.stat-number');
                    const target = numEl.getAttribute('data-target');
                    if (target !== '∞' && target !== '999') {
                        animateNumber(numEl, parseInt(target));
                    }
                }

                // Animate timeline progress
                if (entry.target.classList.contains('timeline-wrapper')) {
                    const progress = entry.target.querySelector('.timeline-progress');
                    if (progress) progress.style.height = '100%';
                }
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll(
        '.section-header, .about-grid, .skill-group, .project-card, ' +
        '.timeline-item, .stat-box, .contact-grid, .info-card, .contact-form-container, ' +
        '.preview-card, .featured-grid'
    );

    animatedElements.forEach(el => {
        el.classList.add('fade-up');
        observer.observe(el);
    });

    const timelineWrapper = document.querySelector('.timeline-wrapper');
    if (timelineWrapper) observer.observe(timelineWrapper);

    // ========================================
    // Number Animation
    // ========================================
    function animateNumber(element, target) {
        const duration = 2500;
        const step = target / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                element.textContent = target.toLocaleString();
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current).toLocaleString();
            }
        }, 16);
    }

    // ========================================
    // Projects Filter
    // ========================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');

                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // ========================================
    // Contact Form
    // ========================================
    if (contactForm && submitBtn) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            submitBtn.classList.add('loading');

            setTimeout(() => {
                submitBtn.classList.remove('loading');
                submitBtn.classList.add('success');

                showNotification('✅ تم إرسال رسالتك بنجاح! سأرد عليك خلال 24 ساعة.', 'success');
                contactForm.reset();

                setTimeout(() => {
                    submitBtn.classList.remove('success');
                }, 3000);
            }, 2000);
        });
    }

    // ========================================
    // Notification System
    // ========================================
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        const colors = {
            success: '#10b981',
            info: '#6366f1',
            error: '#ef4444'
        };

        notification.style.cssText = `
            position: fixed;
            top: 100px;
            left: 50%;
            transform: translateX(-50%) translateY(-30px);
            background: ${colors[type]};
            color: white;
            padding: 16px 32px;
            border-radius: 12px;
            box-shadow: 0 20px 40px rgba(0,0,0,0.3);
            display: flex;
            align-items: center;
            gap: 12px;
            font-weight: 700;
            font-size: 1rem;
            z-index: 10000;
            opacity: 0;
            transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
            max-width: 90%;
            text-align: center;
            font-family: var(--font);
        `;
        notification.textContent = message;

        document.body.appendChild(notification);

        requestAnimationFrame(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateX(-50%) translateY(0)';
        });

        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(-50%) translateY(-30px)';
            setTimeout(() => notification.remove(), 400);
        }, 4000);
    }

    // ========================================
    // Card Glare Effect
    // ========================================
    document.querySelectorAll('.about-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const glare = card.querySelector('.card-glare');
            if (glare) {
                glare.style.transform = `translate(${x - rect.width}px, ${y - rect.height}px)`;
            }
        });
    });

    // ========================================
    // Keyboard Shortcuts
    // ========================================
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (navLinks) navLinks.classList.remove('active');
            if (mobileToggle) mobileToggle.querySelector('.hamburger').classList.remove('active');
        }

        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            if (themeToggle) themeToggle.click();
        }
    });

    // ========================================
    // Console Easter Egg
    // ========================================
    console.log('%c🇯🇴 عمر العدوان', 'font-size: 28px; font-weight: 900; color: #6366f1; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);');
    console.log('%cطالب هندسة البرمجيات - جامعة العلوم والتكنولوجيا الأردنية', 'font-size: 14px; color: #94a3b8;');
    console.log('%c"البرمجة ليست مجرد مهنة، بل هي فن وشغف"', 'font-size: 12px; color: #06b6d4; font-style: italic;');
    console.log('%c🚀 شكراً لزيارتك! تواصل معي للتعاون.', 'font-size: 12px; color: #10b981;');

    // ========================================
    // Page Load Animation
    // ========================================
    window.addEventListener('load', () => {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.6s ease';

        requestAnimationFrame(() => {
            setTimeout(() => {
                document.body.style.opacity = '1';
            }, 100);
        });
    });

})();
