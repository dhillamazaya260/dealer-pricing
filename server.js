const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const dealerPricing = {
  1: [
    { dealer_id: 1, dealer_name: "AutoPrime Jakarta", price: 450000000 },
    { dealer_id: 2, dealer_name: "Nusantara Motors", price: 465000000 },
    { dealer_id: 3, dealer_name: "Star Auto", price: 455000000 },
  ],
  2: [
    { dealer_id: 1, dealer_name: "AutoPrime Jakarta", price: 280000000 },
    { dealer_id: 2, dealer_name: "Nusantara Motors", price: 275000000 },
  ],
  3: [
    { dealer_id: 3, dealer_name: "Star Auto", price: 390000000 },
    { dealer_id: 4, dealer_name: "EV Center", price: 385000000 },
  ],
};

app.get('/', (req, res) => res.json({ status: 'ok' }));

app.get('/dealers/products/:id', (req, res) => {
  const data = dealerPricing[parseInt(req.params.id)];
  data ? res.json(data) : res.status(404).json({ error: 'Not found' });
});

app.get('/dealers/products/:id/price/:dealer_id', (req, res) => {
  const dealers = dealerPricing[parseInt(req.params.id)];
  if (dealers) {
    const dealer = dealers.find(d => d.dealer_id === parseInt(req.params.dealer_id));
    if (dealer) return res.json(dealer);
  }
  res.status(404).json({ error: 'Not found' });
});

app.listen(process.env.PORT || 8080, () => console.log('Running'));