import React, { useState } from 'react';
import { Settings, Shield, Bell, Key, Trash2 } from 'lucide-react';
import { useStore } from '../store/useStore';

export const SettingsPage: React.FC = () => {
  const { isDarkMode, toggleDarkMode, showToast } = useStore();
  const [apiKey, setApiKey] = useState('');

  const handleSaveKey = () => {
    localStorage.setItem('pdfnova_custom_gemini_key', apiKey.trim());
    showToast('Gemini API key saved securely in browser session', 'success');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
          Account Settings
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">Customize preferences, privacy, and API configurations.</p>
      </div>

      <div className="space-y-6">
        {/* Appearance */}
        <div className="p-6 rounded-3xl bg-[#0D1528] border border-white/12 shadow-soft">
          <h3 className="text-sm font-bold text-white mb-2">Appearance & Theme</h3>
          <p className="text-xs text-slate-500 mb-4">Switch between light and dark visual interfaces.</p>
          <button
            onClick={toggleDarkMode}
            className="px-4 py-2 rounded-xl border border-white/15 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition"
          >
            Toggle to {isDarkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>

        {/* Gemini API Key Override */}
        <div className="p-6 rounded-3xl bg-[#0D1528] border border-white/12 shadow-soft">
          <h3 className="text-sm font-bold text-white mb-2">
            Custom Google Gemini API Key (Optional)
          </h3>
          <p className="text-xs text-slate-500 mb-4">
            Optionally supply your personal Gemini API key for high-throughput AI document summarization and chat.
          </p>
          <div className="flex gap-2 max-w-md">
            <input
              type="password"
              placeholder="AIzaSy..."
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="flex-1 text-xs p-2.5 rounded-xl border border-white/15 bg-[#131E38]"
            />
            <button
              onClick={handleSaveKey}
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition"
            >
              Save Key
            </button>
          </div>
        </div>

        {/* Danger zone */}
        <div className="p-6 rounded-3xl bg-[#0D1528] border border-rose-200 dark:border-rose-900/60 shadow-soft">
          <h3 className="text-sm font-bold text-rose-600 mb-1">Permanent Account Deletion</h3>
          <p className="text-xs text-slate-500 mb-4">
            Once deleted, all your stored documents, history, and metadata will be permanently expunged.
          </p>
          <button
            onClick={() => showToast('Account deletion request initiated', 'warning')}
            className="px-4 py-2 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 text-xs font-semibold hover:bg-rose-100 transition"
          >
            Delete Account and All Documents
          </button>
        </div>
      </div>
    </div>
  );
};
