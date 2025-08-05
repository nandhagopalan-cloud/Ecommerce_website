const client = require('./client');

async function searchProducts(query, maxPrice) {
  try {
    const { body } = await client.search({
      index: 'products',
      body: {
        query: {
          bool: {
            must: [
              {
                multi_match: {
                  query: query,
                  fields: ['name^3', 'description', 'category'],
                  fuzziness: 'AUTO'
                }
              }
            ],
            filter: [
              {
                range: {
                  price: {
                    lte: maxPrice
                  }
                }
              }
            ]
          }
        },
        sort: [
          { price: { order: 'asc' } }
        ]
      }
    });

    return body.hits.hits.map(hit => ({
      ...hit._source,
      id: hit._id
    }));
  } catch (error) {
    console.error('Search error:', error);
    return [];
  }
}

module.exports = { searchProducts };