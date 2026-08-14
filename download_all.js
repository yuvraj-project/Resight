const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const workspaceDir = 'p:/antigravity/Resight';
const screensDir = path.join(workspaceDir, 'screens');
const imagesDir = path.join(workspaceDir, 'images');
const designSystemDir = path.join(workspaceDir, 'design-system');

[screensDir, imagesDir, designSystemDir].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    
    function makeRequest(currentUrl, redirectCount = 0) {
      if (redirectCount > 10) {
        file.close();
        return reject(new Error('Too many redirects'));
      }
      
      const client = currentUrl.startsWith('https') ? https : http;
      client.get(currentUrl, (response) => {
        if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
          return makeRequest(response.headers.location, redirectCount + 1);
        }
        
        if (response.statusCode !== 200) {
          file.close();
          return reject(new Error(`Failed to get '${currentUrl}' (${response.statusCode})`));
        }
        
        response.pipe(file);
        file.on('finish', () => {
          file.close(() => resolve(dest));
        });
      }).on('error', (err) => {
        file.close();
        fs.unlink(dest, () => {});
        reject(err);
      });
    }

    makeRequest(url);
  });
}

function sanitizeFilename(name) {
  return name.replace(/[\/\\?%*:|"<>]/g, '-').trim();
}

async function main() {
  const screensData = JSON.parse(fs.readFileSync('C:/Users/yuvra/.gemini/antigravity/brain/edee23ab-4148-4009-84b9-65c354fd94f4/.system_generated/steps/49/output.txt', 'utf8')).screens;
  const projectData = JSON.parse(fs.readFileSync('C:/Users/yuvra/.gemini/antigravity/brain/edee23ab-4148-4009-84b9-65c354fd94f4/.system_generated/steps/45/output.txt', 'utf8')).projects.find(p => p.name.includes('13391357715456605011'));

  console.log(`Processing ${screensData.length} screens...`);

  // 1. Save Design System
  console.log('Saving Design System...');
  const designMd = projectData.designTheme.designMd;
  fs.writeFileSync(path.join(designSystemDir, 'DESIGN.md'), designMd, 'utf8');
  fs.writeFileSync(path.join(designSystemDir, 'design-tokens.json'), JSON.stringify(projectData.designTheme, null, 2), 'utf8');
  console.log('Design System saved.');

  // 2. Download all screens and screenshots
  for (const s of screensData) {
    const screenId = s.name.split('/').pop();
    const cleanTitle = sanitizeFilename(s.title);
    console.log(`Processing: [${screenId}] ${s.title}`);

    // Download Screenshot / Image
    if (s.screenshot && s.screenshot.downloadUrl) {
      const imgExt = '.png';
      const imgFilename = `${cleanTitle} [${screenId}]${imgExt}`;
      const imgPath = path.join(imagesDir, imgFilename);
      try {
        await downloadFile(s.screenshot.downloadUrl, imgPath);
        console.log(`  ✓ Image downloaded: ${imgFilename}`);
      } catch (err) {
        console.error(`  ✗ Failed to download image for ${s.title}:`, err.message);
      }
    }

    // Download Code / Content
    if (s.htmlCode && s.htmlCode.downloadUrl) {
      const isMd = s.htmlCode.mimeType === 'text/markdown' || cleanTitle.endsWith('.md');
      const ext = isMd ? '.md' : '.html';
      const codeFilename = cleanTitle.endsWith(ext) ? `${cleanTitle.slice(0, -ext.length)} [${screenId}]${ext}` : `${cleanTitle} [${screenId}]${ext}`;
      const codePath = path.join(screensDir, codeFilename);
      try {
        await downloadFile(s.htmlCode.downloadUrl, codePath);
        console.log(`  ✓ Code downloaded: ${codeFilename}`);
      } catch (err) {
        console.error(`  ✗ Failed to download code for ${s.title}:`, err.message);
      }
    } else if (typeof s.htmlCode === 'string' && s.htmlCode.length > 0) {
      const codeFilename = `${cleanTitle} [${screenId}].html`;
      fs.writeFileSync(path.join(screensDir, codeFilename), s.htmlCode, 'utf8');
      console.log(`  ✓ Code written: ${codeFilename}`);
    }
  }

  // Generate an index/manifest file
  const manifest = {
    project: {
      id: "13391357715456605011",
      title: projectData.title,
      deviceType: projectData.deviceType,
      colorMode: projectData.designTheme.colorMode,
      font: projectData.designTheme.font,
      roundness: projectData.designTheme.roundness
    },
    screens: screensData.map(s => ({
      id: s.name.split('/').pop(),
      title: s.title,
      width: s.width,
      height: s.height,
      hasScreenshot: !!s.screenshot?.downloadUrl,
      hasCode: !!(s.htmlCode?.downloadUrl || typeof s.htmlCode === 'string')
    }))
  };

  fs.writeFileSync(path.join(workspaceDir, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');
  console.log('Manifest written successfully!');
}

main().catch(console.error);
