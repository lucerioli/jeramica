// server.js - Server Express per Jeramica (versione aggiornata)
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// EJS setup (opzionale per pagine dinamiche future)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ===== ROTTE PRINCIPALI =====
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/chi-sono', (req, res) => {  // NUOVA: sostituisce /portfolio
  res.sendFile(path.join(__dirname, 'public', 'chi-sono.html'));
});

app.get('/laboratorio', (req, res) => {  // NUOVA pagina
  res.sendFile(path.join(__dirname, 'public', 'laboratorio.html'));
});

app.get('/shop', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'shop.html'));
});

app.get('/bookings', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'bookings.html'));
});

// ===== API ENDPOINTS =====
app.post('/api/bookings', (req, res) => {
  const { name, email, phone, workshopType, date, notes } = req.body;
  
  // Log per debug (in produzione: salva su DB o invia email)
  console.log('📅 Nuova prenotazione workshop:', { name, email, workshopType, date });
  
  // Simula elaborazione
  setTimeout(() => {
    res.json({ 
      success: true, 
      message: 'Grazie! La tua richiesta è stata ricevuta. Ti contatteremo entro 24 ore per confermare la prenotazione.' 
    });
  }, 800);
});

app.post('/api/order', (req, res) => {
  const { items, customer } = req.body;
  
  console.log('🛒 Nuovo ordine shop:', { 
    items: items.map(i => `${i.name} × ${i.quantity}`), 
    customer: { name: customer.name, email: customer.email } 
  });
  
  setTimeout(() => {
    res.json({
      success: true,
      orderId: 'JER-' + Date.now().toString().slice(-6),
      message: 'Ordine confermato! Riceverai una email di riepilogo entro pochi minuti.'
    });
  }, 1000);
});

// ===== HEALTH CHECK (utile per Hostinger) =====
app.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime(), timestamp: new Date().toISOString() });
});

// ===== 404 =====
app.use((req, res) => {
  res.status(404).send(`
    <!DOCTYPE html>
    <html lang="it">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>404 | Jeramica</title>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@700&family=Montserrat:wght@400;500&display=swap" rel="stylesheet">
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          font-family: 'Montserrat', sans-serif;
          background: linear-gradient(135deg, #FDF9F3 0%, #FFF5EB 100%);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 2rem;
        }
        .error-content {
          max-width: 500px;
        }
        h1 {
          font-family: 'DM Sans', sans-serif;
          font-size: 5rem;
          color: #E67E5A;
          line-height: 1;
          margin-bottom: 1rem;
        }
        p {
          font-size: 1.2rem;
          color: #2C3E50;
          margin-bottom: 2rem;
          opacity: 0.9;
        }
        .btn {
          display: inline-block;
          padding: 1rem 2rem;
          background: #E67E5A;
          color: white;
          border-radius: 50px;
          text-decoration: none;
          font-weight: 600;
          font-family: 'DM Sans', sans-serif;
          transition: all 0.3s ease;
        }
        .btn:hover {
          background: #5D9C8F;
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(230,126,90,0.4);
        }
      </style>
    </head>
    <body>
      <div class="error-content">
        <h1>404</h1>
        <p>Ops! Questa pagina si è rotta come un vaso caduto... 🏺</p>
        <a href="/" class="btn">Torna alla Home</a>
      </div>
    </body>
    </html>
  `);
});

// ===== AVVIO SERVER =====
app.listen(PORT, () => {
  console.log(`🎨 Jeramica attivo su http://localhost:${PORT}`);
  console.log(`🔧 Health check: http://localhost:${PORT}/health`);
});