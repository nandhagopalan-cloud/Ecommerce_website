const db = require('../config/database');
const elasticClient = require('../config/elasticsearch');

class SyncService {
  async syncProductsToElasticsearch() {
    try {
      const [products] = await db.promise().query(`
        SELECT p.*, c.name as category_name 
        FROM products p LEFT JOIN categories c ON p.category_id = c.id
      `);

      const body = products.flatMap(product => [
        { index: { _index: 'products', _id: product.id } },
        product
      ]);

      const { body: bulkResponse } = await elasticClient.bulk({ refresh: true, body });

      if (bulkResponse.errors) {
        // Handle errors
      }
      
      return { success: true, count: products.length };
    } catch (error) {
      console.error('Sync error:', error);
      throw error;
    }
  }
}

module.exports = new SyncService();