const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, categoryId, search } = req.query;
    const result = await Product.getPaginated({
      page: parseInt(page),
      limit: parseInt(limit),
      categoryId,
      searchQuery: search
    });
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;