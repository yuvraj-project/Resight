const path = require('path');
const puppeteer = require('puppeteer');

(async () => {
  console.log('=== TESTING BROWSER BOOKING FORM SUBMISSION ===');

  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const artifactDir = 'C:\\Users\\yuvra\\.gemini\\antigravity\\brain\\11718aef-a333-4752-b211-2112f2e86b79';
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900, deviceScaleFactor: 2 });
  await page.goto('http://localhost:3000/book', { waitUntil: 'networkidle2' });

  // Fill in form fields
  await page.type('#name', 'Ananya Sharma (Browser Test)');
  await page.type('#phone', '+919103128616');
  await page.type('#date', '2026-08-30');
  await page.select('#time', 'Afternoon (1 PM - 5 PM)');

  // Take screenshot before submission
  await page.screenshot({ path: path.join(artifactDir, 'booking_form_filled.png'), fullPage: false });

  // Click Submit button
  console.log('Clicking Confirm Appointment button...');
  await page.click('#booking-form button[type="submit"]');

  // Wait for success element to become visible
  await page.waitForSelector('#booking-success:not(.hidden)', { timeout: 10000 });
  console.log('✅ Booking success message displayed in browser!');

  // Take screenshot after submission
  await page.screenshot({ path: path.join(artifactDir, 'booking_form_success.png'), fullPage: false });

  await browser.close();
  console.log('Browser booking UI test complete!');
})();
