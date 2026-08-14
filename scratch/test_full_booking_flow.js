require('dotenv').config();
const http = require('http');

async function testBookingEndpoint() {
  console.log('=== TESTING COMPLETE APPOINTMENT BOOKING & EMAIL FLOW ===\n');

  const postData = JSON.stringify({
    name: 'Yuvraj (Test User)',
    phone: '+919103128616',
    date: '2026-08-25',
    time: 'Morning (10 AM - 1 PM)'
  });

  const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/bookings',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(postData)
    }
  };

  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        console.log(`HTTP Response Status Code: ${res.statusCode}`);
        console.log(`Response Body: ${data}\n`);

        try {
          const json = JSON.parse(data);
          if (res.statusCode === 200 && json.success) {
            console.log('✅ TEST PASSED: Appointment API received request, sent email via SMTP, and returned HTTP 200!');
            resolve(json);
          } else {
            console.error('❌ TEST FAILED: Backend returned error status or email failed.');
            reject(new Error(json.message || 'Booking API test failed'));
          }
        } catch (err) {
          reject(err);
        }
      });
    });

    req.on('error', (err) => {
      console.error('❌ HTTP Request Error:', err.message);
      reject(err);
    });

    req.write(postData);
    req.end();
  });
}

testBookingEndpoint().catch(err => {
  console.error('Test execution failed:', err);
  process.exit(1);
});
