'use client';

import * as React from 'react';
import { BookOpen, Shield, Zap, Sparkles } from 'lucide-react';
import PageWrapper from '@/components/layout/PageWrapper';

// Reusable Section component
const Section = ({ title, children, gradient, icon }: { title: string; children: React.ReactNode; gradient?: string; icon?: React.ReactNode }) => (
  <div
    className={`p-8 rounded-2xl bg-slate-900/30 border ${gradient ?? ''} backdrop-blur-2xl shadow-[0_0_20px_rgba(251,191,36,0.3)] transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(251,191,36,0.5)] animate-fade-in`}
  >
    <div className="flex items-center gap-4 mb-6">
      <div className="group relative">
        {icon}
        <div className="absolute inset-0 scale-0 group-hover:scale-110 transition-transform duration-300 origin-center opacity-0 group-hover:opacity-40 bg-amber-400/20 rounded-full"></div>
      </div>
      <h2 className="text-2xl font-bold text-slate-50 font-sans tracking-tight">{title}</h2>
    </div>
    <div className="prose prose-invert prose-lg max-w-none text-slate-200 font-serif leading-relaxed space-y-5">
      {children}
    </div>
  </div>
);

export default function TermsPage() {
  return (
    <PageWrapper>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <div className="flex flex-col items-center text-center space-y-6 py-10 animate-pulse-slow">
          <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-500/50 via-purple-500/40 to-blue-500/50 backdrop-blur-2xl border border-amber-400/60 shadow-[0_0_40px_rgba(251,191,36,0.5)] transition-all duration-500 hover:shadow-[0_0_60px_rgba(251,191,36,0.7)]">
            <BookOpen className="h-12 w-12 text-amber-300 animate-spin-slow" />
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black font-sans tracking-tight text-slate-50 drop-shadow-[0_0_10px_rgba(251,191,36,0.8)]">
            Terms of Service
          </h1>
          <p className="text-xl md:text-2xl text-amber-300/90 font-serif italic drop-shadow-sm leading-relaxed">
            Last Updated: August 12, 2025
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-purple-500 rounded-full animate-pulse"></div>
        </div>

        <Section
          title="Welcome to HapEnews"
          icon={<Sparkles className="w-8 h-8 text-amber-400 group-hover:animate-pulse" />}
          gradient="border-amber-400/50 hover:border-amber-300/50"
        >
          <p>
            By accessing HapEnews, you agree to these Terms of Service, which ensure that our digital community stays respectful, creative, and informed.
          </p>
          <p>
            Our platform is a hub for exploration, discussion, and discovery. Treat fellow users with civility and uphold a positive digital environment.
          </p>
        </Section>

        <Section
          title="Account and Use"
          icon={<Shield className="w-8 h-8 text-rose-400 group-hover:animate-spin-slow" />}
          gradient="border-rose-400/50 hover:border-rose-300/50"
        >
          <p>
            While browsing is open to all, registered accounts must follow ethical use. Do not post spam, malware, or content that violates laws or intellectual property rights.
          </p>
          <p>
            You are responsible for safeguarding your credentials and for all activity on your account.
          </p>
        </Section>

        <Section
          title="Content Standards"
          icon={<Zap className="w-8 h-8 text-blue-400 group-hover:animate-bounce" />}
          gradient="border-blue-400/50 hover:border-blue-300/50"
        >
          <p>
            Contributions to HapEnews should be accurate, constructive, and non-inflammatory. We strive for a community where ideas flourish and misinformation is minimized.
          </p>
          <p>
            Explicit or offensive material is strictly prohibited, and we reserve the right to remove content that fails to meet these standards.
          </p>
        </Section>

        <Section
          title="Intellectual Property"
          icon={<Shield className="w-8 h-8 text-green-400 group-hover:animate-pulse" />}
          gradient="border-green-400/50 hover:border-green-300/50"
        >
          <p>
            All content remains the property of its original authors. By contributing, you grant HapEnews a limited license to display and share it on the platform.
          </p>
          <p>
            Do not copy, distribute, or modify content without proper permission.
          </p>
        </Section>

        <Section
          title="Disclaimer & Liability"
          icon={<Sparkles className="w-8 h-8 text-purple-400 group-hover:animate-spin-slow" />}
          gradient="border-purple-400/50 hover:border-purple-300/50"
        >
          <p>
            HapEnews provides content for educational and informational purposes only. We are not liable for losses or damages arising from use of the site or reliance on any content.
          </p>
          <p>
            Users engage at their own risk, and should exercise critical thinking when interacting with the material.
          </p>
        </Section>

        <Section
          title="Modifications to Terms"
          icon={<Zap className="w-8 h-8 text-amber-400 group-hover:animate-bounce" />}
          gradient="border-amber-400/50 hover:border-amber-300/50"
        >
          <p>
            We may update these Terms at any time to reflect legal, operational, or technological changes. Users are encouraged to review the Terms periodically.
          </p>
          <p>
            Continued use of HapEnews constitutes acceptance of the revised Terms.
          </p>
        </Section>

        <Section
          title="Contact & Support"
          icon={<BookOpen className="w-8 h-8 text-amber-300 group-hover:animate-spin-slow" />}
          gradient="border-amber-400/50 hover:border-amber-300/50"
        >
          <p>
            Questions or concerns about these Terms? Reach out to us at{' '}
            <a href="mailto:rossnesbitt@gmail.com" className="text-amber-300/90 font-bold underline">
              rossnesbitt@gmail.com
            </a>.
          </p>
          <p>
            Our team is committed to maintaining a safe, informative, and enjoyable environment for all HapEnews users.
          </p>
        </Section>

        <footer className="text-center text-sm text-slate-400 pt-8 pb-4 border-t border-slate-700/50">
          <p>
            © {new Date().getFullYear()} HapEnews. Crafted with cosmic intent.{' '}
            <a
              href="https://github.com/hapnesbitt/hapenews"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-300/90 hover:text-amber-200 transition-colors duration-300"
            >
              Join the Expedition
            </a>
            .
          </p>
        </footer>
      </div>
    </PageWrapper>
  );
}

