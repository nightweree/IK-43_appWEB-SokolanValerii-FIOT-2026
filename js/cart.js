// ЛР №7, завдання 1: кошик із пагінацією. Дані зберігаються у localStorage (Web Storage API).
// Автор: Соколан Валерій, ІК-43

const STORAGE_KEY = 'aroma-cart';
const PAGE_SIZE = 2; // кількість позицій кошика на одній сторінці

const cartList = document.getElementById('cart-list');
const cartEmpty = document.getElementById('cart-empty');
const cartTotal = document.getElementById('cart-total');
const pagination = document.getElementById('cart-pagination');
const pageInfo = document.getElementById('cart-page-info');
const cartClear = document.getElementById('cart-clear');

let cart = loadCart(); // [{ id, name, price, qty }]
let currentPage = 1;

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

// Публічна функція: додає напій у кошик (викликається з product-modal.js та зі списку карток)
export function addToCart({ id, name, price }) {
  const line = cart.find((item) => item.id === id);
  if (line) line.qty += 1;
  else cart.push({ id, name, price: Number(price), qty: 1 });
  currentPage = Math.ceil(cart.length / PAGE_SIZE); // показуємо сторінку з новою позицією
  saveCart();
  renderCart();
}

function renderCart() {
  const pages = Math.max(1, Math.ceil(cart.length / PAGE_SIZE));
  currentPage = Math.min(Math.max(currentPage, 1), pages);

  const start = (currentPage - 1) * PAGE_SIZE;
  const visible = cart.slice(start, start + PAGE_SIZE);

  cartList.innerHTML = visible
    .map(
      ({ id, name, price, qty }) => `
      <li class="cart-item" data-id="${id}">
        <span class="cart-name">${name}</span>
        <span class="cart-qty">
          <button type="button" data-action="dec" aria-label="Менше">&minus;</button>
          ${qty}
          <button type="button" data-action="inc" aria-label="Більше">+</button>
        </span>
        <span class="cart-sum">${price * qty} грн</span>
        <button type="button" class="cart-remove" data-action="remove" aria-label="Видалити">&times;</button>
      </li>`,
    )
    .join('');

  cartEmpty.hidden = cart.length > 0;
  pagination.hidden = pages < 2;
  pageInfo.textContent = `Сторінка ${currentPage} з ${pages}`;
  pagination.querySelector('[data-page="prev"]').disabled = currentPage === 1;
  pagination.querySelector('[data-page="next"]').disabled = currentPage === pages;
  cartTotal.textContent = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

// Делегування: одна подія на весь список кошика
cartList.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const id = button.closest('.cart-item').dataset.id;
  const line = cart.find((item) => item.id === id);
  const { action } = button.dataset;

  if (action === 'inc') line.qty += 1;
  if (action === 'dec') line.qty -= 1;
  if (action === 'remove' || line.qty < 1) cart = cart.filter((item) => item.id !== id);

  saveCart();
  renderCart();
});

pagination.addEventListener('click', (event) => {
  const { page } = event.target.dataset;
  if (!page) return;
  currentPage += page === 'next' ? 1 : -1;
  renderCart();
});

cartClear.addEventListener('click', () => {
  cart = [];
  saveCart();
  renderCart();
});

renderCart();
