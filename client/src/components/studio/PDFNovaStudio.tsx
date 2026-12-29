import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Layers,
  ShieldCheck,
  Zap,
  RotateCcw,
  Undo2,
  Redo2,
  ZoomIn,
  Download,
  ChevronDown,
  ChevronRight,
  Bookmark,
  FileText,
  Lock,
  Cpu,
  Shuffle,
  Table,
  FileCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useStore } from '../../store/useStore';

export interface StudioDocArchetype {
  id: number;
  name: string;
  category: string;
  type: string;
  seed: string;
  signer: string;
  date: string;
  security: string;
  sections: { title: string; count: number; items: { name: string; tag: string; value: string }[] }[];
  summary: string;
  previewBg: string;
  accentColor: string;
  radar: { density: number; aiScore: number; compression: number; integrity: number; security: number };
}

export const STUDIO_DOCS: StudioDocArchetype[] = [
  {
    id: 0,
    name: 'Global Tech Cloud AI Agreement',
    category: 'Enterprise',
    type: 'Master Services Agreement',
    seed: 'NV-9824-AES',
    signer: 'Elena Rostova (VP Engineering)',
    date: 'Nov 2026',
    security: '256-bit AES Hardware Encrypted',
    sections: [
      {
        title: 'EXECUTION CLAUSES',
        count: 3,
        items: [
          { name: 'Multi-Region SLA Guarantee', tag: '99.999% High Availability', value: '$240K/yr' },
          { name: 'Model Weights Confidentiality', tag: 'Strict Zero-Retention', value: 'Guaranteed' },
          { name: 'Dedicated GPU Compute Cluster', tag: '128x H100 SXM5', value: '$850K' },
        ],
      },
      {
        title: 'FINANCIAL SCHEDULES',
        count: 2,
        items: [
          { name: 'Quarterly Infrastructure Retainer', tag: 'Wire Transfer / Net 30', value: '$320,000' },
          { name: 'Overage Token Tier Rate', tag: '0.002 / 1K Tokens', value: '$45,000' },
        ],
      },
      {
        title: 'SECURITY & AUDIT TRAILS',
        count: 2,
        items: [
          { name: 'SOC 2 Type II Compliance Sign-off', tag: 'Audited by Deloitte', value: 'Certified' },
          { name: 'ISO/IEC 27001 ISMS Controls', tag: 'Hardware Security Key', value: 'Enforced' },
        ],
      },
    ],
    summary: 'Establishes a 36-month enterprise agreement governing distributed neural network inference clusters, multi-tenant container isolation, and audited zero-retention data boundaries.',
    previewBg: 'from-slate-900 via-indigo-950 to-slate-900',
    accentColor: '#6366F1',
    radar: { density: 88, aiScore: 99, compression: 76, integrity: 98, security: 95 },
  },
  {
    id: 1,
    name: 'Series B Venture Term Sheet',
    category: 'Finance',
    type: 'Preferred Equity Investment',
    seed: 'NV-3418-SEC',
    signer: 'Marcus Vance (General Partner)',
    date: 'Nov 2026',
    security: 'Privileged & Confidential',
    sections: [
      {
        title: 'CAPITALIZATION TABLE',
        count: 3,
        items: [
          { name: 'Series B Preferred Stock', tag: '14.2% Post-Money Dilution', value: '$25,000,000' },
          { name: 'Pre-Money Enterprise Valuation', tag: 'Fixed Valuation Cap', value: '$150,000,000' },
          { name: 'Employee Stock Option Pool', tag: '12% Reserved Pool', value: '$18,000,000' },
        ],
      },
      {
        title: 'LIQUIDATION PREFERENCES',
        count: 2,
        items: [
          { name: '1x Non-Participating Preferred', tag: 'Senior Seniority', value: 'Tier 1' },
          { name: 'Anti-Dilution Protection', tag: 'Broad-Based Weighted Average', value: 'Active' },
        ],
      },
      {
        title: 'BOARD COMPOSITION',
        count: 2,
        items: [
          { name: 'Investor Designee Seat', tag: 'Marcus Vance', value: '1 Seat' },
          { name: 'Independent Industry Director', tag: 'Mutual Appointment', value: '1 Seat' },
        ],
      },
    ],
    summary: 'Outlines the $25M Series B expansion round led by Apex Horizon Capital, setting a $175M post-money valuation with protective provisions and board governance mandates.',
    previewBg: 'from-slate-900 via-cyan-950 to-slate-900',
    accentColor: '#06B6D4',
    radar: { density: 92, aiScore: 97, compression: 82, integrity: 96, security: 98 },
  },
  {
    id: 2,
    name: 'Consolidated Financial Balance Sheet',
    category: 'Finance',
    type: 'SEC Form 10-Q Quarterly Audit',
    seed: 'NV-5120-FIN',
    signer: 'Sarah Lin, CPA (Chief Financial Officer)',
    date: 'Q3 2026',
    security: 'Public Corporate Disclosure',
    sections: [
      {
        title: 'CURRENT ASSETS',
        count: 3,
        items: [
          { name: 'Cash and Cash Equivalents', tag: 'Treasury & Tier 1 Deposits', value: '$84,210,000' },
          { name: 'Accounts Receivable (Net)', tag: 'Gross $38.4M, Allowance $1.2M', value: '$37,200,000' },
          { name: 'Marketable Securities', tag: 'Short-term US Treasuries', value: '$45,000,000' },
        ],
      },
      {
        title: 'NON-CURRENT LIABILITIES',
        count: 2,
        items: [
          { name: 'Senior Convertible Notes', tag: 'Matures October 2029', value: '$60,000,000' },
          { name: 'Operating Lease Obligations', tag: 'Data Center Facilities', value: '$14,500,000' },
        ],
      },
      {
        title: 'EQUITY & RESERVES',
        count: 2,
        items: [
          { name: 'Retained Earnings', tag: 'Accumulated Deficit Recovered', value: '$22,400,000' },
          { name: 'Total Shareholder Equity', tag: 'Clean Unqualified Audit', value: '$91,910,000' },
        ],
      },
    ],
    summary: 'Delivers audited financial balance sheets demonstrating $166M total assets with a 2.4x current ratio, positive free cash flow of $18.2M, and sustained 44% YoY gross margin expansion.',
    previewBg: 'from-slate-900 via-emerald-950 to-slate-900',
    accentColor: '#10B981',
    radar: { density: 96, aiScore: 95, compression: 70, integrity: 100, security: 90 },
  },
  {
    id: 3,
    name: 'Distributed Systems Architecture Spec',
    category: 'Technical',
    type: 'Engineering Blueprint & RFC',
    seed: 'NV-7741-SYS',
    signer: 'David Chen (Principal Architect)',
    date: 'Nov 2026',
    security: 'Internal Engineering Restricted',
    sections: [
      {
        title: 'MICROSERVICES & INGESTION',
        count: 3,
        items: [
          { name: 'Kafka Event Streaming Bus', tag: '3.2M Events/sec Throughput', value: 'Active' },
          { name: 'WASM PDF Parser Pods', tag: 'Rust Core / Zero Copy Buffers', value: '18 Nodes' },
          { name: 'Vector Embedding Pipeline', tag: 'Pinecone / 1536-dim Index', value: '42ms Latency' },
        ],
      },
      {
        title: 'CRYPTO & KMS KEY RING',
        count: 2,
        items: [
          { name: 'Envelope Encryption Engine', tag: 'AWS KMS HSM Root of Trust', value: 'FIPS 140-3' },
          { name: 'Decentralized Audit Anchor', tag: 'Merkle Tree Document Hashes', value: 'Verified' },
        ],
      },
    ],
    summary: 'Specifies the distributed asynchronous document processing pipeline capable of concurrently ingesting 100,000 PDF streams with real-time vectorization and sub-50ms query latency.',
    previewBg: 'from-slate-900 via-violet-950 to-slate-900',
    accentColor: '#8B5CF6',
    radar: { density: 85, aiScore: 98, compression: 88, integrity: 99, security: 94 },
  },
  {
    id: 4,
    name: 'Neural OCR Patent Application',
    category: 'Legal',
    type: 'USPTO Utility Patent Filing',
    seed: 'NV-1092-PAT',
    signer: 'Patent Counsel (Wilson Sonsini)',
    date: 'Nov 2026',
    security: 'Official Patent Pending Record',
    sections: [
      {
        title: 'INDEPENDENT CLAIMS',
        count: 3,
        items: [
          { name: 'Claim 1: Contextual Glyphs', tag: 'Multi-layer Attention Mapping', value: 'Allowed' },
          { name: 'Claim 2: Bounding Box Normalizer', tag: 'Arbitrary Aspect Ratio Invariance', value: 'Pending' },
          { name: 'Claim 3: Tabular Semantic Graph', tag: 'Zero-shot Column Reconstruction', value: 'Allowed' },
        ],
      },
      {
        title: 'PRIOR ART CITATIONS',
        count: 2,
        items: [
          { name: 'US Patent 10,942,109 B2', tag: 'Deep Character Segmentation', value: 'Overcome' },
          { name: 'IEEE Publication v42', tag: 'Document Transformer Networks', value: 'Distinguished' },
        ],
      },
    ],
    summary: 'Discloses patent-pending neural attention networks for zero-shot font disambiguation, tabular line graph inference, and semantic table reconstruction across noisy scanned documents.',
    previewBg: 'from-slate-900 via-amber-950 to-slate-900',
    accentColor: '#F59E0B',
    radar: { density: 89, aiScore: 94, compression: 74, integrity: 98, security: 92 },
  },
  {
    id: 5,
    name: 'Cross-Border Privacy Directive',
    category: 'Compliance',
    type: 'GDPR / CCPA / HIPAA Protocol',
    seed: 'NV-8204-CMP',
    signer: 'Data Protection Officer (Zurich)',
    date: 'Nov 2026',
    security: 'Global Statutory Mandate',
    sections: [
      {
        title: 'DATA RETENTION DIRECTIVES',
        count: 3,
        items: [
          { name: 'Cryptographic Shredding Protocol', tag: 'Zero-Fill Overwrite Standard', value: 'Enforced' },
          { name: 'Subject Access Rights (DSAR)', tag: 'Automated Redaction Engine', value: 'SLA < 24h' },
          { name: 'Cross-Border Data Residency', tag: 'EU-Only Sovereign Enclaves', value: 'Compliant' },
        ],
      },
      {
        title: 'PENALTY MITIGATION CONTROLS',
        count: 2,
        items: [
          { name: 'Article 83 Statutory Audit Log', tag: 'Immutable Append-Only Ledger', value: 'Active' },
          { name: 'PII Sanitization Pass', tag: 'NER-Driven Redaction Pipeline', value: '100% Scrub' },
        ],
      },
    ],
    summary: 'Enforces statutory compliance parameters across 42 legal jurisdictions, mandating hardware-level data sovereignty, automated PII scrubbing, and cryptographically verified deletion logs.',
    previewBg: 'from-slate-900 via-rose-950 to-slate-900',
    accentColor: '#F43F5E',
    radar: { density: 91, aiScore: 96, compression: 80, integrity: 99, security: 99 },
  },
];

export const PDFNovaStudio: React.FC = () => {
  const { showToast, addDocument, addHistoryItem } = useStore();

  const [currentLookIdx, setCurrentLookIdx] = useState(0);
  const currentDoc = STUDIO_DOCS[currentLookIdx];

  // Visual framing: 'full' | 'mid' | 'zoom'
  const [framing, setFraming] = useState<'full' | 'mid' | 'zoom'>('full');

  // Realism / Stream Compression slider (0 to 100, default 80)
  const [realism, setRealism] = useState(80);

  // Active color grade filter
  const [filterIdx, setFilterIdx] = useState(0);

  // Right Panel Tabs: 'intel' | 'radar' | 'dna' | 'tables'
  const [rightTab, setRightTab] = useState<'intel' | 'radar' | 'dna' | 'tables'>('intel');

  // Interactive accordions
  const [openSectionIdx, setOpenSectionIdx] = useState<number | null>(0);

  // Scanline active state
  const [isScanning, setIsScanning] = useState(false);
  const [isWiping, setIsWiping] = useState(false);

  // Active Hotspot tooltip
  const [hoveredHotspot, setHoveredHotspot] = useState<string | null>(null);

  // Parallax offsets
  const [parallax, setParallax] = useState({ bx: 0, by: 0, mx: 0 });

  // History stack for Undo / Redo
  const [historyStack, setHistoryStack] = useState<{ docIdx: number; framing: string; realism: number; filter: number }[]>([
    { docIdx: 0, framing: 'full', realism: 80, filter: 0 },
  ]);
  const [historyPointer, setHistoryPointer] = useState(0);

  // Library / saved drawer
  const [savedDocs, setSavedDocs] = useState<StudioDocArchetype[]>([STUDIO_DOCS[0]]);
  const [isLibraryOpen, setIsLibraryOpen] = useState(false);

  // DNA strand animation frame
  const [dnaTime, setDnaTime] = useState(0);

  // Shuffle text scrambler
  const [displayName, setDisplayName] = useState(currentDoc.name);

  // Document paper theme: 'obsidian' (sleek dark mode) | 'archival' (crisp white paper)
  const [paperTheme, setPaperTheme] = useState<'obsidian' | 'archival'>('obsidian');

  // Interactive Cursor Position Tracking on Document Sheet
  const [docCursor, setDocCursor] = useState<{ x: number; y: number; active: boolean }>({
    x: 240,
    y: 200,
    active: false,
  });

  // Mobile Tab View Switcher: 'stage' | 'inspector' | 'actions' | 'radar'
  const [mobileTab, setMobileTab] = useState<'stage' | 'inspector' | 'actions' | 'radar'>('stage');

  // Active Clause Hover for Glowing Cybernetic HUD Blinking
  const [hoveredClause, setHoveredClause] = useState<'title' | 'summary' | 'table' | 'sign' | null>(null);

  // Filter color maps
  const FILTERS = [
    { name: 'Daylight Clean', filter: 'none', tint: 'transparent' },
    { name: 'Cyberpunk Studio', filter: 'contrast(1.08) saturate(1.15)', tint: 'linear-gradient(180deg, rgba(99,102,241,0.22), rgba(6,182,212,0.12))' },
    { name: 'Monochrome Audit', filter: 'grayscale(1) contrast(1.15) brightness(1.02)', tint: 'transparent' },
    { name: 'Warm Executive', filter: 'contrast(0.96) saturate(1.05) brightness(1.04)', tint: 'linear-gradient(180deg, rgba(251,191,36,0.15), rgba(245,158,11,0.10))' },
    { name: 'Emerald Legal', filter: 'contrast(1.05) saturate(1.1)', tint: 'linear-gradient(180deg, rgba(16,185,129,0.2), rgba(5,150,105,0.12))' },
  ];

  // Mouse parallax listener
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      setParallax({
        bx: -x * 14,
        by: -y * 8,
        mx: x * 6,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // DNA Helix animation loop
  useEffect(() => {
    const interval = setInterval(() => {
      setDnaTime((t) => t + 0.04);
    }, 30);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setDisplayName(currentDoc.name);
  }, [currentLookIdx]);

  // Execute wipe and scanline on document change
  const swapLook = (newIdx: number) => {
    if (newIdx === currentLookIdx) return;
    setIsScanning(true);
    setIsWiping(true);
    setCurrentLookIdx(newIdx);

    const nextSnapshot = {
      docIdx: newIdx,
      framing,
      realism,
      filter: filterIdx,
    };
    const newStack = historyStack.slice(0, historyPointer + 1);
    newStack.push(nextSnapshot);
    setHistoryStack(newStack);
    setHistoryPointer(newStack.length - 1);

    setTimeout(() => {
      setIsScanning(false);
      setIsWiping(false);
    }, 1200);
  };

  const handleUndo = () => {
    if (historyPointer > 0) {
      const prev = historyStack[historyPointer - 1];
      setHistoryPointer(historyPointer - 1);
      setCurrentLookIdx(prev.docIdx);
      setFraming(prev.framing as any);
      setRealism(prev.realism);
      setFilterIdx(prev.filter);
      triggerLaserScan();
      showToast('Undone to previous state', 'info');
    }
  };

  const handleRedo = () => {
    if (historyPointer < historyStack.length - 1) {
      const next = historyStack[historyPointer + 1];
      setHistoryPointer(historyPointer + 1);
      setCurrentLookIdx(next.docIdx);
      setFraming(next.framing as any);
      setRealism(next.realism);
      setFilterIdx(next.filter);
      triggerLaserScan();
      showToast('Redone', 'info');
    }
  };

  const triggerLaserScan = () => {
    setIsScanning(true);
    setTimeout(() => setIsScanning(false), 1200);
  };

  const cycleFraming = () => {
    const next = framing === 'full' ? 'mid' : framing === 'mid' ? 'zoom' : 'full';
    setFraming(next);
    triggerLaserScan();
    showToast(`Framing: ${next.toUpperCase()}`, 'info');
  };

  const handleShuffle = () => {
    const randIdx = (currentLookIdx + 1 + Math.floor(Math.random() * (STUDIO_DOCS.length - 1))) % STUDIO_DOCS.length;
    let frame = 0;
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_#@';
    const original = STUDIO_DOCS[randIdx].name;

    const interval = setInterval(() => {
      frame++;
      const scrambled = original
        .split('')
        .map((c, i) => (i < frame / 2 ? c : chars[Math.floor(Math.random() * chars.length)]))
        .join('');
      setDisplayName(scrambled);

      if (frame >= original.length * 2) {
        clearInterval(interval);
        setDisplayName(original);
        swapLook(randIdx);
      }
    }, 28);
  };

  const handleSaveToLibrary = () => {
    if (!savedDocs.some((d) => d.id === currentDoc.id)) {
      setSavedDocs([...savedDocs, currentDoc]);
    }

    addDocument({
      id: 'doc-studio-' + Date.now(),
      name: `${currentDoc.name}.pdf`,
      size: 2450000,
      type: 'application/pdf',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      status: 'completed',
      category: 'intelligence',
      starred: true,
      pageCount: 16,
    });

    addHistoryItem({
      id: 'hist-' + Date.now(),
      operationName: 'Studio Document Intelligence',
      toolId: 'ai-summarizer',
      originalDocumentName: currentDoc.name,
      originalDocumentSize: 2450000,
      outputDocumentName: `${currentDoc.name}_Verified.pdf`,
      outputDocumentSize: 2380000,
      status: 'completed',
      durationMs: 840,
      timestamp: Date.now(),
    });

    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#6366F1', '#06B6D4', '#ffffff'],
    });

    showToast(`Saved "${currentDoc.name}" to Workspace!`, 'success');
    setIsLibraryOpen(true);
  };

  const getRadarPoints = () => {
    const r = currentDoc.radar;
    const values = [r.density, r.aiScore, r.compression, r.integrity, r.security];
    const center = { x: 125, y: 105 };
    const radius = 68;

    const points = values.map((val, i) => {
      const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
      const normalized = (val / 100) * radius;
      const x = center.x + normalized * Math.cos(angle);
      const y = center.y + normalized * Math.sin(angle);
      return `${x},${y}`;
    });

    return points.join(' ');
  };

  return (
    <div className="relative w-full rounded-3xl bg-[#090D18]/90 border border-white/15 text-white overflow-hidden shadow-2xl backdrop-blur-2xl tech-grid-bg transition-all">
      {/* 1. Ambient Background Layer */}
      <div
        className="absolute inset-0 pointer-events-none transition-transform duration-700 ease-out"
        style={{
          transform: `translate3d(${parallax.bx}px, ${parallax.by}px, 0) scale(1.02)`,
        }}
      >
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-tr from-indigo-600/15 via-cyan-500/10 to-violet-600/15 blur-[100px] rounded-full" />
        <div
          className="absolute inset-0 transition-all duration-700"
          style={{
            background: FILTERS[filterIdx].tint,
            mixBlendMode: 'soft-light',
          }}
        />
      </div>

      {/* 2. Studio Integrated Canvas Header Toolbar */}
      <div className="relative z-20 px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-white/[0.02]">
        {/* Document Archetype Selector Pill */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="font-mono text-cyan-300 font-semibold">{currentDoc.seed}</span>
            <span className="text-white/40">•</span>
            <span className="font-bold text-white truncate max-w-[200px]">{currentDoc.name}</span>
          </div>

          <button
            onClick={handleShuffle}
            className="p-1.5 rounded-xl bg-white/5 hover:bg-white/15 text-white/70 hover:text-white transition transform active:rotate-180"
            title="Shuffle Document Template"
          >
            <Shuffle className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Center Canvas Toolbar Modes */}
        <div className="flex items-center p-1 rounded-full bg-black/40 border border-white/10 text-xs font-semibold">
          {[
            { id: 'intel', label: 'CANVAS VIEW' },
            { id: 'radar', label: '5-AXIS RADAR' },
            { id: 'dna', label: 'INTEGRITY DNA' },
            { id: 'tables', label: 'TABLE SCHEDULE' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setRightTab(tab.id as any);
                triggerLaserScan();
              }}
              className={`px-4 py-1.5 rounded-full transition-all duration-200 ${
                rightTab === tab.id
                  ? 'bg-gradient-to-r from-indigo-500/30 to-cyan-500/30 border border-cyan-400/40 text-cyan-300 font-bold shadow-sm'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Right Action: Save & Bookmark */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsLibraryOpen(!isLibraryOpen)}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-cyan-300 transition relative"
            title="Saved Documents"
          >
            <Bookmark className="w-4 h-4" />
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-indigo-600 text-[9px] font-bold flex items-center justify-center">
              {savedDocs.length}
            </span>
          </button>

          <button
            onClick={handleSaveToLibrary}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-600 hover:to-cyan-600 text-white text-xs font-bold shadow-glow transition transform hover:scale-105"
          >
            <Zap className="w-3.5 h-3.5 text-amber-300" />
            <span>SAVE TO WORKSPACE</span>
          </button>
        </div>
      </div>

      {/* Mobile Tab View Selector (Visible only on screens < 1024px) */}
      <div className="lg:hidden px-4 pt-3 flex items-center justify-around border-b border-white/10 bg-black/40 text-xs font-semibold">
        {[
          { id: 'stage', label: '📄 STAGE' },
          { id: 'inspector', label: '⚡ INSPECTOR' },
          { id: 'actions', label: '🛠️ ACTIONS' },
          { id: 'radar', label: '📊 RADAR' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setMobileTab(tab.id as any);
              if (tab.id === 'radar') setRightTab('radar');
              if (tab.id === 'inspector') setRightTab('intel');
            }}
            className={`py-2 px-3 border-b-2 transition-all ${
              mobileTab === tab.id
                ? 'border-cyan-400 text-cyan-300 font-bold bg-white/5'
                : 'border-transparent text-white/50 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 3. Main Stage 3-Column Grid */}
      <div className="relative z-10 p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* LEFT COLUMN: Metadata & Tool Modes (3 cols) */}
        <div className={`lg:col-span-3 flex-col justify-between space-y-4 ${mobileTab === 'actions' ? 'flex' : 'hidden lg:flex'}`}>
          {/* Document Specification Card */}
          <div className="p-4 rounded-2xl bg-[#0D1528] border border-white/12 space-y-3 shadow-xl">
            <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 block font-bold">
              DOCUMENT PROFILE
            </span>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center py-1 border-b border-white/5">
                <span className="text-slate-400 text-[11px]">Type:</span>
                <span className="font-semibold text-white truncate max-w-[150px]">{currentDoc.type}</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-white/5">
                <span className="text-slate-400 text-[11px]">Signer:</span>
                <span className="font-semibold text-cyan-300 truncate max-w-[150px]">{currentDoc.signer}</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-slate-400 text-[11px]">Security:</span>
                <span className="font-semibold text-emerald-400 text-[11px] truncate max-w-[150px]">
                  {currentDoc.security}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Tool Modes */}
          <div className="p-3 rounded-2xl bg-[#0D1528] border border-white/12 space-y-1.5 flex-1 shadow-xl">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 px-2 py-1 block">
              Processing Actions
            </span>
            {[
              { id: 'summary', name: 'AI Summarizer', icon: Sparkles, active: true },
              { id: 'ocr', name: 'Neural OCR Scanner', icon: Cpu },
              { id: 'table', name: 'Table Parser & XLSX', icon: Table },
              { id: 'sign', name: 'Digital Signature Pad', icon: FileCheck },
              { id: 'redact', name: 'PII Scrub & Redact', icon: Lock },
              { id: 'compare', name: 'Document Compare Diff', icon: Layers },
            ].map((tool) => (
              <button
                key={tool.id}
                onClick={() => {
                  triggerLaserScan();
                  showToast(`Running ${tool.name} on ${currentDoc.name}`, 'info');
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition ${
                  tool.active
                    ? 'bg-gradient-to-r from-indigo-500/25 to-cyan-500/25 border border-cyan-400/40 text-white font-bold'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <tool.icon className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="text-[11px]">{tool.name}</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-white/40" />
              </button>
            ))}
          </div>
        </div>

        {/* CENTER COLUMN: Central Document Reader with Laser Scan & Interactive Cursor HUD (6 cols) */}
        <div className={`lg:col-span-6 flex-col items-center justify-between ${mobileTab === 'stage' ? 'flex' : 'hidden lg:flex'}`}>
          <div
            className="relative w-full max-w-[480px] min-h-[460px] sm:h-[520px] rounded-2xl border border-white/20 bg-[#0A0E1D] p-3 sm:p-4 overflow-hidden shadow-2xl transition-all duration-700 ease-out flex flex-col justify-between"
            style={{
              filter: `${FILTERS[filterIdx].filter} saturate(${realism / 80})`,
              transform: `translate3d(${parallax.mx}px, 0, 0) ${
                framing === 'mid'
                  ? 'translateY(80px) scale(1.25)'
                  : framing === 'zoom'
                  ? 'translateY(160px) scale(1.65)'
                  : 'scale(1)'
              }`,
            }}
          >
            {/* Laser Scanline Beam */}
            {isScanning && <div className="scan-line scan-line-active" />}

            {/* Document Sheet with Cursor Movement Tracker */}
            <div
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setDocCursor({
                  x: e.clientX - rect.left,
                  y: e.clientY - rect.top,
                  active: true,
                });
              }}
              onMouseLeave={() => {
                setDocCursor((prev) => ({ ...prev, active: false }));
                setHoveredClause(null);
              }}
              className={`w-full h-full rounded-xl p-4 sm:p-5 flex flex-col justify-between shadow-2xl relative border transition-colors duration-300 cursor-crosshair overflow-hidden ${
                paperTheme === 'obsidian'
                  ? 'bg-[#0E152A] text-slate-100 border-white/15'
                  : 'bg-[#F8FAFC] text-slate-900 border-slate-300 shadow-md'
              } ${isWiping ? 'wipe-active' : ''}`}
            >
              {/* Dynamic Cursor Spotlight & Precision Holographic Reticle */}
              {docCursor.active && (
                <>
                  {/* Radial Spotlight Beam illuminating area under cursor */}
                  <div
                    className="absolute pointer-events-none z-10 transition-opacity duration-100"
                    style={{
                      left: docCursor.x - 100,
                      top: docCursor.y - 100,
                      width: 200,
                      height: 200,
                      background:
                        paperTheme === 'obsidian'
                          ? 'radial-gradient(circle, rgba(56, 189, 248, 0.35) 0%, rgba(99, 102, 241, 0.18) 45%, transparent 70%)'
                          : 'radial-gradient(circle, rgba(99, 102, 241, 0.25) 0%, rgba(6, 182, 212, 0.15) 45%, transparent 70%)',
                      borderRadius: '50%',
                    }}
                  />

                  {/* Precision Holographic Target Reticle */}
                  <div
                    className="absolute pointer-events-none z-30 flex flex-col items-center"
                    style={{
                      left: docCursor.x - 16,
                      top: docCursor.y - 16,
                    }}
                  >
                    <div className="w-8 h-8 rounded-full border border-cyan-400 flex items-center justify-center hud-blink shadow-[0_0_15px_rgba(56,189,248,0.8)]">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_#22d3ee]" />
                      <div className="absolute w-12 h-px bg-cyan-400/70" />
                      <div className="absolute h-12 w-px bg-cyan-400/70" />
                    </div>

                    {/* Live Telemetry Tag */}
                    <div className="mt-1 px-2.5 py-0.5 rounded-full bg-black/95 border border-cyan-400 text-[9px] font-mono text-cyan-300 whitespace-nowrap shadow-2xl flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                      <span>SCAN {docCursor.x.toFixed(0)}:{docCursor.y.toFixed(0)} • ACTIVE</span>
                    </div>
                  </div>
                </>
              )}

              {/* Document Header with Hotspot 1 & Paper Mode Switcher */}
              <div className="relative z-20">
                <div
                  onMouseEnter={() => setHoveredClause('title')}
                  onMouseLeave={() => setHoveredClause(null)}
                  className={`flex items-start justify-between border-b pb-3 mb-3 border-current/10 p-2 rounded-xl transition-all duration-300 ${
                    hoveredClause === 'title'
                      ? 'border-cyan-400 shadow-[0_0_20px_rgba(56,189,248,0.6)] bg-cyan-500/15 hud-blink'
                      : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono tracking-widest uppercase text-cyan-400 font-bold block">
                        {currentDoc.seed} • PRIVILEGED
                      </span>
                      {/* Paper Theme Toggle */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setPaperTheme(paperTheme === 'obsidian' ? 'archival' : 'obsidian');
                        }}
                        className={`text-[9px] font-semibold px-2 py-0.5 rounded-full border transition ${
                          paperTheme === 'obsidian'
                            ? 'bg-white/10 text-cyan-300 border-white/20'
                            : 'bg-slate-200 text-slate-800 border-slate-300'
                        }`}
                      >
                        {paperTheme === 'obsidian' ? 'Dark Obsidian' : 'Archival Paper'}
                      </button>
                    </div>

                    <h2 className="text-sm font-extrabold tracking-tight mt-1">
                      {displayName}
                    </h2>
                    <span className="text-[10px] opacity-70 block mt-0.5">
                      {currentDoc.type} • {currentDoc.date}
                    </span>

                    {hoveredClause === 'title' && (
                      <div className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-400 text-[8px] font-mono animate-in fade-in">
                        <Sparkles className="w-2.5 h-2.5 text-cyan-400" />
                        <span>OCR ACCURACY: 99.8% • TITLE MATCH</span>
                      </div>
                    )}
                  </div>

                  {/* Hotspot 1: Cryptographic Hash */}
                  <div
                    className="relative cursor-pointer flex-shrink-0"
                    onMouseEnter={() => setHoveredHotspot('meta')}
                    onMouseLeave={() => setHoveredHotspot(null)}
                  >
                    <div className="w-6 h-6 rounded-full bg-cyan-500/20 border border-cyan-400 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-cyan-400" />
                      <div className="absolute inset-0 rounded-full border border-cyan-400 hotspot-ping" />
                    </div>

                    {hoveredHotspot === 'meta' && (
                      <div className="absolute right-8 top-0 w-48 p-2.5 rounded-xl bg-slate-900/95 text-[10px] text-white border border-white/20 backdrop-blur-md shadow-2xl z-50 animate-in fade-in">
                        <strong>Cryptographic Root:</strong>
                        <p className="font-mono text-cyan-300 mt-0.5">SHA-256: 8f92a1...bc90</p>
                        <span className="text-emerald-400 block mt-1">✓ FIPS 140-3 Validated</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Simulated Content Clauses & Interactive Table */}
                <div className="space-y-3 text-xs leading-relaxed opacity-95">
                  <div
                    onMouseEnter={() => setHoveredClause('summary')}
                    onMouseLeave={() => setHoveredClause(null)}
                    className={`p-2 rounded-xl border transition-all duration-300 ${
                      hoveredClause === 'summary'
                        ? 'border-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.6)] bg-indigo-500/15 hud-blink'
                        : 'border-transparent'
                    }`}
                  >
                    <p className="text-[11px] leading-relaxed line-clamp-3">
                      {currentDoc.summary}
                    </p>
                    {hoveredClause === 'summary' && (
                      <div className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-400 text-[8px] font-mono animate-in fade-in">
                        <Zap className="w-2.5 h-2.5 text-indigo-400" />
                        <span>ZERO-RETENTION CLAUSE ENFORCED</span>
                      </div>
                    )}
                  </div>

                  {/* Interactive Table Preview with Reactive Blink on hover */}
                  <div
                    onMouseEnter={() => setHoveredClause('table')}
                    onMouseLeave={() => setHoveredClause(null)}
                    className={`p-3 rounded-xl border cursor-pointer group transition-all duration-300 ${
                      hoveredClause === 'table'
                        ? 'border-cyan-400 shadow-[0_0_25px_rgba(6,182,212,0.8)] bg-cyan-950/40 hud-blink'
                        : paperTheme === 'obsidian'
                        ? 'bg-black/30 border-white/10 hover:border-cyan-400/60 hover:shadow-glow'
                        : 'bg-white border-slate-200 hover:border-indigo-500/50 hover:shadow-md'
                    }`}
                    onClick={() => {
                      setRightTab('tables');
                      showToast('Expanded Tabular Schedule', 'info');
                    }}
                  >
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-[10px] font-mono uppercase font-bold text-cyan-400 flex items-center gap-1.5">
                        <Table className="w-3 h-3 text-cyan-400" />
                        <span>SCHEDULE A: FINANCIAL DATA</span>
                      </span>
                      {hoveredClause === 'table' ? (
                        <span className="text-[8px] font-mono text-cyan-300 bg-cyan-900/80 px-2 py-0.5 rounded-full border border-cyan-400">
                          3 ROWS EXTRACTED
                        </span>
                      ) : (
                        <Table className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:text-cyan-400 transition" />
                      )}
                    </div>
                    <div className="space-y-1 text-[10px] font-mono">
                      {currentDoc.sections[0]?.items.slice(0, 2).map((it, idx) => (
                        <div key={idx} className="flex justify-between">
                          <span className="opacity-70">{it.name}:</span>
                          <span className="font-semibold text-cyan-300">{it.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Footer with Digital Signature & Hotspot 3 */}
              <div className="pt-3 border-t border-current/10 flex items-center justify-between text-xs relative z-20">
                <div>
                  <span className="text-[9px] opacity-60 uppercase tracking-wider block">
                    Digitally Sealed & Authorized
                  </span>
                  <span className="font-semibold text-[11px] truncate max-w-[180px] block">
                    {currentDoc.signer}
                  </span>
                </div>

                {/* Hotspot 3: Verified Digital Signature */}
                <div
                  className="relative cursor-pointer"
                  onMouseEnter={() => {
                    setHoveredHotspot('sign');
                    setHoveredClause('sign');
                  }}
                  onMouseLeave={() => {
                    setHoveredHotspot(null);
                    setHoveredClause(null);
                  }}
                >
                  <div
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-bold transition-all duration-300 ${
                      hoveredClause === 'sign'
                        ? 'border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.8)] bg-emerald-950/60 text-emerald-300 hud-blink'
                        : 'bg-emerald-500/20 border-emerald-400/40 text-emerald-400'
                    }`}
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>256-Bit Signed</span>
                  </div>

                  {hoveredHotspot === 'sign' && (
                    <div className="absolute right-0 bottom-8 w-52 p-2.5 rounded-xl bg-slate-900/95 text-[10px] text-white border border-white/20 backdrop-blur-md shadow-2xl z-50 animate-in fade-in">
                      <strong>Audit Trail Verified:</strong>
                      <p className="text-emerald-400 mt-0.5">Timestamp: {new Date().toISOString()}</p>
                      <p className="text-white/60">Certificate: RSA-4096 Key Pair</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Floating Control Bar */}
          <div className="mt-3 flex items-center gap-3 p-1.5 rounded-full bg-black/50 border border-white/20 backdrop-blur-md shadow-xl">
            <button
              onClick={handleUndo}
              disabled={historyPointer <= 0}
              className="p-1.5 rounded-full hover:bg-white/10 disabled:opacity-30 transition"
              title="Undo (Ctrl+Z)"
            >
              <Undo2 className="w-3.5 h-3.5 text-white" />
            </button>
            <button
              onClick={handleRedo}
              disabled={historyPointer >= historyStack.length - 1}
              className="p-1.5 rounded-full hover:bg-white/10 disabled:opacity-30 transition"
              title="Redo (Ctrl+Y)"
            >
              <Redo2 className="w-3.5 h-3.5 text-white" />
            </button>

            <div className="w-px h-3.5 bg-white/20" />

            <button
              onClick={cycleFraming}
              className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-bold text-white flex items-center gap-1.5 border border-white/20"
            >
              <ZoomIn className="w-3 h-3 text-cyan-400" />
              <span>Pose: {framing.toUpperCase()}</span>
            </button>

            <button
              onClick={() => {
                setFraming('full');
                setRealism(80);
                setFilterIdx(0);
                triggerLaserScan();
                showToast('Reset to defaults', 'info');
              }}
              className="p-1.5 rounded-full hover:bg-white/10 text-white/70 hover:text-white transition"
              title="Reset View"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Inspector & Template Cards (3 cols) */}
        <div className={`lg:col-span-3 flex-col justify-between space-y-4 ${mobileTab === 'inspector' || mobileTab === 'radar' ? 'flex' : 'hidden lg:flex'}`}>
          <div className="p-4 rounded-2xl bg-[#0D1528] border border-white/12 space-y-3 flex-1 shadow-xl">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                Live Inspector
              </span>
              <span className="text-[10px] text-white/40">{rightTab.toUpperCase()}</span>
            </div>

            {/* TAB 1: BRIEF */}
            {rightTab === 'intel' && (
              <div className="space-y-3 animate-in fade-in duration-200">
                <div className="p-2.5 rounded-xl bg-black/30 border border-white/10 text-xs text-white/80 leading-relaxed">
                  <div className="flex items-center gap-1.5 text-cyan-300 font-bold mb-1 text-[11px]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Gemini 1.5 Synthesis</span>
                  </div>
                  <p className="text-[10px] leading-relaxed">{currentDoc.summary}</p>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-white/40 block">
                    Sections ({currentDoc.sections.length})
                  </span>
                  {currentDoc.sections.map((sec, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-white/10 bg-white/[0.03] overflow-hidden text-xs"
                    >
                      <button
                        onClick={() => setOpenSectionIdx(openSectionIdx === idx ? null : idx)}
                        className="w-full flex items-center justify-between p-2 font-bold text-white/90 hover:bg-white/10 transition text-[11px]"
                      >
                        <span>{sec.title}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 text-white/50 transition-transform ${
                            openSectionIdx === idx ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {openSectionIdx === idx && (
                        <div className="p-2 pt-0 space-y-1 border-t border-white/5 text-[10px]">
                          {sec.items.map((item, itemIdx) => (
                            <div
                              key={itemIdx}
                              className="flex items-center justify-between p-1 rounded bg-black/30 font-mono"
                            >
                              <span className="text-white/80 truncate max-w-[120px]">{item.name}</span>
                              <span className="text-cyan-300 font-bold">{item.value}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 2: 5-AXIS RADAR */}
            {rightTab === 'radar' && (
              <div className="space-y-2 text-center animate-in fade-in duration-200">
                <span className="text-[10px] font-mono uppercase text-white/50 block">
                  Document Metrics Radar
                </span>
                <svg className="w-full h-36 mx-auto" viewBox="0 0 250 210">
                  {[0.3, 0.6, 1.0].map((scale, sIdx) => {
                    const c = { x: 125, y: 105 };
                    const r = 68 * scale;
                    const pts = [0, 1, 2, 3, 4]
                      .map((i) => {
                        const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
                        return `${c.x + r * Math.cos(a)},${c.y + r * Math.sin(a)}`;
                      })
                      .join(' ');
                    return (
                      <polygon
                        key={sIdx}
                        points={pts}
                        fill="none"
                        stroke="rgba(255,255,255,0.12)"
                        strokeWidth="1"
                      />
                    );
                  })}
                  <polygon
                    points={getRadarPoints()}
                    fill="rgba(99, 102, 241, 0.4)"
                    stroke="#38BDF8"
                    strokeWidth="2"
                  />
                  <text x="125" y="22" fill="#94A3B8" fontSize="10" textAnchor="middle">Density</text>
                  <text x="210" y="85" fill="#94A3B8" fontSize="10" textAnchor="middle">AI Score</text>
                  <text x="180" y="195" fill="#94A3B8" fontSize="10" textAnchor="middle">Compress</text>
                  <text x="70" y="195" fill="#94A3B8" fontSize="10" textAnchor="middle">Integrity</text>
                  <text x="40" y="85" fill="#94A3B8" fontSize="10" textAnchor="middle">Security</text>
                </svg>
                <div className="grid grid-cols-2 gap-1.5 text-[9px] text-left">
                  <div className="p-1.5 rounded-lg bg-black/30 border border-white/10">
                    <span className="text-white/40 block">AI Confidence:</span>
                    <span className="font-bold text-cyan-300">{currentDoc.radar.aiScore}%</span>
                  </div>
                  <div className="p-1.5 rounded-lg bg-black/30 border border-white/10">
                    <span className="text-white/40 block">Integrity Score:</span>
                    <span className="font-bold text-emerald-400">{currentDoc.radar.integrity}%</span>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: DNA HELIX */}
            {rightTab === 'dna' && (
              <div className="space-y-2 text-center animate-in fade-in duration-200">
                <span className="text-[10px] font-mono uppercase text-white/50 block">
                  Merkle Tree DNA Stream
                </span>
                <svg className="w-full h-28 mx-auto" viewBox="0 0 240 100">
                  {Array.from({ length: 20 }).map((_, i) => {
                    const x = 12 + i * 11;
                    const sinVal = Math.sin(i * 0.45 + dnaTime);
                    const y1 = 50 + sinVal * 28;
                    const y2 = 50 - sinVal * 28;
                    const depth = (sinVal + 1) / 2;
                    return (
                      <g key={i}>
                        <line
                          x1={x}
                          y1={y1}
                          x2={x}
                          y2={y2}
                          stroke={`rgba(99, 102, 241, ${0.15 + depth * 0.4})`}
                          strokeWidth="1.5"
                        />
                        <circle cx={x} cy={y1} r={2 + depth * 2} fill="#38BDF8" opacity={0.4 + depth * 0.6} />
                        <circle cx={x} cy={y2} r={2 + (1 - depth) * 2} fill="#818CF8" opacity={0.4 + (1 - depth) * 0.6} />
                      </g>
                    );
                  })}
                </svg>
                <div className="p-2 rounded-xl bg-black/30 border border-white/10 text-left font-mono text-[9px]">
                  <span className="text-white/40 block">BLOCK SEED:</span>
                  <span className="text-cyan-300 break-all">{currentDoc.seed}-7FA1-90B2</span>
                </div>
              </div>
            )}

            {/* TAB 4: TABLES */}
            {rightTab === 'tables' && (
              <div className="space-y-2 animate-in fade-in duration-200">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="font-mono uppercase text-white/50">Tabular Schedules</span>
                  <button
                    onClick={() => showToast('Exporting table to .XLSX', 'success')}
                    className="text-cyan-300 font-bold hover:underline"
                  >
                    Export .XLSX
                  </button>
                </div>
                <div className="space-y-1 max-h-40 overflow-y-auto pr-1">
                  {currentDoc.sections.flatMap((s) => s.items).map((it, i) => (
                    <div
                      key={i}
                      className="p-1.5 rounded-lg bg-black/30 border border-white/10 flex justify-between text-[10px] font-mono"
                    >
                      <span className="text-white/80 truncate max-w-[130px]">{it.name}</span>
                      <span className="text-cyan-300 font-bold">{it.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Quick Select Grid for 6 Archetypes */}
          <div className="p-3 rounded-2xl bg-[#0D1528] border border-white/12 space-y-2 shadow-xl">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block px-1">
              Select Template ({STUDIO_DOCS.length})
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {STUDIO_DOCS.map((doc, i) => (
                <button
                  key={doc.id}
                  onClick={() => swapLook(i)}
                  className={`p-1.5 rounded-xl text-left border transition text-[10px] truncate ${
                    i === currentLookIdx
                      ? 'bg-cyan-500/25 border-cyan-400 font-bold text-white shadow-glow'
                      : 'border-white/10 bg-black/40 hover:bg-white/10 text-slate-300'
                  }`}
                >
                  <span className="block truncate font-semibold">{doc.name.split(' ')[0]}</span>
                  <span className="text-[8px] text-slate-400 block">{doc.category}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4. Bottom Controls Floating Bar */}
      <div className="relative z-20 px-6 py-3.5 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-white/[0.02]">
        {/* Realism / Optimization Slider */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <span className="text-xs font-bold text-white/70 whitespace-nowrap">
            Fidelity & Optimization:
          </span>
          <input
            type="range"
            min={20}
            max={100}
            value={realism}
            onChange={(e) => setRealism(parseInt(e.target.value, 10))}
            className="w-32"
          />
          <span className="font-mono text-xs text-cyan-400 font-bold">{realism}%</span>
        </div>

        {/* Color Grade Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto text-xs">
          <span className="text-white/40 text-[10px] font-semibold whitespace-nowrap mr-1">
            Display Grade:
          </span>
          {FILTERS.map((f, i) => (
            <button
              key={f.name}
              onClick={() => {
                setFilterIdx(i);
                triggerLaserScan();
              }}
              className={`px-2.5 py-1 rounded-full whitespace-nowrap transition text-[11px] ${
                filterIdx === i
                  ? 'bg-white/20 border border-white/30 text-white font-bold'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              {f.name}
            </button>
          ))}
        </div>

        {/* Action Button */}
        <button
          onClick={handleSaveToLibrary}
          className="px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-600 hover:to-cyan-600 text-white font-bold text-xs shadow-glow transition transform hover:scale-105"
        >
          EXPORT & DOWNLOAD
        </button>
      </div>

      {/* 5. Library Drawer Modal */}
      {isLibraryOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-4 animate-in fade-in">
          <div className="w-full max-w-2xl bg-[#090D18] border border-white/20 rounded-3xl p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Bookmark className="w-5 h-5 text-cyan-400" />
                <h3 className="text-sm font-bold text-white">Studio Document Library ({savedDocs.length})</h3>
              </div>
              <button
                onClick={() => setIsLibraryOpen(false)}
                className="text-xs text-white/50 hover:text-white"
              >
                Close
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-72 overflow-y-auto pr-1">
              {savedDocs.map((doc) => (
                <div
                  key={doc.id}
                  className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs"
                >
                  <div>
                    <h4 className="font-bold text-white line-clamp-1">{doc.name}</h4>
                    <span className="text-[10px] text-cyan-300 font-mono">{doc.seed}</span>
                  </div>
                  <button
                    onClick={() => {
                      swapLook(doc.id);
                      setIsLibraryOpen(false);
                      showToast(`Loaded "${doc.name}" into Studio`, 'success');
                    }}
                    className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-semibold"
                  >
                    Open
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
