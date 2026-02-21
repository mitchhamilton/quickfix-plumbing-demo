document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contact-form');
    
    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault();
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const message = document.getElementById('message').value.trim();
            
            if (!name || !email || !phone || !message) {
                alert('Please fill out all fields.');
                return;
            }
            
            if (!email.includes('@')) {
                alert('Please enter a valid email.');
                return;
            }
            
            alert('Message sent successfully to QuickFix Plumbing! We\'ll get back to you soon.');
            form.reset();
        });
    }
});