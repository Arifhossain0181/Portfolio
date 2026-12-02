import fs from 'node:fs';
import path from 'node:path';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

const root = process.cwd();
const sourcePath = path.join(root, 'public', 'Arif-Hossen-Resume.txt');
const targetPath = path.join(root, 'public', 'Arif-Hossen-Resume.pdf');

const sanitize = (text) =>
  text
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"');

const raw = sanitize(fs.readFileSync(sourcePath, 'utf8')).replace(/\r/g, '');
const lines = raw.split('\n');

const pdfDoc = await PDFDocument.create();
const pageSize = [595.28, 841.89]; // A4
let page = pdfDoc.addPage(pageSize);
const { width, height } = page.getSize();

const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

const marginX = 42;
const bottomMargin = 44;
const maxLineWidth = width - marginX * 2;
let y = height - 48;

const ensureSpace = (needed = 16) => {
  if (y - needed < bottomMargin) {
    page = pdfDoc.addPage(pageSize);
    y = height - 48;
  }
};

page.drawRectangle({
  x: marginX,
  y: height - 114,
  width: maxLineWidth,
  height: 76,
  color: rgb(0.93, 0.98, 1),
  borderColor: rgb(0.18, 0.45, 0.62),
  borderWidth: 1,
});

const fullName = lines[0] || 'ARIF HOSSEN';
const title = lines[1] || 'Software Engineer';
const info = [lines[2], lines[3], lines[4]].filter(Boolean).join(' | ');

page.drawText(fullName, {
  x: marginX + 16,
  y: height - 66,
  size: 21,
  font: fontBold,
  color: rgb(0.08, 0.2, 0.3),
});

page.drawText(title, {
  x: marginX + 16,
  y: height - 87,
  size: 11.5,
  font: fontBold,
  color: rgb(0.16, 0.3, 0.42),
});

page.drawText(info, {
  x: marginX + 16,
  y: height - 103,
  size: 9,
  font: fontRegular,
  color: rgb(0.2, 0.2, 0.2),
});

y = height - 134;

const sectionColor = rgb(0.05, 0.25, 0.36);
const textColor = rgb(0.12, 0.12, 0.12);
const mutedColor = rgb(0.28, 0.32, 0.38);
const bulletColor = rgb(0.2, 0.45, 0.62);

const wrapText = (text, maxWidth, font, size) => {
  const words = text.split(/\s+/);
  const out = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (font.widthOfTextAtSize(test, size) <= maxWidth) {
      line = test;
    } else {
      if (line) out.push(line);
      line = word;
    }
  }
  if (line) out.push(line);
  return out;
};

const SECTION_TITLES = new Set([
  'PROFESSIONAL SUMMARY',
  'TECHNICAL SKILLS',
  'EXPERIENCE',
  'PROJECTS',
  'EDUCATION',
  'RESEARCH & PUBLICATIONS',
  'VOLUNTEER EXPERIENCE',
  'COURSES & CERTIFICATIONS',
  'LANGUAGES',
  'REFERENCES',
]);

const isHeadingLine = (line, section) => {
  if (/^\d+\)\s/.test(line)) return true;
  if (
    section === 'EXPERIENCE' ||
    section === 'VOLUNTEER EXPERIENCE' ||
    section === 'EDUCATION' ||
    section === 'RESEARCH & PUBLICATIONS' ||
    section === 'COURSES & CERTIFICATIONS' ||
    section === 'REFERENCES'
  ) {
    if (line.startsWith('- ')) return false;
    if (/^(Conference:|Supervisor:|International University|NDMHSC|Programming Hero)/.test(line)) {
      return false;
    }
    return line.includes('|') || /^(Bachelor|Higher|Secondary|Complete Web|Explainable|Cyber)/.test(line);
  }
  return false;
};

let currentSection = '';
for (let i = 5; i < lines.length; i += 1) {
  const line = lines[i].trim();
  if (!line) {
    y -= 3;
    continue;
  }

  const isSection = SECTION_TITLES.has(line);
  if (isSection) {
    ensureSpace(34);
    currentSection = line;
    y -= 8;
    page.drawText(currentSection, {
      x: marginX,
      y,
      size: 10.8,
      font: fontBold,
      color: sectionColor,
    });
    y -= 13;
    page.drawLine({
      start: { x: marginX, y: y + 6 },
      end: { x: width - marginX, y: y + 6 },
      thickness: 0.8,
      color: rgb(0.82, 0.88, 0.94),
    });
    continue;
  }

  const bullet = line.startsWith('- ');
  const clean = line.replace(/^-\s*/, '').trim();
  const isTechLine = line.startsWith('Tech:');
  const isSkillCategory =
    (currentSection === 'TECHNICAL SKILLS' || currentSection === 'LANGUAGES') && clean.includes(':');
  const boldHeading = !bullet && isHeadingLine(clean, currentSection);

  const textSize = currentSection === 'TECHNICAL SKILLS' ? 9.5 : isTechLine ? 9.2 : 9.7;
  const activeFont = boldHeading ? fontBold : fontRegular;
  const activeColor = isTechLine ? mutedColor : textColor;

  if (isSkillCategory) {
    const colonIdx = clean.indexOf(':');
    const label = `${clean.slice(0, colonIdx + 1)} `;
    const rest = clean.slice(colonIdx + 1).trim();
    const labelWidth = fontBold.widthOfTextAtSize(label, textSize);
    const wrapped = wrapText(rest, maxLineWidth - labelWidth, fontRegular, textSize);

    ensureSpace(Math.max(1, wrapped.length) * 12);
    page.drawText(label, {
      x: marginX,
      y,
      size: textSize,
      font: fontBold,
      color: textColor,
    });
    wrapped.forEach((entry, index) => {
      if (index > 0) ensureSpace(12);
      page.drawText(entry, {
        x: marginX + (index === 0 ? labelWidth : 0),
        y,
        size: textSize,
        font: fontRegular,
        color: textColor,
      });
      y -= 12;
    });
    continue;
  }

  const wrapped = wrapText(clean, maxLineWidth - (bullet ? 14 : 0), activeFont, textSize);
  wrapped.forEach((entry, index) => {
    ensureSpace(12.5);
    if (bullet && index === 0) {
      page.drawCircle({ x: marginX + 3.5, y: y + 3.1, size: 1.6, color: bulletColor });
      page.drawText(entry, {
        x: marginX + 12,
        y,
        size: textSize,
        font: activeFont,
        color: activeColor,
      });
    } else {
      page.drawText(entry, {
        x: marginX + (bullet ? 12 : 0),
        y,
        size: textSize,
        font: activeFont,
        color: activeColor,
      });
    }
    y -= 12;
  });

  if (!bullet && !isTechLine) y -= 1.5;
}

const bytes = await pdfDoc.save();
fs.writeFileSync(targetPath, bytes);
console.log(`Generated ${targetPath} (${pdfDoc.getPageCount()} pages)`);
