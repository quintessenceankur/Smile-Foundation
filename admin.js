document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Admin Page Switching Logic ---
    const navLinks = document.querySelectorAll('.nav-link');
    const adminPages = document.querySelectorAll('.admin-page');

    if (navLinks.length > 0) {
        navLinks.forEach(link => {
            if (link.classList.contains('logout')) {
                return;
            }
            
            link.addEventListener('click', (e) => {
                e.preventDefault();
                navLinks.forEach(nav => nav.classList.remove('active'));
                link.classList.add('active');
                
                const pageId = link.getAttribute('data-page');
                adminPages.forEach(page => {
                    page.classList.remove('active');
                });
                
                const targetPage = document.getElementById(pageId);
                if (targetPage) {
                    targetPage.classList.add('active');
                }
            });
        });

        // Trigger dashboard page on load
        const dashboardLink = document.querySelector('.nav-link[data-page="page-dashboard"]');
        if (dashboardLink) {
            dashboardLink.click();
        }
    }

    // --- 2. 3D Tilt Effect for Cards ---
    const tiltCards = document.querySelectorAll('.tilt-card');
    tiltCards.forEach(card => {
        const height = card.clientHeight;
        const width = card.clientWidth;

        card.addEventListener('mousemove', (e) => {
            const xVal = e.layerX;
            const yVal = e.layerY;
            const yRotation = 20 * ((xVal - width / 2) / width);
            const xRotation = -20 * ((yVal - height / 2) / height);
            const string = `perspective(500px) scale(1.03) rotateX(${xRotation}deg) rotateY(${yRotation}deg)`;
            card.style.transform = string;
        });

        card.addEventListener('mouseout', () => {
            card.style.transform = 'perspective(500px) scale(1) rotateX(0) rotateY(0)';
        });

        card.addEventListener('mouseenter', () => {
            card.style.transform = 'perspective(500px) scale(1.03) rotateX(0) rotateY(0)';
        });
    });

    // --- 3. 3D Particle Background ---
    // Only runs if it's not a phone (to save performance)
    if (window.innerWidth > 768) {
        tsParticles.load("particles-js", {
            fpsLimit: 60,
            particles: {
                number: {
                    value: 80,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: ["#FEE200", "#FFFFFF"]
                },
                shape: {
                    type: "circle",
                },
                opacity: {
                    value: 0.6,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 1,
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                },
                move: {
                    enable: true,
                    speed: 1.5,
                    direction: "none",
                    random: true,
                    straight: false,
                    out_mode: "out",
                    bounce: false
                }
            },
            interactivity: {
                detect_on: "canvas",
                events: {
                    onhover: {
                        enable: true,
                        mode: "repulse"
                    },
                    onclick: {
                        enable: true,
                        mode: "push"
                    },
                    resize: true
                },
                modes: {
                    repulse: {
                        distance: 100,
                        duration: 0.4
                    },
                    push: {
                        particles_nb: 4
                    }
                }
            },
            retina_detect: true,
        });
    }

});