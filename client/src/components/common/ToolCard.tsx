import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { PDFTool } from '../../types';

interface ToolCardProps {
  tool: PDFTool;
}

export const ToolCard: React.FC<ToolCardProps> = ({ tool }) => {
  const IconComponent = (Icons as any)[tool.icon] || Icons.FileText;

  return (
    <Link
      to={`/tool/${tool.id}`}
      className="group relative flex flex-col p-5 rounded-2xl bg-[#0B0F1E]/80 hover:bg-[#0E1528] border border-white/10 hover:border-cyan-400/50 shadow-soft hover:shadow-glow transition-all duration-200 hover:-translate-y-1 backdrop-blur-md"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 group-hover:bg-gradient-to-tr group-hover:from-indigo-600 group-hover:to-cyan-500 group-hover:text-white group-hover:border-transparent transition-all duration-200 shadow-sm">
          <IconComponent className="w-5 h-5 transition-transform group-hover:scale-110" />
        </div>

        {tool.badge && (
          <span
            className={`text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
              tool.isAI
                ? 'bg-cyan-500/10 border-cyan-400/40 text-cyan-300'
                : 'bg-white/5 border-white/10 text-slate-300'
            }`}
          >
            {tool.badge}
          </span>
        )}
      </div>

      <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
        {tool.name}
      </h3>

      <p className="text-xs text-slate-400 line-clamp-2 mt-1.5 leading-relaxed flex-1">
        {tool.description}
      </p>

      <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400 group-hover:text-slate-200 transition-colors">
        <span>{tool.categoryLabel}</span>
        <span className="font-semibold text-cyan-400 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
          Launch →
        </span>
      </div>
    </Link>
  );
};
