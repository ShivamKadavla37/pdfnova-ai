import React, { useState } from 'react';
import {
  Sparkles,
  Send,
  UploadCloud,
  FileText,
  HelpCircle,
  ListOrdered,
  Table,
  CheckCircle2,
  Bookmark,
  Bot,
  User as UserIcon,
  Loader2
} from 'lucide-react';
import { useStore } from '../store/useStore';
import * as AIService from '../services/aiService';
import * as PDFEngine from '../services/pdfEngine';
import { ChatMessage } from '../types';

export const AIAssistantPage: React.FC = () => {
  const { showToast } = useStore();
  const [file, setFile] = useState<File | null>(null);
  const [extractedText, setExtractedText] = useState<string>('');
  const [isExtracting, setIsExtracting] = useState(false);
  const [inputQuestion, setInputQuestion] = useState('');
  const [isSending, setIsSending] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-welcome',
      sender: 'assistant',
      text: 'Hello! I am your PDFNova AI Document Assistant. Upload any PDF, contract, research paper, or manual, and ask me anything. I answer with verified page citations and strict document grounding.',
      timestamp: Date.now(),
    },
  ]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const selected = files[0];
    setFile(selected);
    setIsExtracting(true);

    try {
      const text = await PDFEngine.extractPDFText(selected);
      setExtractedText(text);
      showToast(`Indexed ${selected.name} for AI conversation`, 'success');
      setMessages((prev) => [
        ...prev,
        {
          id: 'msg-' + Date.now(),
          sender: 'system',
          text: `Document "${selected.name}" successfully indexed (${(selected.size / 1024).toFixed(1)} KB). You can now ask questions, generate summaries, or extract tables.`,
          timestamp: Date.now(),
        },
      ]);
    } catch (err) {
      showToast('Failed to extract text from document', 'error');
    } finally {
      setIsExtracting(false);
    }
  };

  const handleSendMessage = async (textOverride?: string) => {
    const query = textOverride || inputQuestion;
    if (!query.trim()) return;

    if (!file || !extractedText) {
      showToast('Please upload a PDF document first!', 'warning');
      return;
    }

    const userMsg: ChatMessage = {
      id: 'msg-user-' + Date.now(),
      sender: 'user',
      text: query,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuestion('');
    setIsSending(true);

    try {
      const result = await AIService.chatWithDocument(file.name, extractedText, query);

      const aiMsg: ChatMessage = {
        id: 'msg-ai-' + Date.now(),
        sender: 'assistant',
        text: result.answer,
        timestamp: Date.now(),
        citations: result.citations,
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      showToast('Failed to generate AI response', 'error');
    } finally {
      setIsSending(false);
    }
  };

  // Quick Action Prompts
  const runQuickAction = (action: 'summary' | 'faqs' | 'quiz' | 'tables') => {
    if (!file) {
      showToast('Upload a PDF first to use quick intelligence prompts!', 'warning');
      return;
    }
    const prompts = {
      summary: 'Provide a comprehensive 3-paragraph executive summary highlighting all key findings and decisions.',
      faqs: 'Generate a list of the 5 most important Frequently Asked Questions (FAQs) answered in this document.',
      quiz: 'Create a 3-question multiple-choice comprehension quiz testing the key facts presented in this document.',
      tables: 'Extract and format all financial figures, metrics, and tabular data into clean Markdown tables.',
    };
    handleSendMessage(prompts[action]);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 h-[calc(100vh-5rem)] flex flex-col">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-cyan-950/60 text-indigo-600 text-cyan-400 flex items-center justify-center shadow-soft">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">
              AI PDF Assistant
            </h1>
            <p className="text-xs text-slate-500">
              Grounded conversational intelligence powered by Google Gemini
            </p>
          </div>
        </div>

        {/* Upload active doc */}
        <div>
          <label className="cursor-pointer inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-indigo-200 dark:border-cyan-800 bg-indigo-50/50 dark:bg-cyan-950/30 text-indigo-700 text-cyan-300 text-xs font-semibold hover:bg-indigo-100 dark:hover:bg-cyan-900/40 transition">
            <UploadCloud className="w-4 h-4 text-indigo-500 text-cyan-400" />
            <span>{file ? file.name : 'Upload Document to Chat'}</span>
            <input type="file" accept=".pdf" className="hidden" onChange={handleFileUpload} />
          </label>
        </div>
      </div>

      {/* Quick Action Suggestion Pills */}
      <div className="flex items-center gap-2 py-3 overflow-x-auto text-xs scrollbar-none">
        <span className="text-slate-400 text-[11px] font-semibold whitespace-nowrap">Instant Actions:</span>
        <button
          onClick={() => runQuickAction('summary')}
          className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800/80 hover:bg-indigo-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 whitespace-nowrap transition flex items-center gap-1.5"
        >
          <FileText className="w-3.5 h-3.5 text-indigo-500" />
          <span>Executive Summary</span>
        </button>
        <button
          onClick={() => runQuickAction('faqs')}
          className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800/80 hover:bg-indigo-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 whitespace-nowrap transition flex items-center gap-1.5"
        >
          <HelpCircle className="w-3.5 h-3.5 text-cyan-500" />
          <span>Generate FAQs</span>
        </button>
        <button
          onClick={() => runQuickAction('quiz')}
          className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800/80 hover:bg-indigo-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 whitespace-nowrap transition flex items-center gap-1.5"
        >
          <ListOrdered className="w-3.5 h-3.5 text-amber-500" />
          <span>Create Quiz</span>
        </button>
        <button
          onClick={() => runQuickAction('tables')}
          className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800/80 hover:bg-indigo-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 whitespace-nowrap transition flex items-center gap-1.5"
        >
          <Table className="w-3.5 h-3.5 text-emerald-500" />
          <span>Extract Tables</span>
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1 py-2">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${
              msg.sender === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {msg.sender === 'assistant' && (
              <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                <Bot className="w-4 h-4" />
              </div>
            )}

            {msg.sender === 'system' && (
              <div className="w-full text-center py-2">
                <span className="text-[11px] text-indigo-600 text-cyan-400 font-medium bg-indigo-50 dark:bg-indigo-950/60 px-3 py-1 rounded-full border border-indigo-200/50 dark:border-indigo-800/50">
                  {msg.text}
                </span>
              </div>
            )}

            {msg.sender !== 'system' && (
              <div
                className={`max-w-2xl rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-indigo-600 text-white rounded-tr-none'
                    : 'bg-[#0D1528] border border-white/12 text-slate-800 dark:text-slate-200 rounded-tl-none shadow-soft'
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.text}</div>

                {/* Citations list if present */}
                {msg.citations && msg.citations.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-500 text-cyan-400 flex items-center gap-1">
                      <Bookmark className="w-3 h-3" /> Grounded Source Citations
                    </span>
                    {msg.citations.map((c, i) => (
                      <div
                        key={i}
                        className="text-[11px] p-2 rounded-lg bg-[#131E38]/60 border border-slate-200/60 dark:border-slate-700/60 text-slate-300"
                      >
                        <span className="font-semibold text-indigo-600 text-cyan-400">Page {c.page}: </span>
                        <span>"{c.textSnippet}"</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {msg.sender === 'user' && (
              <div className="w-8 h-8 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center flex-shrink-0">
                <UserIcon className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}

        {isSending && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center flex-shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div className="p-3.5 rounded-2xl bg-[#0D1528] border border-white/12 text-xs text-slate-500 flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-indigo-600 text-cyan-400" />
              <span>Analyzing document context and retrieving citations...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input Box Footer */}
      <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="relative flex items-center"
        >
          <input
            type="text"
            placeholder={
              file
                ? `Ask anything about ${file.name}...`
                : 'Upload a PDF document above to start asking questions...'
            }
            value={inputQuestion}
            onChange={(e) => setInputQuestion(e.target.value)}
            disabled={!file || isSending}
            className="w-full pl-4 pr-12 py-3 rounded-2xl bg-[#0D1528] border border-white/12 text-xs sm:text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 shadow-soft"
          />
          <button
            type="submit"
            disabled={!file || isSending || !inputQuestion.trim()}
            className="absolute right-2 p-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white shadow-sm transition"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
