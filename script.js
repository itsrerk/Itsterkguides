document.addEventListener('DOMContentLoaded', () => {
  const scene = document.querySelector('.scene');
  scene?.addEventListener('mousemove', (event) => {
    const rect = scene.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - .5) * 10;
    const y = ((event.clientY - rect.top) / rect.height - .5) * -10;
    scene.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
  });
  scene?.addEventListener('mouseleave', () => { scene.style.transform = ''; });

  const trigger = document.querySelector('.hologram-link');
  const modal = document.querySelector('#code-modal');
  const input = document.querySelector('#order-code');
  const error = document.querySelector('.code-error');
  const toggle = (open) => {
    modal.classList.toggle('is-open', open);
    modal.setAttribute('aria-hidden', String(!open));
    trigger.setAttribute('aria-expanded', String(open));
    if (open) setTimeout(() => input.focus(), 180);
  };
  trigger?.addEventListener('click', () => toggle(true));
  document.querySelector('.modal-close')?.addEventListener('click', () => toggle(false));
  modal?.addEventListener('click', (event) => { if (event.target === modal) toggle(false); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') toggle(false); });
  document.querySelector('#code-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const code = input.value.trim().toUpperCase();
    const destination = ORDER_CODES[code];
    if (!destination) {
      error.textContent = 'Такого кода нет в базе заказов';
      error.classList.add('show');
      input.focus();
      return;
    }
    window.location.href = destination;
  });
});
