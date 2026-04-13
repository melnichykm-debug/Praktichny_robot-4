const http = require('http');
const { router } = require('./src/router');
const { sendJson } = require('./src/helpers');

const PORT = 3000;

const server = http.createServer(async (req, res) => {
  try {
    await router(req, res);
  } catch (error) {
    console.error('Internal server error:', error);
    sendJson(res, 500, {
      status: 'error',
      message: 'Internal Server Error'
    });
  }
});

server.listen(PORT, () => {
  console.log(`practice-4-native-http started on http://localhost:${PORT}`);
});
