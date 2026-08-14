const path = require('path');
const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  const artifactDir = 'C:\\Users\\yuvra\\.gemini\\antigravity\\brain\\11718aef-a333-4752-b211-2112f2e86b79';

  // 1. Mobile Home Page - Editorial Section (Read Our Story, No Image)
  const mobilePage = await browser.newPage();
  await mobilePage.setViewport({ width: 375, height: 812, deviceScaleFactor: 2, isMobile: true });
  await mobilePage.goto('http://localhost:3000/', { waitUntil: 'networkidle2' });
  await mobilePage.evaluate(() => {
    const el = document.querySelector('a[href="/about"]');
    if (el) el.scrollIntoView({ block: 'center' });
  });
  await new Promise(r => setTimeout(r, 1000));
  await mobilePage.screenshot({ path: path.join(artifactDir, 'mobile_read_our_story_no_image.png'), fullPage: false });

  // 2. Mobile Home Page - Bottom Sheet Popup & Shifted Floating WhatsApp
  await mobilePage.goto('http://localhost:3000/', { waitUntil: 'networkidle2' });
  await mobilePage.evaluate(() => window.scrollBy(0, 200));
  await new Promise(r => setTimeout(r, 3500));
  await mobilePage.screenshot({ path: path.join(artifactDir, 'mobile_bottom_sheet_popup.png'), fullPage: false });

  // 3. Desktop Home Page - Read Our Story Section (Image Retained)
  const desktopPage = await browser.newPage();
  await desktopPage.setViewport({ width: 1280, height: 900, deviceScaleFactor: 2 });
  await desktopPage.goto('http://localhost:3000/', { waitUntil: 'networkidle2' });
  await desktopPage.evaluate(() => {
    const el = document.querySelector('a[href="/about"]');
    if (el) el.scrollIntoView({ block: 'center' });
  });
  await new Promise(r => setTimeout(r, 1000));
  await desktopPage.screenshot({ path: path.join(artifactDir, 'desktop_read_our_story_with_image.png'), fullPage: false });

  await browser.close();
  console.log('Visual correction screenshots complete!');
})();
