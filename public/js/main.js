/**
 * Jeramica - Main JavaScript
 * Animazioni, transizioni e interattività stile valentiny.com
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // ===== CUSTOM CURSOR =====
  const cursor = document.createElement('div');
  cursor.className = 'cursor';
  document.body.appendChild(cursor);
  
  // Nascondi cursor su mobile
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
    document.body.classList.add('no-cursor');
  } else {
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    });
    
    // Effetto hover su link e bottoni
    const hoverElements = document.querySelectorAll('a, button, .portfolio-item, .product-card, .lab-card');
    hoverElements.forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
  }
  
  // ===== PAGE LOADER =====
  const pageLoader = document.querySelector('.page-loader');
  if (pageLoader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        pageLoader.classList.add('hidden');
        // Attiva animazioni scroll dopo il loader
        initScrollAnimations();
      }, 800);
    });
  }
  
  // ===== NAVBAR SCROLL EFFECT =====
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Check initial state
  }
  
  // ===== MOBILE MENU =====
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      menuToggle.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
      // Anima il toggle
      menuToggle.style.transform = navLinks.classList.contains('active') ? 'rotate(90deg)' : 'rotate(0)';
    });
    
    // Chiudi menu al click su un link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.textContent = '☰';
        menuToggle.style.transform = 'rotate(0)';
      });
    });
  }
  
  // ===== SMOOTH SCROLL PER LINK INTERNI =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
  
  // ===== ANIMAZIONI ALLO SCROLL (Intersection Observer) =====
  function initScrollAnimations() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          observer.unobserve(entry.target); // Anima solo una volta
        }
      });
    }, observerOptions);
    
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
      observer.observe(el);
    });
  }
  
  // ===== PARALLAX EFFECT PER IMMAGINI =====
  const parallaxImages = document.querySelectorAll('.parallax-image');
  if (parallaxImages.length > 0 && !('ontouchstart' in window)) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      parallaxImages.forEach(img => {
        const speed = 0.3;
        const rect = img.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          img.style.transform = `translateY(${scrolled * speed * 0.1}px) scale(1.02)`;
        }
      });
    }, { passive: true });
  }
  
  // ===== EFFECT HOVER MAGNETICO PER BOTTONI =====
  const magneticButtons = document.querySelectorAll('.cta-button, .add-to-cart, .submit-btn');
  magneticButtons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const moveX = (x - centerX) * 0.1;
      const moveY = (y - centerY) * 0.1;
      
      btn.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.02)`;
    });
    
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0) scale(1)';
    });
  });
  
  // ===== FORM BOOKINGS =====
  const bookingForm = document.getElementById('bookingForm');
  const bookingMessage = document.getElementById('bookingMessage');
  const dateInput = document.getElementById('date');
  
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }
  
  if (bookingForm) {
    bookingForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = bookingForm.querySelector('.submit-btn');
      const originalText = submitBtn.textContent;
      
      // Loading state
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
        
        if (bookingMessage) {
          bookingMessage.style.display = 'block';
          bookingMessage.style.background = result.success ? '#d4edda' : '#f8d7da';
          bookingMessage.style.color = result.success ? '#155724' : '#721c24';
          bookingMessage.style.padding = '1rem';
          bookingMessage.style.borderRadius = '12px';
          bookingMessage.style.marginTop = '1rem';
          bookingMessage.textContent = result.message;
          
          if (result.success) {
            bookingForm.reset();
            setTimeout(() => {
              bookingMessage.style.display = 'none';
            }, 6000);
          }
        }
      } catch (error) {
        console.error('Errore:', error);
        if (bookingMessage) {
          bookingMessage.style.display = 'block';
          bookingMessage.style.background = '#f8d7da';
          bookingMessage.style.color = '#721c24';
          bookingMessage.style.padding = '1rem';
          bookingMessage.style.borderRadius = '12px';
          bookingMessage.textContent = 'Si è verificato un errore. Riprova o contattaci via email.';
        }
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  }
  
  // ===== SHOP - CARRELLO =====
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
    
    cartItems.innerHTML = cart.map(item => 
      `<li style="margin-bottom: 0.75rem; padding-bottom: 0.75rem; border-bottom: 1px solid #eee; display: flex; justify-content: space-between; align-items: center;">
        <div>
          <strong>${item.name}</strong><br>
          <small>€ ${item.price.toFixed(2)} × ${item.quantity}</small>
        </div>
        <button class="remove-item" data-id="${item.id}" style="background: none; border: none; color: #e74c3c; cursor: pointer; font-weight: 600;">✕</button>
      </li>`
    ).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `€ ${total.toFixed(2).replace('.', ',')}`;
    
    // Aggiungi event listener per rimozione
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
        const priceText = productCard.querySelector('.product-price')?.textContent || '0';
        const price = parseFloat(priceText.replace('€ ', '').replace(',', '.'));
        const id = this.dataset.id || Date.now().toString();
        
        const existing = cart.find(item => item.id === id);
        if (existing) {
          existing.quantity += 1;
        } else {
          cart.push({ id, name, price, quantity: 1, image: productCard.querySelector('img')?.src });
        }
        
        localStorage.setItem('jeramica_cart', JSON.stringify(cart));
        
        // Feedback animato
        const originalText = this.textContent;
        this.textContent = '✓ Aggiunto!';
        this.style.background = '#5D9C8F';
        
        setTimeout(() => {
          this.textContent = originalText;
          this.style.background = '';
        }, 1500);
        
        updateCartDisplay();
        
        // Mini animazione del carrello (se presente)
        if (cartSection) {
          cartSection.style.animation = 'scaleIn 0.3s ease';
          setTimeout(() => cartSection.style.animation = '', 300);
        }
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
      
      if (!customer.name || !customer.email) {
        alert('Compila tutti i campi per procedere con l\'ordine.');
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
          alert(`✅ ${result.message}\n\n🔖 ID Ordine: ${result.orderId}\n\nTi invieremo una conferma via email entro pochi minuti.`);
          cart = [];
          localStorage.removeItem('jeramica_cart');
          updateCartDisplay();
        }
      } catch (error) {
        console.error('Errore ordine:', error);
        alert('⚠️ Si è verificato un errore durante l\'ordine.\n\nContattaci direttamente a hello@jeramica.it per completare l\'acquisto.');
      }
    });
  }
  
  // ===== EFFETTO PARTICELLE LEGGERE (opzionale, disattivabile) =====
  function initParticles() {
    if (window.innerWidth < 768) return; // Disattiva su mobile
    
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    // Crea 15 particelle decorative
    for (let i = 0; i < 15; i++) {
      const particle = document.createElement('div');
      particle.style.cssText = `
        position: absolute;
        width: ${Math.random() * 8 + 4}px;
        height: ${Math.random() * 8 + 4}px;
        background: ${['var(--primary)', 'var(--secondary)', 'var(--accent)'][Math.floor(Math.random() * 3)]};
        border-radius: 50%;
        opacity: ${Math.random() * 0.4 + 0.1};
        top: ${Math.random() * 100}%;
        left: ${Math.random() * 100}%;
        animation: floatParticle ${Math.random() * 10 + 10}s ease-in-out infinite;
        animation-delay: ${Math.random() * 5}s;
        pointer-events: none;
        z-index: 1;
      `;
      hero.appendChild(particle);
    }
    
    // Aggiungi keyframes dinamici
    const style = document.createElement('style');
    style.textContent = `
      @keyframes floatParticle {
        0%, 100% { transform: translate(0, 0) scale(1); }
        25% { transform: translate(${Math.random() * 40 - 20}px, ${Math.random() * 40 - 20}px) scale(1.1); }
        50% { transform: translate(${Math.random() * 20 - 10}px, ${Math.random() * 60 - 30}px) scale(0.9); }
        75% { transform: translate(${Math.random() * 30 - 15}px, ${Math.random() * 30 - 15}px) scale(1.05); }
      }
    `;
    document.head.appendChild(style);
  }
  
  initParticles();
  
  // ===== PRELOADING IMMAGINI (performance) =====
  function preloadImages(urls) {
    urls.forEach(url => {
      const img = new Image();
      img.src = url;
    });
  }
  
  // Preload immagini critiche
  preloadImages([
    'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800',
    'https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=800'
  ]);
  
  // ===== CONSOLE LOG =====
  console.log('🎨 Jeramica caricato — Animazioni valentiny-style attive ✨');
});

// ===== PAGE TRANSITION (per navigazione interna futura) =====
function setupPageTransitions() {
  const links = document.querySelectorAll('a[href^="/"]:not([target="_blank"])');
  
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      // Skip se è la stessa pagina con anchor
      if (link.href === window.location.href.split('#')[0] && link.hash) return;
      
      e.preventDefault();
      const targetUrl = link.href;
      
      // Attiva transizione
      const transition = document.createElement('div');
      transition.className = 'page-transition';
      document.body.appendChild(transition);
      
      // Anima entrata
      setTimeout(() => transition.classList.add('active'), 10);
      
      // Naviga dopo animazione
      setTimeout(() => {
        window.location.href = targetUrl;
      }, 600);
    });
  });
}

// Attiva se siamo in modalità SPA (opzionale)
// setupPageTransitions();

// ===== UTILITY: Debounce per scroll performance =====
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Applica debounce a eventi pesanti
window.addEventListener('scroll', debounce(() => {
  // Eventuali operazioni heavy sullo scroll
}, 100), { passive: true });