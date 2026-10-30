/**
 * Generates public/resume.pdf — a clean, single-page, English résumé.
 *
 * Runs standalone (node scripts/generate-resume.mjs) and writes the PDF with
 * the same layout the site renders, using only the core PDF operators so no
 * external dependency is required.
 */
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const PAGE_W = 595.32; // A4
const PAGE_H = 841.92;
const MARGIN = 48;

/* Palette — matches the site tokens (src/app/globals.css) */
const hex = (value) => {
  const n = parseInt(value.replace("#", ""), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
};

const INK = hex("#12101f");
const MUTED = hex("#4a4560");
const FAINT = hex("#7d7699");
const VIOLET = hex("#7c3aed");
const CYAN = hex("#0891b2");
const RULE = hex("#ddd8ec");

/**
 * A tiny layout engine. Text is measured with Helvetica metrics so blocks can
 * be positioned without guessing.
 */
const CHAR_W = {
  normal: 0.5,
  bold: 0.556,
};

function textWidth(text, size, bold = false) {
  // Helvetica average glyph width; good enough for column layout.
  return text.length * size * (bold ? CHAR_W.bold : CHAR_W.normal);
}

class Doc {
  constructor() {
    this.ops = [];
    this.y = PAGE_H - MARGIN;
  }

  moveTo(x, y) {
    this.y = y;
    this.x = x;
    return this;
  }

  text(content, { size = 9, font = "F1", color = INK, x, y, spacing = 0 } = {}) {
    const tx = x ?? this.x;
    const ty = y ?? this.y;
    this.ops.push(
      `BT ${color} /${font} ${size} Tf ${spacing} Tc ${tx.toFixed(2)} ${ty.toFixed(2)} Td (${escape(content)}) Tj ET`,
    );
    return this;
  }

  /** Right-aligned text against a fixed edge. */
  textRight(content, { size = 9, font = "F1", color = INK, right, y } = {}) {
    const width = textWidth(content, size, font === "F2" || font === "F3");
    this.text(content, { size, font, color, x: right - width, y });
    return this;
  }

  /** Text that reports its own width so callers can chain it. */
  flow(content, opts = {}) {
    const size = opts.size ?? 9;
    const bold = opts.font === "F2" || opts.font === "F3";
    this.text(content, opts);
    this.x += textWidth(content, size, bold) + (opts.spacing ?? 0) * content.length;
    return this;
  }

  line(x1, y1, x2, y2, color = RULE, width = 0.6) {
    this.ops.push(
      `${color} RG ${width} w ${x1.toFixed(2)} ${y1.toFixed(2)} m ${x2.toFixed(2)} ${y2.toFixed(2)} l S`,
    );
    return this;
  }

  rect(x, y, w, h, color) {
    this.ops.push(`${color} rg ${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re f`);
    return this;
  }

  /** Section heading: uppercase label with a rule beneath it. */
  section(label, y, { x = MARGIN, right = PAGE_W - MARGIN } = {}) {
    // Letter spacing is applied per-glyph so spaces are not stretched.
    const spaced = label
      .toUpperCase()
      .split("")
      .join(" ");
    this.text(spaced, {
      x,
      y,
      size: 9,
      font: "F3",
      color: VIOLET,
    });
    this.line(x, y - 7, right, y - 7, RULE, 0.8);
    return y - 20;
  }

  /** Wraps a string to a width and returns the lines. */
  wrap(content, size, maxWidth, bold = false) {
    const words = content.split(/\s+/);
    const lines = [];
    let current = "";

    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (textWidth(candidate, size, bold) <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  paragraph(content, { x = MARGIN, y, size = 8.8, maxWidth, lineHeight = 11.5, color = MUTED } = {}) {
    const lines = this.wrap(content, size, maxWidth);
    let cursor = y;
    for (const line of lines) {
      this.text(line, { x, y: cursor, size, color });
      cursor -= lineHeight;
    }
    return cursor;
  }

  build() {
    return this.ops.join("\n");
  }
}

function escape(value) {
  return value.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */

const profile = {
  name: "Md. Nayeem Hossain",
  title: "Full Stack Web Developer",
  email: "nayeem214004@gmail.com",
  phone: "+880 1533-142326",
  location: "Mogbazar, Dhaka, Bangladesh",
  github: "github.com/Nayeem-Hossain-Developer",
  summary:
    "Full stack web developer building Laravel and Next.js applications — multi-tenant SaaS platforms, HRM systems, multi-vendor e-commerce, POS and logistics software deployed on AWS.",
};

const experience = [
  {
    role: "Laravel Developer",
    company: "SmartWebSource",
    period: "Jan 2024 — Present",
    points: [
      "Build and maintain Laravel back ends and Next.js front ends for live client products.",
      "Model databases, queues and third-party integrations behind business-critical workflows.",
      "Review and extend existing codebases so releases stay predictable.",
    ],
  },
  {
    role: "Laravel Developer",
    company: "Wanit",
    period: "Jun 2022 — Nov 2023",
    points: [
      "Delivered custom Laravel features, external API integrations and deployments.",
      "Worked directly with clients from requirement through to shipped release.",
    ],
  },
  {
    role: "Laravel Developer",
    company: "Marhaba",
    period: "Mar 2022 — May 2023",
    points: [
      "Developed Laravel applications and SaaS products serving multiple organisations.",
      "Implemented multi-tenant data isolation, roles and subscription handling.",
    ],
  },
  {
    role: "Trainer, Web Design & Development",
    company: "HTi Computer Education",
    period: "Feb 2020 — Jun 2021",
    points: [
      "Taught HTML, CSS, JavaScript and responsive web design to students.",
      "Guided class projects from static pages through to working web applications.",
    ],
  },
];

const skillGroups = [
  {
    title: "Frontend",
    items: [
      "Bootstrap",
      "JavaScript",
      "jQuery",
      "AJAX",
      "Tailwind CSS",
      "TypeScript",
      "Vue.js",
      "React JS",
      "Next.js",
      "Inertia",
    ],
  },
  {
    title: "Backend",
    items: ["PHP", "Laravel", "CodeIgniter", "Shopify App Development", "MySQL"],
  },
  {
    title: "Others",
    items: ["Docker", "Git", "CI/CD", "AWS", "Linux"],
  },
];

const projects = [
  { name: "Lead Calculators", stack: "Next.js, Laravel", url: "https://app.leadcalculators.com" },
  { name: "HRM", stack: "Laravel", url: "https://hrisplus.com" },
  { name: "Multi Vendor E-commerce", stack: "Laravel", url: "https://atlantisdecora.com" },
  {
    name: "School, Course & Tuition Management",
    stack: "Laravel SaaS",
    url: "https://app.stution.com",
  },
  {
    name: "Event Management System",
    stack: "Laravel SaaS",
    url: "https://reunion.com.bd",
  },
  {
    name: "Task Management System",
    stack: "Laravel SaaS",
    url: "https://uat.epikdesk.com",
  },
  { name: "Classifier Ads", stack: "Laravel", url: "https://classifier-ads.rkmahbub.com" },
  {
    name: "Courier Management",
    stack: "Laravel",
    url: "https://courrier.mindconfirmation.site",
  },
  { name: "Human Resource Management", stack: "Laravel", url: "https://hrm.bkpbd.com" },
  { name: "Tour Management", stack: "Laravel", url: "https://demo.tourbite.com.bd" },
  {
    name: "Single Vendor E-commerce",
    stack: "Laravel",
    url: "https://www.krabegroup.com",
  },
  {
    name: "Point of Sale (POS)",
    stack: "CodeIgniter",
    url: "https://pos.aestheticexcellenceltd.com",
  },
  {
    name: "Fishery Management System",
    stack: "Laravel",
    url: "https://admin.gbiotechbd.org",
  },
];

const education = [
  {
    degree: "B.Sc. in Computer Science & Engineering",
    school: "Dhaka International University",
    period: "2021 — 2024",
  },
  { degree: "Diploma in Computer", school: "Naogaon Polytechnic Institute", period: "2015 — 2019" },
];

/* ------------------------------------------------------------------ */
/*  Layout                                                             */
/* ------------------------------------------------------------------ */

const doc = new Doc();
const RIGHT = PAGE_W - MARGIN;
const COLUMN_W = RIGHT - MARGIN;

/* Two-column body: left column holds Experience + Education, right holds
   Skills + Projects. Each column has its own right edge so nothing bleeds
   into the neighbouring column. */
const COL2_X = 330;
const COL1_W = COL2_X - MARGIN - 18; // left column text width
const COL2_W = RIGHT - COL2_X; // right column text width

/* Header ---------------------------------------------------------------- */
let y = PAGE_H - MARGIN;

doc.text(profile.name, { x: MARGIN, y, size: 22, font: "F3", color: INK });
y -= 18;
doc.text(profile.title, { x: MARGIN, y, size: 11, font: "F2", color: VIOLET });
y -= 16;

const summaryLines = doc.wrap(profile.summary, 9, COLUMN_W);
for (const line of summaryLines) {
  doc.text(line, { x: MARGIN, y, size: 9, color: MUTED });
  y -= 11.5;
}
y -= 8;

/* Contact row */
const contacts = [
  profile.email,
  profile.phone,
  profile.location,
  profile.github,
];
doc.text(contacts.join("   ·   "), { x: MARGIN, y, size: 8.5, color: MUTED });
y -= 10;
doc.line(MARGIN, y, RIGHT, y, RULE, 0.8);
y -= 24;

/* Two-column body ------------------------------------------------------ */

/* Left column: Experience, Education */
let left = y;

left = doc.section("Work Experience", left, { right: COL2_X - 18 });

for (const [index, job] of experience.entries()) {
  if (index > 0) left -= 8;

  doc.text(job.role, { x: MARGIN, y: left, size: 9.6, font: "F2", color: INK });
  doc.textRight(job.period, { size: 8.5, color: FAINT, right: COL2_X - 18, y: left });
  left -= 12;

  doc.text(job.company, { x: MARGIN, y: left, size: 9, font: "F2", color: CYAN });
  left -= 12;

  for (const point of job.points) {
    const lines = doc.wrap(point, 8.6, COL1_W - 12);
    lines.forEach((line, lineIndex) => {
      if (lineIndex === 0) {
        doc.text("–", { x: MARGIN, y: left, size: 8.6, color: VIOLET });
      }
      doc.text(line, { x: MARGIN + 10, y: left, size: 8.6, color: MUTED });
      left -= 10.8;
    });
  }
  left -= 4;
}

left -= 8;
left = doc.section("Education", left, { right: COL2_X - 18 });

for (const item of education) {
  doc.text(item.degree, { x: MARGIN, y: left, size: 9.3, font: "F2", color: INK });
  left -= 11.5;
  doc.text(item.school, { x: MARGIN, y: left, size: 8.8, color: CYAN });
  doc.textRight(item.period, { size: 8.5, color: FAINT, right: COL2_X - 18, y: left });
  left -= 16;
}

/* Right column: Skills, Projects */
let right = y;

right = doc.section("Skills", right, { x: COL2_X, right: RIGHT });

for (const group of skillGroups) {
  doc.text(group.title, { x: COL2_X, y: right, size: 9, font: "F2", color: INK });
  right -= 12;
  const lines = doc.wrap(group.items.join(" · "), 8.6, COL2_W);
  for (const line of lines) {
    doc.text(line, { x: COL2_X, y: right, size: 8.6, color: MUTED });
    right -= 10.8;
  }
  right -= 4;
}

right -= 8;
right = doc.section("Selected Projects", right, { x: COL2_X, right: RIGHT });

for (const [index, project] of projects.entries()) {
  doc.text(`${String(index + 1).padStart(2, "0")}.`, {
    x: COL2_X,
    y: right,
    size: 8.6,
    font: "F2",
    color: FAINT,
  });
  doc.text(project.name, { x: COL2_X + 18, y: right, size: 8.8, font: "F2", color: INK });
  right -= 10.5;

  // Stack and URL share a row when they fit; otherwise stack takes its own line.
  const stackWidth = textWidth(project.stack, 8.2);
  const urlWidth = textWidth(project.url, 8.2);
  const inline = stackWidth + urlWidth + 18 <= COL2_W;

  if (inline) {
    doc.text(project.stack, { x: COL2_X + 18, y: right, size: 8.2, color: FAINT });
    doc.text(project.url, {
      x: COL2_X + 18 + stackWidth + 8,
      y: right,
      size: 8.2,
      color: CYAN,
    });
    right -= 11;
  } else {
    doc.text(project.stack, { x: COL2_X + 18, y: right, size: 8.2, color: FAINT });
    right -= 10;
    doc.text(project.url, { x: COL2_X + 18, y: right, size: 8, color: CYAN });
    right -= 11;
  }
  right -= 2;
}

/* Footer ---------------------------------------------------------------- */
const footerY = Math.min(left, right) - 14;
doc.line(MARGIN, footerY, RIGHT, footerY, RULE, 0.8);
doc.text("Full Stack Web Developer  ·  Laravel  ·  Next.js  ·  AWS  ·  Docker", {
  x: MARGIN,
  y: footerY - 12,
  size: 7.8,
  color: FAINT,
});

/* ------------------------------------------------------------------ */
/*  PDF assembly                                                       */
/* ------------------------------------------------------------------ */

const content = doc.build();

const objects = [
  "<< /Type /Catalog /Pages 2 0 R >>",
  "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
  `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 4 0 R /F2 5 0 R /F3 6 0 R >> >> /Contents 7 0 R >>`,
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
  `<< /Length ${content.length} >>\nstream\n${content}\nendstream`,
];

let pdf = "%PDF-1.4\n";
const offsets = [0];

objects.forEach((object, index) => {
  offsets.push(pdf.length);
  pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
});

const xrefOffset = pdf.length;
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
for (let index = 1; index <= objects.length; index += 1) {
  pdf += `${String(offsets[index]).padStart(10, "0")} 00000 n \n`;
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

writeFileSync(join(root, "public", "resume.pdf"), pdf, "binary");
console.log("Generated public/resume.pdf");
