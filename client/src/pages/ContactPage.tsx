import React, { useState } from 'react';
import { Mail, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { useStore } from '../store/useStore';

export const ContactPage: React.FC = () => {
  const { showToast } = useStore();
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('Inquiry submitted to PDFNova Support team', 'success');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="text-center max-w-xl mx-auto">
        <h1 className="text-3xl font-extrabold text-white">Contact & Support</h1>
        <p className="text-xs text-slate-500 mt-1">Our engineering team is available 24/7 for technical support and inquiries.</p>
      </div>

      <div className="max-w-md mx-auto p-8 rounded-3xl bg-[#0D1528] border border-white/12 shadow-xl">
        {submitted ? (
          <div className="text-center space-y-3 py-6">
            <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
            <h3 className="text-base font-bold text-white">Message Dispatched</h3>
            <p className="text-xs text-slate-500">We will respond to {email} within 2 business hours.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Name:</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Morgan"
                className="w-full p-2.5 rounded-xl border border-white/15 bg-[#131E38]"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Email:</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@company.com"
                className="w-full p-2.5 rounded-xl border border-white/15 bg-[#131E38]"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Message:</label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can we assist you with PDFNova AI?"
                className="w-full p-2.5 rounded-xl border border-white/15 bg-[#131E38]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition"
            >
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
