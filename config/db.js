const mongoose = require('mongoose');

function requireUri(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

const readUri = requireUri('MONGO_READ_URI');
const writeUri = requireUri('MONGO_WRITE_URI');

// Reader: autoIndex/autoCreate off because this user only has the `read` role.
const readConn = mongoose.createConnection(readUri, {
  autoIndex: false,
  autoCreate: false,
});
const writeConn = mongoose.createConnection(writeUri);

readConn.on('connected', () => console.log('Reader connected'));
writeConn.on('connected', () => console.log('Writer connected'));
readConn.on('error', (e) => console.error('Reader error:', e.message));
writeConn.on('error', (e) => console.error('Writer error:', e.message));

// Usernames only (never the password) so the UI can show which account serves each flow.
const userOf = (uri, name) => {
  try {
    return decodeURIComponent(new URL(uri).username);
  } catch {
    throw new Error(`Invalid MongoDB URI in environment variable: ${name}`);
  }
};
const readUser = userOf(readUri, 'MONGO_READ_URI');
const writeUser = userOf(writeUri, 'MONGO_WRITE_URI');

module.exports = { readConn, writeConn, readUser, writeUser };
