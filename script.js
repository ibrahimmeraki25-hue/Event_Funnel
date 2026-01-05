// BMW 2026 Experience - JavaScript Logic

document.addEventListener('DOMContentLoaded', function() {
    // Registration form handling
    const registrationForm = document.getElementById('registrationForm');

    if (registrationForm) {
        registrationForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Prevent default form submission

            // Get form values
            const fullName = document.getElementById('fullName').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();

            // Basic validation
            if (!fullName) {
                alert('Please enter your full name.');
                document.getElementById('fullName').focus();
                return;
            }

            if (!email) {
                alert('Please enter your email address.');
                document.getElementById('email').focus();
                return;
            }

            // Basic email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                document.getElementById('email').focus();
                return;
            }

            if (!phone) {
                alert('Please enter your phone number.');
                document.getElementById('phone').focus();
                return;
            }

            // Basic phone validation (at least 10 digits)
            const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
            if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
                alert('Please enter a valid phone number.');
                document.getElementById('phone').focus();
                return;
            }

            // If all validations pass, redirect to confirmation page
            // In a real application, you would send the data to a server here
            console.log('Registration data:', { fullName, email, phone });

            // Redirect to confirmation page
            window.location.href = 'confirmation.html';
        });
    }

    // Auto redirect from confirmation to post funnel page
    const redirectNotice = document.getElementById('redirect-notice');
    if (redirectNotice) {
        // Show redirect notice after 3 seconds
        setTimeout(() => {
            redirectNotice.style.opacity = '1';
        }, 3000);

        // Redirect after 5 seconds
        setTimeout(() => {
            window.location.href = 'postFunnel.html';
        }, 5000);
    }

    // Add smooth scrolling for anchor links (if needed in future)
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                event.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
