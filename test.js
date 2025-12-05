
// Comportement simple : cliquer sur une carte ouvre un modal avec l'image agrandie + nom

document.addEventListener('DOMContentLoaded', () => {
  const cards = Array.from(document.querySelectorAll('.card'));
  const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalClose = document.getElementById('modal-close');

  function openModal(name, imgUrl) {
    modalImg.src = imgUrl;
    modalImg.alt = name;
    modalTitle.textContent = name;
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    modal.setAttribute('aria-hidden', 'true');
    modalImg.src = '';
    modalTitle.textContent = '';
  }

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const name = card.dataset.name || card.querySelector('.product-name').textContent;
      const img = card.dataset.img || card.querySelector('img').src;
      openModal(name, img);
    });
  });

  modalClose.addEventListener('click', closeModal);

  // fermer si on clique en dehors du contenu modal
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // fermer avec echap
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') {
      closeModal();
    }
  });
});
Section
// test.js
// Fonction pour afficher ou cacher le menu (mode téléphone)

function toggleMenu() {
    const menu = document.getElementById("menu");
    menu.style.display = (menu.style.display === "block") ? "none" : "block";
}