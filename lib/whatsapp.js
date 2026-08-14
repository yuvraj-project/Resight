const { WHATSAPP_API_TOKEN, WHATSAPP_PHONE_NUMBER_ID, WHATSAPP_NOTIFY_NUMBER } = process.env;

async function sendWhatsAppMessage(text) {
  if (!WHATSAPP_API_TOKEN || !WHATSAPP_PHONE_NUMBER_ID) {
    console.warn("⚠️ WHATSAPP_API_TOKEN or WHATSAPP_PHONE_NUMBER_ID is empty. WhatsApp notifications skipped.");
    return;
  }

  const url = `https://graph.facebook.com/v22.0/${WHATSAPP_PHONE_NUMBER_ID}/messages`;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${WHATSAPP_API_TOKEN}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: WHATSAPP_NOTIFY_NUMBER,
        type: 'text',
        text: { body: text }
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("WhatsApp API Error:", errorText);
    }
  } catch (error) {
    console.error("Error sending WhatsApp message:", error);
  }
}

function sendBookingWhatsApp(booking) {
  const text = `🔔 New Booking!\n\nName: ${booking.name}\nPhone: ${booking.phone}\nDate: ${booking.date}\nTime: ${booking.time}\n\n— Resight Website`;
  return sendWhatsAppMessage(text);
}

function sendEnquiryWhatsApp(enquiry) {
  const text = `📩 New Enquiry!\n\nName: ${enquiry.name}\nContact: ${enquiry.contact}\nMessage: ${enquiry.message}\n\n— Resight Website`;
  return sendWhatsAppMessage(text);
}

module.exports = {
  sendBookingWhatsApp,
  sendEnquiryWhatsApp
};
