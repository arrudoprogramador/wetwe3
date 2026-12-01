(function () {
  'use strict';

  const form = document.getElementById('ccbb-newsletter-form');
  const emailInput = document.getElementById('ccbb-newsletter-email');
  const feedback = document.getElementById('ccbb-newsletter-feedback');

  if (!form || !emailInput || !feedback) return;

  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const email = emailInput.value.trim();
    const valido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!valido) {
      feedback.textContent = 'Informe um e-mail válido para realizar a inscrição.';
      feedback.classList.add('is-error');
      emailInput.focus();
      return;
    }

    feedback.textContent = `Inscrição confirmada para ${email}.`;
    feedback.classList.remove('is-error');
    form.reset();
  });
})();
