import React from 'react';

export const TermsPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-white">Terms and Conditions</h1>
        <p className="text-xs text-slate-500 mt-1">Effective Date: November 2026</p>
      </div>

      <div className="prose dark:prose-invert text-xs sm:text-sm text-slate-300 space-y-6 leading-relaxed">
        <section>
          <h2 className="text-base font-bold text-white">1. Acceptance of Terms</h2>
          <p>
            By accessing or using PDFNova AI, you agree to comply with and be bound by these Terms and Conditions and our Privacy Policy.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-white">2. Permitted Use</h2>
          <p>
            You agree not to upload malicious payloads, circumvent cryptographic password restrictions without authorization, or perform unauthorized denial-of-service operations.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-white">3. Intellectual Property</h2>
          <p>
            All copyrights and rights to uploaded documents remain the exclusive property of the user. PDFNova AI claims no ownership over user files.
          </p>
        </section>
      </div>
    </div>
  );
};
