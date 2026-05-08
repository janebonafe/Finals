import { products } from './data.js';

let cart = [];
const $ = id => document.getElementById(id);

function render() {
  // Product listing
  $('products').innerHTML = products.map(p => `
    <div class="item">
      <div class="emoji">${p.emoji}</div>
      <div class="name">${p.name}</div>
      <div class="price">₱${p.price}</div>
      <button onclick="add(${p.id})" ${cart.find(i => i.id === p.id) ? 'disabled' : ''}>
        ${cart.find(i => i.id === p.id) ? 'In Cart' : 'Add to Cart'}
      </button>
    </div>
  `).join('');

  // Shopping Cart Section
  if (cart.length === 0) {
    $('cart').innerHTML = '<div class="empty">Cart is empty 🛒</div>';
    $('total').textContent = '₱0';
    $('count').textContent = '0';
    return;
  }

  $('cart').innerHTML = cart.map(i => `
    <div class="cart-row">
      <span>${i.emoji} ${i.name}</span>
      <div class="cart-actions">
        <button onclick="qty(${i.id}, -1)">−</button>
        <span class="qty">${i.qty}</span>
        <button onclick="qty(${i.id}, 1)">+</button>
        <b>₱${i.price * i.qty}</b>
        <button class="remove" onclick="del(${i.id})">×</button>
      </div>
    </div>
  `).join('');

  const total = cart.reduce((s, i) => s + (i.price * i.qty), 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);
  
  // FIXED: Added backticks and ${}
  $('total').textContent = `₱${total}`;
  $('count').textContent = count;
}

// Cart Actions - Attached to window for HTML onclick visibility
window.add = id => {
  if (!cart.find(i => i.id === id)) {
    const product = products.find(p => p.id === id);
    cart.push({ ...product, qty: 1 });
  }
  render();
};

window.qty = (id, c) => {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += c;
  if (item.qty < 1) window.del(id);
  render();
};

window.del = id => { 
  cart = cart.filter(i => i.id !== id); 
  render(); 
};

window.clearCart = () => { 
  cart = []; 
  render(); 
};

window.checkout = () => {
  const total = cart.reduce((s, i) => s + (i.price * i.qty), 0);
  // FIXED: Added backticks and quotes
  alert(`Checked out! Total: ₱${total}`);
  window.clearCart();
};

export function init() { 
  render(); 
}