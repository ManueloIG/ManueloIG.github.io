document.querySelectorAll('.art-toggle').forEach(button => {
  button.addEventListener('click', () => {
    const active = button.closest('.banner').classList.toggle('alternate');
    button.setAttribute('aria-pressed', String(active));
  });
});
