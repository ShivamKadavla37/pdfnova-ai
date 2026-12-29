import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Heart, Sparkles, Lock, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/12 bg-[#070913] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand info */}
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <img src="/logo.svg" alt="PDFNova AI" className="w-8 h-8" />
              <span className="font-extrabold text-xl tracking-tight text-white">
                PDFNova <span className="text-indigo-600 text-cyan-400">AI</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 mb-4 max-w-sm leading-relaxed">
              "Your Documents. Smarter. Faster." The all-in-one platform combining professional PDF manipulation with cutting-edge Google Gemini document intelligence.
            </p>
            <div className="flex items-center gap-3 text-xs text-slate-400">
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <Lock className="w-3 h-3 text-emerald-500" />
                End-to-End Encrypted
              </span>
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <ShieldCheck className="w-3 h-3 text-indigo-500" />
                Zero-Retention Option
              </span>
            </div>
          </div>

          {/* PDF Tools */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Popular Tools
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/tool/merge-pdf" className="hover:text-indigo-600 dark:hover:text-cyan-400 transition">
                  Merge PDF
                </Link>
              </li>
              <li>
                <Link to="/tool/split-pdf" className="hover:text-indigo-600 dark:hover:text-cyan-400 transition">
                  Split PDF
                </Link>
              </li>
              <li>
                <Link to="/tool/compress-pdf" className="hover:text-indigo-600 dark:hover:text-cyan-400 transition">
                  Compress PDF
                </Link>
              </li>
              <li>
                <Link to="/tool/word-to-pdf" className="hover:text-indigo-600 dark:hover:text-cyan-400 transition">
                  Word to PDF
                </Link>
              </li>
              <li>
                <Link to="/tool/pdf-to-word" className="hover:text-indigo-600 dark:hover:text-cyan-400 transition">
                  PDF to Word
                </Link>
              </li>
              <li>
                <Link to="/tool/sign-pdf" className="hover:text-indigo-600 dark:hover:text-cyan-400 transition">
                  Sign PDF
                </Link>
              </li>
              <li>
                <Link to="/tools" className="text-indigo-600 text-cyan-400 font-medium inline-flex items-center gap-1">
                  View all 33 tools <ArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* AI Intelligence */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              AI Document AI
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/assistant" className="hover:text-indigo-600 dark:hover:text-cyan-400 transition flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-indigo-500" />
                  Chat with PDF
                </Link>
              </li>
              <li>
                <Link to="/tool/ai-summarizer" className="hover:text-indigo-600 dark:hover:text-cyan-400 transition">
                  AI Summarizer
                </Link>
              </li>
              <li>
                <Link to="/tool/translate-pdf" className="hover:text-indigo-600 dark:hover:text-cyan-400 transition">
                  Translate PDF
                </Link>
              </li>
              <li>
                <Link to="/tool/pdf-to-markdown" className="hover:text-indigo-600 dark:hover:text-cyan-400 transition">
                  PDF to Markdown
                </Link>
              </li>
              <li>
                <Link to="/tool/ocr-pdf" className="hover:text-indigo-600 dark:hover:text-cyan-400 transition">
                  OCR Text Extraction
                </Link>
              </li>
              <li>
                <Link to="/tool/compare-pdf" className="hover:text-indigo-600 dark:hover:text-cyan-400 transition">
                  AI Document Compare
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Platform & Legal
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/pricing" className="hover:text-indigo-600 dark:hover:text-cyan-400 transition">
                  Pricing & Plans
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-indigo-600 dark:hover:text-cyan-400 transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-indigo-600 dark:hover:text-cyan-400 transition">
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-indigo-600 dark:hover:text-cyan-400 transition">
                  Contact & Support
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-100 dark:border-slate-800/80 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} PDFNova AI. All rights reserved. Enterprise-grade document intelligence.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:underline">Privacy</Link>
            <Link to="/terms" className="hover:underline">Terms</Link>
            <Link to="/contact" className="hover:underline">Security</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
