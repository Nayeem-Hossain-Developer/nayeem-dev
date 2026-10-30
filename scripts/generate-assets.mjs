import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const projectsDir = join(root, "public", "projects");
mkdirSync(projectsDir, { recursive: true });

const themes = {
  "lumen-commerce": ["#8b5cf6", "#22d3ee"],
  "orbit-analytics": ["#22d3ee", "#3b82f6"],
  "nimbus-api": ["#f472b6", "#a78bfa"],
  "atlas-booking": ["#34d399", "#22d3ee"],
  "pulse-status": ["#fbbf24", "#f472b6"],
  "verve-storefront": ["#818cf8", "#a78bfa"],
};

for (const [slug, [from, to]] of Object.entries(themes)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0d0a1a"/>
      <stop offset="100%" stop-color="#07050f"/>
    </linearGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${from}"/>
      <stop offset="100%" stop-color="${to}"/>
    </linearGradient>
    <radialGradient id="glow1" cx="0.25" cy="0.2" r="0.7">
      <stop offset="0%" stop-color="${from}" stop-opacity="0.65"/>
      <stop offset="100%" stop-color="${from}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="0.8" cy="0.85" r="0.7">
      <stop offset="0%" stop-color="${to}" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="${to}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M40 0H0V40" fill="none" stroke="#ffffff" stroke-opacity="0.06" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="800" height="500" fill="url(#bg)"/>
  <rect width="800" height="500" fill="url(#grid)"/>
  <rect width="800" height="500" fill="url(#glow1)"/>
  <rect width="800" height="500" fill="url(#glow2)"/>
  <g opacity="0.9">
    <rect x="120" y="140" width="210" height="130" rx="24" fill="url(#accent)" opacity="0.22" stroke="${from}" stroke-opacity="0.5"/>
    <rect x="370" y="190" width="210" height="130" rx="24" fill="url(#accent)" opacity="0.16" stroke="${to}" stroke-opacity="0.5"/>
    <rect x="250" y="330" width="300" height="90" rx="22" fill="${from}" opacity="0.12" stroke="${from}" stroke-opacity="0.35"/>
  </g>
  <circle cx="170" cy="205" r="16" fill="${from}"/>
  <circle cx="420" cy="255" r="12" fill="${to}"/>
  <circle cx="320" cy="375" r="9" fill="${to}" opacity="0.8"/>
  <path d="M170 205 L420 255 L320 375" fill="none" stroke="url(#accent)" stroke-width="2" stroke-opacity="0.6"/>
  <text x="60" y="80" font-family="Inter, Segoe UI, sans-serif" font-size="26" font-weight="700" fill="#e9e6f7" opacity="0.9">${slug}</text>
</svg>
`;
  writeFileSync(join(projectsDir, `${slug}.svg`), svg);
}

console.log(`Generated ${Object.keys(themes).length} project thumbnails in public/projects.`);
