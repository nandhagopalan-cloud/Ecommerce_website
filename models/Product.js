const pool = require('../config/db');

class Product {
  static async getPaginated({ page = 1, limit = 10, categoryId, searchQuery }) {
    const offset = (page - 1) * limit;
    let query = 'SELECT p.*, c.name as category_name FROM products p JOIN categories c ON p.category_id = c.id';
    const params = [];
    const whereClauses = [];
    
    if (categoryId && categoryId !== 'all') {
      whereClauses.push('p.category_id = ?');
      params.push(categoryId);
    }
    
    if (searchQuery) {
      whereClauses.push('(p.name LIKE ? OR p.description LIKE ? OR p.brand LIKE ?)');
      params.push(`%${searchQuery}%`, `%${searchQuery}%`, `%${searchQuery}%`);
    }
    
    if (whereClauses.length > 0) {
      query += ' WHERE ' + whereClauses.join(' AND ');
    }
    
    query += ' LIMIT ? OFFSET ?';
    params.push(limit, offset);
    
    const [products] = await pool.query(query, params);
    
    // Get total count
    let countQuery = 'SELECT COUNT(*) as total FROM products p';
    if (whereClauses.length > 0) {
      countQuery += ' WHERE ' + whereClauses.join(' AND ');
    }
    const [[{ total }]] = await pool.query(countQuery, params.slice(0, -2));
    
    return {
      products,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: page
    };
  }
}

module.exports = Product;