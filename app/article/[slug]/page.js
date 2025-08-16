// Filename: /frontend/app/article/[slug]/page.js
// ✅ FINAL VERSION (Frontend-Only Fix):
// This version fetches the entire feed and filters it to find the correct article.
// It's less efficient but requires NO backend changes.

import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// --- "Cheesy" Server-side data fetching ---
// Fetches the entire feed and then finds the single article we need.
async function getArticleData(articleId) {
  try {
    // 1. Fetch the ENTIRE feed, which we know works.
    const res = await fetch(`http://127.0.0.1:5005/api/get_feed`, { cache: 'no-store' });
    if (res.ok) {
        const allStories = await res.json();
        // 2. Find the one article we need from the full list by its ID.
        // The backend `id` might be different from the `slug`, so we check both.
        const article = allStories.find(story => story.id === articleId || story.slug === articleId);
        return article || null; // Return the found article, or null if not found
    }
  } catch (error) {
    console.error(`Failed to fetch feed to find article ${articleId}:`, error);
  }
  return null;
}

// --- Dynamic Metadata Generation for the Article Page ---
export async function generateMetadata({ params }) {
  const article = await getArticleData(params.slug);
  const title = article ? article.title : "Article Not Found";
  return { title: `${title} | HapEnews` };
}

// --- The Main Article Page Component ---
export default async function ArticlePage({ params }) {
  const article = await getArticleData(params.slug);

  if (!article) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center px-4">
        <h1 className="text-4xl font-bold mb-4">Article Not Found</h1>
        <p className="text-muted-foreground mb-8">The article you are looking for does not exist or could not be loaded. It may still be processing.</p>
        <Link href="/" className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    );
  }

  // --- Helper to render analysis sections safely ---
  const renderAnalysisSection = (title, content, team) => {
    if (!content) return null;
    const badgeClass = {
        BLUE: "bg-blue-600/20 text-blue-300 border-blue-500/30",
        RED: "bg-red-600/20 text-red-300 border-red-500/30",
        PURPLE: "bg-purple-600/20 text-purple-300 border-purple-500/30",
    }[team];

    return (
        <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4 flex items-center">
                <Badge variant="outline" className={`mr-3 text-lg py-1 px-3 ${badgeClass}`}>{team} TEAM</Badge>
                {title}
            </h2>
            <Card className="border-slate-700/50 bg-slate-900/50">
                <CardContent className="p-6">
                    <div className="prose prose-invert max-w-none text-slate-300 whitespace-pre-wrap font-mono text-sm leading-relaxed">
                        {content}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Sticky back button */}
        <div className="fixed top-4 left-4 z-50">
            <Link href="/" aria-label="Back to home">
                <div className="inline-flex items-center gap-2 px-3 py-2 bg-slate-800/80 hover:bg-slate-700/90 text-slate-100 rounded-xl shadow-lg backdrop-blur transition">
                    <ArrowLeft className="h-4 w-4" />
                    <span className="text-sm">Home</span>
                </div>
            </Link>
        </div>

        <article>
            {/* Article Header */}
            <header className="mb-12 text-center">
                <h1 className="text-4xl md:text-5xl font-extrabold text-slate-50 mb-4">{article.title}</h1>
                <div className="text-sm text-muted-foreground">
                  <span>Source: </span>
                  {article.source_url && article.source_url.startsWith('http') ? (
                    <a href={article.source_url} target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">
                      {article.source_url}
                    </a>
                  ) : (
                    <span>{article.source_url || 'Manual Upload'}</span>
                  )}
                </div>
                <div className="mt-4">
                    <Badge variant="secondary">{article.directive}</Badge>
                </div>
            </header>

            {/* Analysis Sections */}
            {renderAnalysisSection("Talking Points (Purple Team)", article.purple_team_analysis, "PURPLE")}
            {renderAnalysisSection("A.R.C. Analysis (Blue Team)", article.blue_team_analysis, "BLUE")}
            {renderAnalysisSection("Counter-Messaging Plan (Red Team)", article.red_team_analysis, "RED")}
        </article>
      </main>
    </div>
  );
}
