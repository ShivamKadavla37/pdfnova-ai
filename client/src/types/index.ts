export type ToolCategory =
  | 'organize'
  | 'optimize'
  | 'convert-to-pdf'
  | 'convert-from-pdf'
  | 'edit'
  | 'security'
  | 'intelligence';

export interface PDFTool {
  id: string;
  name: string;
  category: ToolCategory;
  categoryLabel: string;
  description: string;
  longDescription: string;
  icon: string;
  badge?: string;
  isAI?: boolean;
  acceptedFileTypes: string[];
  maxFiles: number;
}

export interface DocumentItem {
  id: string;
  name: string;
  size: number;
  type: string;
  url?: string;
  createdAt: number;
  updatedAt: number;
  category?: ToolCategory;
  starred?: boolean;
  status: 'ready' | 'processing' | 'completed' | 'error';
  pageCount?: number;
  thumbnailUrl?: string;
  blob?: Blob;
}

export interface ProcessingHistoryItem {
  id: string;
  operationName: string;
  toolId: string;
  originalDocumentName: string;
  originalDocumentSize: number;
  outputDocumentName?: string;
  outputDocumentSize?: number;
  status: 'completed' | 'failed' | 'processing';
  durationMs: number;
  timestamp: number;
  errorMessage?: string;
  downloadUrl?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: number;
  citations?: { page: number; textSnippet: string }[];
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  plan: 'free' | 'pro' | 'enterprise';
  createdAt: number;
}
