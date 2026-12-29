import React from 'react';
import { User, Mail, Shield, Crown, Calendar } from 'lucide-react';
import { useStore } from '../store/useStore';

export const ProfilePage: React.FC = () => {
  const { currentUser } = useStore();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
          User Profile
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">Manage your account information and subscription tier.</p>
      </div>

      <div className="p-6 sm:p-8 rounded-3xl bg-[#0D1528] border border-white/12 shadow-soft space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center text-white text-2xl font-extrabold shadow-md">
            {currentUser?.displayName?.charAt(0) || 'U'}
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">{currentUser?.displayName}</h3>
            <p className="text-xs text-slate-500">{currentUser?.email}</p>
            <span className="inline-block mt-2 text-[10px] font-bold uppercase tracking-wider text-indigo-600 text-cyan-400 bg-indigo-50 dark:bg-indigo-950 px-2.5 py-0.5 rounded-full border border-indigo-200 dark:border-indigo-800">
              {currentUser?.plan} Plan Active
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
          <div className="p-4 rounded-xl bg-[#131E38]/60 border border-slate-100 dark:border-slate-700/60">
            <span className="text-slate-400 block mb-1">User Identifier (UID)</span>
            <span className="font-mono text-slate-700 dark:text-slate-300">{currentUser?.uid}</span>
          </div>

          <div className="p-4 rounded-xl bg-[#131E38]/60 border border-slate-100 dark:border-slate-700/60">
            <span className="text-slate-400 block mb-1">Member Since</span>
            <span className="text-slate-700 dark:text-slate-300">
              {new Date(currentUser?.createdAt || Date.now()).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
