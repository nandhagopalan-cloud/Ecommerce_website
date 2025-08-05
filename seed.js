require('dotenv').config();
const mongoose = require('mongoose');
const Category = require('./models/Category');
const Product = require('./models/Product');

// Sample categories with online image URLs
const categories = [
  {
    name: 'Electronics',
    description: 'Latest gadgets and devices',
    lastupdatedate:'16-06-2005',
    imageUrl: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
  },
  {
    name: 'Clothing',
    description: 'Fashion for everyone',
    imageUrl: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
  },
  {
    name: 'Home & Kitchen',
    description: 'Appliances, cookware and home essentials',
    imageUrl: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
  },
  {
    name: 'Books',
    description: 'non-fiction and educational books',
    imageUrl: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
  },
  {
    name: 'Toys & Games',
    description: 'Board games, puzzles and toys for all ages',
    imageUrl: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
  },
  {
    name: 'Clothing',
    description: 'Fashion for everyone',
    imageUrl: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
  },
  {
    name: 'Clothing',
    description: 'Fashion for everyone',
    imageUrl: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
  },
  {
    name: 'Clothing',
    description: 'Fashion for everyone',
    imageUrl: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
  },
  // Add more categories...
];

// Sample products with online image URLs
const products = [
  // Electronics products
  {
    name: 'Smartphone X',
    description: 'Latest smartphone with advanced features',
    price: 699.99,
    quantity: 50,
    brand: 'TechBrand',
    imageUrl: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
  },
   {
    name: 'Smartphone X',
    description: 'Latest smartphone with advanced features',
    price: 699.99,
    quantity: 50,
    brand: 'TechBrand',
    imageUrl: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
  },
   {
    name: 'Smartphone X',
    description: 'Latest smartphone with advanced features',
    price: 699.99,
    quantity: 50,
    brand: 'TechBrand',
    imageUrl: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
  },
  
  // Add more products...
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    // Clear existing data
    await Category.deleteMany({});
    await Product.deleteMany({});

    // Insert categories and get their IDs
    const insertedCategories = await Category.insertMany(categories);
    
    // Map products to categories
    const electronicsCategory = insertedCategories.find(c => c.name === 'Electronics');
    const clothingCategory = insertedCategories.find(c => c.name === 'Clothing');
    
    // Assign categories to products
    const electronicsProducts = products.map(p => ({
      ...p,
      category: electronicsCategory._id
    }));
    
    // Insert products
    await Product.insertMany(electronicsProducts);
    
    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();