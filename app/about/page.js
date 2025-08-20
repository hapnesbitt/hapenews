// Filename: /frontend/app/about/page.js
// v3.1 - The Technical Codex Edition (Enhanced)

'use client';

import React from 'react';
import Link from 'next/link';
import { Shield, BrainCircuit, Users, BookOpen, GitBranch, Terminal, Database, Cloud } from 'lucide-react';
import PageWrapper from '@/components/layout/PageWrapper';

// Reusable Section component with hover and animation
const Section = ({ title, icon, children, gradient }) => (
  <div
    className={`p-8 rounded-2xl bg-slate-900/40 border ${gradient} backdrop-blur-xl shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(251,191,36,0.3)]`}
  >
    <div className="flex items-center gap-4 mb-6">
      <div className="group relative">
        {icon}
        <div className="absolute inset-0 scale-0 group-hover:scale-100 transition-transform duration-300 origin-center opacity-0 group-hover:opacity-30 bg-amber-400/20 rounded-full"></div>
      </div>
      <h2 className="text-2xl font-bold text-slate-100 mb-0 font-sans tracking-tight">{title}</h2>
    </div>
    <div className="prose prose-invert prose-lg max-w-none text-slate-200 font-serif leading-relaxed space-y-5">
      {children}
    </div>
  </div>
);

export default function CodexPage() {
  return (
    <PageWrapper>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <div className="flex flex-col items-center text-center space-y-6 py-10 animate-fade-in">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-500/40 via-amber-400/30 to-yellow-500/40 backdrop-blur-2xl border border-amber-400/60 shadow-[0_0_40px_rgba(251,191,36,0.5)] transition-all duration-500 hover:shadow-[0_0_50px_rgba(251,191,36,0.6)]">
              <BookOpen className="h-12 w-12 text-amber-300 animate-pulse-slow" />
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black font-sans tracking-tight text-slate-50 drop-shadow-lg">
              The A.R.C. Codex
            </h1>
            <p className="text-xl md:text-2xl text-amber-300/90 font-serif italic drop-shadow-sm leading-relaxed">
              An Open Architecture for a Clearer World
            </p>
          </div>

          <Section
            title="The Mission: Clarity in Chaos"
            icon={<Shield className="w-8 h-8 text-rose-400 group-hover:animate-spin-slow" />}
            gradient="border-rose-400/50 hover:border-rose-300/50"
          >
            <p>
              Our information landscape is a battlefield. Emotional manipulation, algorithmic outrage, and bad-faith discourse are the weapons of choice. HapEnews is our cognitive shield.
            </p>
            <p>
              Our mission is to build and share open tools that restore the signal-to-noise ratio in public conversation. We offer an <strong>Integrated Thought Clarifier</strong>—not as a product, but as a methodology. We don’t tell you what to think; we provide a framework for analyzing how arguments are built and where they fail.
            </p>
            <p>
              This project is an open invitation to developers, analysts, and citizens who believe in forging better tools for thinking. The complete source code is available on{' '}
              <Link
                href="https://github.com/hapnesbitt/hapenews"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-300/90 font-bold relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-amber-300 after:transition-all after:duration-300 hover:after:w-full"
              >
                GitHub
              </Link>.
            </p>
          </Section>

          <Section
            title="System Architecture: The 8 Samurai"
            icon={<GitBranch className="w-8 h-8 text-amber-400 group-hover:animate-pulse" />}
            gradient="border-amber-400/50 hover:border-amber-300/50"
          >
            <p>
              HapEnews is not a single application; it is a decoupled, multi-component system designed for performance and resilience. Each "samurai" operates independently, communicating through a central database and a lightweight messaging protocol.
            </p>
            <ul className="list-disc list-outside ml-6 space-y-5">
              <li>
                <strong>The Orchestrator (<code className="bg-slate-800/60 text-amber-200 px-2 py-1 rounded">scribe.py</code>):</strong> The ronin. This Python engine is the heart of the system. It continuously scans RSS feeds, fetches content using a tiered scraper (fast <code className="bg-slate-800/60 text-amber-200 px-2 py-1 rounded">requests</code> with a <code className="bg-slate-800/60 text-amber-200 px-2 py-1 rounded">Playwright</code> fallback), and manages the entire publishing and analysis workflow. It features a{' '}
                <span className="relative group">
                  Red Carpet Bypass
                  <span className="absolute hidden group-hover:block -top-10 left-1/2 transform -translate-x-1/2 bg-slate-800 text-amber-300 text-sm p-2 rounded shadow-lg">Instant publishing for manual uploads</span>
                </span>{' '}
                to handle manual uploads with maximum efficiency.
              </li>
              <li>
                <strong>The API (<code className="bg-slate-800/60 text-amber-200 px-2 py-1 rounded">app.py</code>):</strong> The shogun. A Flask-based server that acts as the central nervous system. It handles data retrieval, authenticated requests from the Scribe, and serves as the gateway to our AI analysis models. It includes a{' '}
                <span className="relative group">
                  DECAF Mode
                  <span className="absolute hidden group-hover:block -top-10 left-1/2 transform -translate-x-1/2 bg-slate-800 text-amber-300 text-sm p-2 rounded shadow-lg">Constrains AI responses for brevity</span>
                </span>{' '}
                to enforce concise, constrained responses from the AI.
              </li>
              <li>
                <strong>The Database (<code className="bg-slate-800/60 text-amber-200 px-2 py-1 rounded">Redis</code>):</strong> The grand library. An in-memory database that serves as the ground truth for all articles, comments, and system states. Its speed is critical to the performance of the entire stack.
              </li>
              <li>
                <strong>The Watcher (<code className="bg-slate-800/60 text-amber-200 px-2 py-1 rounded">watcher.py</code>):</strong> The silent scout. A dedicated process that monitors the filesystem for new manual uploads and alerts the Scribe via a WebSocket message, enabling the instantaneous "Hotline" publishing feature.
              </li>
              <li>
                <strong>The Janitor (<code className="bg-slate-800/60 text-amber-200 px-2 py-1 rounded">cleaner.py</code>):</strong> The groundskeeper. A background process that asynchronously applies AI-generated analyses to the correct articles in the database, ensuring the main publishing pipeline is never blocked by slow database writes.
              </li>
              <li>
                <strong>The Frontend (<code className="bg-slate-800/60 text-amber-200 px-2 py-1 rounded">Next.js/React</code>):</strong> The public face. A modern, server-rendered React application that displays the final content to the user. Its key components, like <code className="bg-slate-800/60 text-amber-200 px-2 py-1 rounded">IntelligenceCard.js</code>, contain the critical logic for displaying either the raw story or the full analysis.
              </li>
            </ul>
          </Section>

          <Section
            title="Our Method: The Three Lenses"
            icon={<BrainCircuit className="w-8 h-8 text-blue-400 group-hover:animate-pulse" />}
            gradient="border-blue-400/50 hover:border-blue-300/50"
          >
            <p>
              For articles sourced from RSS feeds, we apply a structured analytical framework powered by Google's Gemini AI. This process is governed by a series of detailed prompts defined in our{' '}
              <Link
                href="https://github.com/hapnesbitt/hapenews/blob/main/backend/prompts.yaml"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-300/90 font-bold relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-amber-300 after:transition-all after:duration-300 hover:after:w-full"
              >
                prompts.yaml
              </Link>{' '}
              file.
            </p>
            <ul className="list-disc list-outside ml-6 space-y-5">
              <li>
                <strong>Blue Team (The Analyst):</strong> A calm, dispassionate breakdown of a narrative’s credibility, claims, and potential for weaponization. It filters out emotional noise.
              </li>
              <li>
                <strong>Red Team (The Strategist):</strong> Identifies how a bad-faith actor could exploit, distort, or weaponize the message by filling information gaps and leveraging cognitive biases.
              </li>
              <li>
                <strong>Purple Team (The Synthesis):</strong> A resilient executive briefing that integrates both perspectives, offering clear and robust "cognitive inoculation" talking points. This is our signature: the Integrated Thought Clarifier.
              </li>
            </ul>
          </Section>

          <Section
            title="The Hotline: Instant, Uncensored Publishing"
            icon={<Terminal className="w-8 h-8 text-green-400 group-hover:animate-bounce" />}
            gradient="border-green-400/50 hover:border-green-300/50"
          >
            <p>
              The most important feature of this platform is the{' '}
              <span className="relative group">
                Hotline
                <span className="absolute hidden group-hover:block -top-10 left-1/2 transform -translate-x-1/2 bg-slate-800 text-amber-300 text-sm p-2 rounded shadow-lg">Direct, frictionless publishing</span>
              </span>. It is a direct, frictionless, and instantaneous path for anyone to publish their story without requiring an account, analysis, or scoring. It embodies our core belief in connecting people by removing barriers to expression.
            </p>
            <p>
              Technically, this is achieved through our{' '}
              <span className="relative group">
                Red Carpet Bypass
                <span className="absolute hidden group-hover:block -top-10 left-1/2 transform -translate-x-1/2 bg-slate-800 text-amber-300 text-sm p-2 rounded shadow-lg">Bypasses analysis for instant publishing</span>
              </span>. When a manual upload is detected, the Scribe engine completely bypasses the complex analysis pipeline and writes the content directly to the Redis database. The result is a publication time of mere milliseconds—a true hotline for the digital age.
            </p>
          </Section>

          <footer className="text-center text-sm text-slate-400 pt-8 pb-4 border-t border-slate-700/50">
            <p>
              © {new Date().getFullYear()} HapEnews. All content independently produced.{' '}
              <Link
                href="https://github.com/hapnesbitt/hapenews"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-300/90 hover:text-amber-200 transition-colors duration-300"
              >
                Explore
              </Link>
              , contribute, and help us forge better tools for a clearer world.
            </p>
          </footer>
        </div>
      </div>
    </PageWrapper>
  );
}
