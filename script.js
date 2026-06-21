document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Sticky Header ---
    // Makes the header background blur when scrolling
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    });

    // --- 2. Mobile Hamburger Menu ---
    // Toggles the 'active' class on the nav links and hamburger icon
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links li a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // --- 3. Contact Form Alert ---
    // Shows the alert message on form submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) { // Check if form exists to prevent errors
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevents the form from actually submitting

            // Get values
            const name = document.getElementById('name').value;
            const number = document.getElementById('number').value;
            const location = document.getElementById('location').value;

            if (name && number && location) {
                // Display the alert as requested
                alert('Thank you for reaching out! Our team will reach you soon.');
                
                // Clear the form
                contactForm.reset();
            } else {
                alert('Please fill out all fields.');
            }
        });
    }

    // --- 4. 3D Tilt Effect for Cards ---
    // This provides the interactive 3D element you requested
    const tiltCards = document.querySelectorAll('.tilt-card');

    tiltCards.forEach(card => {
        const height = card.clientHeight;
        const width = card.clientWidth;

        card.addEventListener('mousemove', (e) => {
            // Get mouse position relative to the card
            const xVal = e.layerX;
            const yVal = e.layerY;

            // Calculate rotation values
            const yRotation = 20 * ((xVal - width / 2) / width);
            const xRotation = -20 * ((yVal - height / 2) / height);

            // Apply the 3D transform
            const string = `perspective(500px) scale(1.03) rotateX(${xRotation}deg) rotateY(${yRotation}deg)`;
            card.style.transform = string;
        });

        // Reset card when mouse leaves
        card.addEventListener('mouseout', () => {
            card.style.transform = 'perspective(500px) scale(1) rotateX(0) rotateY(0)';
        });

        // Reset card when mouse enters (to set initial perspective)
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'perspective(500px) scale(1.03) rotateX(0) rotateY(0)';
        });
    });

    // --- 5. Image Slideshow for Hero Section ---
    // This is the new code for the slideshow
    let slideIndex = 0;
    showSlides();

    function showSlides() {
        let i;
        let slides = document.getElementsByClassName("mySlides");
        // This check prevents errors if you are on a different page
        if (slides.length === 0) {
            return; 
        }

        for (i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
            // Check if img exists before setting transform
            let img = slides[i].querySelector('img');
            if (img) {
                img.style.transform = "scale(1.1)"; // Reset transform
            }
        }
        
        slideIndex++;
        if (slideIndex > slides.length) {
            slideIndex = 1;
        }

        slides[slideIndex - 1].style.display = "block";
        
        // Apply zoom effect to the current slide's image
        let currentImg = slides[slideIndex - 1].querySelector('img');
        if (currentImg) {
            setTimeout(() => {
                currentImg.style.transform = "scale(1)";
            }, 100); // Small delay to ensure display:block takes effect
        }

        setTimeout(showSlides, 5000); // Change image every 5 seconds (5000ms)
    }
    // --- 6. 3D Particle Background ---
    // --- 6. 3D Particle Background ---
    // This 'if' statement only runs the particles if the screen is wider than 768px (i.e., not a phone)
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
                    value: 7, // Your updated size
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
    } // <-- Add this closing bracket
}); // This is the closing tag for 'DOMContentLoaded'