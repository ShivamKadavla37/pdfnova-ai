import React from 'react';
import { Clock, Download, CheckCircle, XCircle, Trash2, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../store/useStore';

export const HistoryPage: React.FC = () => {
  const { history, clearHistory, showToast } = useStore();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Processing History
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Auditable log of all PDF operations, durations, and output files.
          </p>
        </div>

        {history.length > 0 && (
          <button
            onClick={() => {
              clearHistory();
              showToast('History cleared', 'info');
            }}
            className="text-xs text-rose-500 hover:underline flex items-center gap-1"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear History</span>
          </button>
        )}
      </div>

      {history.length > 0 ? (
        <div className="bg-[#0D1528] rounded-2xl border border-white/12 shadow-soft overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#131E38]/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 uppercase tracking-wider text-[10px] font-semibold">
                <tr>
                  <th className="py-3 px-4">Operation</th>
                  <th className="py-3 px-4">Input Documents</th>
                  <th className="py-3 px-4">Output File</th>
                  <th className="py-3 px-4">Duration</th>
                  <th className="py-3 px-4">Timestamp</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {history.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/50 transition">
                    <td className="py-3.5 px-4 font-bold text-white">
                      {item.operationName}
                    </td>

                    <td className="py-3.5 px-4 text-slate-300 truncate max-w-xs">
                      {item.originalDocumentName}
                    </td>

                    <td className="py-3.5 px-4 text-slate-300 font-mono text-[11px] truncate max-w-xs">
                      {item.outputDocumentName || 'Generated Stream'}
                    </td>

                    <td className="py-3.5 px-4 text-slate-500 font-mono text-[11px]">
                      {(item.durationMs / 1000).toFixed(2)}s
                    </td>

                    <td className="py-3.5 px-4 text-slate-500 text-[11px]">
                      {new Date(item.timestamp).toLocaleString([], {
                        dateStyle: 'short',
                        timeStyle: 'short',
                      })}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <Link
                        to={`/tool/${item.toolId}`}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 text-cyan-400 hover:underline"
                      >
                        <span>Open Tool</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="p-16 text-center rounded-2xl bg-[#0D1528] border border-white/12 text-slate-400 text-xs">
          No processing history logged yet. Run any PDF tool to record operations.
        </div>
      )}
    </div>
  );
};
