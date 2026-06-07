/* ============================================
   DR. RAKESH S. PANDEY - INTERACTIVE SCRIPTS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initMobileNav();
    initSmoothScroll();
    initScrollAnimations();
    initAppointmentForm();
    initModal();
    setMinDate();
    initActiveNav();
});

/* ---- NAVBAR SCROLL EFFECT ---- */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    }, { passive: true });
}

/* ---- MOBILE NAVIGATION ---- */
function initMobileNav() {
    const toggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    if (!toggle || !navLinks) return;

    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        navLinks.classList.toggle('open');
        document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });

    // Close menu on link click
    navLinks.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            navLinks.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
        if (!navLinks.contains(e.target) && !toggle.contains(e.target)) {
            toggle.classList.remove('active');
            navLinks.classList.remove('open');
            document.body.style.overflow = '';
        }
    });
}

/* ---- SMOOTH SCROLL ---- */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const navHeight = document.getElementById('navbar').offsetHeight;
                const targetPos = target.getBoundingClientRect().top + window.pageYOffset - navHeight;

                window.scrollTo({
                    top: targetPos,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* ---- SCROLL ANIMATIONS (Intersection Observer) ---- */
function initScrollAnimations() {
    const elements = document.querySelectorAll('.animate-on-scroll');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Stagger animation for sibling elements
                    const parent = entry.target.parentElement;
                    const siblings = parent.querySelectorAll('.animate-on-scroll');
                    let delay = 0;

                    siblings.forEach((sibling, i) => {
                        if (sibling === entry.target) {
                            delay = i * 100;
                        }
                    });

                    setTimeout(() => {
                        entry.target.classList.add('animated');
                    }, Math.min(delay, 400));

                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -40px 0px'
        });

        elements.forEach(el => observer.observe(el));
    } else {
        // Fallback: show all
        elements.forEach(el => el.classList.add('animated'));
    }
}

/* ---- APPOINTMENT FORM ---- */
function initAppointmentForm() {
    const form = document.getElementById('appointmentForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('patientName').value.trim();
        const phone = document.getElementById('patientPhone').value.trim();
        const date = document.getElementById('appointmentDate').value;
        const time = document.getElementById('appointmentTime').value;
        const message = document.getElementById('patientMessage').value.trim();

        // Basic validation
        if (!name) {
            alert('Please enter your full name.');
            return;
        }
        if (!phone) {
            alert('Please enter your phone number.');
            return;
        }
        if (!date) {
            alert('Please select a preferred date.');
            return;
        }
        if (!time) {
            alert('Please select a preferred time.');
            return;
        }

        // Phone validation
        const phoneRegex = /^[\d\s\-\+()]{10,15}$/;
        if (!phoneRegex.test(phone)) {
            alert('Please enter a valid phone number.');
            return;
        }

        // Build WhatsApp message
        const timeLabel = time === 'morning' ? 'Morning (10 AM – 1:30 PM)' : 'Evening (6:30 PM – 10:30 PM)';
        const whatsappText = encodeURIComponent(
            `Hello Dr. Pandey,\n\n` +
            `I would like to book an appointment.\n\n` +
            `*Name:* ${name}\n` +
            `*Phone:* ${phone}\n` +
            `*Date:* ${date}\n` +
            `*Time:* ${timeLabel}\n` +
            (message ? `*Concern:* ${message}\n` : '') +
            `\nPlease confirm my appointment. Thank you.`
        );

        // Open WhatsApp with the message
        window.open(`https://wa.me/919892278871?text=${whatsappText}`, '_blank');

        // Show success modal
        showModal();

        // Reset form
        form.reset();
    });
}

/* ---- MODAL ---- */
function initModal() {
    const modal = document.getElementById('successModal');
    const closeBtn = document.getElementById('closeModal');

    if (!closeBtn || !modal) return;

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            modal.classList.remove('active');
        }
    });
}

function showModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.classList.add('active');
    }
}

/* ---- SET MIN DATE ---- */
function setMinDate() {
    const dateInput = document.getElementById('appointmentDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
}

/* ---- ACTIVE NAV LINK ON SCROLL ---- */
function initActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link:not(.btn-nav)');

    if (!sections.length || !navLinks.length) return;

    const observerOptions = {
        rootMargin: '-30% 0px -70% 0px',
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
}

/* ---- COUNTER ANIMATION (BONUS) ---- */
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}
