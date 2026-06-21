document.addEventListener('DOMContentLoaded', () => {

    // --- 1. TEAM FILTERING LOGIC ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const memberCards = document.querySelectorAll('.member-card-interactive');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Active button class
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filter = button.getAttribute('data-filter');

            memberCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                // Hide or show card based on filter
                if (filter === 'all' || filter === category) {
                    card.style.display = 'block';
                    card.classList.add('fade-in'); // Add fade-in effect
                } else {
                    card.style.display = 'none';
                    card.classList.remove('fade-in');
                }
            });
        });
    });

    // --- 2. MEMBER MODAL (POP-UP) LOGIC ---
    const modal = document.getElementById('member-modal');
    const modalClose = document.querySelector('.modal-close');
    
    const modalImg = document.getElementById('modal-img');
    const modalName = document.getElementById('modal-name');
    const modalRole = document.getElementById('modal-role');
    const modalBio = document.getElementById('modal-bio');

    memberCards.forEach(card => {
        card.addEventListener('click', () => {
            // 1. Get data from the clicked card
            const img = card.querySelector('img').src;
            const name = card.querySelector('h4').innerText;
            const role = card.querySelector('.member-role').innerText;
            // Get the HTML content from the hidden bio
            const bio = card.querySelector('.member-bio-hidden').innerHTML; 

            // 2. Populate the modal with that data
            modalImg.src = img;
            modalName.innerText = name;
            modalRole.innerText = role;
            modalBio.innerHTML = bio;

            // 3. Show the modal
            modal.classList.add('active');
        });
    });

    // Function to close the modal
    const closeModal = () => {
        modal.classList.remove('active');
    };

    // Close modal when 'x' is clicked
    modalClose.addEventListener('click', closeModal);
    // Close modal when clicking on the background
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
});