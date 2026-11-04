import fs from 'node:fs';
import path from 'node:path';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

const root = process.cwd();
const sourcePath = path.join(root, 'public', 'Arif-Hossen-Resume.txt');
const targetPath = path.join(root, 'public', 'Arif-Hossen-Resume.pdf');

const raw = fs.readFileSync(sourcePath, 'utf8').replace(/\r/g, '');
const lines = raw.split('\n');

const pdfDoc = await PDFDocument.create();
const page = pdfDoc.addPage([595.28, 841.89]); // A4
const { width, height } = page.getSize();

const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

const marginX = 44;
let y = height - 52;

page.drawRectangle({
  x: marginX,
  y: height - 118,
  width: width - marginX * 2,
  height: 78,
  color: rgb(0.93, 0.98, 1),
  borderColor: rgb(0.18, 0.45, 0.62),
  borderWidth: 1,
});

const fullName = lines[0] || 'Arif Hossen';
const title = lines[1] || 'Full Stack Developer';
const info = [lines[2], lines[3], lines[4]].filter(Boolean).join(' | ');

page.drawText(fullName, {
  x: marginX + 16,
  y: height - 70,
  size: 22,
  font: fontBold,
  color: rgb(0.08, 0.2, 0.3),
});

page.drawText(title, {
  x: marginX + 16,
  y: height - 92,
  size: 12,
  font: fontRegular,
  color: rgb(0.16, 0.3, 0.42),
});

page.drawText(info, {
  x: marginX + 16,
  y: height - 108,
  size: 9,
  font: fontRegular,
  color: rgb(0.2, 0.2, 0.2),
});

y = height - 146;

const sectionColor = rgb(0.05, 0.25, 0.36);
const textColor = rgb(0.12, 0.12, 0.12);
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

let currentSection = '';
for (let i = 5; i < lines.length; i += 1) {
  const line = lines[i].trim();
  if (!line) {
    y -= 4;
    continue;
  }

  const isSection = /^[A-Z][A-Z\s&]+$/.test(line) && !/^\d+\)/.test(line);
  if (isSection) {
    currentSection = line;
    y -= 10;
    page.drawText(currentSection, {
      x: marginX,
      y,
      size: 11,
      font: fontBold,
      color: sectionColor,
    });
    y -= 14;
    page.drawLine({
      start: { x: marginX, y: y + 7 },
      end: { x: width - marginX, y: y + 7 },
      thickness: 0.8,
      color: rgb(0.85, 0.9, 0.95),
    });
    continue;
  }

  const bullet = line.startsWith('- ') || /^\d+\)/.test(line);
  const clean = line.replace(/^-\s*/, '').trim();

  const textSize = currentSection === 'TECHNICAL SKILLS' ? 9.8 : 10;
  const wrapped = wrapText(clean, width - marginX * 2 - (bullet ? 16 : 0), fontRegular, textSize);

  wrapped.forEach((entry, index) => {
    if (y < 70) return;
    if (bullet && index === 0) {
      page.drawCircle({ x: marginX + 3.5, y: y + 3.2, size: 1.7, color: bulletColor });
      page.drawText(entry, {
        x: marginX + 12,
        y,
        size: textSize,
        font: fontRegular,
        color: textColor,
      });
    } else {
      page.drawText(entry, {
        x: marginX + (bullet ? 12 : 0),
        y,
        size: textSize,
        font: fontRegular,
        color: textColor,
      });
    }
    y -= 12.5;
  });

  if (!bullet) y -= 2;
}

const bytes = await pdfDoc.save();
fs.writeFileSync(targetPath, bytes);
console.log(`Generated ${targetPath}`);
