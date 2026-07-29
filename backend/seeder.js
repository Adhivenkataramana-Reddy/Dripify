const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const products = [
  {
    name: 'Classic White T-Shirt',
    description: 'A timeless classic white tee made from 100% organic cotton. Perfect for any casual occasion.',
    price: 29.99,
    category: 'Men',
    imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Elegant Evening Dress',
    description: 'Stunning black evening dress with a sweetheart neckline and elegant drape.',
    price: 149.99,
    category: 'Women',
    imageUrl: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Kids Denim Jacket',
    description: 'Durable and stylish denim jacket for kids. Features a comfortable fit and classic styling.',
    price: 45.00,
    category: 'Kids',
    imageUrl: 'https://images.unsplash.com/photo-1519241047957-be31d7379a5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Leather Crossbody Bag',
    description: 'Premium genuine leather crossbody bag with adjustable strap and gold-tone hardware.',
    price: 89.99,
    category: 'Accessories',
    imageUrl: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Slim Fit Chinos',
    description: 'Versatile slim-fit chinos in navy blue. Ideal for both office wear and weekend outings.',
    price: 59.99,
    category: 'Men',
    imageUrl: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
];

const importData = async () => {
  try {
    await Product.deleteMany(); // Clear existing products
    await Product.insertMany(products);
    console.log('Data Imported successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Product.deleteMany();
    console.log('Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
