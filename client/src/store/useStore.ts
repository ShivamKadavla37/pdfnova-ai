import { create } from 'zustand';
import { DocumentItem, ProcessingHistoryItem, UserProfile } from '../types';

interface Toast {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
  duration?: number;
}

interface AppState {
  // Theme
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  setDarkMode: (val: boolean) => void;

  // Auth User
  currentUser: UserProfile | null;
  setCurrentUser: (user: UserProfile | null) => void;
  logoutUser: () => void;

  // Documents
  documents: DocumentItem[];
  addDocument: (doc: DocumentItem) => void;
  updateDocument: (id: string, updates: Partial<DocumentItem>) => void;
  removeDocument: (id: string) => void;
  starDocument: (id: string) => void;

  // Processing History
  history: ProcessingHistoryItem[];
  addHistoryItem: (item: ProcessingHistoryItem) => void;
  clearHistory: () => void;

  // Active Tool File
  selectedFiles: File[];
  setSelectedFiles: (files: File[]) => void;
  clearSelectedFiles: () => void;

  // Toasts
  toasts: Toast[];
  showToast: (message: string, type?: Toast['type']) => void;
  removeToast: (id: string) => void;
}

export const useStore = create<AppState>((set, get) => {
  // Always lock dark theme for production SaaS aesthetic
  document.documentElement.classList.add('dark');
  localStorage.setItem('pdfnova_theme', 'dark');

  // Load initial guest or saved user
  const savedUser = localStorage.getItem('pdfnova_user');
  const initialUser: UserProfile = savedUser
    ? JSON.parse(savedUser)
    : {
        uid: 'guest-101',
        email: 'alex.morgan@nova.ai',
        displayName: 'Alex Morgan',
        plan: 'pro',
        createdAt: Date.now() - 1000 * 60 * 60 * 24 * 30,
      };

  // Initial mock documents for testing
  const initialDocs: DocumentItem[] = [
    {
      id: 'doc-1',
      name: 'Q3_Financial_Review_2026.pdf',
      size: 2450000,
      type: 'application/pdf',
      createdAt: Date.now() - 1000 * 60 * 60 * 2,
      updatedAt: Date.now() - 1000 * 60 * 60 * 2,
      status: 'completed',
      category: 'optimize',
      starred: true,
      pageCount: 14,
    },
    {
      id: 'doc-2',
      name: 'Software_License_Agreement_Signed.pdf',
      size: 1820000,
      type: 'application/pdf',
      createdAt: Date.now() - 1000 * 60 * 60 * 24,
      updatedAt: Date.now() - 1000 * 60 * 60 * 24,
      status: 'completed',
      category: 'security',
      starred: true,
      pageCount: 6,
    },
    {
      id: 'doc-3',
      name: 'Project_Architecture_Blueprint.pdf',
      size: 4320000,
      type: 'application/pdf',
      createdAt: Date.now() - 1000 * 60 * 60 * 48,
      updatedAt: Date.now() - 1000 * 60 * 60 * 48,
      status: 'completed',
      category: 'organize',
      starred: false,
      pageCount: 22,
    },
  ];

  // Initial history
  const initialHistory: ProcessingHistoryItem[] = [
    {
      id: 'hist-1',
      operationName: 'Merge PDF',
      toolId: 'merge-pdf',
      originalDocumentName: 'Part1.pdf, Part2.pdf',
      originalDocumentSize: 3100000,
      outputDocumentName: 'Merged_Summary_Deck.pdf',
      outputDocumentSize: 2950000,
      status: 'completed',
      durationMs: 1420,
      timestamp: Date.now() - 1000 * 60 * 45,
    },
    {
      id: 'hist-2',
      operationName: 'Compress PDF',
      toolId: 'compress-pdf',
      originalDocumentName: 'Q3_Financial_Review_Raw.pdf',
      originalDocumentSize: 6850000,
      outputDocumentName: 'Q3_Financial_Review_2026.pdf',
      outputDocumentSize: 2450000,
      status: 'completed',
      durationMs: 2310,
      timestamp: Date.now() - 1000 * 60 * 60 * 2,
    },
    {
      id: 'hist-3',
      operationName: 'AI Summarizer',
      toolId: 'ai-summarizer',
      originalDocumentName: 'Software_License_Agreement.pdf',
      originalDocumentSize: 1820000,
      outputDocumentName: 'Executive_Summary_Notes.md',
      outputDocumentSize: 8400,
      status: 'completed',
      durationMs: 3820,
      timestamp: Date.now() - 1000 * 60 * 60 * 24,
    },
  ];

  return {
    isDarkMode: true,
    toggleDarkMode: () => {
      document.documentElement.classList.add('dark');
      localStorage.setItem('pdfnova_theme', 'dark');
      set({ isDarkMode: true });
    },
    setDarkMode: () => {
      document.documentElement.classList.add('dark');
      localStorage.setItem('pdfnova_theme', 'dark');
      set({ isDarkMode: true });
    },

    currentUser: initialUser,
    setCurrentUser: (user) => {
      if (user) {
        localStorage.setItem('pdfnova_user', JSON.stringify(user));
      } else {
        localStorage.removeItem('pdfnova_user');
      }
      set({ currentUser: user });
    },
    logoutUser: () => {
      localStorage.removeItem('pdfnova_user');
      set({ currentUser: null });
      get().showToast('Successfully logged out', 'info');
    },

    documents: initialDocs,
    addDocument: (doc) => set((s) => ({ documents: [doc, ...s.documents] })),
    updateDocument: (id, updates) =>
      set((s) => ({
        documents: s.documents.map((d) => (d.id === id ? { ...d, ...updates, updatedAt: Date.now() } : d)),
      })),
    removeDocument: (id) =>
      set((s) => ({
        documents: s.documents.filter((d) => d.id !== id),
      })),
    starDocument: (id) =>
      set((s) => ({
        documents: s.documents.map((d) => (d.id === id ? { ...d, starred: !d.starred } : d)),
      })),

    history: initialHistory,
    addHistoryItem: (item) => set((s) => ({ history: [item, ...s.history] })),
    clearHistory: () => set({ history: [] }),

    selectedFiles: [],
    setSelectedFiles: (files) => set({ selectedFiles: files }),
    clearSelectedFiles: () => set({ selectedFiles: [] }),

    toasts: [],
    showToast: (message, type = 'success') => {
      const id = 'toast-' + Math.random().toString(36).substring(2, 9);
      const newToast: Toast = { id, message, type };
      set((s) => ({ toasts: [...s.toasts, newToast] }));
      setTimeout(() => {
        set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }));
      }, 4000);
    },
    removeToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
  };
});
