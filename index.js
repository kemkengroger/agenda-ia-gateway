const path = require('path');
const createGateway = require('express-gateway');

createGateway()
  .load(path.join(__dirname, 'config'))
  .run()
  .catch((error) => {
    console.error('Failed to start the API gateway:', error);
    process.exitCode = 1;
  });
