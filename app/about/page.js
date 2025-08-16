"use client";

// Filename: /frontend/app/about/page.js
// Updated to add Chimera Score section with shadcn/ui effects, maintaining styling consistency

import React, { useState } from 'react';
import Link from 'next/link';
import { Shield, BrainCircuit, Users, BookOpen, GitBranch, ChevronDown, ChevronUp } from 'lucide-react';
import PageWrapper from '@/components/layout/PageWrapper';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

// Reusable Section component (unchanged)
const Section = ({ title, icon, children }) => (
  <div className="p-8 rounded-2xl bg-slate-900/40 border border-slate-700/50 backdrop-blur-xl shadow-lg">
    <div className="flex items-center gap-4 mb-4">
      {icon}
      <h2 className="text-2xl font-bold text-slate-200 mb-0 font-sans">{title}</h2>
    </div>
    <div className="prose prose-invert prose-lg max-w-none text-slate-300/90 font-serif space-y-4">
      {children}
    </div>
  </div>
);

export default function CodexPage() {
  const [isChimeraOpen, setIsChimeraOpen] = useState(false);

  return (
    <PageWrapper showBackButton={true}>
      <div className="max-w-4xl mx-auto">
        <div className="space-y-12">
          <div className="flex flex-col items-center text-center space-y-4 py-8">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-500/30 via-amber-400/20 to-yellow-500/30 backdrop-blur-2xl border border-amber-400/60 shadow-[0_0_30px_rgba(251,191,36,0.4)]">
              <BookOpen className="h-10 w-10 text-amber-300" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-black font-sans tracking-tight text-slate-50">
              The A.R.C. Codex
            </h1>
            <p className="text-xl text-amber-300/90 font-serif italic drop-shadow-sm">
              The Philosophy of the Integrated Thought Clarifier
            </p>
          </div>

          <Section 
            title="The Mission: Clarity in Chaos"
            icon={<Shield className="w-8 h-8 text-rose-400" />}
          >
            <p>
              Our information landscape is fragmented. Emotional manipulation, misinformation, and bad-faith discourse dominate the public square. HapEnews exists to push back.
            </p>
            <p>
              Our mission is to restore the signal-to-noise ratio in public conversation. We offer an <strong>Integrated Thought Clarifier</strong>—a framework of tools to help you analyze, synthesize, and think more clearly. We don’t tell you what to think; we show you how arguments work, and why they do or don’t hold up.
            </p>
            <p>
              Our tools are built for professionals, educators, analysts, and civically engaged adults who want deeper insight in an era of overload.
            </p>
          </Section>

          <Section
            title="Our Method: The Three Lenses"
            icon={<BrainCircuit className="w-8 h-8 text-blue-400" />}
          >
            <p>
              We evaluate each story using a structured framework designed to clarify thought and anticipate manipulation:
            </p>
            <ul>
              <li>
                <strong>Blue Team (The Analyst):</strong> A calm, dispassionate breakdown of a narrative’s credibility, claims, and structure. It filters out emotional noise.
              </li>
              <li>
                <strong>Red Team (The Strategist):</strong> Identifies how a bad-faith actor might exploit, distort, or weaponize the message.
              </li>
              <li>
                <strong>Purple Team (The Synthesis):</strong> A resilient executive briefing that integrates both perspectives, offering clear and robust conclusions. This is our signature: the Integrated Thought Clarifier.
              </li>
            </ul>
            <p>
              We analyze publicly available sources and transform them through our proprietary analytical framework. Transparency, neutrality, and civility guide our methodology.
            </p>
          </Section>

          <Section 
            title="Ethos: Privacy, Integrity, Civility"
            icon={<Users className="w-8 h-8 text-green-400" />}
          >
            <p>
              We reject surveillance capitalism and outrage-driven algorithms. HapEnews does not track readers, sell data, or manipulate emotions. Our goal is cognitive empowerment—nothing more, nothing less.
            </p>
            <p>
              Every post adheres to our <strong>civility threshold</strong>, ensuring that respectful disagreement is preserved while toxicity is filtered out. We welcome spirited engagement grounded in respect and evidence.
            </p>
          </Section>

          <Section 
            title="Chimera Score: The Science of Clarity"
            icon={<GitBranch className="w-8 h-8 text-amber-400" />}
          >
            <Collapsible open={isChimeraOpen} onOpenChange={setIsChimeraOpen}>
              <CollapsibleTrigger className="flex items-center gap-2 text-slate-200 hover:text-amber-300 transition-colors">
                <span className="text-lg font-bold">Decode the Chimera Score</span>
                {isChimeraOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
              </CollapsibleTrigger>
              <CollapsibleContent className="mt-4">
                <div className="prose prose-invert prose-lg max-w-none text-slate-300/90 font-serif space-y-4">
                  <p>
                    At HapEnews, our mission is to restore the signal-to-noise ratio in public discourse. The <TooltipProvider><Tooltip><TooltipTrigger className="underline text-amber-300/90">Chimera Score</TooltipTrigger><TooltipContent className="bg-slate-800 text-slate-200 border-slate-700">A proprietary metric for analytical strength</TooltipContent></Tooltip></TooltipProvider> is our proprietary metric, designed to evaluate an article’s analytical strength and suitability for our Integrated Thought Clarifier. It’s not just a number—it’s a rigorous assessment of clarity, credibility, and accessibility, grounded in advanced natural language processing (NLP).
                  </p>
                  <h3>Components of the Chimera Score</h3>
                  <p>
                    The score (e.g., 0.65 for “Fake Fear”) combines three key dimensions, each calculated with precision:
                  </p>
                  <ul>
                    <li>
                      <strong>Objectivity (70% weight):</strong> We measure how much an article leans on facts versus opinions using <TooltipProvider><Tooltip><TooltipTrigger className="underline text-amber-300/90">TextBlob’s subjectivity analysis</TooltipTrigger><TooltipContent className="bg-slate-800 text-slate-200 border-slate-700">A Python library for sentiment and subjectivity</TooltipContent></Tooltip></TooltipProvider> (0 = purely factual, 1 = highly opinionated). The objectivity score is <code className="bg-slate-800/50 text-amber-200 px-1 rounded">1 - subjectivity) * 100</code>, so a subjectivity of 0.46 (balanced, like “Fake Fear”) yields an objectivity score of 54. Higher objectivity signals credibility, aligning with our goal of neutral, evidence-based analysis.
                    </li>
                    <li>
                      <strong>Readability (30% weight):</strong> Clarity is king. We use the <TooltipProvider><Tooltip><TooltipTrigger className="underline text-amber-300/90">Flesch-Kincaid grade level</TooltipTrigger><TooltipContent className="bg-slate-800 text-slate-200 border-slate-700">A readability metric based on sentence and word length</TooltipContent></Tooltip></TooltipProvider> to assess how accessible the writing is, targeting a 12th-grade reading level (high school senior) as ideal for thoughtful discourse. The readability score is <code className="bg-slate-800/50 text-amber-200 px-1 rounded">max(0, 100 - abs(grade - 12) * 8)</code>, penalizing deviations from this target. For “Fake Fear” (grade 13.1), the score is 91.2, reflecting a college-level but clear style.
                    </li>
                    <li>
                      <strong>Sentiment (Contextual):</strong> Using <TooltipProvider><Tooltip><TooltipTrigger className="underline text-amber-300/90">NLTK’s VADER</TooltipTrigger><TooltipContent className="bg-slate-800 text-slate-200 border-slate-700">A sentiment analysis tool optimized for social media</TooltipContent></Tooltip></TooltipProvider>, we calculate the emotional tone from -1 (highly negative) to 1 (highly positive). For “Fake Fear,” a sentiment of 1.00 indicates a positive tone, which colors our Blue/Red/Purple Team analyses but doesn’t directly affect the score.
                    </li>
                  </ul>
                  <h3>Calculation</h3>
                  <p>
                    The Chimera Score blends objectivity (70%) and readability (30%) into a 0–1 scale:
                  </p>
                  <ul>
                    <li>Formula: <code className="bg-slate-800/50 text-amber-200 px-1 rounded">(objectivity_score * 0.7) + (readability_score * 0.3) / 100</code>.</li>
                    <li>Example: For “Fake Fear,” objectivity (54) and readability (91.2) yield <code className="bg-slate-800/50 text-amber-200 px-1 rounded">(54 * 0.7) + (91.2 * 0.3) = 37.8 + 27.36 = 65.16</code>, normalized to 0.6516 (rounded to 0.6505 in logs).</li>
                  </ul>
                  <h3>Why It Matters</h3>
                  <p>
                    A higher Chimera Score indicates content that’s objective, clear, and ready for rigorous analysis by our Blue, Red, and Purple Teams. It helps us prioritize stories that cut through misinformation and emotional noise, empowering you to engage with ideas that hold up under scrutiny. Curious? Submit your article at <Link href="/publish" className="text-amber-300/90 hover:underline">HapEnews Publish</Link> to see its score!
                  </p>
                </div>
              </CollapsibleContent>
            </Collapsible>
          </Section>

          <footer className="text-center text-sm text-slate-600 pt-8 pb-4 border-t border-slate-800">
            <p>© {new Date().getFullYear()} HapEnews. All content independently produced. No ads, no tracking, no clickbait — just thoughtful analysis.</p>
          </footer>
        </div>
      </div>
    </PageWrapper>
  );
}
