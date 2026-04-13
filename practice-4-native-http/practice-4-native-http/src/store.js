const fs = require('fs/promises');
const path = require('path');

const DATA_FILE = path.join(__dirname, '..', 'data', 'messages.json');

async function readMessages() {
  const raw = await fs.readFile(DATA_FILE, 'utf-8');
  return JSON.parse(raw);
}

async function writeMessages(messages) {
  await fs.writeFile(DATA_FILE, JSON.stringify(messages, null, 2), 'utf-8');
}

async function getAllMessages() {
  return await readMessages();
}

async function getMessageById(id) {
  const messages = await readMessages();
  return messages.find((item) => item.id === id) || null;
}

async function createMessage(payload) {
  const messages = await readMessages();
  const nextId = messages.length > 0 ? Math.max(...messages.map((item) => item.id)) + 1 : 1;

  const newMessage = {
    id: nextId,
    author: payload.author.trim(),
    text: payload.text.trim(),
    createdAt: new Date().toISOString()
  };

  messages.push(newMessage);
  await writeMessages(messages);
  return newMessage;
}

async function updateMessage(id, payload) {
  const messages = await readMessages();
  const index = messages.findIndex((item) => item.id === id);

  if (index === -1) {
    return null;
  }

  const updatedMessage = {
    ...messages[index],
    author: payload.author.trim(),
    text: payload.text.trim(),
    updatedAt: new Date().toISOString()
  };

  messages[index] = updatedMessage;
  await writeMessages(messages);
  return updatedMessage;
}

async function deleteMessage(id) {
  const messages = await readMessages();
  const index = messages.findIndex((item) => item.id === id);

  if (index === -1) {
    return false;
  }

  messages.splice(index, 1);
  await writeMessages(messages);
  return true;
}

module.exports = {
  DATA_FILE,
  getAllMessages,
  getMessageById,
  createMessage,
  updateMessage,
  deleteMessage
};
