/**
 * Portfolio Interaction Logic
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- Navbar Shrink ---
    // Make navigation background solid and smaller on scroll
    const navbarShrink = function () {
        const navbarCollapsible = document.body.querySelector('#mainNav');
        if (!navbarCollapsible) {
            return;
        }
        if (window.scrollY === 0) {
            navbarCollapsible.classList.remove('navbar-shrink')
            navbarCollapsible.style.padding = "1rem 0";
            navbarCollapsible.style.background = "rgba(15, 17, 21, 0.2) !important"; // more transparent at top
        } else {
            navbarCollapsible.classList.add('navbar-shrink')
            navbarCollapsible.style.padding = "0.5rem 0";
            navbarCollapsible.style.background = "rgba(15, 17, 21, 0.85) !important"; // darker on scroll
            navbarCollapsible.style.boxShadow = "var(--glass-shadow)";
        }

    };

    // Shrink the navbar 
    navbarShrink();

    // Shrink the navbar when page is scrolled
    document.addEventListener('scroll', navbarShrink);


    // --- Scroll Animations (Intersection Observer) ---
    // Reveal elements as they scroll into view
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

    const revealOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px', // trigger slightly before it hits bottom
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Stop observing once revealed
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // --- Close mobile menu on click ---
    const navbarToggler = document.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link')
    );
    responsiveNavItems.map(function (responsiveNavItem) {
        responsiveNavItem.addEventListener('click', () => {
            if (window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

    // --- Form Submission Prevention (for demo purposes) ---
    const contactForm = document.getElementById('contactForm');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = document.getElementById('submitButton');
            const originalText = btn.innerText;
            btn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Sending...';
            btn.disabled = true;

            // Simulate network request
            setTimeout(() => {
                btn.innerText = 'Message Sent!';
                btn.classList.remove('custom-btn-primary');
                btn.classList.add('btn-success');
                contactForm.reset();

                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.classList.add('custom-btn-primary');
                    btn.classList.remove('btn-success');
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }
});
