require('dotenv').config();
const express = require('express');
const session = require('express-session');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
  secret: process.env.SESSION_SECRET || 'secret',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false } // Set to true if using HTTPS
}));

// Set app.locals
app.locals.whatsappNumber = process.env.SHOP_WHATSAPP_NUMBER || '';
app.locals.shopPhone = process.env.SHOP_PHONE || '';
app.locals.shopEmail = process.env.SHOP_EMAIL || '';
app.locals.instagramUrl = process.env.INSTAGRAM_URL || '';
app.locals.facebookUrl = process.env.FACEBOOK_URL || '';

// Routes
const pagesRouter = require('./routes/pages');
const apiRouter = require('./routes/api');

app.use('/', pagesRouter);
app.use('/api', apiRouter);

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

const os = require('os');

function getLocalIpAddresses() {
  const interfaces = os.networkInterfaces();
  const addresses = [];
  for (const name of Object.keys(interfaces)) {
    for (const net of interfaces[name]) {
      if (net.family === 'IPv4' && !net.internal) {
        addresses.push(net.address);
      }
    }
  }
  return addresses;
}

const HOST = '0.0.0.0';

const mailer = require('./lib/mailer');

// Only start the HTTP server when running locally (not on Vercel)
if (!process.env.VERCEL) {
  const server = app.listen(PORT, HOST, () => {
    console.log(`\n🚀 Resight server is running!\n`);
    console.log(`  Local:            http://localhost:${PORT}`);
    const localIps = getLocalIpAddresses();
    localIps.forEach(ip => {
      console.log(`  On Your Network:  http://${ip}:${PORT}`);
    });
    console.log(`\n📱 Open the 'On Your Network' link on your phone or any device connected to the same Wi-Fi.\n`);

    // Verify SMTP Transporter Configuration
    mailer.verifyTransporter();
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`\n⚠️ Port ${PORT} is already in use by another process.`);
      console.error(`To free port ${PORT} on Windows PowerShell, run:`);
      console.error(`Stop-Process -Id (Get-NetTCPConnection -LocalPort ${PORT}).OwningProcess -Force\n`);
    } else {
      console.error(err);
    }
  });
}

// Export for Vercel serverless function
module.exports = app;

