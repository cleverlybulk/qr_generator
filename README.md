# Qrcodegenerator

A secure Node.js app to generate and serve QR codes over HTTPS with API key authentication.

## Features
- HTTPS server (certificates in `certs/`)
- API key authentication
- Generate QR code from URL (saved in `ressources/`)
- Retrieve QR code by filename

## Usage
1. Place your SSL certificates in the `certs` directory.
2. Start the server: `npm start` (after setup)
3. Use the API endpoints:
   - `POST /generate?url=...` (with API key header)
   - `GET /qrcode/:filename` (with API key header)

## Setup
- Install dependencies: `npm install`
- Add your SSL certs to `certs/`
- Set your API key in environment or config

---
