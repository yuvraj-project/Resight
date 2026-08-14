const nodemailer = require('nodemailer');

let cachedTransporter = null;

function getTransporter() {
  if (cachedTransporter) return cachedTransporter;

  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = Number(process.env.SMTP_PORT) || 587;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!pass || !user) {
    console.warn('⚠️ SMTP_USER or SMTP_PASS is missing in environment. Email sending disabled.');
    return null;
  }

  const isSecure = port === 465;

  cachedTransporter = nodemailer.createTransport({
    host: host,
    port: port,
    secure: isSecure,
    auth: {
      user: user,
      pass: pass
    },
    tls: {
      rejectUnauthorized: false
    }
  });

  return cachedTransporter;
}

async function verifyTransporter() {
  const transporter = getTransporter();
  if (!transporter) {
    console.warn('⚠️ Transporter verification skipped: Credentials not configured.');
    return false;
  }
  try {
    await transporter.verify();
    console.log('✅ SMTP Transporter Connection Verified Successfully.');
    return true;
  } catch (error) {
    console.error('❌ SMTP Transporter Verification Error:', error.message);
    return false;
  }
}

async function sendBookingNotification(booking) {
  const transporter = getTransporter();
  const shopEmail = process.env.SHOP_EMAIL || 'resight123@gmail.com';
  const smtpUser = process.env.SMTP_USER;

  if (!transporter) {
    const errorMsg = 'SMTP credentials not configured on server.';
    console.error(`[Mailer Error] ${errorMsg}`);
    throw new Error(errorMsg);
  }

  try {
    console.log(`[Mailer] Sending Eye Check-Up booking email for "${booking.name}" to ${shopEmail}...`);
    
    const info = await transporter.sendMail({
      from: `"Resight Eyecare & Eyewear" <${smtpUser}>`,
      to: shopEmail,
      replyTo: smtpUser,
      subject: `🔔 New Eye Check-Up Booking: ${booking.name}`,
      text: `🔔 New Eye Check-Up Appointment Booking!\n\nName: ${booking.name}\nPhone: ${booking.phone}\nPreferred Date: ${booking.date}\nPreferred Time: ${booking.time}\n\n— Resight Eyecare & Eyewear Website`
    });

    console.log(`[Mailer] Booking email sent successfully! MessageID: ${info.messageId}`);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error(`[Mailer Error] Failed to send booking email for "${booking.name}":`, error.message);
    throw error;
  }
}

async function sendEnquiryNotification(enquiry) {
  const transporter = getTransporter();
  const shopEmail = process.env.SHOP_EMAIL || 'resight123@gmail.com';
  const smtpUser = process.env.SMTP_USER;

  if (!transporter) {
    console.warn('[Mailer] SMTP credentials missing. Skipping enquiry email.');
    return { success: false, reason: 'SMTP not configured' };
  }

  try {
    console.log(`[Mailer] Sending enquiry notification for "${enquiry.name}" to ${shopEmail}...`);

    const info = await transporter.sendMail({
      from: `"Resight Eyecare & Eyewear" <${smtpUser}>`,
      to: shopEmail,
      replyTo: smtpUser,
      subject: `📩 New Website Enquiry: ${enquiry.name}`,
      text: `📩 New Website Enquiry!\n\nName: ${enquiry.name}\nContact: ${enquiry.contact || 'N/A'}\nMessage: ${enquiry.message}\n\n— Resight Eyecare & Eyewear Website`
    });

    console.log(`[Mailer] Enquiry email sent successfully! MessageID: ${info.messageId}`);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error(`[Mailer Error] Failed to send enquiry email for "${enquiry.name}":`, error.message);
    throw error;
  }
}

module.exports = {
  verifyTransporter,
  sendBookingNotification,
  sendEnquiryNotification
};
