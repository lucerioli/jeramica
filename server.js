// server.js - Server Express per Jeramica
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Set EJS se vuoi usare template dinamici in futuro
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ROTTE PRINCIPALI
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/portfolio', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'portfolio.html'));
});

app.get('/shop', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'shop.html'));
});

app.get('/bookings', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'bookings.html'));
});

// API per prenotazioni (simulata - da collegare a database reale)
app.post('/api/bookings', (req, res) => {
  const { name, email, date, workshopType } = req.body;
  
  // Qui potresti salvare su database o inviare email
  console.log('Nuova prenotazione:', { name, email, date, workshopType });
  
  res.json({ 
    success: true, 
    message: 'Grazie! La tua prenotazione è stata ricevuta. Ti contatteremo entro 24h.' 
  });
});

// API per ordini shop (simulata)
app.post('/api/order', (req, res) => {
  const { items, customer } = req.body;
  console.log('Nuovo ordine:', { items, customer });
  
  res.json({
    success: true,
    orderId: 'JER-' + Date.now(),
    message: 'Ordine ricevuto! Ti invieremo una conferma via email.'
  });
});

// Rotta 404
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
});

// Avvio server
app.listen(PORT, () => {
  console.log(`🎨 Jeramica attivo su http://localhost:${PORT}`);
});