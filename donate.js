document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Interactive Donation Amount Selector ---
    const donationInput = document.getElementById('donation-amount');
    const impactButtons = document.querySelectorAll('.impact-btn');

    if (donationInput && impactButtons.length > 0) {
        impactButtons.forEach(button => {
            button.addEventListener('click', () => {
                const amount = button.getAttribute('data-amount');
                donationInput.value = amount;
                impactButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
            });
        });

        // Clear active state if user types a custom amount
        donationInput.addEventListener('input', () => {
            impactButtons.forEach(btn => btn.classList.remove('active'));
        });
    }

    // --- 2. Copy UPI ID Button ---
    const copyButton = document.getElementById('copy-upi-btn');
    const upiIdText = document.getElementById('upi-id');

    if (copyButton && upiIdText) {
        copyButton.addEventListener('click', () => {
            const textToCopy = upiIdText.innerText;
            navigator.clipboard.writeText(textToCopy).then(() => {
                copyButton.innerText = 'Copied!';
                copyButton.style.background = '#28a745';
                setTimeout(() => {
                    copyButton.innerText = 'Copy';
                    copyButton.style.background = 'var(--primary-yellow)';
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy text: ', err);
                alert('Failed to copy. Please copy manually.');
            });
        });
    }

    // --- 3. QR Code Modal Logic ---
    // This is the new, corrected logic for the pop-up modal
    const proceedBtnContainer = document.getElementById('proceed-btn');
    const proceedBtn = proceedBtnContainer ? proceedBtnContainer.querySelector('button') : null; // Get button inside the div
    
    const qrModal = document.getElementById('qr-modal-backdrop');
    const qrCloseBtn = document.querySelector('.qr-modal-close');
    const amountInput = document.getElementById('donation-amount'); // Already defined, but good to have here
    const qrAmountSpan = document.getElementById('qr-amt');
    const qrImage = document.getElementById('dynamic-qr-image');
    
    if (proceedBtn && qrModal && qrCloseBtn && amountInput && qrAmountSpan) {

        proceedBtn.addEventListener('click', (e) => {
            e.preventDefault(); // Stop button from doing anything else
            
            // Get the amount
            const amount = amountInput.value;
            
            // Validate amount
            if (!amount || amount <= 0) {
                alert("Please enter a valid donation amount.");
                return;
            }

            // 1. Update the amount in the modal
            qrAmountSpan.innerText = amount;
            
            // 2. --- DYNAMIC QR CODE ---
            // This generates the QR code from the API
            const upiID = '8910294066@upi'; // Your UPI ID from the old code
            const name = 'Smile Foundation';
            const upiLink = `upi://pay?pa=${upiID}&pn=${encodeURIComponent(name)}&am=${amount}&cu=INR`;
            const qrURL = `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(upiLink)}&size=300x300`;
            
            qrImage.src = qrURL; // Set the image source
            
            // 3. Show the modal
            qrModal.classList.add('active');
            
            // 4. Start the 5-minute (300 seconds) timer
            startQrTimer(60); 
        });

        // Function to close the modal
        const closeModal = () => {
            qrModal.classList.remove('active');
            clearInterval(timerInterval); // Stop the timer when modal is closed
        };

        // Close modal on 'x' click
        qrCloseBtn.addEventListener('click', closeModal);
        
        // Close modal on backdrop click
        qrModal.addEventListener('click', (e) => {
            if (e.target === qrModal) {
                closeModal();
            }
        });
    }

    // --- 4. QR Timer Function ---
    let timerInterval; // To store the interval
    function startQrTimer(seconds) {
        // Clear any existing timer
        if (timerInterval) {
            clearInterval(timerInterval);
        }

        const timerSpan = document.getElementById('qr-timer');
        const statusMsg = document.getElementById('status-msg');
        let timeLeft = seconds;

        // Reset timer and status message
        timerSpan.innerText = `${Math.floor(timeLeft / 60)}:${('0' + (timeLeft % 60)).slice(-2)}`;
        statusMsg.innerText = "Waiting for payment...";
        statusMsg.style.color = "#555";
        qrImage.style.filter = "none"; // Un-blur the QR

        timerInterval = setInterval(() => {
            timeLeft--;
            // Format as MM:SS
            timerSpan.innerText = `${Math.floor(timeLeft / 60)}:${('0' + (timeLeft % 60)).slice(-2)}`;

            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                statusMsg.innerText = "QR Code Expired. Please try again.";
                statusMsg.style.color = "#e74c3c"; // Red color
                qrImage.style.filter = "blur(5px)"; // Blur the expired QR
            }
        }, 1000);
    }
});