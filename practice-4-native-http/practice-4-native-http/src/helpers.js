const fs = require('fs');

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8'
  });
  res.end(JSON.stringify(payload, null, 2));
}

function sendFileStream(res, filePath) {
  return new Promise((resolve, reject) => {
    const stream = fs.createReadStream(filePath);

    stream.on('open', () => {
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8'
      });
    });

    stream.on('error', reject);
    res.on('close', resolve);
    stream.pipe(res);
  });
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let rawBody = '';

    req.on('data', (chunk) => {
      rawBody += chunk;

      if (rawBody.length > 1_000_000) {
        reject(new Error('Payload too large'));
        req.destroy();
      }
    });

    req.on('end', () => {
      if (!rawBody) {
        resolve({});
        return;
      }

      try {
        const parsed = JSON.parse(rawBody);
        resolve(parsed);
      } catch (error) {
        reject(new Error('Invalid JSON body'));
      }
    });

    req.on('error', reject);
  });
}

function getPathSegments(url) {
  return url.split('?')[0].split('/').filter(Boolean);
}

function validateMessage(payload) {
  const errors = [];

  if (typeof payload.author !== 'string' || payload.author.trim().length < 2) {
    errors.push('author must be a string with at least 2 characters');
  }

  if (typeof payload.text !== 'string' || payload.text.trim().length === 0) {
    errors.push('text must be a non-empty string');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

module.exports = {
  sendJson,
  sendFileStream,
  readJsonBody,
  getPathSegments,
  validateMessage
};
