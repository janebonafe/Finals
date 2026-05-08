import { products } from './data.js';

let cart = [];
const $ = id => document.getElementById(id);


const getTotal = () => cart.reduce((sum, item) => sum + item.price * item.qty, 0);
const getCount = () => cart.reduce((sum, item) => sum + item.qty, 0);
const findProduct = id => products.find(p => p.id === id);
const findCartItem = id => cart.find(i => i.id === id);

function render() {
  
  $('products').innerHTML = products.map(p => {
    const inCart = !!findCartItem(p.id);
    return `
      <div class="item">
        <div class="emoji">${p.emoji}</div>
        <div class="name">${p.name}</div>
        <div class="price">₱${p.price}</div>
        <button data-id="${p.id}" class="add-btn" ${inCart ? 'disabled' : ''}>
          ${inCart ? 'In Cart' : 'Add to Cart'}
        </button>
      </div>
    `;
  }).join('');


  if (!cart.length) {
    $('cart').innerHTML = '<div class="empty">Cart is empty 🛒</div>';
    $('total').textContent = '₱0';
    $('count').textContent = '0';
    return;
  }

  $('cart').innerHTML = cart.map(item => `
    <div class="cart-row">
      <span>${item.emoji} ${item.name}</span>
      <div class="cart-actions">
        <button data-id="${item.id}" data-action="dec">−</button>
        <span class="qty">${item.qty}</span>
        <button data-id="${item.id}" data-action="inc">+</button>
        <b>₱${item.price * item.qty}</b>
        <button class="remove" data-id="${item.id}" data-action="del">×</button>
      </div>
    </div>
  `).join('');

  $('total').textContent = `₱${getTotal()}`;
  $('count').textContent = getCount();
}


function add(id) {
  const product = findProduct(id);
  if (!product || findCartItem(id)) return;
  cart.push({ ...product, qty: 1 });
  render();
}

function updateQty(id, change) {
  const item = findCartItem(id);
  if (!item) return;
  item.qty += change;
  if (item.qty < 1) {
    del(id);
    return;
  }
  render();
}

function del(id) {
  cart = cart.filter(i => i.id !== id)
}