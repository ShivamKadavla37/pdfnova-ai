import React from 'react';

export const PrivacyPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-white">Privacy Policy</h1>
        <p className="text-xs text-slate-500 mt-1">Effective Date: November 2026</p>
      </div>

      <div className="prose dark:prose-invert text-xs sm:text-sm text-slate-300 space-y-6 leading-relaxed">
        <section>
          <h2 className="text-base font-bold text-white">1. Core Privacy Commitments</h2>
          <p>
            PDFNova AI ("we", "our") is architected with a strict zero-trust principle. We do not inspect, sell, or monetize user documents. Documents uploaded for conversion or manipulation are processed strictly to fulfill the requested user operation.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-white">2. Automatic Deletion of Temporary Files</h2>
          <p>
            Temporary processing artifacts generated during conversion or image synthesis are purged automatically upon completion or within 1 hour of generation.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-white">3. Artificial Intelligence Grounding</h2>
          <p>
            Document intelligence features powered by Google Gemini adhere strictly to user-controlled contexts. Your private contracts and reports are never used to train public models.
          </p>
        </section>
      </div>
    </div>
  );
};
