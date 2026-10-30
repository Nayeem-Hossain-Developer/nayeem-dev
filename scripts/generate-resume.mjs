import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const lines = [
  "NAYEEM AHMED",
  "Full-Stack Developer",
  "hello@example.com  |  +880 1700 000000  |  Dhaka, Bangladesh  |  github.com/yourhandle",
  "",
  "PROFILE",
  "Full-stack developer with 8+ years building production web platforms across the",
  "React/Next.js and Laravel/PHP ecosystems, deployed on AWS with Docker.",
  "",
  "EXPERIENCE",
  "Senior Full-Stack Engineer - Northwind Labs (Remote)            2023 - Present",
  "  Architected a Laravel-to-event-pipeline processing 1M events/minute.",
  "  Cut p95 page load from 4.2s to 1.1s via rendering strategy and edge caching.",
  "  Mentored 6 engineers and introduced an org-wide design review practice.",
  "",
  "Full-Stack Developer - Studio Meridian (Dhaka)                 2021 - 2023",
  "  Delivered 14 client projects end to end, from API design to deployment.",
  "  Introduced Docker-based local environments that halved onboarding time.",
  "  Built a shared component library now used across four product teams.",
  "",
  "Backend Engineer - Coreline Systems (Dhaka)                    2019 - 2021",
  "  Migrated a CodeIgniter monolith to Laravel with zero downtime.",
  "  Rebuilt recurring billing around idempotent, replayable webhooks.",
  "  Reduced infrastructure spend 27% by right-sizing containers and storage.",
  "",
  "Freelance Web Developer - Independent (Remote)                  2017 - 2019",
  "  Shipped 20+ projects with a 100% on-time delivery record.",
  "",
  "SKILLS",
  "Frontend: React, Next.js, TypeScript, Tailwind CSS, Vue.js, Accessibility",
  "Backend:  PHP, Laravel, CodeIgniter, Node.js, MySQL, PostgreSQL, Redis",
  "Platform: AWS, Docker, Kubernetes, Terraform, CI/CD, Observability",
  "",
  "EDUCATION",
  "B.Sc. Computer Science & Engineering - Example University        2013 - 2017",
  "AWS Certified Solutions Architect - Associate                  2023",
];

const escape = (value) =>
  value.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");

const content = lines
  .map((line, index) => {
    if (line === "") return "";
    const size = index === 0 ? 20 : line.startsWith(" ") ? 10 : 12;
    const font = index === 0 ? "F2" : line === line.toUpperCase() && !line.startsWith(" ") ? "F3" : "F1";
    return `BT /${font} ${size} Tf 54 ${742 - index * 20} Td (${escape(line)}) Tj ET`;
  })
  .join("\n");

const objects = [
  "<< /Type /Catalog /Pages 2 0 R >>",
  "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
  "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R /F3 6 0 R >> >> /Contents 7 0 R >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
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
