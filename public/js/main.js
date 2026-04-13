// ===== MENU MOBILE =====
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
  });
}

// ===== DATA MINIMA PER BOOKINGS =====
const dateInput = document.getElementById('date');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
}

// ===== FORM BOOKINGS =====
const bookingForm = document.getElementById('bookingForm');
const bookingMessage = document.getElementById('bookingMessage');

if (bookingForm) {
  bookingForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      phone: document.getElementById('phone').value,
      workshopType: document.getElementById('workshopType').value,
      date: document.getElementById('date').value,
      notes: document.getElementById('notes').value
    };

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const result = await response.json();
      
      bookingMessage.style.display = 'block';
      bookingMessage.style.background = result.success ? '#d4edda' : '#f8d7da';
      bookingMessage.style.color = result.success ? '#155724' : '#721c24';
      bookingMessage.textContent = result.message;
      
      if (result.success) {
        bookingForm.reset();
        setTimeout(() => {
          bookingMessage.style.display = 'none';
        }, 5000);
      }
    } catch (error) {
      console.error('Errore:', error);
      bookingMessage.style.display = 'block';
      bookingMessage.style.background = '#f8d7da';
      bookingMessage.style.color = '#721c24';
      bookingMessage.textContent = 'Si è verificato un errore. Riprova o contattaci via email.';
    }
  });
}

// ===== SHOP - CARRELLO SEMPLICE =====
const addToCartButtons = document.querySelectorAll('.add-to-cart');
const cartSection = document.getElementById('cart-section');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');

let cart = [];

if (addToCartButtons.length > 0) {
  addToCartButtons.forEach(button => {
    button.addEventListener('click', function() {
      const productCard = this.closest('.product-card');
      const name = productCard.querySelector('h3').textContent;
      const price = parseFloat(productCard.querySelector('.product-price').textContent.replace('€ ', '').replace(',', '.'));
      const id = this.dataset.id;
      
      // Aggiungi al carrello
      const existing = cart.find(item => item.id === id);
      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push({ id, name, price, quantity: 1 });
      }
      
      // Feedback visivo
      this.textContent = '✓ Aggiunto!';
      this.style.background = '#5D9C8F';
      setTimeout(() => {
        this.textContent = 'Aggiungi al Carrello';
        this.style.background = '';
      }, 1500);
      
      updateCart();
    });
  });
}

function updateCart() {
  if (cart.length === 0) {
    cartSection.style.display = 'none';
    return;
  }
  
  cartSection.style.display = 'block';
  
  // Lista items
  cartItems.innerHTML = cart.map(item => 
    `<li style="margin-bottom: 0.5rem; display: flex; justify-content: space-between;">
      <span>${item.name} × ${item.quantity}</span>
      <span>€ ${(item.price * item.quantity).toFixed(2)}</span>
    </li>`
  ).join('');
  
  // Totale
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  cartTotal.textContent = `€ ${total.toFixed(2).replace('.', ',')}`;
}

// Checkout (simulato)
if (checkoutBtn) {
  checkoutBtn.addEventListener('click', async () => {
    if (cart.length === 0) return;
    
    const customer = {
      name: prompt('Nome per la spedizione:'),
      email: prompt('Email per la conferma:'),
      address: prompt('Indirizzo di spedizione:')
    };
    
    if (!customer.name || !customer.email) {
      alert('Compila tutti i campi per procedere.');
      return;
    }
    
    try {
      const response = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: cart, customer })
      });
      
      const result = await response.json();
      
      if (result.success) {
        alert(`✅ ${result.message}\n\nID Ordine: ${result.orderId}`);
        cart = [];
        updateCart();
      }
    } catch (error) {
      console.error('Errore ordine:', error);
      alert('Si è verificato un errore. Contattaci via email per completare l\'ordine.');
    }
  });
}

// ===== ANIMAZIONI SCROLL (opzionale) =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Applica animazione a elementi con classe .animate-on-scroll
document.querySelectorAll('.animate-on-scroll').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

console.log('🎨 Jeramica JS caricato');