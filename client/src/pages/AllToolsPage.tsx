import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Sparkles, Filter } from 'lucide-react';
import { PDF_TOOLS, TOOL_CATEGORIES } from '../data/tools';
import { ToolCard } from '../components/common/ToolCard';
import { ToolCategory } from '../types';

export const AllToolsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const catParam = searchParams.get('category') as ToolCategory | null;

  const [activeCategory, setActiveCategory] = useState<ToolCategory | 'all'>(catParam || 'all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (catParam) {
      setActiveCategory(catParam);
    }
  }, [catParam]);

  const handleCategoryChange = (catId: ToolCategory | 'all') => {
    setActiveCategory(catId);
    if (catId === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', catId);
    }
    setSearchParams(searchParams);
  };

  const filteredTools = PDF_TOOLS.filter((tool) => {
    const matchesCat = activeCategory === 'all' || tool.category === activeCategory;
    const matchesSearch =
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="bg-[#070913] text-white min-h-screen py-10 space-y-10 relative overflow-hidden">
      {/* Top Ambient Light Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-tr from-indigo-600/20 via-cyan-500/15 to-violet-600/20 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/70 border border-cyan-400/40 text-cyan-300 text-xs font-semibold mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>Complete Suite • 33 PDF Operations</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Every PDF Tool You Need
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
            From organizing and compressing to AI document extraction and cryptographic signing.
          </p>

          {/* Search input */}
          <div className="mt-6 relative max-w-lg mx-auto">
            <Search className="w-4 h-4 text-cyan-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by tool name or function (e.g. merge, compress, ocr)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 text-xs sm:text-sm rounded-2xl bg-[#0D1528] border border-white/15 text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 shadow-2xl transition"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 scrollbar-none px-2">
          <button
            onClick={() => handleCategoryChange('all')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all shadow-md ${
              activeCategory === 'all'
                ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-bold shadow-glow border border-transparent'
                : 'bg-[#0D1528] text-slate-300 hover:text-white hover:bg-[#131E38] border border-white/12'
            }`}
          >
            All (33)
          </button>
          {TOOL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all shadow-md ${
                activeCategory === cat.id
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
          <div className="py-20 text-center text-slate-400 text-sm bg-[#0D1528] rounded-2xl border border-white/10 max-w-md mx-auto p-8 shadow-xl">
            <p className="font-semibold text-white">No tools found matching "{searchQuery}"</p>
            <p className="mt-1 text-xs text-slate-400">Try adjusting your search query or selecting "All" categories.</p>
          </div>
        )}
      </div>
    </div>
  );
};
