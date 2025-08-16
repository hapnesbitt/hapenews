// frontend/app/privacy/page.tsx
'use client';

import * as React from 'react';
import Link from 'next/link';
import { Lock } from 'lucide-react';
import PageWrapper from '@/components/layout/PageWrapper';

export default function PrivacyPage() {
  return (
    <PageWrapper showBackButton={true}>
      <article className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700">
            <Lock className="h-8 w-8 text-slate-400" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-100">
            Privacy Policy
          </h1>
          <p className="text-lg text-slate-500">Last Updated: August 3, 2025</p>
        </div>

        {/* Content */}
        <section className="p-8 rounded-2xl bg-slate-900/40 border border-slate-700/50 backdrop-blur-xl shadow-lg prose prose-invert prose-lg max-w-none text-slate-300/90 font-serif space-y-6">
          <p>
            This website, <strong>HapEnews</strong> (the “Site”), is committed to protecting your privacy. This policy outlines how we handle information and comply with modern privacy standards, including those required for services like Google AdSense.
          </p>

          <h2 className="text-xl font-sans text-slate-200">Information We Do Not Collect</h2>
          <p>
            We do <strong>not</strong> require registration, collect personally identifiable information (PII), or use cookies for tracking. You can browse the Site anonymously without providing any personal details.
          </p>

          <h2 className="text-xl font-sans text-slate-200">Information We Collect</h2>
          <p>
            Our servers may log basic, non-personal data such as IP address, browser type, and pages visited. This information is used solely for performance monitoring, site security, and debugging purposes. It is not shared with third parties.
          </p>

          <h2 className="text-xl font-sans text-slate-200">Third-Party Services and Ads</h2>
          <p>
            This site may display advertisements served by Google or other partners. These third-party vendors may use cookies to serve ads based on your prior visits to this and other websites.
          </p>
          <p>
            Google’s use of advertising cookies enables it and its partners to serve ads based on your browsing history. You can opt out of personalized advertising by visiting the{' '}
            <a href="https://www.google.com/settings/ads" className="text-amber-300 underline" target="_blank" rel="noopener noreferrer">
              Google Ads Settings
            </a>{' '}
            page.
          </p>
          <p>
            We do not have access to or control over these cookies or tracking mechanisms. For more details, consult{' '}
            <a href="https://policies.google.com/technologies/ads" className="text-amber-300 underline" target="_blank" rel="noopener noreferrer">
              Google’s advertising policy
            </a>.
          </p>

          <h2 className="text-xl font-sans text-slate-200">Third-Party Links</h2>
          <p>
            This Site occasionally links to external sources (e.g., articles, research papers). We are not responsible for the content or privacy practices of those third-party websites. Please review their privacy policies before interacting.
          </p>

          <h2 className="text-xl font-sans text-slate-200">Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time to reflect legal, operational, or service changes. Any updates will be posted on this page with the new Last Updated date.
          </p>

          <h2 className="text-xl font-sans text-slate-200">Contact</h2>
          <p>
            For questions or concerns about this policy, you may reach us at: <code>rossnesbitt@gmail.com</code>
          </p>
        </section>
      </article>
    </PageWrapper>
  );
}

