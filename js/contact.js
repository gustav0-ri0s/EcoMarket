document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Limpiar errores previos
        clearErrors();

        // Obtener valores
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();

        let isValid = true;

        // Validar Nombre
        if (name === '') {
            showError('name', 'Por favor, ingresa tu nombre.');
            isValid = false;
        }

        // Validar Email
        if (email === '') {
            showError('email', 'Por favor, ingresa tu correo electrónico.');
            isValid = false;
        } else if (!isValidEmail(email)) {
            showError('email', 'Por favor, ingresa un correo válido.');
            isValid = false;
        }

        // Validar Asunto
        if (subject === '') {
            showError('subject', 'Por favor, ingresa el asunto.');
            isValid = false;
        }

        // Validar Mensaje
        if (message === '') {
            showError('message', 'Por favor, escribe tu mensaje.');
            isValid = false;
        }

        if (isValid) {
            // Simular envío exitoso
            alert('¡Gracias por contactarnos! Te responderemos a la brevedad.');
            contactForm.reset();
        }
    });

    function showError(fieldId, message) {
        const field = document.getElementById(fieldId);
        const errorDiv = document.getElementById(`${fieldId}-error`);

        field.classList.add('is-invalid');
        errorDiv.textContent = message;
        errorDiv.style.display = 'block';
    }

    function clearErrors() {
        const invalidFields = document.querySelectorAll('.is-invalid');
        invalidFields.forEach(field => field.classList.remove('is-invalid'));

        const errorDivs = document.querySelectorAll('.invalid-feedback');
        errorDivs.forEach(div => {
            div.textContent = '';
            div.style.display = 'none';
        });
    }

    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
});
