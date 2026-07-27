const fs = require('fs');
const path = require('path');
const https = require('https');

const publicDir = path.join(__dirname, 'public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

const downloadFile = (url, dest) => {
  const file = fs.createWriteStream(dest);
  https.get(url, (response) => {
    if (response.statusCode === 301 || response.statusCode === 302) {
      https.get(response.headers.location, (redirectResponse) => {
        if (redirectResponse.statusCode === 200) {
          redirectResponse.pipe(file);
          file.on('finish', () => {
            file.close();
            console.log(`Successfully downloaded ${path.basename(dest)}`);
          });
        } else {
          console.error(`Redirect error: ${redirectResponse.statusCode}`);
          file.close();
          fs.unlinkSync(dest);
        }
      });
    } else if (response.statusCode === 200) {
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log(`Successfully downloaded ${path.basename(dest)}`);
      });
    } else {
      console.error(`Failed to download: ${response.statusCode}`);
      file.close();
      fs.unlinkSync(dest);
    }
  }).on('error', (err) => {
    console.error(`Error:`, err.message);
    file.close();
    if (fs.existsSync(dest)) fs.unlinkSync(dest);
  });
};

downloadFile(
  'https://upload.wikimedia.org/wikipedia/en/e/ea/FSSAI_logo.png',
  path.join(publicDir, 'fssai_logo.png')
);

downloadFile(
  'https://upload.wikimedia.org/wikipedia/commons/b/be/MSME_logo_%28colour%29.svg',
  path.join(publicDir, 'msme_logo.svg')
);
