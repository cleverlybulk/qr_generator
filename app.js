

require('dotenv').config();
const fs = require('fs');
const path = require('path');
const https = require('https');
const express = require('express');
const QRCode = require('qrcode');

const app = express();
const PORT = process.env.PORT;
const API_KEY = process.env.API_KEY;
const CERT_DIR = path.join(__dirname, 'certs');
const QR_DIR = path.join(__dirname, 'ressources');

// Load SSL certificates
const sslOptions = {
  key: fs.readFileSync(path.join(CERT_DIR, 'key.pem')),
  cert: fs.readFileSync(path.join(CERT_DIR, 'cert.pem'))
};

// API key middleware
function apiKeyAuth(req, res, next) {
  const key = req.headers['x-api-key'];
  if (key !== API_KEY) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
}

app.use(express.json());
app.use(apiKeyAuth);

// Generate QR code endpoint
app.post('/generate', async (req, res) => {
  const url = req.query.url;
  if (!url) return res.status(400).json({ error: 'Missing url parameter' });
  const filename = `qr_${Date.now()}.png`;
  const filepath = path.join(QR_DIR, filename);
  try {
    await QRCode.toFile(filepath, url);
    res.json({ filename });
  } catch (err) {
    res.status(500).json({ error: 'QR code generation failed' });
  }
});

// Get QR code endpoint
app.get('/qrcode/:filename', (req, res) => {
  const filename = req.params.filename;
  const filepath = path.join(QR_DIR, filename);
  if (!fs.existsSync(filepath)) {
    return res.status(404).json({ error: 'QR code not found' });
  }
  res.sendFile(filepath);
});

// List all QR codes endpoint
app.get('/qrcodes', (req, res) => {
  fs.readdir(QR_DIR, (err, files) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to list QR codes' });
    }
    // Only return .png files
    const qrFiles = files.filter(f => f.endsWith('.png'));
    res.json({ qrcodes: qrFiles });
  });
});

https.createServer(sslOptions, app).listen(PORT, () => {
  console.log(`HTTPS server running on port ${PORT}`);
});
