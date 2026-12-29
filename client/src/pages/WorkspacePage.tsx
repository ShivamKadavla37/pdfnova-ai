import React, { useState } from 'react';
import {
  FolderKanban,
  FileText,
  Star,
  Clock,
  Trash2,
  Download,
  Share2,
  Search,
  Filter,
  Plus,
  UploadCloud,
  CheckCircle,
  MoreVertical,
  Edit2
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { DocumentItem } from '../types';

export const WorkspacePage: React.FC = () => {
  const { documents, removeDocument, starDocument, updateDocument, addDocument, showToast } = useStore();

  const [activeTab, setActiveTab] = useState<'all' | 'recent' | 'starred' | 'processed'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingDocId, setEditingDocId] = useState<string | null>(null);
  const [renamedTitle, setRenamedTitle] = useState('');

  const filteredDocs = documents.filter((doc) => {
    if (activeTab === 'starred' && !doc.starred) return false;
    if (activeTab === 'processed' && doc.status !== 'completed') return false;
    return doc.name.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const handleUploadNew = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const f = files[0];
      const newDoc: DocumentItem = {
        id: 'doc-' + Date.now(),
        name: f.name,
        size: f.size,
        type: f.type,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        status: 'ready',
        starred: false,
        pageCount: 1,
      };
      addDocument(newDoc);
      showToast(`Uploaded ${f.name} to Workspace`, 'success');
    }
  };

  const handleStartRename = (doc: DocumentItem) => {
    setEditingDocId(doc.id);
    setRenamedTitle(doc.name);
  };

  const handleSaveRename = (id: string) => {
    if (renamedTitle.trim()) {
      updateDocument(id, { name: renamedTitle.trim() });
      showToast('Document renamed', 'info');
    }
    setEditingDocId(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Workspace Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Document Workspace
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Manage, organize, rename, and review all your processed and uploaded documents.
          </p>
        </div>

        <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm shadow-md transition">
          <UploadCloud className="w-4 h-4" />
          <span>Upload Document</span>
          <input type="file" accept=".pdf" className="hidden" onChange={handleUploadNew} />
        </label>
      </div>

      {/* Tabs and Search Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Navigation Tabs */}
        <div className="flex items-center gap-2">
          {[
            { id: 'all', label: 'All Documents' },
            { id: 'starred', label: 'Starred' },
            { id: 'recent', label: 'Recent' },
            { id: 'processed', label: 'Processed' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-[#0D1528] text-slate-300 border border-white/12 hover:bg-slate-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search documents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-[#0D1528] border border-white/12 text-white placeholder:text-slate-400 focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      {/* Document Table / Grid */}
      {filteredDocs.length > 0 ? (
        <div className="bg-[#0D1528] rounded-2xl border border-white/12 shadow-soft overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#131E38]/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 font-semibold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3 px-4">Document</th>
                  <th className="py-3 px-4">Size</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Created Date</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {filteredDocs.map((doc) => (
                  <tr key={doc.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/50 transition">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => starDocument(doc.id)}
                          className={`${
                            doc.starred ? 'text-amber-500' : 'text-slate-300 hover:text-slate-500'
                          }`}
                        >
                          <Star className="w-4 h-4 fill-current" />
                        </button>
                        <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 text-cyan-400 flex items-center justify-center flex-shrink-0">
                          <FileText className="w-4 h-4" />
                        </div>
                        <div>
                          {editingDocId === doc.id ? (
                            <div className="flex items-center gap-2">
                              <input
                                type="text"
                                value={renamedTitle}
                                onChange={(e) => setRenamedTitle(e.target.value)}
                                className="px-2 py-0.5 text-xs rounded border border-indigo-500 bg-[#0D1528]"
                              />
                              <button
                                onClick={() => handleSaveRename(doc.id)}
                                className="text-[11px] font-semibold text-emerald-600 hover:underline"
                              >
                                Save
                              </button>
                            </div>
                          ) : (
                            <span className="font-bold text-white line-clamp-1">
                              {doc.name}
                            </span>
                          )}
                          <span className="text-[10px] text-slate-400 block mt-0.5">
                            {doc.category ? `Category: ${doc.category}` : 'General Document'}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-slate-500">
                      {(doc.size / (1024 * 1024)).toFixed(2)} MB
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full">
                        <CheckCircle className="w-3 h-3" />
                        {doc.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-slate-500">
                      {new Date(doc.createdAt).toLocaleDateString()}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          onClick={() => handleStartRename(doc)}
                          className="p-1.5 text-slate-400 hover:text-indigo-600"
                          title="Rename"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            showToast(`Downloading ${doc.name}`, 'info');
                          }}
                          className="p-1.5 text-slate-400 hover:text-emerald-600"
                          title="Download"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(window.location.origin);
                            showToast('Share link copied to clipboard!', 'info');
                          }}
                          className="p-1.5 text-slate-400 hover:text-cyan-600"
                          title="Share"
                        >
                          <Share2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => removeDocument(doc.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="p-16 text-center rounded-2xl bg-[#0D1528] border border-white/12 text-slate-400 text-xs">
          No documents found in this section. Upload a document to get started.
        </div>
      )}
    </div>
  );
};
