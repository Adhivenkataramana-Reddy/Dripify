const axios = require('axios');

async function test() {
  try {
    const api = axios.create({ baseURL: 'http://localhost:5000/api' });
    
    // Register
    const email = 'test' + Date.now() + '@test.com';
    const regRes = await api.post('/auth/register', { name: 'Test', email, password: 'password123' });
    console.log('Registered user');
    const token = regRes.data.token;
    
    // Get products
    const prodRes = await api.get('/products');
    if(prodRes.data.data.length === 0) {
      console.log('No products found to add to cart!');
      return;
    }
    const productId = prodRes.data.data[0]._id;
    console.log('Found product ID:', productId);
    
    // Add to cart
    console.log('Adding to cart...');
    const cartRes = await api.post('/cart', { productId }, { headers: { Authorization: `Bearer ${token}` } });
    console.log('Cart updated:', cartRes.data);
    
  } catch (err) {
    console.error('ERROR RESPONSE:', err.response ? err.response.data : err.message);
  }
}

test();
