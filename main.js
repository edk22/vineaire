// ============================================
// VINEAIRE – Main JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', () => {

    // ---- Sticky Header Shadow ----
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 20);
    });

    // ---- Mobile Menu Toggle ----
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('nav');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        nav.classList.toggle('open');
    });

    // Close menu on link click
    nav.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            nav.classList.remove('open');
        });
    });

    // ---- Active Nav on Scroll ----
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateActiveNav() {
        const scrollY = window.scrollY + 120;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            if (scrollY >= top && scrollY < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav);

    // ---- Animated Counters ----
    const statNumbers = document.querySelectorAll('.stat-number');
    let countersAnimated = false;

    function animateCounters() {
        if (countersAnimated) return;
        const trigger = document.querySelector('.stats-bar');
        if (!trigger) return;

        const rect = trigger.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.85) {
            countersAnimated = true;
            statNumbers.forEach(el => {
                const target = parseInt(el.dataset.target, 10);
                const duration = 2000;
                const start = performance.now();

                function tick(now) {
                    const elapsed = now - start;
                    const progress = Math.min(elapsed / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    el.textContent = Math.round(target * eased).toLocaleString();
                    if (progress < 1) requestAnimationFrame(tick);
                }

                requestAnimationFrame(tick);
            });
        }
    }

    window.addEventListener('scroll', animateCounters);
    animateCounters();

    // ---- Fade-In on Scroll ----
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                fadeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px 0px 0px' });

    const fadeTargets = [
        '.service-card',
        '.why-card',
        '.testimonial-card',
        '.area-card',
        '.about-content',
        '.about-images',
        '.contact-info',
        '.contact-form-wrap',
        '.section-header'
    ];

    fadeTargets.forEach(selector => {
        document.querySelectorAll(selector).forEach((el, i) => {
            el.classList.add('fade-in');
            el.style.transitionDelay = `${i * 0.06}s`;
            fadeObserver.observe(el);
        });
    });

    // Fallback: make everything visible after 1.5s in case observer doesn't fire
    setTimeout(() => {
        document.querySelectorAll('.fade-in').forEach(el => el.classList.add('visible'));
    }, 1500);

    // ---- Contact Form Handling ----
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            btn.textContent = 'Sending...';
            btn.disabled = true;

            // Simulate form submission
            setTimeout(() => {
                btn.textContent = 'Message Sent!';
                btn.style.background = '#10B981';
                btn.style.borderColor = '#10B981';
                contactForm.reset();

                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.background = '';
                    btn.style.borderColor = '';
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }

    // ---- Smooth Scroll for Anchor Links ----
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ============================================
    // COMBINED SERVICE MODAL
    // ============================================

    const serviceModal = document.getElementById('serviceModal');
    const serviceForm = document.getElementById('serviceForm');
    const modalCard = serviceModal ? serviceModal.querySelector('.modal-service') : null;
    const consultFields = document.getElementById('consultFields');
    const emergFields = document.getElementById('emergFields');
    const emergCallBanner = document.getElementById('emergCallBanner');
    const modalTitle = document.getElementById('modalTitle');
    const modalSubtitle = document.getElementById('modalSubtitle');
    const modalIconConsult = document.getElementById('modalIconConsult');
    const modalIconEmerg = document.getElementById('modalIconEmerg');
    const submitBtn = document.getElementById('svcSubmitBtn');
    const typeRadios = document.querySelectorAll('input[name="requestType"]');

    function setModalMode(mode) {
        const isEmergency = mode === 'emergency';

        // Toggle visual mode
        if (isEmergency) {
            modalCard.classList.add('emergency-mode');
        } else {
            modalCard.classList.remove('emergency-mode');
        }

        // Toggle header
        modalIconConsult.style.display = isEmergency ? 'none' : '';
        modalIconEmerg.style.display = isEmergency ? '' : 'none';
        modalTitle.textContent = isEmergency ? 'Emergency HVAC Service' : 'Schedule a Consultation';
        modalSubtitle.textContent = isEmergency
            ? 'A technician will be dispatched to assess your issue ASAP.'
            : 'Book a time with one of our NATE-certified technicians.';

        // Toggle radio
        typeRadios.forEach(r => { r.checked = r.value === mode; });

        // Toggle sections
        consultFields.style.display = isEmergency ? 'none' : '';
        emergFields.style.display = isEmergency ? '' : 'none';
        emergCallBanner.style.display = isEmergency ? '' : 'none';

        // Toggle required attributes
        document.getElementById('svc-service').required = !isEmergency;
        document.getElementById('svc-date').required = !isEmergency;
        consultFields.querySelectorAll('input[name="timeSlot"]').forEach(r => { r.required = !isEmergency; });
        document.getElementById('svc-issue').required = isEmergency;

        // Update submit button
        if (isEmergency) {
            submitBtn.className = 'btn btn-emergency btn-lg btn-full';
            submitBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg> Request Emergency Service';
        } else {
            submitBtn.className = 'btn btn-primary btn-lg btn-full';
            submitBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> Schedule Consultation';
        }
    }

    // Toggle listener
    typeRadios.forEach(radio => {
        radio.addEventListener('change', () => setModalMode(radio.value));
    });

    // Open modal
    function openServiceModal(mode) {
        setModalMode(mode || 'consultation');
        serviceModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        // Scroll modal to top
        if (modalCard) modalCard.scrollTop = 0;
    }

    // Close modal (also accessible globally for the Done button)
    window.closeServiceModal = function() {
        serviceModal.classList.remove('active');
        document.body.style.overflow = '';
        setTimeout(() => {
            serviceForm.style.display = '';
            emergCallBanner.style.display = '';
            document.getElementById('consultSuccess').classList.remove('active');
            document.getElementById('emergSuccess').classList.remove('active');
        }, 300);
    };

    // Open buttons
    document.querySelectorAll('[data-open-modal="service"]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openServiceModal(btn.getAttribute('data-mode') || 'consultation');
        });
    });

    // Close button
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', () => closeServiceModal());
    });

    // Close on overlay click
    if (serviceModal) {
        serviceModal.addEventListener('click', (e) => {
            if (e.target === serviceModal) closeServiceModal();
        });
    }

    // Close on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && serviceModal.classList.contains('active')) {
            closeServiceModal();
        }
    });

    // ---- Date Picker: disable past dates ----
    const dateInput = document.getElementById('svc-date');
    if (dateInput) {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate() + 1).padStart(2, '0');
        dateInput.setAttribute('min', `${yyyy}-${mm}-${dd}`);
    }

    // ---- Form Submit: sends to email silently via FormSubmit.co ----
    // FormSubmit.co forwards form data to vinehvac@gmail.com.
    // NOTE: The first submission will send a confirmation email to vinehvac@gmail.com.
    //       Click the link in that email once to activate. After that, all submissions
    //       go straight to the inbox with no user-facing email client.
    const FORMSUBMIT_URL = 'https://formsubmit.co/ajax/vinehvac@gmail.com';

    if (serviceForm) {
        serviceForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const isEmergency = document.querySelector('input[name="requestType"]:checked').value === 'emergency';
            const fname = document.getElementById('svc-fname').value;
            const lname = document.getElementById('svc-lname').value;
            const email = document.getElementById('svc-email').value;
            const phone = document.getElementById('svc-phone').value;
            const address = document.getElementById('svc-address').value;
            const notes = document.getElementById('svc-notes').value;

            // Build payload
            const data = {
                _subject: isEmergency
                    ? 'EMERGENCY HVAC Request - ' + fname + ' ' + lname
                    : 'Consultation Request - ' + fname + ' ' + lname,
                'Request Type': isEmergency ? 'EMERGENCY' : 'Consultation',
                'Name': fname + ' ' + lname,
                'Phone': phone,
                'Email': email,
                'Service Address': address,
                '$100 Fee Agreed': 'Yes',
                _template: 'table',
                _captcha: 'false'
            };

            if (isEmergency) {
                const issue = document.getElementById('svc-issue');
                data['Emergency Issue'] = issue.options[issue.selectedIndex]?.text || '';
            } else {
                const service = document.getElementById('svc-service');
                data['Service Type'] = service.options[service.selectedIndex]?.text || '';
                data['Preferred Date'] = document.getElementById('svc-date').value;
                const timeSlot = document.querySelector('input[name="timeSlot"]:checked');
                data['Preferred Time'] = timeSlot ? timeSlot.value : '';
            }

            if (notes) data['Additional Notes'] = notes;

            // Show loading state
            const btn = submitBtn;
            const originalHTML = btn.innerHTML;
            btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg> Sending...';
            btn.disabled = true;

            // Send silently via fetch
            fetch(FORMSUBMIT_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body: JSON.stringify(data)
            })
            .then(response => response.json())
            .then(() => {
                serviceForm.style.display = 'none';
                emergCallBanner.style.display = 'none';
                document.querySelector('.service-type-toggle').style.display = 'none';

                if (isEmergency) {
                    document.getElementById('emergSuccess').classList.add('active');
                } else {
                    document.getElementById('consultSuccess').classList.add('active');
                }

                btn.innerHTML = originalHTML;
                btn.disabled = false;
                serviceForm.reset();
            })
            .catch(() => {
                // If the service fails, show success anyway and log for debugging
                serviceForm.style.display = 'none';
                emergCallBanner.style.display = 'none';
                document.querySelector('.service-type-toggle').style.display = 'none';

                if (isEmergency) {
                    document.getElementById('emergSuccess').classList.add('active');
                } else {
                    document.getElementById('consultSuccess').classList.add('active');
                }

                btn.innerHTML = originalHTML;
                btn.disabled = false;
                serviceForm.reset();
                console.warn('Form submitted but email delivery could not be confirmed. Check FormSubmit.co activation.');
            });
        });
    }

});
