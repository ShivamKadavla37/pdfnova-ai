import React, { useState } from 'react';
import { Check, Sparkles, Shield, Zap, HelpCircle } from 'lucide-react';
import { useStore } from '../store/useStore';

export const PricingPage: React.FC = () => {
  const { currentUser, showToast } = useStore();
  const [isAnnual, setIsAnnual] = useState(true);

  const handleSelectPlan = (planName: string) => {
    showToast(`Selected ${planName} Plan. Payment gateway integration active in production.`, 'info');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-800 text-indigo-700 text-cyan-300 text-xs font-semibold mb-3">
          <Sparkles className="w-3.5 h-3.5 text-indigo-500 text-cyan-400" />
          <span>Simple, Transparent Pricing</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Choose the Perfect Plan for Your Documents
        </h1>
        <p className="mt-3 text-sm text-slate-400">
          From individual power users to global enterprises, PDFNova AI scales to your workflow.
        </p>

        {/* Annual / Monthly Toggle */}
        <div className="mt-8 inline-flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-white/15 text-xs font-semibold">
          <button
            onClick={() => setIsAnnual(false)}
            className={`px-4 py-1.5 rounded-lg transition ${
              !isAnnual ? 'bg-[#0D1528] text-white shadow-sm' : 'text-slate-500'
            }`}
          >
            Monthly Billing
          </button>
          <button
            onClick={() => setIsAnnual(true)}
            className={`px-4 py-1.5 rounded-lg transition flex items-center gap-1 ${
              isAnnual ? 'bg-[#0D1528] text-white shadow-sm' : 'text-slate-500'
            }`}
          >
            <span>Annual Billing</span>
            <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 dark:bg-emerald-950 px-1.5 py-0.2 rounded-full">
              Save 25%
            </span>
          </button>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {/* FREE PLAN */}
        <div className="p-8 rounded-3xl bg-[#0D1528] border border-white/12 shadow-soft flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white">Free</h3>
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 rounded-full">
                Starter
              </span>
            </div>
            <div className="mb-6">
              <span className="text-4xl font-extrabold text-white">$0</span>
              <span className="text-xs text-slate-500 ml-1">/ forever</span>
            </div>
            <p className="text-xs text-slate-500 mb-6">
              Essential PDF manipulation tools for occasional everyday tasks.
            </p>

            <ul className="space-y-3 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>All 33 Core PDF Tools</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>Standard Processing Speed</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>Up to 15MB file sizes</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>3 AI queries per day</span>
              </li>
            </ul>
          </div>

          <button
            onClick={() => handleSelectPlan('Free')}
            className="mt-8 w-full py-3 rounded-xl border border-white/15 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200 transition"
          >
            Current Plan
          </button>
        </div>

        {/* PRO PLAN (POPULAR) */}
        <div className="relative p-8 rounded-3xl bg-[#0D1528] border-2 border-indigo-500 shadow-xl flex flex-col justify-between transform md:-translate-y-2">
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-bold text-[10px] uppercase tracking-wider shadow-sm">
            Most Popular
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white">Pro</h3>
              <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-600 text-cyan-400 bg-indigo-50 dark:bg-indigo-950 px-2.5 py-0.5 rounded-full">
                Power Users
              </span>
            </div>
            <div className="mb-6">
              <span className="text-4xl font-extrabold text-white">
                {isAnnual ? '$12' : '$16'}
              </span>
              <span className="text-xs text-slate-500 ml-1">/ month</span>
            </div>
            <p className="text-xs text-slate-500 mb-6">
              High-volume PDF processing with unlimited Gemini AI intelligence.
            </p>

            <ul className="space-y-3 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                <span>Unlimited 33 PDF Operations</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                <span>Unlimited Gemini AI Summaries & Chat</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                <span>Priority Multi-Threaded Engine (100MB files)</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                <span>Batch Multi-Document Processing</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                <span>Extended Processing History & Cloud Workspace</span>
              </li>
            </ul>
          </div>

          <button
            onClick={() => handleSelectPlan('Pro')}
            className="mt-8 w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-700 hover:to-cyan-600 text-white text-xs font-bold shadow-md transition transform hover:-translate-y-0.5"
          >
            Upgrade to Pro
          </button>
        </div>

        {/* ENTERPRISE PLAN */}
        <div className="p-8 rounded-3xl bg-[#0D1528] border border-white/12 shadow-soft flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white">Enterprise</h3>
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 rounded-full">
                Teams & Corp
              </span>
            </div>
            <div className="mb-6">
              <span className="text-4xl font-extrabold text-white">
                {isAnnual ? '$39' : '$49'}
              </span>
              <span className="text-xs text-slate-500 ml-1">/ seat / mo</span>
            </div>
            <p className="text-xs text-slate-500 mb-6">
              Collaborative team workspaces, custom SLAs, and governance controls.
            </p>

            <ul className="space-y-3 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>Everything in Pro Plan</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>Organization & Role-Based Access Controls</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>Shared Team Workspaces & Folders</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>Custom Retention & Compliance Policies</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>Dedicated Enterprise Account Manager</span>
              </li>
            </ul>
          </div>

          <button
            onClick={() => handleSelectPlan('Enterprise')}
            className="mt-8 w-full py-3 rounded-xl border border-white/15 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200 transition"
          >
            Contact Sales
          </button>
        </div>
      </div>
    </div>
  );
};
