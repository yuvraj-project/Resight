const http = require('http');

const routes = ['/', '/shop', '/product/resight-arc', '/book', '/about', '/visit', '/admin'];

async function testGET() {
  for (const r of routes) {
    await new Promise((resolve) => {
      http.get('http://localhost:3000' + r, (res) => {
        console.log(`GET ${r} -> Status ${res.statusCode}`);
        resolve();
      }).on('error', (err) => {
        console.error(`GET ${r} -> Error: ${err.message}`);
        resolve();
      });
    });
  }
}

async function testPOST() {
  // Booking API
  const bookingData = JSON.stringify({
    name: 'Test Customer',
    phone: '+919876543210',
    date: '2026-09-01',
    time: 'morning'
  });

  const req1 = http.request('http://localhost:3000/api/bookings', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(bookingData)
    }
  }, (res) => {
    let body = '';
    res.on('data', chunk => body += chunk);
    res.on('end', () => console.log('POST /api/bookings -> Status:', res.statusCode, body));
  });
  req1.write(bookingData);
  req1.end();

  // Enquiry API
  const enquiryData = JSON.stringify({
    name: 'Test Visitor',
    contact: 'test@example.com',
    message: 'Hello, testing enquiry system.'
  });

  const req2 = http.request('http://localhost:3000/api/enquiries', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(enquiryData)
    }
  }, (res) => {
    let body = '';
    res.on('data', chunk => body += chunk);
    res.on('end', () => console.log('POST /api/enquiries -> Status:', res.statusCode, body));
  });
  req2.write(enquiryData);
  req2.end();
}

async function main() {
  console.log('--- Testing GET Routes ---');
  await testGET();
  console.log('\n--- Testing POST APIs ---');
  await testPOST();
}

main();
