'use client';

import React from 'react';
import { Lock, Sparkles, Shield, Zap } from 'lucide-react';
import PageWrapper from '@/components/layout/PageWrapper';

// Reusable Section component
const Section = ({
  title,
  children,
  gradient,
  icon,
}: {
  title: string;
  children: React.ReactNode;
  gradient: string;
  icon: React.ReactNode;
}) => (
  <div
    className={`p-8 rounded-2xl bg-slate-900/30 border ${gradient} backdrop-blur-2xl shadow-[0_0_20px_rgba(251,191,36,0.3)] transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(251,191,36,0.5)] animate-fade-in`}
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

export default function PrivacyPage() {
  return (
    <PageWrapper>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <div className="flex flex-col items-center text-center space-y-6 py-10 animate-pulse-slow">
          <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-500/50 via-purple-500/40 to-blue-500/50 backdrop-blur-2xl border border-amber-400/60 shadow-[0_0_40px_rgba(251,191,36,0.5)] transition-all duration-500 hover:shadow-[0_0_60px_rgba(251,191,36,0.7)]">
            <Lock className="h-12 w-12 text-amber-300 animate-spin-slow" />
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black font-sans tracking-tight text-slate-50 drop-shadow-[0_0_10px_rgba(251,191,36,0.8)]">
            Privacy Policy
          </h1>
          <p className="text-xl md:text-2xl text-amber-300/90 font-serif italic drop-shadow-sm leading-relaxed">
            Last Updated: August 3, 2025
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-purple-500 rounded-full animate-pulse"></div>
        </div>

        <div className="space-y-8">
          <Section
            title="Commitment to Privacy"
            icon={<Sparkles className="w-8 h-8 text-amber-400 group-hover:animate-pulse" />}
            gradient="border-amber-400/50 hover:border-amber-300/50"
          >
            <p>
              HapEnews (the “Site”) is committed to protecting your privacy. We comply with modern privacy standards, including those required for services like Google AdSense.
            </p>
          </Section>

          <Section
            title="Information We Do Not Collect"
            icon={<Shield className="w-8 h-8 text-rose-400 group-hover:animate-spin-slow" />}
            gradient="border-rose-400/50 hover:border-rose-300/50"
          >
            <p>
              We do not require registration, collect personally identifiable information (PII), or use cookies for tracking. You can browse anonymously without sharing personal details.
            </p>
          </Section>

          <Section
            title="Information We Collect"
            icon={<Zap className="w-8 h-8 text-blue-400 group-hover:animate-bounce" />}
            gradient="border-blue-400/50 hover:border-blue-300/50"
          >
            <p>
              Servers may log basic, non-personal data (IP address, browser type, pages visited) for performance monitoring, security, and debugging. No third-party sharing occurs.
            </p>
          </Section>

          <Section
            title="Third-Party Services and Ads"
            icon={<Sparkles className="w-8 h-8 text-purple-400 group-hover:animate-spin-slow" />}
            gradient="border-purple-400/50 hover:border-purple-300/50"
          >
            <p>
              Google and other partners may serve ads. Cookies may track visits for ad personalization. We do not control these cookies.
            </p>
            <p>
              You can opt out at{' '}
              <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">
                Google Ads Settings
              </a>.
            </p>
            <p>
              More info on Google’s advertising policy:{' '}
              <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">
                policies.google.com
              </a>
              .
            </p>
          </Section>

          <Section
            title="Third-Party Links"
            icon={<Shield className="w-8 h-8 text-green-400 group-hover:animate-pulse" />}
            gradient="border-green-400/50 hover:border-green-300/50"
          >
            <p>
              We may link to external sources. We are not responsible for their content or privacy practices. Review third-party policies before interacting.
            </p>
          </Section>

          <Section
            title="Policy Updates"
            icon={<Zap className="w-8 h-8 text-amber-400 group-hover:animate-bounce" />}
            gradient="border-amber-400/50 hover:border-amber-300/50"
          >
            <p>
              We may update this Privacy Policy to reflect legal, operational, or service changes. Updates are posted with a new "Last Updated" date.
            </p>
          </Section>

          <Section
            title="Contact"
            icon={<Sparkles className="w-8 h-8 text-purple-400 group-hover:animate-spin-slow" />}
            gradient="border-purple-400/50 hover:border-purple-300/50"
          >
            <p>
              Questions or concerns? Reach us at{' '}
              <a href="mailto:rossnesbitt@gmail.com" className="text-amber-300 font-bold">
                rossnesbitt@gmail.com
              </a>.
            </p>
          </Section>

          <footer className="text-center text-sm text-slate-400 pt-8 pb-4 border-t border-slate-700/50">
            <p>
              © {new Date().getFullYear()} HapEnews. Crafted with cosmic intent.{' '}
              <a href="https://github.com/hapnesbitt/hapenews" target="_blank" rel="noopener noreferrer" className="text-amber-300/90 hover:text-amber-200 transition-colors duration-300">
                Join the Expedition
              </a>
              .
            </p>
          </footer>
        </div>
      </div>
    </PageWrapper>
  );
}

