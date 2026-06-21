document.addEventListener('DOMContentLoaded', () => {
    // Get all the required elements
    const formSteps = document.querySelectorAll('.form-step');
    const nextButtons = document.querySelectorAll('.btn-next');
    const prevButtons = document.querySelectorAll('.btn-prev');
    const progressSteps = document.querySelectorAll('.progress-step');
    const regForm = document.getElementById('reg-form');
    
    // Checkbox for rules
    const agreeCheckbox = document.getElementById('agree-rules');
    const step2NextButton = document.getElementById('btn-step-2');
    
    let currentStep = 0;

    // --- Logic for "Next" Buttons ---
    nextButtons.forEach((button, index) => {
        button.addEventListener('click', (e) => {
            // Check for form submission on the last step
            if (e.target.type === 'submit') {
                // Here you would normally send data to a server
                // For now, we just prevent default and show the thank you message
                e.preventDefault();
                
                // You can add form validation here before proceeding
                // For simplicity, we just advance
                currentStep++;
                updateFormSteps();
                
            } else if (index < formSteps.length - 1) {
                currentStep++;
                updateFormSteps();
            }
        });
    });

    // --- Logic for "Previous" Buttons ---
    prevButtons.forEach(button => {
        button.addEventListener('click', () => {
            if (currentStep > 0) {
                currentStep--;
                updateFormSteps();
            }
        });
    });

    // --- Main Function to Update Steps ---
    function updateFormSteps() {
        // Hide all steps
        formSteps.forEach(step => {
            step.classList.remove('active');
        });
        
        // Show the current step
        formSteps[currentStep].classList.add('active');
        
        // Update progress bar
        progressSteps.forEach((step, index) => {
            if (index === currentStep) {
                step.classList.add('active');
            } else {
                step.classList.remove('active');
            }
        });
    }

    // --- Logic for Agreement Checkbox ---
    if (agreeCheckbox && step2NextButton) {
        agreeCheckbox.addEventListener('change', () => {
            if (agreeCheckbox.checked) {
                step2NextButton.disabled = false;
            } else {
                step2NextButton.disabled = true;
            }
        });
    }
    
    // Initialize the form
    updateFormSteps();
});