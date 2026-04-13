const {
  sendJson,
  sendFileStream,
  readJsonBody,
  getPathSegments,
  validateMessage
} = require('./helpers');
const {
  DATA_FILE,
  getAllMessages,
  getMessageById,
  createMessage,
  updateMessage,
  deleteMessage
} = require('./store');

async function router(req, res) {
  const method = req.method;
  const segments = getPathSegments(req.url);

  if (method === 'GET' && req.url.split('?')[0] === '/health') {
    sendJson(res, 200, {
      status: 'ok',
      server: 'practice-4-native-http',
      port: 3000,
      timestamp: new Date().toISOString()
    });
    return;
  }

  if (method === 'POST' && req.url.split('?')[0] === '/echo') {
    try {
      const body = await readJsonBody(req);
      sendJson(res, 200, {
        status: 'success',
        data: body
      });
    } catch (error) {
      sendJson(res, 400, {
        status: 'error',
        message: error.message
      });
    }
    return;
  }

  if (method === 'GET' && req.url.split('?')[0] === '/messages/stream') {
    await sendFileStream(res, DATA_FILE);
    return;
  }

  if (method === 'GET' && segments.length === 1 && segments[0] === 'messages') {
    const messages = await getAllMessages();
    sendJson(res, 200, {
      status: 'success',
      data: messages
    });
    return;
  }

  if (method === 'GET' && segments.length === 2 && segments[0] === 'messages') {
    const id = Number(segments[1]);
    const message = await getMessageById(id);

    if (!message) {
      sendJson(res, 404, {
        status: 'error',
        message: 'Message not found'
      });
      return;
    }

    sendJson(res, 200, {
      status: 'success',
      data: message
    });
    return;
  }

  if (method === 'POST' && segments.length === 1 && segments[0] === 'messages') {
    try {
      const body = await readJsonBody(req);
      const validation = validateMessage(body);

      if (!validation.isValid) {
        sendJson(res, 400, {
          status: 'error',
          message: 'Validation failed',
          errors: validation.errors
        });
        return;
      }

      const created = await createMessage(body);
      sendJson(res, 201, {
        status: 'success',
        data: created
      });
    } catch (error) {
      sendJson(res, 400, {
        status: 'error',
        message: error.message
      });
    }
    return;
  }

  if (method === 'PUT' && segments.length === 2 && segments[0] === 'messages') {
    try {
      const id = Number(segments[1]);
      const body = await readJsonBody(req);
      const validation = validateMessage(body);

      if (!validation.isValid) {
        sendJson(res, 400, {
          status: 'error',
          message: 'Validation failed',
          errors: validation.errors
        });
        return;
      }

      const updated = await updateMessage(id, body);

      if (!updated) {
        sendJson(res, 404, {
          status: 'error',
          message: 'Message not found'
        });
        return;
      }

      sendJson(res, 200, {
        status: 'success',
        data: updated
      });
    } catch (error) {
      sendJson(res, 400, {
        status: 'error',
        message: error.message
      });
    }
    return;
  }

  if (method === 'DELETE' && segments.length === 2 && segments[0] === 'messages') {
    const id = Number(segments[1]);
    const deleted = await deleteMessage(id);

    if (!deleted) {
      sendJson(res, 404, {
        status: 'error',
        message: 'Message not found'
      });
      return;
    }

    sendJson(res, 200, {
      status: 'success',
      message: 'Message deleted'
    });
    return;
  }

  sendJson(res, 404, {
    status: 'error',
    message: 'Route not found'
  });
}

module.exports = { router };
