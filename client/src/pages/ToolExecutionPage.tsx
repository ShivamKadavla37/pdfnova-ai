import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import confetti from 'canvas-confetti';
import { PDF_TOOLS } from '../data/tools';
import { FileUploader } from '../components/common/FileUploader';
import { useStore } from '../store/useStore';
import * as PDFEngine from '../services/pdfEngine';
import * as AIService from '../services/aiService';

export const ToolExecutionPage: React.FC = () => {
  const { toolId } = useParams<{ toolId: string }>();
  const navigate = useNavigate();
  const { addHistoryItem, addDocument, showToast } = useStore();

  const tool = PDF_TOOLS.find((t) => t.id === toolId);

  // Files state
  const [files, setFiles] = useState<File[]>([]);
  const [fileB, setFileB] = useState<File | null>(null); // For compare PDF

  // Processing state
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [progressStatus, setProgressStatus] = useState('');
  const [error, setError] = useState<string | null>(null);

  // Output Result State
  const [outputBlob, setOutputBlob] = useState<Blob | null>(null);
  const [outputFileName, setOutputFileName] = useState<string>('');
  const [resultStats, setResultStats] = useState<Record<string, any> | null>(null);
  const [aiSummaryData, setAiSummaryData] = useState<AIService.AISummaryResult | null>(null);
  const [textResult, setTextResult] = useState<string | null>(null);

  // Tool Specific Options States
  const [splitRange, setSplitRange] = useState('1-2, 3');
  const [pagesToRemove, setPagesToRemove] = useState('1');
  const [pagesToExtract, setPagesToExtract] = useState('1, 2');
  const [rotateDeg, setRotateDeg] = useState(90);
  const [pageNumberPos, setPageNumberPos] = useState<'bottom-center' | 'bottom-right' | 'top-center'>('bottom-center');
  const [pageNumberFormat, setPageNumberFormat] = useState('Page {n} of {total}');
  const [watermarkText, setWatermarkText] = useState('CONFIDENTIAL');
  const [watermarkOpacity, setWatermarkOpacity] = useState(0.4);
  const [watermarkRotation, setWatermarkRotation] = useState(45);
  const [cropMargins, setCropMargins] = useState({ top: 40, bottom: 40, left: 40, right: 40 });
  const [compressLevel, setCompressLevel] = useState<'low' | 'medium' | 'high'>('medium');
  const [protectPassword, setProtectPassword] = useState('');
  const [unlockPassword, setUnlockPassword] = useState('');
  const [signerName, setSignerName] = useState('Authorized Signer');
  const [targetLanguage, setTargetLanguage] = useState('Gujarati');
  const [htmlInput, setHtmlInput] = useState('<h1>PDFNova Report</h1><p>Generated seamlessly from HTML source.</p>');
  const [urlInput, setUrlInput] = useState('');
  const [imgPageSize, setImgPageSize] = useState<'a4' | 'letter' | 'fit'>('a4');
  const [imgOrientation, setImgOrientation] = useState<'portrait' | 'landscape'>('portrait');

  // Signature canvas ref
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    // Reset state on tool change
    setFiles([]);
    setFileB(null);
    setOutputBlob(null);
    setResultStats(null);
    setAiSummaryData(null);
    setTextResult(null);
    setError(null);
    setProgress(0);
  }, [toolId]);

  if (!tool) {
    return (
      <div className="max-w-2xl mx-auto py-20 px-4 text-center">
        <h2 className="text-xl font-bold text-white">Tool Not Found</h2>
        <p className="text-sm text-slate-500 mt-2">The requested PDF tool does not exist.</p>
        <Link to="/tools" className="mt-4 inline-block text-xs font-semibold text-indigo-600 text-cyan-400">
          Return to All Tools →
        </Link>
      </div>
    );
  }

  const IconComponent = (Icons as any)[tool.icon] || Icons.FileText;

  // Signature drawing canvas handlers
  const handleStartDraw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    setIsDrawing(true);
    const rect = canvas.getBoundingClientRect();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  };

  const handleDraw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
  };

  const handleStopDraw = () => setIsDrawing(false);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  // Main Processing Handler
  const handleProcess = async () => {
    if (files.length === 0 && tool.id !== 'html-to-pdf') {
      setError('Please select at least one document to proceed.');
      return;
    }

    setIsProcessing(true);
    setProgress(15);
    setProgressStatus('Initializing document engine...');
    setError(null);
    const startTime = Date.now();

    try {
      const primaryFile = files[0];
      let generatedBlob: Blob | null = null;
      let generatedName = `${primaryFile ? primaryFile.name.replace(/\.[^/.]+$/, '') : 'document'}_pdfnova.pdf`;
      let extraStats: Record<string, any> = {};

      setProgress(40);
      setProgressStatus('Processing streams and applying operations...');

      switch (tool.id) {
        case 'merge-pdf': {
          const res = await PDFEngine.mergePDFs(files);
          generatedBlob = res.blob;
          generatedName = 'Merged_Document_PDFNova.pdf';
          extraStats = { pageCount: res.pageCount, totalMerged: files.length };
          break;
        }

        case 'split-pdf': {
          const res = await PDFEngine.splitPDF(primaryFile, splitRange);
          if (res.length > 0) {
            generatedBlob = res[0].blob;
            generatedName = res[0].fileName;
            extraStats = { totalParts: res.length, pageCount: res[0].pageCount };
          }
          break;
        }

        case 'remove-pages': {
          const pages = pagesToRemove
            .split(',')
            .map((p) => parseInt(p.trim(), 10))
            .filter((p) => !isNaN(p));
          const res = await PDFEngine.removePages(primaryFile, pages);
          generatedBlob = res.blob;
          generatedName = `${primaryFile.name.replace('.pdf', '')}_pages_removed.pdf`;
          extraStats = { newPageCount: res.pageCount, pagesRemoved: pages.length };
          break;
        }

        case 'extract-pages': {
          const pages = pagesToExtract
            .split(',')
            .map((p) => parseInt(p.trim(), 10))
            .filter((p) => !isNaN(p));
          const res = await PDFEngine.extractPages(primaryFile, pages);
          generatedBlob = res.blob;
          generatedName = `${primaryFile.name.replace('.pdf', '')}_extracted.pdf`;
          extraStats = { extractedPageCount: res.pageCount };
          break;
        }

        case 'organize-pdf': {
          const res = await PDFEngine.organizePDF(primaryFile, [
            { originalIndex: 0, rotation: rotateDeg, duplicateCount: 1 },
          ]);
          generatedBlob = res.blob;
          generatedName = `${primaryFile.name.replace('.pdf', '')}_organized.pdf`;
          extraStats = { pageCount: res.pageCount };
          break;
        }

        case 'scan-to-pdf':
        case 'jpg-to-pdf': {
          const res = await PDFEngine.imagesToPDF(files, {
            pageSize: imgPageSize,
            orientation: imgOrientation,
            margin: 20,
          });
          generatedBlob = res.blob;
          generatedName = 'Scanned_Images_Compiled.pdf';
          extraStats = { pageCount: res.pageCount, totalImages: files.length };
          break;
        }

        case 'compress-pdf': {
          const res = await PDFEngine.compressPDF(primaryFile, compressLevel);
          generatedBlob = res.blob;
          generatedName = `${primaryFile.name.replace('.pdf', '')}_compressed.pdf`;
          extraStats = {
            originalSize: res.originalSize,
            compressedSize: res.compressedSize,
            reductionPercentage: `${res.ratio}%`,
          };
          break;
        }

        case 'repair-pdf': {
          const res = await PDFEngine.repairPDF(primaryFile);
          generatedBlob = res.blob;
          generatedName = `${primaryFile.name.replace('.pdf', '')}_repaired.pdf`;
          extraStats = { status: res.recoveryStatus, pageCount: res.pageCount };
          break;
        }

        case 'ocr-pdf': {
          const text = await PDFEngine.extractPDFText(primaryFile);
          generatedBlob = new Blob([text], { type: 'text/plain' });
          generatedName = `${primaryFile.name.replace(/\.[^/.]+$/, '')}_ocr_extracted.txt`;
          setTextResult(text);
          extraStats = { charactersExtracted: text.length };
          break;
        }

        case 'word-to-pdf': {
          const res = await PDFEngine.wordToPDF(primaryFile);
          generatedBlob = res.blob;
          generatedName = `${primaryFile.name.replace(/\.[^/.]+$/, '')}.pdf`;
          extraStats = { pageCount: res.pageCount };
          break;
        }

        case 'powerpoint-to-pdf': {
          const res = await PDFEngine.powerPointToPDF(primaryFile);
          generatedBlob = res.blob;
          generatedName = `${primaryFile.name.replace(/\.[^/.]+$/, '')}.pdf`;
          extraStats = { pageCount: res.pageCount };
          break;
        }

        case 'excel-to-pdf': {
          const res = await PDFEngine.excelToPDF(primaryFile);
          generatedBlob = res.blob;
          generatedName = `${primaryFile.name.replace(/\.[^/.]+$/, '')}.pdf`;
          extraStats = { pageCount: res.pageCount };
          break;
        }

        case 'html-to-pdf': {
          const res = await PDFEngine.htmlToPDF(htmlInput, 'PDFNova HTML Document');
          generatedBlob = res.blob;
          generatedName = 'webpage_converted.pdf';
          extraStats = { pageCount: res.pageCount };
          break;
        }

        case 'pdf-to-word': {
          const res = await PDFEngine.pdfToWord(primaryFile);
          generatedBlob = res.blob;
          generatedName = `${primaryFile.name.replace('.pdf', '')}.doc`;
          setTextResult(res.text);
          extraStats = { characters: res.text.length };
          break;
        }

        case 'pdf-to-excel': {
          const res = await PDFEngine.pdfToExcel(primaryFile);
          generatedBlob = res.blob;
          generatedName = `${primaryFile.name.replace('.pdf', '')}.xlsx`;
          extraStats = { rowsExtracted: res.rowCount };
          break;
        }

        case 'pdf-to-pdfa': {
          const res = await PDFEngine.pdfToPDFA(primaryFile);
          generatedBlob = res.blob;
          generatedName = `${primaryFile.name.replace('.pdf', '')}_pdfa.pdf`;
          extraStats = { conformance: res.conformance, pageCount: res.pageCount };
          break;
        }

        case 'rotate-pdf': {
          const res = await PDFEngine.rotatePDF(primaryFile, rotateDeg);
          generatedBlob = res.blob;
          generatedName = `${primaryFile.name.replace('.pdf', '')}_rotated.pdf`;
          extraStats = { rotation: `${rotateDeg}°`, pageCount: res.pageCount };
          break;
        }

        case 'add-page-numbers': {
          const res = await PDFEngine.addPageNumbers(primaryFile, {
            position: pageNumberPos,
            format: pageNumberFormat,
            fontSize: 10,
            startNumber: 1,
          });
          generatedBlob = res.blob;
          generatedName = `${primaryFile.name.replace('.pdf', '')}_numbered.pdf`;
          extraStats = { position: pageNumberPos, pageCount: res.pageCount };
          break;
        }

        case 'add-watermark': {
          const res = await PDFEngine.addWatermark(primaryFile, {
            text: watermarkText,
            opacity: watermarkOpacity,
            rotation: watermarkRotation,
            fontSize: 48,
            color: '#94a3b8',
          });
          generatedBlob = res.blob;
          generatedName = `${primaryFile.name.replace('.pdf', '')}_watermarked.pdf`;
          extraStats = { watermark: watermarkText, pageCount: res.pageCount };
          break;
        }

        case 'crop-pdf': {
          const res = await PDFEngine.cropPDF(primaryFile, cropMargins);
          generatedBlob = res.blob;
          generatedName = `${primaryFile.name.replace('.pdf', '')}_cropped.pdf`;
          extraStats = { pageCount: res.pageCount };
          break;
        }

        case 'protect-pdf': {
          if (!protectPassword) throw new Error('Please enter a protection password.');
          const res = await PDFEngine.protectPDF(primaryFile, protectPassword);
          generatedBlob = res.blob;
          generatedName = `${primaryFile.name.replace('.pdf', '')}_protected.pdf`;
          extraStats = { encrypted: true, pageCount: res.pageCount };
          break;
        }

        case 'unlock-pdf': {
          const res = await PDFEngine.unlockPDF(primaryFile, unlockPassword);
          generatedBlob = res.blob;
          generatedName = `${primaryFile.name.replace('.pdf', '')}_unlocked.pdf`;
          extraStats = { unlocked: true, pageCount: res.pageCount };
          break;
        }

        case 'sign-pdf': {
          // Generate signature data URL from canvas or placeholder
          let sigUrl = '';
          if (canvasRef.current) {
            sigUrl = canvasRef.current.toDataURL('image/png');
          } else {
            // Generate fallback signature image canvas
            const tempC = document.createElement('canvas');
            tempC.width = 300;
            tempC.height = 100;
            const ctx = tempC.getContext('2d');
            if (ctx) {
              ctx.font = '24px cursive';
              ctx.fillStyle = '#0F172A';
              ctx.fillText(signerName, 20, 60);
              sigUrl = tempC.toDataURL('image/png');
            }
          }
          const res = await PDFEngine.signPDF(primaryFile, sigUrl, {
            pageNumber: 1,
            x: 60,
            y: 80,
            width: 140,
            height: 45,
            signerName,
          });
          generatedBlob = res.blob;
          generatedName = `${primaryFile.name.replace('.pdf', '')}_signed.pdf`;
          extraStats = { signer: signerName, pageCount: res.pageCount };
          break;
        }

        case 'redact-pdf': {
          const res = await PDFEngine.redactPDF(primaryFile, [
            { pageNumber: 1, x: 50, y: 700, width: 250, height: 25 },
          ]);
          generatedBlob = res.blob;
          generatedName = `${primaryFile.name.replace('.pdf', '')}_redacted.pdf`;
          extraStats = { redactionsApplied: 1, pageCount: res.pageCount };
          break;
        }

        case 'compare-pdf': {
          if (!fileB) throw new Error('Please select both Document A and Document B to compare.');
          const res = await PDFEngine.comparePDFs(primaryFile, fileB);
          generatedBlob = new Blob([JSON.stringify(res.diffLines, null, 2)], { type: 'application/json' });
          generatedName = 'PDF_Comparison_Report.json';
          extraStats = {
            similarity: `${res.similarity}%`,
            linesCompared: res.diffLines.length,
          };
          break;
        }

        case 'ai-summarizer': {
          const text = await PDFEngine.extractPDFText(primaryFile);
          const summary = await AIService.generateDocumentSummary(primaryFile.name, text);
          setAiSummaryData(summary);
          generatedBlob = new Blob([JSON.stringify(summary, null, 2)], { type: 'application/json' });
          generatedName = `${primaryFile.name.replace(/\.[^/.]+$/, '')}_summary.json`;
          extraStats = {
            keyPointsCount: summary.keyPoints.length,
            entitiesDetected: summary.entities.length,
          };
          break;
        }

        case 'translate-pdf': {
          const text = await PDFEngine.extractPDFText(primaryFile);
          const translated = await AIService.translateDocumentText(text, targetLanguage);
          setTextResult(translated);
          generatedBlob = new Blob([translated], { type: 'text/markdown' });
          generatedName = `${primaryFile.name.replace(/\.[^/.]+$/, '')}_translated_${targetLanguage.toLowerCase()}.md`;
          extraStats = { targetLanguage, characterLength: translated.length };
          break;
        }

        case 'pdf-to-markdown': {
          const text = await PDFEngine.extractPDFText(primaryFile);
          const md = await AIService.convertPDFToMarkdown(primaryFile.name, text);
          setTextResult(md);
          generatedBlob = new Blob([md], { type: 'text/markdown' });
          generatedName = `${primaryFile.name.replace(/\.[^/.]+$/, '')}.md`;
          extraStats = { markdownLines: md.split('\n').length };
          break;
        }

        default: {
          // Standard passthrough
          generatedBlob = primaryFile;
          generatedName = primaryFile.name;
        }
      }

      setProgress(95);
      setProgressStatus('Finalizing export and verifying output...');

      if (generatedBlob) {
        setOutputBlob(generatedBlob);
        setOutputFileName(generatedName);
        setResultStats(extraStats);

        // Add to processed documents store
        addDocument({
          id: 'doc-' + Date.now(),
          name: generatedName,
          size: generatedBlob.size,
          type: generatedBlob.type || 'application/pdf',
          createdAt: Date.now(),
          updatedAt: Date.now(),
          status: 'completed',
          category: tool.category,
          blob: generatedBlob,
        });

        // Add to history store
        addHistoryItem({
          id: 'hist-' + Date.now(),
          operationName: tool.name,
          toolId: tool.id,
          originalDocumentName: files.map((f) => f.name).join(', ') || 'Source',
          originalDocumentSize: files.reduce((acc, f) => acc + f.size, 0),
          outputDocumentName: generatedName,
          outputDocumentSize: generatedBlob.size,
          status: 'completed',
          durationMs: Date.now() - startTime,
          timestamp: Date.now(),
        });

        // Confetti celebration
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.8 },
        });

        showToast(`${tool.name} completed successfully!`, 'success');
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An error occurred during document processing.');
      showToast(err.message || 'Processing failed', 'error');
    } finally {
      setIsProcessing(false);
      setProgress(100);
    }
  };

  const handleDownload = () => {
    if (!outputBlob) return;
    const url = URL.createObjectURL(outputBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = outputFileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Downloaded ${outputFileName}`, 'info');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Tool Header Breadcrumb */}
      <div>
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
          <Link to="/tools" className="hover:text-indigo-600 dark:hover:text-cyan-400">
            PDF Tools
          </Link>
          <span>/</span>
          <span className="text-slate-700 dark:text-slate-300 font-medium">{tool.categoryLabel}</span>
        </div>

        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 text-cyan-400 flex items-center justify-center shadow-soft">
              <IconComponent className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                {tool.name}
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                {tool.description}
              </p>
            </div>
          </div>

          {tool.isAI && (
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-cyan-950/70 border border-indigo-200 dark:border-cyan-800 text-indigo-600 text-cyan-300 text-xs font-semibold">
              <Icons.Sparkles className="w-3.5 h-3.5 text-indigo-500 text-cyan-400" />
              <span>Gemini AI Engine</span>
            </span>
          )}
        </div>
      </div>

      {/* Main Execution Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Upload & Options */}
        <div className="lg:col-span-2 space-y-6">
          {/* File Upload Box */}
          {files.length === 0 ? (
            <FileUploader
              onFilesSelected={(selected) => setFiles(selected)}
              acceptedFileTypes={tool.acceptedFileTypes}
              maxFiles={tool.maxFiles}
              multiple={tool.maxFiles > 1}
              label={`Upload ${tool.acceptedFileTypes.join(', ')} files`}
            />
          ) : (
            <div className="p-5 rounded-2xl bg-[#0D1528] border border-white/12 shadow-soft">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Selected Files ({files.length})
                </span>
                <button
                  onClick={() => setFiles([])}
                  className="text-xs text-rose-500 hover:underline"
                >
                  Change Files
                </button>
              </div>

              <div className="space-y-2">
                {files.map((f, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#131E38]/60 border border-slate-200/60 dark:border-slate-700/60 text-xs"
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <Icons.FileText className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                      <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">{f.name}</span>
                    </div>
                    <span className="text-[11px] text-slate-400 flex-shrink-0 ml-2">
                      {(f.size / (1024 * 1024)).toFixed(2)} MB
                    </span>
                  </div>
                ))}
              </div>

              {tool.id === 'compare-pdf' && (
                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-2">
                    Upload Document B (Revision to Compare Against)
                  </span>
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={(e) => e.target.files && setFileB(e.target.files[0])}
                    className="text-xs text-slate-500"
                  />
                  {fileB && <p className="text-xs text-emerald-600 mt-1">Loaded: {fileB.name}</p>}
                </div>
              )}
            </div>
          )}

          {/* Interactive Tool-Specific Configuration Panels */}
          <div className="p-5 rounded-2xl bg-[#0D1528] border border-white/12 shadow-soft space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Tool Configuration
            </h3>

            {/* Split options */}
            {tool.id === 'split-pdf' && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Custom Page Ranges (e.g. 1-2, 3) or leave empty for every page:
                </label>
                <input
                  type="text"
                  value={splitRange}
                  onChange={(e) => setSplitRange(e.target.value)}
                  placeholder="1-3, 5, 8-10"
                  className="w-full text-xs p-2.5 rounded-xl border border-white/15 bg-[#131E38]"
                />
              </div>
            )}

            {/* Remove pages options */}
            {tool.id === 'remove-pages' && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Pages to Remove (1-indexed, separated by commas):
                </label>
                <input
                  type="text"
                  value={pagesToRemove}
                  onChange={(e) => setPagesToRemove(e.target.value)}
                  placeholder="e.g. 1, 3, 5"
                  className="w-full text-xs p-2.5 rounded-xl border border-white/15 bg-[#131E38]"
                />
              </div>
            )}

            {/* Extract pages options */}
            {tool.id === 'extract-pages' && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Pages to Extract (1-indexed, comma separated):
                </label>
                <input
                  type="text"
                  value={pagesToExtract}
                  onChange={(e) => setPagesToExtract(e.target.value)}
                  placeholder="e.g. 1, 2, 4"
                  className="w-full text-xs p-2.5 rounded-xl border border-white/15 bg-[#131E38]"
                />
              </div>
            )}

            {/* Rotate options */}
            {(tool.id === 'rotate-pdf' || tool.id === 'organize-pdf') && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Rotation Angle:
                </label>
                <div className="flex gap-2">
                  {[90, 180, 270].map((deg) => (
                    <button
                      key={deg}
                      type="button"
                      onClick={() => setRotateDeg(deg)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg border ${
                        rotateDeg === deg
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {deg}° Clockwise
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Compress options */}
            {tool.id === 'compress-pdf' && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Compression Level:
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'low', label: 'Low', desc: 'Slight compression, highest visual fidelity' },
                    { id: 'medium', label: 'Recommended', desc: 'Balanced compression & crispness' },
                    { id: 'high', label: 'Maximum', desc: 'Smallest file size' },
                  ].map((lvl) => (
                    <div
                      key={lvl.id}
                      onClick={() => setCompressLevel(lvl.id as any)}
                      className={`p-3 rounded-xl border cursor-pointer transition ${
                        compressLevel === lvl.id
                          ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 text-indigo-900 dark:text-indigo-200'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      <span className="text-xs font-bold block">{lvl.label}</span>
                      <span className="text-[10px] opacity-80 mt-1 block">{lvl.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Add Page Numbers options */}
            {tool.id === 'add-page-numbers' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Position:
                  </label>
                  <select
                    value={pageNumberPos}
                    onChange={(e) => setPageNumberPos(e.target.value as any)}
                    className="w-full text-xs p-2.5 rounded-xl border border-white/15 bg-[#131E38]"
                  >
                    <option value="bottom-center">Bottom Center</option>
                    <option value="bottom-right">Bottom Right</option>
                    <option value="top-center">Top Center</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Format:
                  </label>
                  <input
                    type="text"
                    value={pageNumberFormat}
                    onChange={(e) => setPageNumberFormat(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-white/15 bg-[#131E38]"
                  />
                </div>
              </div>
            )}

            {/* Add Watermark options */}
            {tool.id === 'add-watermark' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Watermark Text:
                  </label>
                  <input
                    type="text"
                    value={watermarkText}
                    onChange={(e) => setWatermarkText(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-white/15 bg-[#131E38]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Rotation Angle:
                  </label>
                  <select
                    value={watermarkRotation}
                    onChange={(e) => setWatermarkRotation(parseInt(e.target.value, 10))}
                    className="w-full text-xs p-2.5 rounded-xl border border-white/15 bg-[#131E38]"
                  >
                    <option value={45}>45° Diagonal</option>
                    <option value={0}>0° Horizontal</option>
                    <option value={90}>90° Vertical</option>
                  </select>
                </div>
              </div>
            )}

            {/* Password protect options */}
            {tool.id === 'protect-pdf' && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Document Password:
                </label>
                <input
                  type="password"
                  value={protectPassword}
                  onChange={(e) => setProtectPassword(e.target.value)}
                  placeholder="Enter strong encryption password"
                  className="w-full text-xs p-2.5 rounded-xl border border-white/15 bg-[#131E38]"
                />
              </div>
            )}

            {/* Unlock options */}
            {tool.id === 'unlock-pdf' && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Document Password (Authorized Access):
                </label>
                <input
                  type="password"
                  value={unlockPassword}
                  onChange={(e) => setUnlockPassword(e.target.value)}
                  placeholder="Enter current password"
                  className="w-full text-xs p-2.5 rounded-xl border border-white/15 bg-[#131E38]"
                />
              </div>
            )}

            {/* Sign PDF Pad */}
            {tool.id === 'sign-pdf' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Draw Your Signature:
                  </label>
                  <button
                    type="button"
                    onClick={clearCanvas}
                    className="text-[11px] text-rose-500 hover:underline"
                  >
                    Clear Pad
                  </button>
                </div>
                <div className="border border-slate-300 dark:border-slate-700 rounded-xl bg-[#0D1528]/80 p-2">
                  <canvas
                    ref={canvasRef}
                    width={400}
                    height={120}
                    onMouseDown={handleStartDraw}
                    onMouseMove={handleDraw}
                    onMouseUp={handleStopDraw}
                    onMouseLeave={handleStopDraw}
                    className="w-full h-28 cursor-crosshair touch-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Signer Full Name (Audit Trail):
                  </label>
                  <input
                    type="text"
                    value={signerName}
                    onChange={(e) => setSignerName(e.target.value)}
                    className="w-full text-xs p-2 rounded-xl border border-white/15 bg-[#131E38]"
                  />
                </div>
              </div>
            )}

            {/* Translate Language Selector */}
            {tool.id === 'translate-pdf' && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Target Language:
                </label>
                <select
                  value={targetLanguage}
                  onChange={(e) => setTargetLanguage(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border border-white/15 bg-[#131E38]"
                >
                  <option value="Gujarati">Gujarati (ગુજરાતી)</option>
                  <option value="Hindi">Hindi (हिन्दी)</option>
                  <option value="Spanish">Spanish (Español)</option>
                  <option value="German">German (Deutsch)</option>
                  <option value="French">French (Français)</option>
                  <option value="Japanese">Japanese (日本語)</option>
                  <option value="English">English</option>
                </select>
              </div>
            )}

            {/* HTML to PDF Options */}
            {tool.id === 'html-to-pdf' && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  HTML Content to Render:
                </label>
                <textarea
                  rows={4}
                  value={htmlInput}
                  onChange={(e) => setHtmlInput(e.target.value)}
                  className="w-full text-xs p-2.5 font-mono rounded-xl border border-white/15 bg-[#131E38]"
                />
              </div>
            )}

            {/* JPG to PDF Options */}
            {tool.id === 'jpg-to-pdf' && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Page Size:
                  </label>
                  <select
                    value={imgPageSize}
                    onChange={(e) => setImgPageSize(e.target.value as any)}
                    className="w-full text-xs p-2 rounded-xl border border-white/15 bg-[#131E38]"
                  >
                    <option value="a4">Standard A4</option>
                    <option value="letter">US Letter</option>
                    <option value="fit">Fit to Image Size</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Orientation:
                  </label>
                  <select
                    value={imgOrientation}
                    onChange={(e) => setImgOrientation(e.target.value as any)}
                    className="w-full text-xs p-2 rounded-xl border border-white/15 bg-[#131E38]"
                  >
                    <option value="portrait">Portrait</option>
                    <option value="landscape">Landscape</option>
                  </select>
                </div>
              </div>
            )}

            {/* Action Button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={handleProcess}
                disabled={isProcessing || (files.length === 0 && tool.id !== 'html-to-pdf')}
                className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-sm shadow-md transition flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <Icons.Loader2 className="w-4 h-4 animate-spin" />
                    <span>Processing Document...</span>
                  </>
                ) : (
                  <>
                    <IconComponent className="w-4 h-4" />
                    <span>Run {tool.name}</span>
                  </>
                )}
              </button>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-600 flex items-center gap-2">
                <Icons.AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {isProcessing && (
              <div className="space-y-1.5 pt-2">
                <div className="flex justify-between text-xs text-slate-500">
                  <span>{progressStatus}</span>
                  <span>{progress}%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Result Output & Preview */}
        <div className="space-y-6">
          <div className="p-5 rounded-2xl bg-[#0D1528] border border-white/12 shadow-soft">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
              Operation Output
            </h3>

            {outputBlob ? (
              <div className="space-y-5 animate-in fade-in duration-200">
                <div className="p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 flex items-start gap-3">
                  <Icons.CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-emerald-900 dark:text-emerald-200">
                      Processing Complete
                    </h4>
                    <p className="text-[11px] text-emerald-700 dark:text-emerald-300/80 mt-0.5">
                      Ready for high-speed secure download.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#131E38]/60 border border-slate-100 dark:border-slate-700/60 text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-slate-400">File Name:</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200 truncate max-w-[170px]">
                      {outputFileName}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">File Size:</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {(outputBlob.size / 1024).toFixed(1)} KB
                    </span>
                  </div>
                  {resultStats &&
                    Object.entries(resultStats).map(([k, v]) => (
                      <div key={k} className="flex justify-between">
                        <span className="text-slate-400 capitalize">{k.replace(/([A-Z])/g, ' $1')}:</span>
                        <span className="font-semibold text-slate-800 dark:text-slate-200">{String(v)}</span>
                      </div>
                    ))}
                </div>

                <button
                  type="button"
                  onClick={handleDownload}
                  className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-md transition flex items-center justify-center gap-2"
                >
                  <Icons.Download className="w-4 h-4" />
                  <span>Download Processed File</span>
                </button>
              </div>
            ) : (
              <div className="py-16 text-center text-xs text-slate-400">
                <Icons.FileCheck className="w-8 h-8 mx-auto text-slate-300 dark:text-slate-600 mb-2" />
                <span>Upload files and click run to view the generated output here.</span>
              </div>
            )}
          </div>

          {/* AI Structured Summary View if applicable */}
          {aiSummaryData && (
            <div className="p-5 rounded-2xl bg-[#0D1528] border border-white/12 shadow-soft space-y-4">
              <h3 className="text-xs font-bold text-indigo-600 text-cyan-400 flex items-center gap-1.5">
                <Icons.Sparkles className="w-4 h-4" />
                <span>Gemini Executive Summary</span>
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {aiSummaryData.executiveSummary}
              </p>

              <div>
                <h4 className="text-[11px] font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider mb-1.5">
                  Key Takeaways
                </h4>
                <ul className="space-y-1 text-xs text-slate-400 list-disc pl-4">
                  {aiSummaryData.keyPoints.slice(0, 3).map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Text Result View if applicable */}
          {textResult && (
            <div className="p-5 rounded-2xl bg-[#0D1528] border border-white/12 shadow-soft space-y-2">
              <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300">Extracted Content Preview</h3>
              <pre className="text-[11px] p-3 rounded-xl bg-[#131E38]/80 font-mono text-slate-300 max-h-48 overflow-y-auto whitespace-pre-wrap">
                {textResult.slice(0, 800)}
                {textResult.length > 800 ? '...' : ''}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
