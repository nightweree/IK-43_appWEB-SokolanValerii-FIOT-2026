// ЛР №6, пункт 3: делегування подій. Один обробник на контейнері .cards:
// клік по картці відкриває модальне вікно з описом товару, клік по «В кошик» додає товар у кошик.
// Автор: Соколан Валерій, ІК-43

import { addToCart } from './cart.js';

const cards = document.querySelector('.cards');
const modal = document.getElementById('product-modal');
const closeButton = document.getElementById('close-product');
const image = document.getElementById('product-img');
const title = document.getElementById('product-title');
const description = document.getElementById('product-desc');
const price = document.getElementById('product-price');
const addButton = document.getElementById('product-add');

let currentProduct = null;

const readProduct = (card) => ({
  id: card.dataset.id,
  name: card.dataset.name,
  price: card.dataset.price,
  desc: card.dataset.desc,
  img: card.querySelector('img').getAttribute('src'),
});

function openModal(product) {
  currentProduct = product;
  image.src = product.img;
  image.alt = product.name;
  title.textContent = product.name;
  description.textContent = product.desc;
  price.textContent = `від ${product.price} грн`;
  modal.hidden = false;
  closeButton.focus();
}

const closeModal = () => {
  modal.hidden = true;
  currentProduct = null;
};

// Делегування: обробник на контейнері, а не на кожній картці
cards.addEventListener('click', (event) => {
  const card = event.target.closest('.card');
  if (!card || !cards.contains(card)) return; // клік між картками нічого не робить

  const product = readProduct(card);
  if (event.target.closest('.add-to-cart')) addToCart(product);
  else openModal(product);
});

addButton.addEventListener('click', () => {
  if (currentProduct) addToCart(currentProduct);
  closeModal();
});

closeButton.addEventListener('click', closeModal);
modal.addEventListener('click', (event) => {
  if (event.target === modal) closeModal(); // клік по підкладці
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !modal.hidden) closeModal();
});
