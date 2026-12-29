import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  Lock,
  Layers,
  FileText,
  Minimize2,
  CheckCircle,
  FileCheck,
  Languages,
  FileCode2,
  Cpu,
  ChevronRight,
  Check
} from 'lucide-react';
import { TOOL_CATEGORIES, PDF_TOOLS } from '../data/tools';
import { ToolCard } from '../components/common/ToolCard';
import { PDFNovaStudio } from '../components/studio/PDFNovaStudio';

export const LandingPage: React.FC = () => {
  const featuredTools = PDF_TOOLS.filter((t) =>
    ['merge-pdf', 'compress-pdf', 'word-to-pdf', 'ai-summarizer', 'sign-pdf', 'translate-pdf'].includes(t.id)
  );

  return (
    <div className="bg-[#070913] text-white space-y-24 sm:space-y-32 pb-24 min-h-screen">
      {/* 1. HERO SECTION: Clean SaaS Headline + Interactive Studio Stage */}
      <section className="relative pt-10 sm:pt-16 lg:pt-20 overflow-hidden">
        {/* Ambient Top Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-tr from-indigo-600/25 via-cyan-500/20 to-violet-600/25 blur-[120px] pointer-events-none rounded-full" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Hero Value Proposition */}
          <div className="max-w-4xl mx-auto text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-400/30 text-cyan-300 text-xs font-semibold mb-6 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>Next-Gen Document Intelligence • Powered by Gemini 1.5</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.12]">
              Everything You Need to Work With PDFs.{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-cyan-300 to-indigo-300 bg-clip-text text-transparent">
                Powered by AI.
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Merge, edit, compress, convert, secure, and interrogate documents with one unified, privacy-first AI platform.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/dashboard"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-600 hover:to-cyan-600 text-white font-bold text-sm shadow-glow transition-all transform hover:-translate-y-0.5"
              >
                <span>Get Started Free</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/tools"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#0D1528] hover:bg-[#131E38] text-white border border-white/20 font-semibold text-sm transition-all shadow-md"
              >
                <span>Explore 33 PDF Tools</span>
              </Link>
            </div>

            {/* Trust Metrics Pill */}
            <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-slate-300 font-medium">
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-cyan-400" /> 33 Real PDF Operations
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-cyan-400" /> Zero-Retention Privacy
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-cyan-400" /> Grounded Gemini Citations
              </span>
            </div>
          </div>

          {/* Interactive Document Studio Canvas */}
          <div className="relative">
            <PDFNovaStudio />
          </div>
        </div>
      </section>

      {/* 2. Popular PDF Tools Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-semibold mb-2">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>Instant Client & Server Execution</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Most Popular PDF Tools
            </h3>
          </div>
          <Link
            to="/tools"
            className="text-xs font-semibold text-cyan-400 hover:underline flex items-center gap-1"
          >
            <span>Browse all 33 tools</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* 3. Seven Complete Tool Categories Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2">
            Comprehensive Suite
          </h2>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
            Organized Into 7 Power Categories
          </h3>
          <p className="text-sm text-slate-300 mt-2">
            Every feature you expect from Adobe Acrobat and iLovePDF, re-engineered for web speed.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TOOL_CATEGORIES.map((cat) => {
            const count = PDF_TOOLS.filter((t) => t.category === cat.id).length;
            return (
              <Link
                key={cat.id}
                to={`/tools?category=${cat.id}`}
                className="p-5 rounded-2xl bg-[#0D1528] border border-white/12 hover:border-cyan-400/50 hover:bg-[#121E38] transition shadow-xl group"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-cyan-300 bg-cyan-950/70 border border-cyan-700/50 px-2.5 py-1 rounded-lg">
                    {count} Tools
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-300 group-hover:translate-x-1 transition-transform" />
                </div>
                <h4 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {cat.name}
                </h4>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                  {cat.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. AI-Powered Document Intelligence Feature Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#0B0F20] via-[#101736] to-[#080B17] text-white p-8 sm:p-14 relative overflow-hidden shadow-2xl border border-cyan-500/25">
          <div className="absolute right-0 top-0 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-semibold mb-6">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Google Gemini 1.5 Intelligence</span>
            </div>

            <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-white">
              Chat, Summarize, and Extract Insights with Real Citations
            </h3>

            <p className="text-slate-300 text-sm sm:text-base mt-4 leading-relaxed">
              Never read through hundreds of pages manually again. Ask deep questions, extract financial tables, translate between 50+ languages, and convert PDFs directly into semantic Markdown with guaranteed page citations.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/assistant"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs sm:text-sm shadow-lg transition"
              >
                <Sparkles className="w-4 h-4" />
                <span>Try AI Document Assistant</span>
              </Link>

              <Link
                to="/tool/ai-summarizer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0D1528] hover:bg-[#141F3D] text-white font-semibold text-xs sm:text-sm border border-white/20 transition shadow-md"
              >
                <span>AI Summarizer</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Security & Privacy Guarantees */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2">
            Zero-Trust Architecture
          </h2>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
            Your Documents Remain Strictly Yours
          </h3>
          <p className="text-sm text-slate-300 mt-2">
            Built for enterprise compliance, confidentiality, and complete client sovereignty.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-[#0D1528] border border-white/12 shadow-xl">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-400 flex items-center justify-center mb-4">
              <Lock className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-white mb-2">
              End-to-End Encryption
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              All documents transmitted via TLS 1.3 and encrypted at rest with AES-256 standard encryption.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0D1528] border border-white/12 shadow-xl">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-400/30 text-cyan-400 flex items-center justify-center mb-4">
              <Zap className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-white mb-2">
              Automated File Cleanup
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Temporary processing files are automatically wiped after download or session expiry. No unauthorized retention.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0D1528] border border-white/12 shadow-xl">
            <div className="w-10 h-10 rounded-xl bg-violet-500/15 border border-violet-400/30 text-violet-300 flex items-center justify-center mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-white mb-2">
              No Model Training
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Your confidential contracts, reports, and data are never used to train public foundation models.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Frequently Asked Questions */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2">
            Clear Answers
          </h2>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
            Frequently Asked Questions
          </h3>
        </div>

        <div className="space-y-4">
          <div className="p-5 rounded-2xl bg-[#0D1528] border border-white/12 shadow-xl">
            <h4 className="text-sm font-bold text-white mb-1.5">
              How does PDFNova AI handle heavy or multi-page documents?
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              PDFNova AI combines browser-side WebAssembly execution with dedicated Node.js background stream workers, enabling rapid handling of documents up to 100MB and hundreds of pages without freezing your browser.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#0D1528] border border-white/12 shadow-xl">
            <h4 className="text-sm font-bold text-white mb-1.5">
              Can I use the tools without creating an account?
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Yes, our core PDF tools are accessible immediately for guest workflows. Creating a free account lets you retain recent document history, store favorites, and access AI chat sessions.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#0D1528] border border-white/12 shadow-xl">
            <h4 className="text-sm font-bold text-white mb-1.5">
              How accurate are the AI citations in Chat with PDF?
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Our AI assistant uses strict document-grounded chunking and extraction. Every answer is coupled with exact page citations and matching text snippets so you can verify statements directly in the original document.
            </p>
          </div>
        </div>
      </section>

      {/* 7. Final Call to Action */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="p-10 sm:p-14 rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-cyan-600 text-white shadow-2xl border border-indigo-400/30">
          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Ready to Experience Smarter Documents?
          </h3>
          <p className="text-indigo-100 text-sm sm:text-base mt-3 max-w-xl mx-auto">
            Join thousands of professionals streamlining document workflows with PDFNova AI.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/dashboard"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white text-indigo-700 hover:bg-slate-50 font-bold text-sm shadow-xl transition transform hover:scale-105"
            >
              Start Free Now
            </Link>
            <Link
              to="/pricing"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-indigo-950/70 hover:bg-indigo-900 text-white font-semibold text-sm border border-white/30 transition shadow-md"
            >
              Compare Plans
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
