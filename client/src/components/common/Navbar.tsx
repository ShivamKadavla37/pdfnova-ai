import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Search,
  Moon,
  Sun,
  Crown,
  Sparkles,
  Menu,
  X,
  ChevronDown,
  LogOut,
  User,
  Settings,
  Layers,
  FolderKanban,
  History
} from 'lucide-react';
import { useStore } from '../../store/useStore';
import { GlobalSearch } from './GlobalSearch';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const { isDarkMode, toggleDarkMode, currentUser, logoutUser } = useStore();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#070913]/85 backdrop-blur-xl text-white transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 group flex-shrink-0">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-400 p-[1.5px] shadow-glow">
              <div className="w-full h-full bg-[#090D16] rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-syne font-extrabold text-xl tracking-tight text-white">
                PDFNOVA
              </span>
              <span className="text-[10px] font-mono tracking-widest uppercase px-1.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 font-bold">
                AI
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 text-xs font-semibold flex-nowrap flex-shrink-0">
            <Link
              to="/"
              className={`h-8 px-3 rounded-lg whitespace-nowrap flex-shrink-0 inline-flex items-center gap-1.5 transition-all ${
                isActive('/')
                  ? 'text-cyan-300 bg-cyan-950/70 border border-cyan-400/50 font-bold shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>Studio</span>
            </Link>

            <Link
              to="/dashboard"
              className={`h-8 px-3 rounded-lg whitespace-nowrap flex-shrink-0 inline-flex items-center transition-all ${
                isActive('/dashboard')
                  ? 'text-cyan-300 bg-cyan-950/70 border border-cyan-400/50 font-bold shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              Dashboard
            </Link>

            <Link
              to="/tools"
              className={`h-8 px-3 rounded-lg whitespace-nowrap flex-shrink-0 inline-flex items-center gap-1.5 transition-all ${
                isActive('/tools')
                  ? 'text-cyan-300 bg-cyan-950/70 border border-cyan-400/50 font-bold shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <span>All Tools</span>
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
                33
              </span>
            </Link>

            <Link
              to="/assistant"
              className={`h-8 px-3 rounded-lg whitespace-nowrap flex-shrink-0 inline-flex items-center gap-1.5 transition-all ${
                isActive('/assistant')
                  ? 'text-cyan-300 bg-cyan-950/70 border border-cyan-400/50 font-bold shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
              <span>AI Assistant</span>
            </Link>

            <Link
              to="/workspace"
              className={`h-8 px-3 rounded-lg whitespace-nowrap flex-shrink-0 inline-flex items-center transition-all ${
                isActive('/workspace')
                  ? 'text-cyan-300 bg-cyan-950/70 border border-cyan-400/50 font-bold shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              Workspace
            </Link>

            <Link
              to="/history"
              className={`h-8 px-3 rounded-lg whitespace-nowrap flex-shrink-0 inline-flex items-center transition-all ${
                isActive('/history')
                  ? 'text-cyan-300 bg-cyan-950/70 border border-cyan-400/50 font-bold shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              History
            </Link>

            <Link
              to="/pricing"
              className={`h-8 px-3 rounded-lg whitespace-nowrap flex-shrink-0 inline-flex items-center transition-all ${
                isActive('/pricing')
                  ? 'text-cyan-300 bg-cyan-950/70 border border-cyan-400/50 font-bold shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              Pricing
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            {/* Quick Search Button */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center gap-2 text-xs text-white/60 bg-white/5 hover:bg-white/10 hover:text-white px-3 py-1.5 rounded-xl border border-white/10 transition shadow-sm"
              title="Search tools (Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline">Search tools...</span>
              <kbd className="hidden sm:inline px-1.5 py-0.5 text-[10px] font-mono bg-white/10 rounded border border-white/15">
                ⌘K
              </kbd>
            </button>

            {/* SaaS Studio Mode Active Indicator */}
            <div
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white/5 border border-white/10 text-cyan-300 text-xs font-semibold"
              title="PDFNova Studio Pro Active"
            >
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-[11px] font-mono">PRO</span>
            </div>

            {/* Pro Upgrade Button */}
            {currentUser?.plan !== 'enterprise' && (
              <Link
                to="/pricing"
                className="hidden sm:flex items-center gap-1.5 text-xs font-bold px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-600 hover:to-cyan-600 text-white shadow-glow transition-all transform hover:scale-105"
              >
                <Crown className="w-3.5 h-3.5 text-amber-300" />
                <span>Upgrade</span>
              </Link>
            )}

            {/* User Profile */}
            {currentUser ? (
              <div className="relative">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center gap-2 p-1 pl-2.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 transition"
                >
                  <span className="text-xs font-semibold text-white/90 hidden sm:inline">
                    {currentUser.displayName}
                  </span>
                  <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-indigo-600 to-cyan-400 flex items-center justify-center text-white text-xs font-extrabold uppercase shadow-sm">
                    {currentUser.displayName?.charAt(0) || 'U'}
                  </div>
                  <ChevronDown className="w-3 h-3 text-white/50 mr-1" />
                </button>

                {isProfileOpen && (
                  <div
                    className="absolute right-0 mt-2 w-56 rounded-2xl bg-[#090D16] border border-white/15 shadow-2xl py-2 z-50 animate-in fade-in zoom-in-95 duration-100"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    <div className="px-4 py-2 border-b border-white/10">
                      <p className="text-xs font-bold text-white truncate">{currentUser.displayName}</p>
                      <p className="text-[11px] text-white/50 truncate">{currentUser.email}</p>
                      <span className="inline-block mt-1 text-[10px] font-bold uppercase tracking-wider text-cyan-300 bg-cyan-950/80 px-2 py-0.5 rounded-full border border-cyan-800/60">
                        {currentUser.plan} Plan Active
                      </span>
                    </div>

                    <Link
                      to="/profile"
                      className="flex items-center gap-2 px-4 py-2 text-xs text-white/75 hover:text-white hover:bg-white/5"
                    >
                      <User className="w-3.5 h-3.5" />
                      <span>User Profile</span>
                    </Link>

                    <Link
                      to="/settings"
                      className="flex items-center gap-2 px-4 py-2 text-xs text-white/75 hover:text-white hover:bg-white/5"
                    >
                      <Settings className="w-3.5 h-3.5" />
                      <span>Account Settings</span>
                    </Link>

                    <div className="border-t border-white/10 my-1" />

                    <button
                      onClick={logoutUser}
                      className="w-full flex items-center gap-2 px-4 py-2 text-xs text-rose-400 hover:bg-rose-950/30 text-left"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="text-xs font-semibold text-white/70 hover:text-white px-2.5 py-1.5 rounded-lg hover:bg-white/10 transition"
                >
                  Log In
                </Link>
                <Link
                  to="/signup"
                  className="text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 px-3 py-1.5 rounded-xl shadow-md transition"
                >
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-white/70 hover:text-white lg:hidden hover:bg-white/10 rounded-xl"
              aria-label="Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#070913] px-4 pt-3 pb-6 space-y-2">
            <Link
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-sm font-semibold hover:bg-white/5 text-cyan-300"
            >
              PDFNova Studio
            </Link>
            <Link
              to="/dashboard"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-sm font-medium hover:bg-white/5"
            >
              Dashboard
            </Link>
            <Link
              to="/tools"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-sm font-medium hover:bg-white/5"
            >
              All 33 PDF Tools
            </Link>
            <Link
              to="/assistant"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-sm font-medium hover:bg-white/5 text-indigo-400"
            >
              AI PDF Assistant
            </Link>
            <Link
              to="/workspace"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-sm font-medium hover:bg-white/5"
            >
              Document Workspace
            </Link>
            <Link
              to="/history"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-sm font-medium hover:bg-white/5"
            >
              Processing History
            </Link>
            <Link
              to="/pricing"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-sm font-medium hover:bg-white/5"
            >
              Pricing Plans
            </Link>
          </div>
        )}
      </header>

      {/* Global Search Dialog Modal */}
      <GlobalSearch isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};
