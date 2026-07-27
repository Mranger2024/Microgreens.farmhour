import fs from 'fs';
import path from 'path';
import https from 'https';

// Automate provisioning of brand and trust assets into the Next.js public directory
try {
  const publicDir = path.join(process.cwd(), 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  // 1. Copy local brand logo
  const sourcePath = path.join(process.cwd(), 'logo.png');
  const targetPath = path.join(publicDir, 'logo.png');
  if (fs.existsSync(sourcePath)) {
    fs.copyFileSync(sourcePath, targetPath);
    console.log('[FarmHour Asset Manager] Successfully copied logo.png to public/logo.png');
  }

  // Helper to download files securely
  const downloadFile = (url, dest) => {
    if (fs.existsSync(dest) && fs.statSync(dest).size > 0) {
      return; // Already downloaded
    }

    const options = {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      },
    };

    const file = fs.createWriteStream(dest);
    https.get(url, options, (response) => {
      // Handle redirects (Wikimedia Commons frequently redirects requests)
      if (response.statusCode === 301 || response.statusCode === 302) {
        https.get(response.headers.location, options, (redirectResponse) => {
          if (redirectResponse.statusCode === 200) {
            redirectResponse.pipe(file);
            file.on('finish', () => {
              file.close();
              console.log(`[FarmHour Asset Manager] Downloaded redirect ${path.basename(dest)} successfully.`);
            });
          } else {
            console.error(`[FarmHour Asset Manager] Redirect error for ${url}: Status ${redirectResponse.statusCode}`);
            file.close();
            if (fs.existsSync(dest)) fs.unlinkSync(dest);
          }
        });
      } else if (response.statusCode === 200) {
        response.pipe(file);
        file.on('finish', () => {
          file.close();
          console.log(`[FarmHour Asset Manager] Downloaded ${path.basename(dest)} successfully.`);
        });
      } else {
        console.error(`[FarmHour Asset Manager] Failed to download from ${url}: Status ${response.statusCode}`);
        file.close();
        if (fs.existsSync(dest)) fs.unlinkSync(dest);
      }
    }).on('error', (err) => {
      console.error(`[FarmHour Asset Manager] Error downloading from ${url}:`, err.message);
      file.close();
      if (fs.existsSync(dest)) fs.unlinkSync(dest);
    });
  };

  // 2. Download FSSAI Logo
  downloadFile(
    'https://upload.wikimedia.org/wikipedia/en/e/ea/FSSAI_logo.png',
    path.join(publicDir, 'fssai_logo.png')
  );

  // 3. Download MSME Logo
  downloadFile(
    'https://upload.wikimedia.org/wikipedia/commons/b/be/MSME_logo_%28colour%29.svg',
    path.join(publicDir, 'msme_logo.svg')
  );

} catch (err) {
  console.error('[FarmHour Asset Manager] Failed to copy/download assets:', err);
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["images.unsplash.com"],
  },
};

export default nextConfig;
