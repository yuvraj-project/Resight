require('dotenv').config();
const nodemailer = require('nodemailer');

const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SHOP_EMAIL } = process.env;

console.log('--- DIAGNOSTIC SMTP TEST ---');
console.log('SMTP_HOST:', SMTP_HOST || 'NOT SET');
console.log('SMTP_PORT:', SMTP_PORT || 'NOT SET');
console.log('SMTP_USER:', SMTP_USER ? 'SET (configured)' : 'NOT SET');
console.log('SMTP_PASS:', SMTP_PASS ? 'SET (configured)' : 'NOT SET');
console.log('SHOP_EMAIL:', SHOP_EMAIL || 'NOT SET');

if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
  console.error('❌ Missing required SMTP environment variables.');
  process.exit(1);
}

const portNum = Number(SMTP_PORT) || 587;
const isSecure = portNum === 465;

const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port: portNum,
  secure: isSecure, // true for 465, false for 587
  auth: {
    user: SMTP_USER,
    pass: SMTP_PASS
  },
  tls: {
    rejectUnauthorized: false
  }
});

async function testConnection() {
  try {
    console.log('\nTesting SMTP transporter.verify()...');
    const verifyResult = await transporter.verify();
    console.log('✅ SMTP Transporter Verification SUCCESS:', verifyResult);

    console.log('\nSending test booking email to SHOP_EMAIL...');
    const info = await transporter.sendMail({
      from: `"Resight Eyecare & Eyewear" <${SMTP_USER}>`,
      to: SHOP_EMAIL,
      replyTo: SMTP_USER,
      subject: `Test Eye Check-Up Booking: Test User`,
      text: `🔔 New Eye Check-Up Appointment Booking!\n\nName: Test User\nPhone: +919876543210\nDate: 2026-08-20\nTime: 11:00 AM\n\n— Resight Website`
    });

    console.log('✅ Test email sent successfully!');
    console.log('Message ID:', info.messageId);
    console.log('Response:', info.response);
  } catch (err) {
    console.error('❌ SMTP TEST FAILED:');
    console.error('Error Code:', err.code);
    console.error('Error Command:', err.command);
    console.error('Error Response:', err.response);
    console.error('Full Error Stack:', err);
  }
}

testConnection();
