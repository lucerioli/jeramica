/**
 * Jeramica - Main JavaScript
 * Animazioni, transizioni, carrello, form, cookie consent e interattività
 */

document.addEventListener('DOMContentLoaded', () => {

  // ===== 1. CUSTOM CURSOR =====
  const cursor = document.createElement('div');
  cursor.className = 'cursor';
  document.body.appendChild(cursor);

  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  if (isTouchDevice) {
    document.body.classList.add('no-cursor');
  } else {
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
    });

    const hoverElements = document.querySelectorAll('a, button, .portfolio-item, .product-card, .lab-card, input, select, textarea');
    hoverElements.forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
  }

  // ===== 2. PAGE LOADER =====
  const pageLoader = document.querySelector('.page-loader');
  if (pageLoader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        pageLoader.classList.add('hidden');
        initScrollAnimations();
      }, 600);
    });
  }

  // ===== 3. NAVBAR SCROLL EFFECT =====
  const navbar = document.querySelector('.navbar');
  const handleNavbarScroll = () => {
    if (navbar) {
      window.scrollY > 50 ? navbar.classList.add('scrolled') : navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  // ===== 4. MOBILE MENU =====
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      menuToggle.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
      menuToggle.style.transform = navLinks.classList.contains('active') ? 'rotate(90deg)' : 'rotate(0)';
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.textContent = '☰';
        menuToggle.style.transform = 'rotate(0)';
      });
    });
  }

  // ===== 5. SMOOTH SCROLL =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ===== 6. SCROLL ANIMATIONS =====
  function initScrollAnimations() {
    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);
    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
  }
  if (!pageLoader) initScrollAnimations();

  // ===== 7. PARALLAX EFFECT =====
  const parallaxImages = document.querySelectorAll('.parallax-image');
  if (parallaxImages.length > 0 && !isTouchDevice) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      parallaxImages.forEach(img => {
        const rect = img.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          img.style.transform = `translateY(${scrolled * 0.03}px) scale(1.02)`;
        }
      });
    }, { passive: true });
  }

  // ===== 8. MAGNETIC BUTTONS =====
  const magneticButtons = document.querySelectorAll('.cta-button, .add-to-cart, .submit-btn');
  magneticButtons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px) scale(1.02)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0) scale(1)';
    });
  });

  // ===== 9. FORM BOOKINGS =====
  const bookingForm = document.getElementById('bookingForm');
  const bookingMessage = document.getElementById('bookingMessage');
  const dateInput = document.getElementById('date');
  if (dateInput) dateInput.setAttribute('min', new Date().toISOString().split('T')[0]);

  if (bookingForm) {
    bookingForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = bookingForm.querySelector('.submit-btn');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Invio in corso...';

      const formData = {
        name: document.getElementById('name')?.value,
        email: document.getElementById('email')?.value,
        phone: document.getElementById('phone')?.value,
        workshopType: document.getElementById('workshopType')?.value,
        date: document.getElementById('date')?.value,
        notes: document.getElementById('notes')?.value
      };

      try {
        const response = await fetch('/api/bookings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        const result = await response.json();
        showMessage(bookingMessage, result.success, result.message);
        if (result.success) bookingForm.reset();
      } catch (error) {
        showMessage(bookingMessage, false, 'Errore di rete. Riprova o scrivici via email.');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  }

  // ===== 10. SHOP - CARRELLO =====
  const addToCartButtons = document.querySelectorAll('.add-to-cart');
  const cartSection = document.getElementById('cart-section');
  const cartItems = document.getElementById('cart-items');
  const cartTotal = document.getElementById('cart-total');
  const checkoutBtn = document.getElementById('checkout-btn');
  let cart = JSON.parse(localStorage.getItem('jeramica_cart')) || [];

  function updateCartDisplay() {
    if (!cartSection || cart.length === 0) {
      if (cartSection) cartSection.style.display = 'none';
      return;
    }
    cartSection.style.display = 'block';
    cartItems.innerHTML = cart.map(item => `
      <li style="margin-bottom: 0.75rem; padding-bottom: 0.75rem; border-bottom: 1px solid #eee; display: flex; justify-content: space-between; align-items: center;">
        <div><strong>${item.name}</strong><br><small>€ ${item.price.toFixed(2)} × ${item.quantity}</small></div>
        <button class="remove-item" data-id="${item.id}" style="background: none; border: none; color: #e74c3c; cursor: pointer; font-weight: 600; padding: 0.25rem;">✕</button>
      </li>`).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `€ ${total.toFixed(2).replace('.', ',')}`;

    document.querySelectorAll('.remove-item').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset.id;
        cart = cart.filter(item => item.id !== id);
        localStorage.setItem('jeramica_cart', JSON.stringify(cart));
        updateCartDisplay();
      });
    });
  }

  if (addToCartButtons.length > 0) {
    addToCartButtons.forEach(button => {
      button.addEventListener('click', function() {
        const productCard = this.closest('.product-card');
        const name = productCard.querySelector('h3')?.textContent || 'Prodotto';
        const price = parseFloat(productCard.querySelector('.product-price')?.textContent.replace('€ ', '').replace(',', '.')) || 0;
        const id = this.dataset.id || `prod-${Date.now()}`;

        const existing = cart.find(item => item.id === id);
        if (existing) existing.quantity += 1;
        else cart.push({ id, name, price, quantity: 1 });

        localStorage.setItem('jeramica_cart', JSON.stringify(cart));

        const originalText = this.textContent;
        this.textContent = '✓ Aggiunto!';
        this.style.background = '#5D9C8F';
        setTimeout(() => { this.textContent = originalText; this.style.background = ''; }, 1500);
        updateCartDisplay();
      });
    });
    updateCartDisplay();
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', async () => {
      if (cart.length === 0) return;
      const customer = {
        name: prompt('📦 Nome per la spedizione:') || '',
        email: prompt('📧 Email per la conferma:') || '',
        address: prompt('📍 Indirizzo completo:') || ''
      };
      if (!customer.name || !customer.email) { alert('Compila tutti i campi per procedere.'); return; }

      try {
        const response = await fetch('/api/order', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ items: cart, customer })
        });
        const result = await response.json();
        if (result.success) {
          alert(`✅ ${result.message}\n\n🔖 ID Ordine: ${result.orderId}`);
          cart = [];
          localStorage.removeItem('jeramica_cart');
          updateCartDisplay();
        }
      } catch (error) {
        alert('⚠️ Errore durante l\'ordine. Contattaci a hello@jeramica.it');
      }
    });
  }

  // ===== 11. FORM CONTATTI =====
  const contactForm = document.getElementById('contactForm');
  const contactMessage = document.getElementById('contactMessage');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('.submit-btn');
      const originalText = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Invio in corso...';

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: document.getElementById('contactName').value,
            email: document.getElementById('contactEmail').value,
            subject: document.getElementById('contactSubject').value,
            message: document.getElementById('contactMessage').value
          })
        });
        const data = await res.json();
        showMessage(contactMessage, data.success, data.message);
        if (data.success) contactForm.reset();
      } catch (err) {
        showMessage(contactMessage, false, 'Errore di rete. Riprova o scrivi a hello@jeramica.it');
      } finally {
        btn.disabled = false;
        btn.textContent = originalText;
      }
    });
  }

  // ===== 12. COOKIE CONSENT BANNER =====
  const consent = localStorage.getItem('jeramica_cookie_consent');
  if (!consent) {
    const cookieBanner = document.createElement('div');
    cookieBanner.className = 'cookie-banner';
    cookieBanner.innerHTML = `
      <div class="cookie-content">
        🍪 Utilizziamo cookie tecnici necessari al funzionamento e, con il tuo consenso, cookie analitici per migliorare l'esperienza. 
        <a href="/privacy">Leggi la Privacy & Cookie Policy</a>
      </div>
      <div class="cookie-actions">
        <button class="cookie-btn necessary" id="cookieNecessary">Solo necessari</button>
        <button class="cookie-btn accept" id="cookieAccept">Accetta tutti</button>
      </div>
    `;
    document.body.appendChild(cookieBanner);

    // Mostra dopo breve delay
    setTimeout(() => cookieBanner.classList.add('visible'), 1200);

    document.getElementById('cookieAccept').addEventListener('click', () => {
      localStorage.setItem('jeramica_cookie_consent', 'all');
      cookieBanner.classList.remove('visible');
      // Qui puoi attivare GA4 o pixel di tracciamento
      console.log('✅ Cookie accettati: tracking attivato');
    });

    document.getElementById('cookieNecessary').addEventListener('click', () => {
      localStorage.setItem('jeramica_cookie_consent', 'necessary');
      cookieBanner.classList.remove('visible');
    });
  } else if (consent === 'all') {
    console.log('✅ Cookie precedentemente accettati');
    // Attiva tracking qui
  }

  // ===== UTILITY: MOSTRA MESSAGGI FORM =====
  function showMessage(element, success, text) {
    if (!element) return;
    element.style.display = 'block';
    element.style.background = success ? '#d4edda' : '#f8d7da';
    element.style.color = success ? '#155724' : '#721c24';
    element.style.padding = '1rem';
    element.style.borderRadius = '12px';
    element.style.marginTop = '1rem';
    element.textContent = text;
    if (success) setTimeout(() => element.style.display = 'none', 5000);
  }

  // ===== 13. PARTICELLE DECORATIVE =====
  function initParticles() {
    if (window.innerWidth < 768 || isTouchDevice) return;
    const hero = document.querySelector('.hero');
    if (!hero) return;

    for (let i = 0; i < 12; i++) {
      const particle = document.createElement('div');
      const colors = ['var(--primary)', 'var(--secondary)', 'var(--accent)'];
      particle.style.cssText = `
        position: absolute; width: ${Math.random() * 8 + 4}px; height: ${Math.random() * 8 + 4}px;
        background: ${colors[Math.floor(Math.random() * 3)]}; border-radius: 50%;
        opacity: ${Math.random() * 0.4 + 0.1}; top: ${Math.random() * 100}%; left: ${Math.random() * 100}%;
        animation: floatParticle ${Math.random() * 10 + 10}s ease-in-out infinite;
        animation-delay: ${Math.random() * 5}s; pointer-events: none; z-index: 1;
      `;
      hero.appendChild(particle);
    }

    const style = document.createElement('style');
    style.textContent = `
      @keyframes floatParticle {
        0%, 100% { transform: translate(0, 0) scale(1); }
        25% { transform: translate(${Math.random()*40-20}px, ${Math.random()*40-20}px) scale(1.1); }
        50% { transform: translate(${Math.random()*20-10}px, ${Math.random()*60-30}px) scale(0.9); }
        75% { transform: translate(${Math.random()*30-15}px, ${Math.random()*30-15}px) scale(1.05); }
      }
    `;
    document.head.appendChild(style);
  }
  initParticles();

  // ===== 14. PRELOAD IMMAGINI CRITICHE =====
  function preloadImages(urls) { urls.forEach(url => { const img = new Image(); img.src = url; }); }
  preloadImages([
    'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800',
    'https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=800'
  ]);

  console.log('🎨 Jeramica JS caricato — Pronto all\'uso ✨');
});

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => { clearTimeout(timeout); func(...args); };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}
window.addEventListener('scroll', debounce(() => {}, 100), { passive: true });