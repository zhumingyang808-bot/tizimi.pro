import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const IMAGES_DIR = path.resolve('public/images');
const ICONS_DIR = path.resolve('public/icons');
fs.mkdirSync(IMAGES_DIR, { recursive: true });
fs.mkdirSync(ICONS_DIR, { recursive: true });

function buildSpiralStaircaseSvg(cx, cy, scale = 1) {
  // Generates 16 ascending sculptural white steps with champagne gold trim spiraling upward through the ring
  const steps = [];
  const count = 16;
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const angle = -0.65 + t * 2.45;
    const rx = 145 * scale;
    const ry = 42 * scale;
    const x = cx + Math.sin(angle) * rx - 60 * scale + t * 85 * scale;
    const y = cy + 190 * scale - t * 340 * scale + Math.cos(angle) * ry * 0.25;
    const w = (74 + Math.sin(t * Math.PI) * 26) * scale;
    const h = (14 + t * 4) * scale;
    const skew = (-12 + t * 24);
    const opacity = 0.88 + t * 0.12;
    steps.push(`
      <g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)}) skewX(${skew.toFixed(1)})" opacity="${opacity.toFixed(2)}">
        <rect x="0" y="4" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="rgba(16,32,74,0.10)"/>
        <rect x="0" y="0" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="url(#stair-white)" stroke="#E3E9F2" stroke-width="0.9"/>
        <rect x="0" y="0" width="${w.toFixed(1)}" height="2.2" rx="1.5" fill="url(#champagne-gold)"/>
      </g>
    `);
  }
  return steps.join('\n');
}

const desktopHeroSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900">
  <defs>
    <linearGradient id="bg-ice" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F8FAFD"/>
      <stop offset="55%" stop-color="#F8FAFD"/>
      <stop offset="100%" stop-color="#EDF4FF"/>
    </linearGradient>
    <radialGradient id="sky-portal" cx="52%" cy="38%" r="58%">
      <stop offset="0%" stop-color="#B9E2FE"/>
      <stop offset="45%" stop-color="#6DBAF8"/>
      <stop offset="82%" stop-color="#2455E6"/>
      <stop offset="100%" stop-color="#173BB3"/>
    </radialGradient>
    <linearGradient id="silver-ring" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="30%" stop-color="#E2EAF6"/>
      <stop offset="55%" stop-color="#B8C7DF"/>
      <stop offset="80%" stop-color="#F1F5FB"/>
      <stop offset="100%" stop-color="#9EB1CF"/>
    </linearGradient>
    <linearGradient id="champagne-gold" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#DFB97A"/>
      <stop offset="50%" stop-color="#C99B58"/>
      <stop offset="100%" stop-color="#E7C893"/>
    </linearGradient>
    <linearGradient id="stair-white" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#E7EEF9"/>
    </linearGradient>
    <radialGradient id="silver-sphere" cx="35%" cy="30%" r="65%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="45%" stop-color="#D6E1F2"/>
      <stop offset="100%" stop-color="#8FA4C6"/>
    </radialGradient>
    <linearGradient id="glass-plane" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="rgba(131,201,250,0.34)"/>
      <stop offset="100%" stop-color="rgba(255,255,255,0.08)"/>
    </linearGradient>
    <filter id="soft-blur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="24"/>
    </filter>
    <filter id="cloud-blur" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="14"/>
    </filter>
    <clipPath id="portal-clip">
      <circle cx="1110" cy="445" r="268"/>
    </clipPath>
  </defs>

  <!-- Clean ice-white background with generous left typography space -->
  <rect width="1600" height="900" fill="url(#bg-ice)"/>

  <!-- Subtle architectural horizon lines on right -->
  <line x1="700" y1="740" x2="1560" y2="740" stroke="#DCE6F5" stroke-width="1.5"/>
  <ellipse cx="1110" cy="742" rx="280" ry="22" fill="rgba(16,32,74,0.07)" filter="url(#soft-blur)"/>

  <!-- Sky and clouds inside the circular portal -->
  <g clip-path="url(#portal-clip)">
    <rect x="820" y="160" width="580" height="580" fill="url(#sky-portal)"/>
    <!-- Soft layered clouds -->
    <ellipse cx="1010" cy="495" rx="190" ry="52" fill="rgba(255,255,255,0.68)" filter="url(#cloud-blur)"/>
    <ellipse cx="1205" cy="535" rx="210" ry="64" fill="rgba(255,255,255,0.82)" filter="url(#cloud-blur)"/>
    <ellipse cx="1120" cy="605" rx="260" ry="70" fill="rgba(248,250,253,0.90)" filter="url(#cloud-blur)"/>
    <ellipse cx="960" cy="360" rx="120" ry="28" fill="rgba(255,255,255,0.42)" filter="url(#cloud-blur)"/>
    <!-- Distant horizon glow -->
    <rect x="820" y="610" width="580" height="120" fill="rgba(255,255,255,0.35)"/>
  </g>

  <!-- Translucent ice-blue architectural glass fin -->
  <polygon points="845,595 985,310 1045,335 905,620" fill="url(#glass-plane)" stroke="rgba(255,255,255,0.75)" stroke-width="1.2"/>

  <!-- Monumental Brushed Silver Ring -->
  <circle cx="1110" cy="445" r="286" fill="none" stroke="url(#silver-ring)" stroke-width="38"/>
  <!-- Champagne Gold outer and inner rim lines -->
  <circle cx="1110" cy="445" r="305" fill="none" stroke="url(#champagne-gold)" stroke-width="2.2" opacity="0.9"/>
  <circle cx="1110" cy="445" r="267" fill="none" stroke="url(#champagne-gold)" stroke-width="2" opacity="0.85"/>
  <!-- Thin orbital accent arc -->
  <path d="M840 280 A325 325 0 0 1 1375 265" fill="none" stroke="url(#champagne-gold)" stroke-width="1.6" stroke-dasharray="6 8" opacity="0.65"/>

  <!-- White Sculptural Spiral Staircase -->
  ${buildSpiralStaircaseSvg(1105, 465, 1.05)}

  <!-- Floating Silver Spheres & Geometric Accents -->
  <circle cx="855" cy="245" r="24" fill="url(#silver-sphere)"/>
  <circle cx="1415" cy="305" r="34" fill="url(#silver-sphere)"/>
  <circle cx="1370" cy="645" r="18" fill="url(#silver-sphere)"/>
  <circle cx="910" cy="675" r="14" fill="url(#champagne-gold)" opacity="0.85"/>
</svg>`;

const mobileHeroSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1100" width="900" height="1100">
  <defs>
    <linearGradient id="m-bg-ice" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F8FAFD"/>
      <stop offset="48%" stop-color="#F8FAFD"/>
      <stop offset="100%" stop-color="#EAF2FF"/>
    </linearGradient>
    <radialGradient id="m-sky-portal" cx="50%" cy="38%" r="58%">
      <stop offset="0%" stop-color="#B9E2FE"/>
      <stop offset="48%" stop-color="#6DBAF8"/>
      <stop offset="85%" stop-color="#2455E6"/>
      <stop offset="100%" stop-color="#173BB3"/>
    </radialGradient>
    <linearGradient id="silver-ring" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="45%" stop-color="#D7E2F2"/>
      <stop offset="100%" stop-color="#9EB1CF"/>
    </linearGradient>
    <linearGradient id="champagne-gold" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#DFB97A"/>
      <stop offset="50%" stop-color="#C99B58"/>
      <stop offset="100%" stop-color="#E7C893"/>
    </linearGradient>
    <linearGradient id="stair-white" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#E7EEF9"/>
    </linearGradient>
    <radialGradient id="silver-sphere" cx="35%" cy="30%" r="65%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="50%" stop-color="#D6E1F2"/>
      <stop offset="100%" stop-color="#8FA4C6"/>
    </radialGradient>
    <filter id="m-blur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="16"/>
    </filter>
    <clipPath id="m-portal-clip">
      <circle cx="450" cy="700" r="228"/>
    </clipPath>
  </defs>
  <rect width="900" height="1100" fill="url(#m-bg-ice)"/>
  <ellipse cx="450" cy="968" rx="230" ry="18" fill="rgba(16,32,74,0.08)" filter="url(#m-blur)"/>
  <g clip-path="url(#m-portal-clip)">
    <rect x="200" y="450" width="500" height="500" fill="url(#m-sky-portal)"/>
    <ellipse cx="380" cy="750" rx="150" ry="42" fill="rgba(255,255,255,0.72)" filter="url(#m-blur)"/>
    <ellipse cx="520" cy="805" rx="180" ry="52" fill="rgba(248,250,253,0.88)" filter="url(#m-blur)"/>
  </g>
  <circle cx="450" cy="700" r="244" fill="none" stroke="url(#silver-ring)" stroke-width="32"/>
  <circle cx="450" cy="700" r="260" fill="none" stroke="url(#champagne-gold)" stroke-width="2" opacity="0.9"/>
  <circle cx="450" cy="700" r="228" fill="none" stroke="url(#champagne-gold)" stroke-width="1.8" opacity="0.85"/>
  ${buildSpiralStaircaseSvg(450, 710, 0.88)}
  <circle cx="205" cy="520" r="20" fill="url(#silver-sphere)"/>
  <circle cx="715" cy="560" r="26" fill="url(#silver-sphere)"/>
  <circle cx="675" cy="895" r="14" fill="url(#champagne-gold)" opacity="0.85"/>
</svg>`;

const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <defs>
    <linearGradient id="og-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F8FAFD"/>
      <stop offset="100%" stop-color="#E8F0FE"/>
    </linearGradient>
    <radialGradient id="og-sky" cx="50%" cy="40%" r="55%">
      <stop offset="0%" stop-color="#83C9FA"/>
      <stop offset="100%" stop-color="#2455E6"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#og-bg)"/>
  <circle cx="910" cy="315" r="185" fill="url(#og-sky)"/>
  <circle cx="910" cy="315" r="198" fill="none" stroke="#FFFFFF" stroke-width="24"/>
  <circle cx="910" cy="315" r="210" fill="none" stroke="#C99B58" stroke-width="2.5"/>
  <text x="90" y="255" fill="#10204A" font-family="'PingFang SC','Microsoft YaHei',sans-serif" font-size="64" font-weight="700">梯子迷</text>
  <text x="90" y="325" fill="#2455E6" font-family="'PingFang SC','Microsoft YaHei',sans-serif" font-size="34" font-weight="600">2026–2027 梯子推荐与机场选购指南</text>
  <text x="90" y="388" fill="#52627A" font-family="'PingFang SC','Microsoft YaHei',sans-serif" font-size="24">套餐对比 · 客户端教程 · 网络知识 · 实用工具 · tizimi.pro</text>
</svg>`;

async function run() {
  await sharp(Buffer.from(desktopHeroSvg))
    .webp({ quality: 92 })
    .toFile(path.join(IMAGES_DIR, 'hero-ring-desktop.webp'));

  await sharp(Buffer.from(mobileHeroSvg))
    .webp({ quality: 92 })
    .toFile(path.join(IMAGES_DIR, 'hero-ring-mobile.webp'));

  await sharp(Buffer.from(ogSvg))
    .webp({ quality: 90 })
    .toFile(path.join(IMAGES_DIR, 'og-home.webp'));

  await sharp(Buffer.from(ogSvg))
    .webp({ quality: 90 })
    .toFile(path.join(IMAGES_DIR, 'og-default.webp'));

  const faviconSvgBuf = fs.readFileSync(path.join(ICONS_DIR, 'favicon.svg'));
  await sharp(faviconSvgBuf)
    .resize(180, 180)
    .png()
    .toFile(path.join(ICONS_DIR, 'apple-touch-icon.png'));

  // Create valid 32x32 ICO wrapping PNG payload
  const png32 = await sharp(faviconSvgBuf).resize(32, 32).png().toBuffer();
  const icoHeader = Buffer.alloc(6);
  icoHeader.writeUInt16LE(0, 0); // reserved
  icoHeader.writeUInt16LE(1, 2); // type 1 = ICO
  icoHeader.writeUInt16LE(1, 4); // count = 1
  const dirEntry = Buffer.alloc(16);
  dirEntry.writeUInt8(32, 0);
  dirEntry.writeUInt8(32, 1);
  dirEntry.writeUInt8(0, 2);
  dirEntry.writeUInt8(0, 3);
  dirEntry.writeUInt16LE(1, 4);
  dirEntry.writeUInt16LE(32, 6);
  dirEntry.writeUInt32LE(png32.length, 8);
  dirEntry.writeUInt32LE(22, 12);
  fs.writeFileSync(path.join(ICONS_DIR, 'favicon.ico'), Buffer.concat([icoHeader, dirEntry, png32]));

  console.log('[tizimi.pro] Generated hero-ring-desktop.webp, hero-ring-mobile.webp, og-home.webp, og-default.webp, apple-touch-icon.png, favicon.ico');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
