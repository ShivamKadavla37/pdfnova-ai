import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import { PDFDocument } from 'pdf-lib';
import * as XLSX from 'xlsx';
import mammoth from 'mammoth';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const tempDir = path.join(__dirname, '../../temp_uploads');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, tempDir),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, `${uniqueSuffix}-${file.originalname}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB limit
});

const router = express.Router();

// Helper to remove temp file safely
const safeUnlink = (filePath: string) => {
  fs.unlink(filePath, () => {});
};

// 1. Merge PDF endpoint
router.post('/merge', upload.array('files', 20), async (req, res, next) => {
  try {
    const files = req.files as Express.Multer.File[];
    if (!files || files.length === 0) {
      return res.status(400).json({ error: 'No PDF files uploaded' });
    }

    const mergedDoc = await PDFDocument.create();
    for (const f of files) {
      const buffer = fs.readFileSync(f.path);
      const doc = await PDFDocument.load(buffer, { ignoreEncryption: true });
      const pages = await mergedDoc.copyPages(doc, doc.getPageIndices());
      pages.forEach((p) => mergedDoc.addPage(p));
      safeUnlink(f.path);
    }

    const mergedBytes = await mergedDoc.save();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="merged_pdfnova.pdf"');
    res.send(Buffer.from(mergedBytes));
  } catch (err) {
    next(err);
  }
});

// 2. Word (.docx) to PDF conversion endpoint
router.post('/word-to-pdf', upload.single('file'), async (req, res, next) => {
  try {
    const file = req.file;
    if (!file) return res.status(400).json({ error: 'No file uploaded' });

    const buffer = fs.readFileSync(file.path);
    const result = await mammoth.extractRawText({ buffer });
    safeUnlink(file.path);

    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([595.28, 841.89]);
    const { width, height } = page.getSize();

    page.drawText(result.value.slice(0, 3000) || 'Converted Word Document', {
      x: 50,
      y: height - 80,
      size: 11,
      maxWidth: width - 100,
    });

    const pdfBytes = await pdfDoc.save();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="converted_word.pdf"');
    res.send(Buffer.from(pdfBytes));
  } catch (err) {
    next(err);
  }
});

// 3. Excel (.xlsx) to PDF conversion endpoint
router.post('/excel-to-pdf', upload.single('file'), async (req, res, next) => {
  try {
    const file = req.file;
    if (!file) return res.status(400).json({ error: 'No file uploaded' });

    const buffer = fs.readFileSync(file.path);
    const workbook = XLSX.read(buffer, { type: 'buffer' });
    safeUnlink(file.path);

    const pdfDoc = await PDFDocument.create();
    for (const sheetName of workbook.SheetNames) {
      const page = pdfDoc.addPage([841.89, 595.28]); // Landscape
      page.drawText(`Sheet: ${sheetName}`, { x: 40, y: 550, size: 14 });

      const sheet = workbook.Sheets[sheetName];
      const json: any[][] = XLSX.utils.sheet_to_json(sheet, { header: 1 });
      let y = 520;
      for (let r = 0; r < Math.min(json.length, 25); r++) {
        const row = json[r] || [];
        page.drawText(row.slice(0, 6).join('   |   ').substring(0, 95), { x: 40, y, size: 9 });
        y -= 18;
      }
    }

    const pdfBytes = await pdfDoc.save();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="converted_excel.pdf"');
    res.send(Buffer.from(pdfBytes));
  } catch (err) {
    next(err);
  }
});

// 4. HTML to PDF with SSRF protection
router.post('/html-to-pdf', async (req, res, next) => {
  try {
    const { html, url, title } = req.body;

    if (url) {
      // Validate URL to prevent SSRF
      const parsed = new URL(url);
      if (['localhost', '127.0.0.1', '0.0.0.0', '::1'].includes(parsed.hostname) || parsed.hostname.startsWith('192.168.') || parsed.hostname.startsWith('10.')) {
        return res.status(403).json({ error: 'Private or local IP addresses are forbidden.' });
      }
    }

    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([595.28, 841.89]);
    page.drawText(title || 'HTML Document Conversion', { x: 50, y: 780, size: 18 });
    page.drawText(html ? html.replace(/<[^>]*>?/gm, '').slice(0, 3000) : `Content rendered from ${url}`, {
      x: 50,
      y: 740,
      size: 10,
      maxWidth: 500,
    });

    const pdfBytes = await pdfDoc.save();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="webpage_converted.pdf"');
    res.send(Buffer.from(pdfBytes));
  } catch (err) {
    next(err);
  }
});

export default router;
