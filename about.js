document.addEventListener('DOMContentLoaded', () => {
    // --- Animated Number Counters ---
    const counters = document.querySelectorAll('.number');
    const speed = 200; // The lower, the faster

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // Check if the counter is in view
            if (entry.isIntersecting) {
                const counter = entry.target;
                
                const updateCount = () => {
                    const target = +counter.getAttribute('data-count');
                    const count = +counter.innerText;
                    
                    // Calculate increment
                    const inc = Math.ceil(target / speed);

                    if (count < target) {
                        counter.innerText = count + inc;
                        setTimeout(updateCount, 15);
                    } else {
                        counter.innerText = target;
                    }
                };

                updateCount();
                // Stop observing once the animation is done
                observer.unobserve(counter);
            }
        });
    }, {
        threshold: 0.5 // Trigger when 50% of the element is visible
    });

    // Observe each counter
    counters.forEach(counter => {
        observer.observe(counter);
    });
});