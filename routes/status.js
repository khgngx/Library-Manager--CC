const express = require('express');
const { readConn, writeConn, readUser, writeUser } = require('../config/db');

const router = express.Router();

// Asks Atlas which user/roles each connection authenticated as, proving the Read/Write split.
async function describe(conn, username) {
  if (conn.readyState !== 1 || !conn.db) {
    return { username, connected: false, roles: [] };
  }
  const { authInfo } = await conn.db.command({ connectionStatus: 1 });
  return { username, connected: true, roles: authInfo.authenticatedUserRoles };
}

router.get('/', async (req, res) => {
  try {
    const [reader, writer] = await Promise.all([
      describe(readConn, readUser),
      describe(writeConn, writeUser),
    ]);
    const ready = reader.connected && writer.connected;
    res.status(ready ? 200 : 503).json({
      reader,
      writer,
      session: { store: 'MongoDB Atlas', collection: 'sessions', views: req.session.views },
    });
  } catch (err) {
    console.error('Status check failed:', err);
    res.status(503).json({ error: 'Database status unavailable' });
  }
});

module.exports = router;
