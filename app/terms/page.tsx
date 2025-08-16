import * as React from 'react';
import PageWrapper from '@/components/layout/PageWrapper';

export default function TermsPage() {
  return (
    <PageWrapper showBackButton={true}>
      <article className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-slate-100">Terms of Service</h1>
          <p className="text-lg text-slate-400">Last Updated: August 12, 2025</p>
        </div>
        <div className="p-8 rounded-2xl bg-slate-900/40 border border-slate-700/50 backdrop-blur-xl shadow-lg prose prose-invert prose-lg max-w-none font-serif">
          <p>Welcome to HapEnews. By using our website, you agree to comply with these terms and conditions.</p>
          <h2>Use of the Site</h2>
          <p>You agree to use the Site only for lawful purposes and in a manner that does not infringe the rights of others.</p>
          <h2>Content</h2>
          <p>All content provided is for informational purposes. We do not guarantee accuracy or completeness.</p>
          <h2>Limitation of Liability</h2>
          <p>HapEnews and its affiliates are not liable for any damages resulting from the use of this site.</p>
          <h2>Changes to Terms</h2>
          <p>We reserve the right to update these Terms of Service at any time without prior notice. Changes will be posted here.</p>
          <h2>Contact</h2>
          <p>If you have questions about these terms, please contact us at <a href="mailto:rossnesbitt@gmail.com" className="text-amber-300 underline">rossnesbitt@gmail.com</a>.</p>
        </div>
      </article>
    </PageWrapper>
  );
}

