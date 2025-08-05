const { Client } = require('@elastic/elasticsearch');

const client = new Client({
  node: 'http://localhost:9200',
  maxRetries: 5,
  requestTimeout: 60000,
  sniffOnStart: true
});

// Test connection on startup
(async () => {
  try {
    await client.ping();
    console.log('Connected to Elasticsearch');
  } catch (error) {
    console.error('Elasticsearch connection error:', error.message);
  }
})();

module.exports = client;