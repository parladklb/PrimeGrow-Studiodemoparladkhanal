document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  }

  const yearTarget = document.querySelector('[data-year]');
  if (yearTarget) yearTarget.textContent = new Date().getFullYear();

  const nameOutput = document.querySelector('[data-username]');
  const savedName = localStorage.getItem('primegrowUser');
  if (nameOutput && savedName) nameOutput.textContent = savedName;

  const loginForm = document.querySelector('#loginForm');
  const notice = document.querySelector('.notice');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.querySelector('#name').value.trim();
      const email = document.querySelector('#email').value.trim();
      if (!name || !email) return;
      localStorage.setItem('primegrowUser', name);
      if (notice) {
        notice.style.display = 'block';
        notice.textContent = `Welcome, ${name}. Your demo login is active on this browser.`;
      }
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 900);
    });
  }

  const searchInput = document.querySelector('#productSearch');
  const categoryFilter = document.querySelector('#categoryFilter');
  const cards = Array.from(document.querySelectorAll('[data-product-card]'));

  function filterProducts() {
    const searchValue = searchInput ? searchInput.value.trim().toLowerCase() : '';
    const categoryValue = categoryFilter ? categoryFilter.value : 'all';

    cards.forEach((card) => {
      const text = card.textContent.toLowerCase();
      const category = card.dataset.category;
      const matchesSearch = text.includes(searchValue);
      const matchesCategory = categoryValue === 'all' || categoryValue === category;
      card.style.display = matchesSearch && matchesCategory ? '' : 'none';
    });
  }

  if (searchInput) searchInput.addEventListener('input', filterProducts);
  if (categoryFilter) categoryFilter.addEventListener('change', filterProducts);

  const galleryGrid = document.querySelector('#galleryGrid');
  if (galleryGrid) {
    const totalItems = 120;
    const categories = ['Laptop Collection', 'Gaming PC', 'Accessories', 'Studio Setup'];
    for (let i = 1; i <= totalItems; i++) {
      const card = document.createElement('article');
      card.className = 'gallery-item';
      const cat = categories[i % categories.length];
      const imgIndex = (i % 8) + 1;
      card.innerHTML = `
        <img src="assets/images/gallery-${imgIndex}.svg" alt="${cat} ${i}">
        <div class="gallery-caption">Album ${String(i).padStart(3, '0')} · ${cat}</div>
      `;
      galleryGrid.appendChild(card);
    }
  }
});
