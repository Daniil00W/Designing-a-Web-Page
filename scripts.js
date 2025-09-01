document.querySelectorAll('.details-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.card');      // get parent card
    const details = btn.nextElementSibling; // the <p.details>
    const isHidden = details.classList.contains('hidden');

    details.classList.toggle('hidden');

    card.classList.toggle('active', isHidden);

    btn.textContent = isHidden ? 'Hide Details' : 'Show Details';
  });
});