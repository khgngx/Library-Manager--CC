require('dotenv').config();
const express = require('express');
const { engine } = require('express-handlebars');
const path = require('path');
const sessionMw = require('./middleware/session');
const booksRouter = require('./routes/books');
const statusRouter = require('./routes/status');
const accountRouter = require('./routes/account');
const { readConn, writeConn, readUser, writeUser } = require('./config/db');
const { STUDENT_ID, STUDENT_NAME, CODE_PREFIX, VAT } = require('./config/student');

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1); // required behind Render's proxy for secure cookies

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'same-origin');
  next();
});

app.engine('hbs', engine({ extname: '.hbs', defaultLayout: 'main' }));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// Before the session middleware so uptime pings and browser favicon requests don't create sessions.
app.get('/healthz', (req, res) => res.send('ok'));
app.get('/favicon.ico', (req, res) => res.status(204).end());

app.use(express.urlencoded({ extended: false }));
app.use(sessionMw);

app.use((req, res, next) => {
  req.session.views = (req.session.views || 0) + 1;
  res.locals.views = req.session.views;
  res.locals.studentName = STUDENT_NAME;
  res.locals.studentId = STUDENT_ID;
  res.locals.vat = VAT;
  res.locals.codePrefix = CODE_PREFIX;
  res.locals.isWriter = req.session.account === 'writer'; // default: least privilege
  res.locals.readUser = readUser;
  res.locals.writeUser = writeUser;
  next();
});

app.use('/status', statusRouter);
app.use('/account', accountRouter);
app.use('/', booksRouter);

app.use((req, res) => {
  res.status(404).render('error', { message: 'Không tìm thấy trang yêu cầu.' });
});

app.use((err, req, res, next) => {
  console.error(err);
  if (res.headersSent) return next(err);
  res.status(500).render('error', { message: 'Lỗi máy chủ. Vui lòng thử lại sau.' });
});

const PORT = process.env.PORT || 3000;
const server = app.listen(PORT, () => console.log(`Server running on ${PORT}`));

let shuttingDown = false;
const shutdown = () => {
  if (shuttingDown) return;
  shuttingDown = true;
  server.close(() => {
    Promise.allSettled([readConn.close(), writeConn.close()]).then(() => process.exit(0));
  });
};
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
