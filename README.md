# PDFNova AI — Production Web Application
> **"Your Documents. Smarter. Faster."**

PDFNova AI is a full-stack, enterprise-grade PDF productivity and document intelligence SaaS application. It unifies the processing capabilities of iLovePDF, Smallpdf, and Adobe Acrobat with the conversational reasoning and extraction power of Google Gemini.

---

## 🌟 Key Features

### 1. 33 Production-Ready PDF Tools in 7 Power Categories
* **Organize PDF**: Merge PDF, Split PDF, Remove Pages, Extract Pages, Organize PDF, Scan to PDF
* **Optimize PDF**: Compress PDF (Lossless & High), Repair PDF, OCR PDF
* **Convert to PDF**: JPG to PDF, Word to PDF (DOCX), PowerPoint to PDF, Excel to PDF, HTML to PDF (with SSRF Defense)
* **Convert from PDF**: PDF to JPG, PDF to Word (.doc/.docx), PDF to PowerPoint, PDF to Excel (.xlsx), PDF to PDF/A-1b Archival
* **Edit PDF**: Rotate PDF, Add Page Numbers, Add Watermark (Text/Rotation), Crop PDF, Edit PDF, PDF Forms
* **PDF Security**: Unlock PDF, Protect PDF (AES), Sign PDF (Digital Canvas Pad), Redact PDF (Blackout & Sanitization), Compare PDF (Visual & Textual Diff)
* **PDF Intelligence**: AI Summarizer, Translate PDF (50+ Languages including Gujarati & Hindi), PDF to Markdown

### 2. Conversational AI Document Assistant ("Chat with PDF")
* Grounded Q&A with strict document boundary compliance (zero hallucinations)
* Verified page citations and excerpt quotes
* Instant generation of executive briefings, FAQs, quizzes, and financial table extractions

### 3. Document Workspace & Management
* Centralized dashboard with status tracking
* Search, filter, rename, star, and delete documents
* Auditable processing history tracking durations, timestamps, and input/output sizes

### 4. Enterprise Security Architecture
* End-to-end TLS 1.3 & AES-256 storage isolation
* Automated temporary processing file deletion
* SSRF validation preventing localhost/private network exploitation during HTML/URL rendering
* Firebase security rules enforcing per-user data isolation

---

## 🛠️ Technology Stack

* **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Lucide React, Framer Motion, React Router v6, Zustand, Canvas Confetti
* **PDF & Document Engine**: `pdf-lib`, `jspdf`, `xlsx` (SheetJS), `mammoth`, Canvas API, DOMParser
* **AI Engine**: Google Gemini 1.5 Flash (`@google/generative-ai` & direct REST fallbacks)
* **Backend**: Node.js, Express, TypeScript, Multer, Cors, Archiver, Sharp
* **Database & Auth**: Firebase Auth (Google & Email/Password), Firestore, Firebase Storage

---

## 🚀 Quick Start Guide

### Prerequisites
* Node.js v18+ (tested on Node v22.17.0)
* npm or pnpm

### 1. Install Dependencies
```bash
# Install root, client and server dependencies
npm run install:all
```

### 2. Configure Environment Variables (Optional)
Create `.env` in `server/` and `client/`:

**`server/.env`**:
```env
PORT=5000
GEMINI_API_KEY=your_gemini_api_key_here
```

**`client/.env`**:
```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_PROJECT_ID=pdfnova-ai
```
*(Note: PDFNova AI includes fallback intelligence engines, so the application runs immediately without requiring API keys for initial evaluation).*

### 3. Run Development Server
```bash
npm run dev
```
* **Frontend**: `http://localhost:5173`
* **Backend**: `http://localhost:5000`

### 4. Build for Production
```bash
npm run build:client
npm run build:server
```

---

## 📄 License
Enterprise SaaS Proprietary — PDFNova AI Team.
