// Filename: /frontend/app/article/[slug]/page.js
// ✅ FIXED: Consistent env vars, efficient fetching, better error handling
import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Clock, ExternalLink, Shield, Brain } from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import CommentSection from '@/components/CommentSection';

// --- FIXED: Efficient data fetching with dedicated endpoint ---
async function getArticleData(articleId) {
  try {
    // Use the new dedicated article endpoint
    const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/article/${articleId}`, { 
      next: { revalidate: 300 } // 5 min cache
    });
    
    if (res.ok) {
      const article = await res.json();
      return article;
    } else if (res.status === 404) {
      console.log(`Article ${articleId} not found`);
      return null;
    } else {
      console.error(`API returned ${res.status}: ${res.statusText}`);
      // Fallback to the old method if new endpoint fails
      return await getArticleDataFallback(articleId);
    }
  } catch (error) {
    console.error(`Failed to fetch article ${articleId}:`, error);
    // Fallback to the old method if network fails
    return await getArticleDataFallback(articleId);
  }
}

// Fallback method using the old endpoint
async function getArticleDataFallback(articleId) {
  try {
    console.log('Using fallback method to fetch article');
    const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/get_feed`, { 
      next: { revalidate: 300 }
    });
    
    if (res.ok) {
        const allStories = await res.json();
        const article = allStories.find(story => 
          story.id === articleId || 
          story.slug === articleId ||
          story.id === parseInt(articleId, 10)
        );
        return article || null;
    }
  } catch (error) {
    console.error(`Fallback method also failed:`, error);
  }
  return null;
}

// --- Enhanced metadata generation ---
export async function generateMetadata({ params }) {
  const article = await getArticleData(params.slug);
  
  if (!article) {
    return { 
      title: "Article Not Found | HapEnews",
      description: "The requested article could not be found.",
      robots: 'noindex'
    };
  }

  const score = article.dossier?.chimera_score || article.dossier?.sentiment || 0;
  const formattedScore = Math.round(score * 100);
  
  return { 
    title: `${article.title} | HapEnews`,
    description: article.purple_team_analysis?.substring(0, 160) || 
                 article.blue_team_analysis?.substring(0, 160) || 
                 `Analysis score: ${formattedScore}/100`,
    openGraph: {
      title: article.title,
      description: article.purple_team_analysis?.substring(0, 200) || '',
      images: article.imageUrl ? [{ url: article.imageUrl }] : undefined,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.purple_team_analysis?.substring(0, 200) || '',
      images: article.imageUrl ? [article.imageUrl] : undefined,
    }
  };
}

// --- Helper function for rendering analysis sections ---
const renderAnalysisSection = (title, content, team, icon) => {
  if (!content) return null;
  
  const teamColors = {
    purple: 'border-purple-500/30 bg-purple-950/20',
    blue: 'border-blue-500/30 bg-blue-950/20',
    red: 'border-red-500/30 bg-red-950/20'
  };

  const iconColors = {
    purple: 'text-purple-400',
    blue: 'text-blue-400', 
    red: 'text-red-400'
  };

  return (
    <Card className={`border ${teamColors[team]} mb-6`}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          {icon && <span className={iconColors[team]}>{icon}</span>}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="prose prose-slate prose-invert max-w-none">
          <p className="whitespace-pre-wrap text-slate-300 leading-relaxed">
            {content}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

// --- Enhanced Loading Component ---
function LoadingArticle() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="animate-pulse space-y-6">
          <div className="h-4 w-24 bg-slate-700 rounded"></div>
          <div className="h-8 bg-slate-700 rounded w-3/4"></div>
          <div className="h-64 bg-slate-700 rounded"></div>
          <div className="space-y-3">
            <div className="h-4 bg-slate-700 rounded w-full"></div>
            <div className="h-4 bg-slate-700 rounded w-5/6"></div>
            <div className="h-4 bg-slate-700 rounded w-4/6"></div>
          </div>
        </div>
      </main>
    </div>
  );
}

// --- Fetch comments for specific article ---
async function getArticleComments(articleId) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/article/${articleId}/comments`, {
      next: { revalidate: 60 } // 1 min cache for comments
    });
    
    if (res.ok) {
      return await res.json();
    } else if (res.status === 404) {
      return []; // No comments found
    }
  } catch (error) {
    console.error(`Failed to fetch comments for article ${articleId}:`, error);
  }
  return [];
}

// --- The Main Article Page Component ---
export default async function ArticlePage({ params }) {
  const [article, comments] = await Promise.all([
    getArticleData(params.slug),
    getArticleComments(params.slug)
  ]);
  
  if (!article) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col items-center justify-center px-4">
        <div className="text-center max-w-md">
          <h1 className="text-4xl font-bold mb-4 text-red-400">Article Not Found</h1>
          <p className="text-slate-400 mb-6 leading-relaxed">
            The article you're looking for doesn't exist or may still be processing. 
            Please check the URL or try again later.
          </p>
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors duration-200 font-medium"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const isManualUploadWithText = article.source === 'Manual Upload' && article.original_text;
  const score = article.dossier?.chimera_score || article.dossier?.sentiment || 0;
  const formattedDate = new Date(article.timestamp).toLocaleString([], {
    year: 'numeric', month: 'long', day: 'numeric', 
    hour: '2-digit', minute: '2-digit'
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation */}
        <nav className="mb-8">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-slate-400 hover:text-amber-400 transition-colors duration-200 text-sm font-medium"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Feed
          </Link>
        </nav>

        <article className="space-y-8">
          {/* Article Header */}
          <header className="space-y-6">
            <div className="flex items-center justify-between">
              <Badge variant="outline" className="text-xs">
                Score: {Math.round(score * 100)}/100
              </Badge>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Clock className="h-4 w-4" />
                {formattedDate}
              </div>
            </div>
            
            <h1 className="text-4xl sm:text-5xl font-bold leading-tight text-slate-50">
              {article.title}
            </h1>
            
            {article.sourceUrl && (
              <a 
                href={article.sourceUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-400 hover:text-amber-400 transition-colors duration-200"
              >
                <ExternalLink className="h-4 w-4" />
                <span className="font-medium">
                  {article.source || new URL(article.sourceUrl).hostname.replace('www.', '') || 'View Original'}
                </span>
              </a>
            )}
          </header>

          {/* Featured Image */}
          {article.imageUrl && (
            <div className="relative rounded-xl overflow-hidden bg-slate-900">
              <img 
                src={article.imageUrl} 
                alt={article.title}
                className="w-full h-auto max-h-96 object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
          )}

          {/* Content */}
          <div className="space-y-6">
            {isManualUploadWithText ? (
              <Card className="border-slate-700 bg-slate-900/40">
                <CardContent className="p-6">
                  <div className="prose prose-slate prose-invert max-w-none">
                    <p className="text-slate-300 leading-relaxed italic border-l-4 border-slate-600 pl-6">
                      {article.original_text}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <>
                {renderAnalysisSection(
                  "Key Talking Points", 
                  article.purple_team_analysis, 
                  "purple",
                  <Shield className="h-5 w-5" />
                )}
                
                {renderAnalysisSection(
                  "Blue Team Analysis", 
                  article.blue_team_analysis, 
                  "blue",
                  <Brain className="h-5 w-5" />
                )}
                
                {renderAnalysisSection(
                  "Red Team Analysis", 
                  article.red_team_analysis, 
                  "red",
                  <Brain className="h-5 w-5" />
                )}
              </>
            )}
          </div>

          {/* Comments Section */}
          <div className="border-t border-slate-800 pt-8">
            <CommentSection 
              comments={comments || []} 
              articleId={article.id} 
            />
          </div>
        </article>
      </main>
    </div>
  );
}
