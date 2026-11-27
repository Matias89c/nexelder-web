// Builds public/og.png (1200x630) from the logo and the home screenshot. Run once: node scripts/make-og.mjs
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

const W = 1200, H = 630;
const logo = await sharp(await readFile('src/assets/logo.svg')).resize(120, 120).png().toBuffer();
const shotW = 300, shotH = 600;
const shot = await sharp('src/assets/screens/telefono-01-inicio.png').resize(shotW, shotH, { fit: 'cover', position: 'top' })
  .composite([{ input: Buffer.from(`<svg width="${shotW}" height="${shotH}"><rect width="${shotW}" height="${shotH}" rx="36" fill="#fff"/></svg>`), blend: 'dest-in' }])
  .png().toBuffer();

const bg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#3d86ff"/><stop offset="0.5" stop-color="#2343d6"/><stop offset="1" stop-color="#1a1466"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <circle cx="1010" cy="120" r="320" fill="#fff" opacity="0.07"/>
  <rect x="${W - shotW - 104}" y="40" width="${shotW + 24}" height="${shotH + 24}" rx="46" fill="#0d0b33"/>
  <g font-family="Inter, 'Segoe UI', Arial, sans-serif" fill="#fff">
    <text x="232" y="146" font-size="64" font-weight="800">NexElder</text>
    <text x="80" y="300" font-size="50" font-weight="700">El móvil fácil para</text>
    <text x="80" y="362" font-size="50" font-weight="700">personas mayores</text>
    <text x="80" y="440" font-size="28" opacity="0.88">Familia a un toque · SOS · Cuidado a distancia</text>
    <text x="80" y="540" font-size="24" opacity="0.75">nexelder.vercel.app</text>
  </g>
</svg>`;

await sharp(Buffer.from(bg))
  .composite([{ input: logo, left: 80, top: 52 }, { input: shot, left: W - shotW - 92, top: 52 }])
  .png({ compressionLevel: 9 }).toFile('public/og.png');
console.log('public/og.png written');
