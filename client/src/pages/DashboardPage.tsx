import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  UploadCloud,
  FileText,
  Search,
  ArrowRight,
  Clock,
  Star,
  Download,
  Trash2,
  Layers,
  ShieldCheck,
  CheckCircle,
  FileCheck,
  ChevronRight,
  Plus
} from 'lucide-react';
import { PDF_TOOLS, TOOL_CATEGORIES } from '../data/tools';
import { ToolCard } from '../components/common/ToolCard';
import { useStore } from '../store/useStore';
import { ToolCategory } from '../types';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, documents, history, removeDocument, starDocument, showToast } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<ToolCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTools = PDF_TOOLS.filter((t) => {
    const matchesCat = selectedCategory === 'all' || t.category === selectedCategory;
    const matchesSearch =
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const recentDocs = documents.slice(0, 4);

  const handleQuickUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      showToast(`Selected ${files[0].name}. Choose a tool to proceed!`, 'info');
      navigate('/tool/merge-pdf');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Hero Welcome Card */}
      <div className="relative rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-8 sm:p-10 text-white overflow-hidden shadow-xl border border-indigo-900/40">
        <div className="absolute right-0 top-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>PDFNova Document Hub</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Good to see you again{currentUser?.displayName ? `, ${currentUser.displayName.split(' ')[0]}` : ''}.
          </h1>

          <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
            Everything you need to manage, convert, edit, secure, and understand PDFs with enterprise speed.
          </p>

          {/* Quick Action Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              to="/?studio=true"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-600 hover:to-cyan-600 text-white text-xs sm:text-sm font-bold shadow-glow transition transform hover:-translate-y-0.5"
            >
              <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
              <span>Launch PDFNova Studio</span>
            </Link>

            <label className="cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold border border-white/20 transition">
              <UploadCloud className="w-4 h-4" />
              <span>Upload PDF</span>
              <input type="file" accept=".pdf" className="hidden" onChange={handleQuickUpload} />
            </label>

            <Link
              to="/tools"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold border border-white/20 transition"
            >
              <span>Explore All 33 Tools</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/assistant"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-400/20 hover:bg-cyan-400/30 text-cyan-200 text-xs sm:text-sm font-semibold border border-cyan-400/30 transition"
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>AI PDF Assistant</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Documents Quick Access */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-cyan-400" />
            <h2 className="text-base sm:text-lg font-bold text-white">
              Recent Documents
            </h2>
          </div>
          <Link
            to="/workspace"
            className="text-xs font-semibold text-cyan-400 hover:underline flex items-center gap-1"
          >
            <span>View all in Workspace</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {recentDocs.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {recentDocs.map((doc) => (
              <div
                key={doc.id}
                className="group p-4 rounded-2xl bg-[#0D1528] border border-white/12 shadow-xl hover:border-cyan-400/50 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-8 h-8 rounded-lg bg-cyan-950/80 border border-cyan-800/40 text-cyan-400 flex items-center justify-center font-bold text-xs">
                      <FileText className="w-4 h-4" />
                    </div>
                    <button
                      onClick={() => starDocument(doc.id)}
                      className={`p-1 rounded-md ${
                        doc.starred ? 'text-amber-400' : 'text-slate-500 hover:text-slate-300'
                      }`}
                    >
                      <Star className="w-4 h-4 fill-current" />
                    </button>
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-white truncate">
                    {doc.name}
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {(doc.size / (1024 * 1024)).toFixed(2)} MB • {doc.pageCount || 1} pages
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-[10px] text-emerald-400 font-medium bg-emerald-950/60 border border-emerald-800/40 px-2 py-0.5 rounded-full">
                    {doc.status}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => {
                        showToast(`Preparing download for ${doc.name}`, 'info');
                      }}
                      className="p-1.5 text-slate-400 hover:text-cyan-400"
                      title="Download"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => removeDocument(doc.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-400"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center rounded-2xl bg-[#0D1528] border border-white/12 text-slate-400 text-xs shadow-xl">
            No recent documents yet. Upload a file above to get started!
          </div>
        )}
      </div>

      {/* 33 PDF Tools Directory with Filter Tabs */}
      <div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-white">
              Complete PDF Toolkit ({PDF_TOOLS.length} Tools)
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Select any tool to start your workflow immediately.
            </p>
          </div>

          {/* Search tool bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-cyan-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter tools by keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-[#0D1528] border border-white/15 text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-400 shadow-md"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 scrollbar-none">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition shadow-sm ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-bold shadow-glow border border-transparent'
                : 'bg-[#0D1528] text-slate-300 hover:text-white hover:bg-[#131E38] border border-white/12'
            }`}
          >
            All Tools (33)
          </button>
          {TOOL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition shadow-sm ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-bold shadow-glow border border-transparent'
                  : 'bg-[#0D1528] text-slate-300 hover:text-white hover:bg-[#131E38] border border-white/12'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>

        {filteredTools.length === 0 && (
          <div className="py-12 text-center text-xs text-slate-400">
            No tools found matching "{searchQuery}".
          </div>
        )}
      </div>

      {/* Processing History Teaser */}
      {history.length > 0 && (
        <div className="p-6 rounded-2xl bg-[#0D1528] border border-white/12 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-cyan-400" />
              <span>Recent Processing History</span>
            </h3>
            <Link to="/history" className="text-xs font-semibold text-cyan-400 hover:underline">
              View Complete History →
            </Link>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800/80 text-xs">
            {history.slice(0, 3).map((item) => (
              <div key={item.id} className="py-2.5 flex items-center justify-between">
                <div>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{item.operationName}</span>
                  <span className="text-slate-400 ml-2">({item.originalDocumentName})</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[11px] text-slate-400">
                    {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
