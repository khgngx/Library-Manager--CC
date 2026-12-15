const express = require('express');

const router = express.Router();
const ACCOUNTS = ['reader', 'writer'];

// Stores the active account in the Atlas-backed session so it survives restarts and scaling.
// Regenerates the session ID on privilege switch to prevent session fixation while keeping views.
router.post('/', (req, res, next) => {
  const account = req.body?.account;
  if (typeof account !== 'string' || !ACCOUNTS.includes(account)) {
    return res.status(400).render('error', { message: 'Tài khoản không hợp lệ.' });
  }
  const views = req.session.views || 0;
  req.session.regenerate((err) => {
    if (err) return next(err);
    req.session.views = views;
    req.session.account = account;
    res.redirect('/');
  });
});

module.exports = router;
