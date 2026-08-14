const express = require('express');
const router = express.Router();
const db = require('../lib/db');
const mailer = require('../lib/mailer');
const whatsapp = require('../lib/whatsapp');

router.post('/bookings', async (req, res) => {
  const { name, phone, date, time } = req.body;
  if (!name || !phone || !date || !time) {
    return res.status(400).json({ success: false, message: 'All fields are required' });
  }

  try {
    // 1. Store booking in database
    await db.addBooking({ name, phone, date, time });

    // 2. Send Email Notification (Awaited to verify delivery)
    await mailer.sendBookingNotification({ name, phone, date, time });

    // 3. Send WhatsApp Notification asynchronously if configured
    whatsapp.sendBookingWhatsApp({ name, phone, date, time }).catch(err => {
      console.warn('WhatsApp booking notification skipped/failed:', err.message);
    });

    // 4. Return success only after email confirmed
    res.json({ success: true, message: 'Booking confirmed! Notification email sent.' });
  } catch (error) {
    console.error("Error processing booking or sending email:", error.message);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to send appointment confirmation email. Please try again or contact us directly.' 
    });
  }
});

router.post('/enquiries', async (req, res) => {
  const { name, contact, phone, email, message } = req.body;
  const contactInfo = contact || [phone, email].filter(Boolean).join(' | ');

  if (!name || (!contactInfo && !phone && !email) || !message) {
    return res.status(400).json({ success: false, message: 'All fields are required' });
  }

  try {
    const payload = { name, contact: contactInfo, phone, email, message };
    await db.addEnquiry(payload);
    
    // Fire notifications in parallel
    Promise.allSettled([
      mailer.sendEnquiryNotification(payload),
      whatsapp.sendEnquiryWhatsApp(payload)
    ]);

    res.json({ success: true, message: 'Enquiry submitted' });
  } catch (error) {
    console.error("Error creating enquiry:", error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
