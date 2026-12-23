const path = require('path');
const jsonServer = require('json-server');

module.exports = function setupApi(app) {
  const db = path.join(__dirname, '..', 'db.json');
  app.use('/api', jsonServer.router(db));
};
