import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

mkdirSync('public/icons', { recursive: true });

const svg = `
<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFDCE6"/>
      <stop offset="100%" stop-color="#F599B2"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="112" fill="url(#g)"/>
  <rect x="128" y="120" width="256" height="272" rx="28" fill="#ffffff" opacity="0.95"/>
  <rect x="160" y="168" width="192" height="20" rx="10" fill="#F599B2" opacity="0.5"/>
  <rect x="160" y="212" width="140" height="20" rx="10" fill="#F599B2" opacity="0.3"/>
  <circle cx="256" cy="300" r="70" fill="#F599B2"/>
  <path d="M225 300l22 24 42 -50" stroke="#ffffff" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
</svg>
`;

const sizes = [
  { file: 'public/icons/icon-192.png', size: 192 },
  { file: 'public/icons/icon-512.png', size: 512 },
  { file: 'public/icons/maskable-512.png', size: 512 },
  { file: 'public/apple-touch-icon.png', size: 180 },
];

for (const { file, size } of sizes) {
  await sharp(Buffer.from(svg)).resize(size, size).png().toFile(file);
  console.log('wrote', file);
}
