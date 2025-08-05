const client = require('./client');
const db = require('../database'); // You'll need to adjust this to your MySQL connection

async function indexProducts() {
  try {
    // Get all products from MySQL
    const [products] = await db.promise().query(`
      SELECT p.*, c.name as category_name 
      FROM products p 
      LEFT JOIN categories c ON p.category_id = c.id
    `);

    // Index each product in Elasticsearch
    for (const product of products) {
      await client.index({
        index: 'products',
        id: product.id.toString(),
        body: {
          name: product.name,
          description: product.description,
          price: product.price,
          discount: product.discount,
          category: product.category_name,
          storage: extractStorage(product.name), // Extract storage from name (e.g., "128GB")
          createdAt: new Date()
        }
      });
    }

    console.log(`Indexed ${products.length} products`);
  } catch (error) {
    console.error('Indexing error:', error);
  }
}

function extractStorage(name) {
  const storageMatch = name.match(/(\d+)\s*(GB|gb|MB|mb)/i);
  return storageMatch ? parseInt(storageMatch[1]) : null;
}

module.exports = { indexProducts };