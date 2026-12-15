const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Product catalog tailored for TKJ Good Look Sofa
const products = [
  {
    id: 'oslo',
    number: '01',
    name: 'Curved Velvet Sofa',
    shortDesc: 'Custom 3-seater · Teak frame & emerald velvet',
    specs: 'Solid Seasoned Teak · High-Density Foam · 220 × 95 × 78 cm',
    price: 42500,
    formattedPrice: '₹42,500',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=85',
    tag: 'Signature Piece'
  },
  {
    id: 'terra',
    number: '02',
    name: 'Luxe Lounge Recliner',
    shortDesc: 'Ergonomic recliner · Suede & solid wood',
    specs: 'Manual & Motorized Recline · Soft-Touch Fabric · 92 × 98 × 102 cm',
    price: 24800,
    formattedPrice: '₹24,800',
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1000&q=85',
    tag: 'Bestseller'
  },
  {
    id: 'mira',
    number: '03',
    name: 'Royal Teak Cot & Bed',
    shortDesc: 'King-size platform · Hand-oiled Karur teak',
    specs: '100% Seasoned Teak Wood · Hydraulic Storage Option · 198 × 210 cm',
    price: 38900,
    formattedPrice: '₹38,900',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=85',
    tag: 'Custom Built'
  },
  {
    id: 'vale',
    number: '04',
    name: 'Artisan Wood Cushion Set',
    shortDesc: '3+1+1 wooden sofa · Plush removable cushions',
    specs: 'Carved Hardwood Frame · 40-Density Orthofoam · Custom Fabric',
    price: 31200,
    formattedPrice: '₹31,200',
    image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1000&q=85',
    tag: 'Durable & Comfort'
  }
];

const inquiries = [];
const subscribers = [];

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.post('/api/inquire', (req, res) => {
  const { name, phone, message, items } = req.body;
  if (!name || !phone) {
    return res.status(400).json({ error: 'Name and phone number are required.' });
  }
  const entry = {
    id: Date.now(),
    name,
    phone,
    message: message || '',
    items: items || [],
    createdAt: new Date().toISOString()
  };
  inquiries.push(entry);
  console.log('New Customer Inquiry:', entry);
  res.json({
    success: true,
    message: 'Thank you! TKJ Good Look Sofa will contact you shortly.',
    inquiry: entry
  });
});

app.post('/api/newsletter', (req, res) => {
  const { email } = req.body;
  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  subscribers.push({ email, date: new Date().toISOString() });
  console.log('New Catalog Subscriber:', email);
  res.json({ success: true, message: 'Catalog link sent to your inbox!' });
});

app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Run locally only; Vercel uses module.exports
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`TKJ Good Look Sofa server running at http://localhost:${PORT}`);
  });
}

module.exports = app;