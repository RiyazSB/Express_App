const express = require('express');
const cors = require('cors');
const app = express();
const stepsData = require('./data/onboardingData.json'); // Assuming steps.json is in the same directory
let count = 0;
// Middleware to parse JSON requests
app.use(express.json());
app.use(cors({
  origin: 'http://localhost:3000', // Adjust this to your frontend's URL
}));

// Dummy data
const users = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
];

const products = [
  { id: 1, name: 'Widget A', price: 9.99 },
  { id: 2, name: 'Widget B', price: 19.99 }
];

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Dummy API' });
});

app.get('/api/users', (req, res) => {
  res.json(users);
});

app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.json(user);
});

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json(product);
});

app.get('/stages', (req, res) => {
  console.log('Fetching onboarding stages...', ++count);
  res.json(stepsData);
});

const port = process.env.PORT || 3001;
// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});