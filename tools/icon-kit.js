/* =====================================================================
 *  SDC icon kit — โค้ดวาดไอคอนหน้าโฮมชุดเดียวของทั้งระบบ
 *  ใช้โดย tools/icon-maker.html (และใช้สร้างไอคอนของหน้าที่มีอยู่ในโฟลเดอร์ icons/)
 *  ทุกไอคอน = พื้นม่วงเข้มไล่เฉด + วงแสง + สัญลักษณ์ของหน้า + ข้อความด้านล่าง (ค่าเริ่มต้น "SDC")
 * ===================================================================== */

export const BRAND = {
  label: 'SDC',
  appName: 'SDC Shop inspection',
  description: 'ระบบตรวจร้านค้า & ศัตรูพืช · สาขาศรีนครินทร์',
  themeColor: '#6d28d9',
  backgroundColor: '#f5f3ff',
  bgFrom: '#4c1d95',
  bgTo: '#1e0b4b',
  glow: '#8b5cf6',
};

/** เวอร์ชันไฟล์ไอคอน (กันเบราว์เซอร์จำไฟล์เก่า) — เปลี่ยนเมื่อแก้ไอคอน */
export const ICON_VERSION = 'sdc-3';

/* ---------- ชิ้นส่วนที่ใช้ซ้ำ ---------- */
const CARD = (fill = 'url(#card)') => `
  <rect x="150" y="114" width="240" height="196" rx="26" fill="#12062e" opacity=".45"/>
  <rect x="140" y="104" width="240" height="196" rx="26" fill="${fill}"/>
  <rect x="140" y="104" width="240" height="196" rx="26" fill="none" stroke="#c4b5fd" stroke-opacity=".6" stroke-width="3"/>`;
const FLOOR = (y = 312) => `<path d="M136 372 L376 372 L330 ${y} L182 ${y} Z" fill="#a78bfa" opacity=".10"/>`;
const CHECK_BADGE = (cx, cy, r = 34) => `
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="#16a34a" stroke="#fff" stroke-width="6"/>
  <path d="M${cx - r * .42} ${cy + r * .02} l${r * .3} ${r * .3} l${r * .55} -${r * .6}" fill="none" stroke="#fff" stroke-width="${r * .22}" stroke-linecap="round" stroke-linejoin="round"/>`;

/* ---------- สัญลักษณ์สำเร็จรูป (พิกัดในกรอบ 512×512, บริเวณกลางค่อนบน) ---------- */
export const SYMBOLS = {
  inspect: {
    title: 'สมุดตรวจ (บันทึกการตรวจ)',
    svg: `
  <g transform="translate(142 68) scale(1.9)">
    <rect x="24" y="16" width="84" height="112" rx="11" fill="#12062e" opacity=".45"/>
    <rect x="18" y="10" width="84" height="112" rx="11" fill="url(#cover)"/>
    <rect x="30" y="20" width="64" height="92" rx="7" fill="#ffffff"/>
    <rect x="38" y="29" width="38" height="6" rx="3" fill="#ddd6fe"/>
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <rect x="38" y="45" width="11" height="11" rx="3" stroke="#6d28d9" stroke-width="2.2"/>
      <path d="M40.5 50.5l2.8 2.8 5.6-6.6" stroke="#16a34a" stroke-width="2.8"/>
      <rect x="38" y="65" width="11" height="11" rx="3" stroke="#6d28d9" stroke-width="2.2"/>
      <path d="M40.5 70.5l2.8 2.8 5.6-6.6" stroke="#16a34a" stroke-width="2.8"/>
      <rect x="38" y="85" width="11" height="11" rx="3" stroke="#6d28d9" stroke-width="2.2"/>
    </g>
    <rect x="55" y="48" width="29" height="5" rx="2.5" fill="#cbd5e1"/>
    <rect x="55" y="68" width="24" height="5" rx="2.5" fill="#cbd5e1"/>
    <rect x="55" y="88" width="27" height="5" rx="2.5" fill="#e2e8f0"/>
    <g fill="#f5f3ff" stroke="#4c1d95" stroke-width="2">
      <rect x="11" y="24" width="15" height="7" rx="3.5"/><rect x="11" y="42" width="15" height="7" rx="3.5"/>
      <rect x="11" y="60" width="15" height="7" rx="3.5"/><rect x="11" y="78" width="15" height="7" rx="3.5"/>
      <rect x="11" y="96" width="15" height="7" rx="3.5"/>
    </g>
    <circle cx="94" cy="110" r="15" fill="#ffffff" stroke="#6d28d9" stroke-width="3"/>
    <circle cx="92" cy="108" r="6.5" fill="none" stroke="#6d28d9" stroke-width="3"/>
    <path d="M97 113l5 5" stroke="#6d28d9" stroke-width="3.4" stroke-linecap="round"/>
  </g>${FLOOR(318)}`,
  },
  dashboard: {
    title: 'กราฟแนวโน้ม (Dashboard)',
    svg: `${CARD()}
  <g stroke="#ddd6fe" stroke-opacity=".35" stroke-width="2">
    <line x1="166" y1="160" x2="354" y2="160"/><line x1="166" y1="206" x2="354" y2="206"/><line x1="166" y1="252" x2="354" y2="252"/>
  </g>
  <rect x="182" y="200" width="34" height="76" rx="7" fill="url(#bar)"/>
  <rect x="243" y="160" width="34" height="116" rx="7" fill="url(#bar)"/>
  <rect x="304" y="130" width="34" height="146" rx="7" fill="url(#bar)"/>
  <line x1="162" y1="278" x2="358" y2="278" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
  <polyline points="199,180 260,140 321,112" fill="none" stroke="#fbbf24" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="199" cy="180" r="10" fill="#257de0" stroke="#fff" stroke-width="4"/>
  <circle cx="260" cy="140" r="10" fill="#f47230" stroke="#fff" stroke-width="4"/>
  <circle cx="321" cy="112" r="10" fill="#00b894" stroke="#fff" stroke-width="4"/>${FLOOR()}`,
  },
  compare: {
    title: 'เปรียบเทียบ A/B',
    svg: `${CARD()}
  <g stroke="#ddd6fe" stroke-opacity=".35" stroke-width="2">
    <line x1="166" y1="170" x2="354" y2="170"/><line x1="166" y1="224" x2="354" y2="224"/>
  </g>
  <rect x="172" y="184" width="26" height="92" rx="6" fill="#ffffff"/>
  <rect x="201" y="216" width="26" height="60" rx="6" fill="#c4b5fd"/>
  <rect x="240" y="152" width="26" height="124" rx="6" fill="#ffffff"/>
  <rect x="269" y="198" width="26" height="78" rx="6" fill="#c4b5fd"/>
  <rect x="308" y="208" width="26" height="68" rx="6" fill="#ffffff"/>
  <rect x="337" y="176" width="26" height="100" rx="6" fill="#c4b5fd"/>
  <line x1="162" y1="278" x2="358" y2="278" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
  <circle cx="372" cy="112" r="38" fill="#fbbf24" stroke="#fff" stroke-width="6"/>
  <g fill="none" stroke="#4c1d95" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
    <path d="M354 101 h36 l-9 -9"/><path d="M390 123 h-36 l9 9"/>
  </g>${FLOOR()}`,
  },
  summary: {
    title: 'ปฏิทิน / สรุปรายการ',
    svg: `
  <rect x="160" y="112" width="212" height="200" rx="26" fill="#12062e" opacity=".45"/>
  <rect x="150" y="102" width="212" height="200" rx="26" fill="#ffffff"/>
  <path d="M150 128 a26 26 0 0 1 26 -26 h160 a26 26 0 0 1 26 26 v28 h-212 z" fill="url(#card)"/>
  <rect x="194" y="84" width="16" height="40" rx="8" fill="#ede9fe" stroke="#4c1d95" stroke-width="4"/>
  <rect x="302" y="84" width="16" height="40" rx="8" fill="#ede9fe" stroke="#4c1d95" stroke-width="4"/>
  <g fill="#ddd6fe">
    <rect x="172" y="174" width="34" height="26" rx="6"/><rect x="216" y="174" width="34" height="26" rx="6"/><rect x="260" y="174" width="34" height="26" rx="6"/><rect x="304" y="174" width="34" height="26" rx="6"/>
    <rect x="172" y="210" width="34" height="26" rx="6"/><rect x="216" y="210" width="34" height="26" rx="6" fill="#8b5cf6"/><rect x="260" y="210" width="34" height="26" rx="6"/><rect x="304" y="210" width="34" height="26" rx="6" fill="#c4b5fd"/>
    <rect x="172" y="246" width="34" height="26" rx="6" fill="#c4b5fd"/><rect x="216" y="246" width="34" height="26" rx="6"/><rect x="260" y="246" width="34" height="26" rx="6"/>
  </g>${CHECK_BADGE(352, 280)}${FLOOR(316)}`,
  },
  stores: {
    title: 'หน้าร้าน (จัดการร้านค้า)',
    svg: `
  <rect x="164" y="160" width="204" height="152" rx="10" fill="#12062e" opacity=".45"/>
  <rect x="154" y="150" width="204" height="152" rx="10" fill="#f5f3ff"/>
  <rect x="166" y="94" width="180" height="22" rx="8" fill="#c4b5fd"/>
  <g>
    <path d="M142 114 h228 l-12 44 h-204 z" fill="#ffffff"/>
    <path d="M142 114 h38 l-6 44 h-32 z M218 114 h38 v44 h-38 z M294 114 h38 l6 44 h-32 z" fill="#8b5cf6"/>
    <g fill="#ffffff"><circle cx="161" cy="158" r="19"/><circle cx="237" cy="158" r="19"/><circle cx="313" cy="158" r="19"/></g>
    <g fill="#8b5cf6"><circle cx="199" cy="158" r="19"/><circle cx="275" cy="158" r="19"/><circle cx="351" cy="158" r="19"/></g>
  </g>
  <rect x="176" y="196" width="78" height="58" rx="8" fill="#ddd6fe" stroke="#6d28d9" stroke-width="4"/>
  <path d="M188 240 l20 -22 l16 14 l12 -10 l8 18" fill="none" stroke="#8b5cf6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="272" y="194" width="66" height="108" rx="8" fill="url(#card)"/>
  <circle cx="324" cy="250" r="5" fill="#fbbf24"/>${FLOOR(318)}`,
  },
  document: {
    title: 'เอกสาร / รายงาน',
    svg: `
  <path d="M180 94 h112 l58 58 v164 a14 14 0 0 1 -14 14 h-156 a14 14 0 0 1 -14 -14 v-208 a14 14 0 0 1 14 -14 z" fill="#12062e" opacity=".45" transform="translate(10 8)"/>
  <path d="M180 94 h112 l58 58 v164 a14 14 0 0 1 -14 14 h-156 a14 14 0 0 1 -14 -14 v-208 a14 14 0 0 1 14 -14 z" fill="#ffffff"/>
  <path d="M292 94 v44 a14 14 0 0 0 14 14 h44 z" fill="#c4b5fd"/>
  <rect x="190" y="130" width="78" height="14" rx="7" fill="#8b5cf6"/>
  <g fill="#ddd6fe"><rect x="190" y="174" width="140" height="10" rx="5"/><rect x="190" y="200" width="122" height="10" rx="5"/><rect x="190" y="226" width="134" height="10" rx="5"/><rect x="190" y="252" width="96" height="10" rx="5"/></g>
  <rect x="190" y="282" width="60" height="22" rx="6" fill="#6d28d9"/>${FLOOR(320)}`,
  },
  bell: {
    title: 'ระฆังแจ้งเตือน',
    svg: `
  <path d="M256 104 c-52 0 -86 38 -86 92 v52 l-26 34 h224 l-26 -34 v-52 c0 -54 -34 -92 -86 -92 z" fill="#12062e" opacity=".45" transform="translate(8 8)"/>
  <path d="M256 104 c-52 0 -86 38 -86 92 v52 l-26 34 h224 l-26 -34 v-52 c0 -54 -34 -92 -86 -92 z" fill="url(#bell)"/>
  <circle cx="256" cy="96" r="14" fill="#ffffff"/>
  <path d="M226 290 a30 30 0 0 0 60 0 z" fill="#fbbf24"/>
  <path d="M212 160 c-12 10 -18 24 -18 40" fill="none" stroke="#ffffff" stroke-opacity=".7" stroke-width="10" stroke-linecap="round"/>
  <circle cx="338" cy="122" r="26" fill="#ef4444" stroke="#fff" stroke-width="6"/>${FLOOR(320)}`,
  },
  user: {
    title: 'ผู้ใช้ / พนักงาน',
    svg: `
  <circle cx="256" cy="204" r="112" fill="url(#card)" stroke="#c4b5fd" stroke-opacity=".6" stroke-width="3"/>
  <circle cx="256" cy="176" r="40" fill="#ffffff"/>
  <path d="M184 282 c8 -44 38 -66 72 -66 s64 22 72 66 a112 112 0 0 1 -144 0 z" fill="#ffffff"/>${CHECK_BADGE(340, 284, 30)}${FLOOR(320)}`,
  },
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** สัญลักษณ์แบบอีโมจิ: วงกลมขาวโปร่ง + อีโมจิขนาดใหญ่ */
function emojiSymbol(emoji) {
  return `
  <circle cx="256" cy="204" r="112" fill="#ffffff" fill-opacity=".14" stroke="#c4b5fd" stroke-opacity=".6" stroke-width="3"/>
  <text x="256" y="208" text-anchor="middle" dominant-baseline="central" font-size="150"
        font-family="'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif">${esc(emoji)}</text>${FLOOR(320)}`;
}

/**
 * สร้าง SVG ไอคอน
 * @param {object} o  { symbol: key ใน SYMBOLS, emoji?: string (ใช้แทน symbol), label?: string, glow?: string, maskable?: boolean }
 */
export function buildIconSVG(o = {}) {
  const label = o.label ?? BRAND.label;
  const glow = o.glow || BRAND.glow;
  const art = o.emoji ? emojiSymbol(o.emoji) : (SYMBOLS[o.symbol] || SYMBOLS.document).svg;
  const labelSize = label.length > 4 ? Math.max(40, Math.round(74 * 4 / label.length)) : 74;
  const content = `
  <circle cx="256" cy="210" r="210" fill="url(#glow)"/>
  <circle cx="256" cy="210" r="150" fill="none" stroke="#a78bfa" stroke-opacity=".25" stroke-width="3"/>
  <circle cx="256" cy="210" r="185" fill="none" stroke="#a78bfa" stroke-opacity=".12" stroke-width="3"/>
  ${art}
  ${label ? `<text x="256" y="432" text-anchor="middle" font-family="Arial, Helvetica, 'Liberation Sans', 'Noto Sans Thai', sans-serif" font-weight="800" font-size="${labelSize}" letter-spacing="${label.length > 4 ? 4 : 10}" fill="#ffffff">${esc(label)}</text>` : ''}`;
  // maskable: ย่อเนื้อหาเหลือ 80% ให้อยู่ใน safe zone (Android ตัดขอบเป็นวงกลม/รูปทรงต่างๆ)
  const body = o.maskable ? `<g transform="translate(51.2 51.2) scale(.8)">${content}</g>` : content;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${BRAND.bgFrom}"/><stop offset="1" stop-color="${BRAND.bgTo}"/></linearGradient>
    <radialGradient id="glow" cx=".5" cy=".42" r=".5"><stop offset="0" stop-color="${glow}" stop-opacity=".55"/><stop offset="1" stop-color="${glow}" stop-opacity="0"/></radialGradient>
    <linearGradient id="cover" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c4b5fd"/><stop offset="1" stop-color="#7c3aed"/></linearGradient>
    <linearGradient id="bar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#c4b5fd"/></linearGradient>
    <linearGradient id="card" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8b5cf6"/><stop offset="1" stop-color="#6d28d9"/></linearGradient>
    <linearGradient id="bell" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ddd6fe"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient>
  </defs>
  <rect width="512" height="512" fill="url(#bg)"/>${body}
</svg>`;
}

/** วาด SVG ลง Canvas → Blob PNG ขนาด size×size */
export async function svgToPngBlob(svg, size) {
  const img = new Image();
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  await img.decode();
  const c = document.createElement('canvas');
  c.width = size; c.height = size;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, size, size);
  return new Promise((res) => c.toBlob(res, 'image/png'));
}

/** key ของหน้า จากชื่อไฟล์ เช่น "report.html" → "report" */
export const pageKey = (file) => String(file || '').trim().replace(/^.*\//, '').replace(/\.html?$/i, '')
  .toLowerCase().replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '') || 'page';

/** ไฟล์ทั้งหมดที่ต้องมีต่อ 1 หน้า */
export const iconFiles = (key) => ({
  svg: `icons/icon-${key}.svg`,
  png180: `icons/${key}-180.png`,
  png192: `icons/${key}-192.png`,
  png512: `icons/${key}-512.png`,
  maskable: `icons/${key}-maskable-512.png`,
  manifest: `manifest-${key}.webmanifest`,
});

/** เนื้อหา manifest ของหน้า */
export function buildManifest({ key, file, shortName, name }) {
  const f = iconFiles(key); const v = `?v=${ICON_VERSION}`;
  return JSON.stringify({
    name: name || `${BRAND.appName} · ${shortName}`,
    short_name: shortName,
    description: BRAND.description,
    lang: 'th',
    id: `./${file}`,
    start_url: `./${file}`,
    scope: './',
    display: 'standalone',
    orientation: 'any',
    theme_color: BRAND.themeColor,
    background_color: BRAND.backgroundColor,
    icons: [
      { src: f.png192 + v, sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: f.png512 + v, sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: f.maskable + v, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }, null, 2) + '\n';
}

/** แท็กสำหรับวางใน <head> ของหน้า */
export function buildHeadTags({ key, shortName }) {
  const f = iconFiles(key); const v = `?v=${ICON_VERSION}`;
  return [
    `<link rel="manifest" href="${f.manifest}${v}">`,
    `<link rel="icon" type="image/png" sizes="32x32" href="icons/favicon-32.png${v}">`,
    `<link rel="apple-touch-icon" sizes="180x180" href="${f.png180}${v}">`,
    `<meta name="apple-mobile-web-app-title" content="${esc(shortName)}">`,
    '<meta name="apple-mobile-web-app-capable" content="yes">',
    '<meta name="mobile-web-app-capable" content="yes">',
    '<meta name="apple-mobile-web-app-status-bar-style" content="default">',
  ].join('\n');
}

/** รายชื่อหน้าที่มีอยู่ในระบบ (ใช้สร้างไอคอนชุดปัจจุบัน และแสดงในหน้าโฮมจำลอง) */
export const PAGES = [
  { file: 'index.html', key: 'inspect', symbol: 'inspect', shortName: 'SDC ตรวจร้าน', name: 'SDC Shop inspection · บันทึกการตรวจ' },
  { file: 'dashboard.html', key: 'dashboard', symbol: 'dashboard', shortName: 'SDC Dashboard', name: 'SDC Shop inspection · Dashboard' },
  { file: 'compare.html', key: 'compare', symbol: 'compare', shortName: 'SDC เปรียบเทียบ', name: 'SDC Shop inspection · เปรียบเทียบร้านค้า' },
  { file: 'summary.html', key: 'summary', symbol: 'summary', shortName: 'SDC สรุปรายการ', name: 'SDC Shop inspection · สรุปรายการ' },
  { file: 'stores.html', key: 'stores', symbol: 'stores', shortName: 'SDC ร้านค้า', name: 'SDC Shop inspection · จัดการร้านค้า' },
];
