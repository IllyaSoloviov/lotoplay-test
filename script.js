document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.nav a').forEach(link => {
        link.onclick = function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        };
    });

    
    const modal = document.getElementById('ticketModal');
    const closeBtn = document.querySelector('.modal-close');
    const ticketButtons = document.querySelectorAll('.btn-yellow, .btn-red');

    ticketButtons.forEach(btn => {
        btn.onclick = (e) => {
            
            if (!btn.classList.contains('contact__btn')) {
                modal.style.display = 'flex';
            }
        };
    });

    closeBtn.onclick = () => modal.style.display = 'none';
    window.onclick = (e) => { if (e.target === modal) modal.style.display = 'none'; };

    
    const setupForm = (formId) => {
        const form = document.getElementById(formId);
        if (!form) return;

        form.onsubmit = function(e) {
            e.preventDefault();
            const formData = new FormData(this);
            const queryString = new URLSearchParams(formData).toString();

            
            console.log(`GET запит відправлено (${formId}): ${window.location.origin}/api?${queryString}`);

            alert('Дякуємо! Ваш запит успішно оброблено.');
            if (formId === 'popupForm') modal.style.display = 'none';
            this.reset();
        };
    };

    setupForm('contactForm'); 
    setupForm('popupForm');  
});
