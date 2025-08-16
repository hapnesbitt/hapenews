// File: /frontend/components/FeedClient.js
// VERSION: Fibonacci Lazy Loading Implementation
// Implements a progressive loading sequence (1, 1, 2, 3, 5...) for a
// lightweight initial experience, perfect for mobile demos.

'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Copy, Check, ExternalLink, Brain, Target, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import CommentSection from '@/components/CommentSection';

const IntelligenceCard = ({ card, comments }) => {
    const cardRef = useRef(null);
    const [hasCopied, setHasCopied] = useState(false);
    const [expandedSections, setExpandedSections] = useState({ purple: false, deep: false });
    const [formattedDate, setFormattedDate] = useState('');
    useEffect(() => { setFormattedDate(new Date(card.timestamp).toLocaleString()); }, [card.timestamp]);
    const getTldr = () => { if (!card.blue_team_analysis) return 'No summary available.'; const firstParagraph = card.blue_team_analysis.split('\n\n')[0]; return firstParagraph.length > 200 ? firstParagraph.slice(0, 200) + '...' : firstParagraph; };
    const toggleSection = (section) => { setExpandedSections(prev => ({ ...prev, [section]: !prev[section] })); };
    const handleCopy = (e) => { e.stopPropagation(); const score = card.dossier?.chimera_score || card.dossier?.sentiment || 0; const fullText = `${card.sourceUrl || 'No original source URL available'}\n\n---\n\nKEY POINTS (TL;DR)\n${card.purple_team_analysis || 'Not available'}\n\n---\n\nDEEP ANALYSIS\n${card.blue_team_analysis || 'Not available'}\n\n---\n\nCOUNTERPOINTS\n${card.red_team_analysis || 'Not available'}\n\n---\nSource: "${card.title}" (${card.source})\n\n---\nANALYSIS METADATA\nChimera Score: ${score.toFixed(4)}\nView this analysis at: ${card.url}\nAnalyzed by HapEnews.`; navigator.clipboard.writeText(fullText); setHasCopied(true); setTimeout(() => setHasCopied(false), 2000); };
    const getSentimentColor = (score) => { if (score >= 0.75) return 'text-emerald-300 drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]'; if (score >= 0.5) return 'text-sky-300 drop-shadow-[0_0_8px_rgba(56,189,248,0.8)]'; if (score < 0.25) return 'text-rose-300 drop-shadow-[0_0_8px_rgba(244,63,94,0.8)]'; return 'text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.8)]'; };
    const getSentimentGlow = (score) => { if (score >= 0.75) return 'bg-gradient-to-br from-emerald-500/30 via-emerald-400/20 to-emerald-600/30 border-emerald-400/60 shadow-[0_0_30px_rgba(16,185,129,0.4)]'; if (score >= 0.5) return 'bg-gradient-to-br from-sky-500/30 via-sky-400/20 to-sky-600/30 border-sky-400/60 shadow-[0_0_30px_rgba(56,189,248,0.4)]'; if (score < 0.25) return 'bg-gradient-to-br from-rose-500/30 via-rose-400/20 to-rose-600/30 border-rose-400/60 shadow-[0_0_30px_rgba(244,63,94,0.4)]'; return 'bg-gradient-to-br from-amber-500/30 via-amber-400/20 to-amber-600/30 border-amber-400/60 shadow-[0_0_30px_rgba(251,191,36,0.4)]'; };
    const score = card.dossier?.chimera_score || card.dossier?.sentiment || 0;
    return (
        <motion.div ref={cardRef} className="snap-start snap-always min-h-screen flex items-center justify-center w-full" initial={{ opacity: 0, y: 100, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -100, scale: 0.9 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
            <div className="w-full max-w-md mx-auto px-4">
                <Card className="relative overflow-hidden transform-gpu bg-gradient-to-br from-slate-900/40 via-slate-800/30 to-slate-900/40 backdrop-blur-3xl border border-slate-700/50 shadow-[0_8px_32px_rgba(0,0,0,0.8)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.9)] transition-all duration-700 ease-out hover:scale-[1.02] hover:border-amber-500/40">
                    {card.imageUrl && (<div className="w-full h-64 overflow-hidden border-b border-slate-700/50"><img src={card.imageUrl} alt={card.title} className="w-full h-full object-cover transition-transform duration-500 ease-in-out hover:scale-105" onError={(e) => { e.currentTarget.style.display = 'none'; }} /><div className="absolute top-0 w-full h-16 bg-gradient-to-b from-slate-900/80 to-transparent" /></div>)}
                    <CardHeader className="relative z-10 p-6"><div className="flex justify-between items-start gap-4"><div className="flex-1 min-w-0 space-y-3"><CardTitle className="text-xl font-bold text-slate-100 font-sans leading-tight hover:text-amber-100 transition-colors">{card.title}</CardTitle><div className="flex items-center gap-3"><a href={card.sourceUrl || card.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-amber-300 hover:text-amber-100 border border-amber-500/50 hover:border-amber-400 px-3 py-1 rounded-full transition-all"><ExternalLink className="h-3.5 w-3.5" /><span>{card.source}</span></a></div></div><div className="flex items-center gap-4"><Button variant="ghost" size="icon" className="h-10 w-10 text-slate-400 hover:text-amber-300 hover:scale-110 transition-transform" onClick={handleCopy} aria-label={hasCopied ? "Text copied" : "Copy text"}><AnimatePresence mode="wait"><motion.div key={hasCopied ? 'check' : 'copy'} initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }}>{hasCopied ? <Check className="h-5 w-5 text-emerald-400"/> : <Copy className="h-5 w-5"/>}</motion.div></AnimatePresence>{hasCopied && (<span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-xs text-emerald-400 px-2 py-1 rounded">Copied!</span>)}</Button><Dialog><DialogTrigger asChild><motion.div whileHover={{ scale: 1.1 }} className={`flex-shrink-0 font-mono font-black cursor-pointer px-1.5 py-0.5 rounded-md ${getSentimentColor(score)} ${getSentimentGlow(score)}`} aria-label={`View Chimera Score details for ${card.title}`}><span className="text-[9px]">{score.toFixed(4)}</span></motion.div></DialogTrigger><DialogContent className="bg-slate-900/80 backdrop-blur-xl border-slate-700 text-slate-200"><DialogHeader><DialogTitle className="text-amber-300">About the Chimera Score</DialogTitle><DialogDescription className="text-slate-200">The Chimera Score evaluates the quality of an article based on objectivity, readability, and sentiment. Higher scores indicate more reliable, clear content.</DialogDescription></DialogHeader><div className="space-y-4 text-sm font-sans"><p>The Chimera Score is a composite metric that evaluates an article's substance:</p><ul className="list-disc list-inside space-y-2 text-slate-300"><li><strong className="text-slate-100">Objectivity (70%):</strong> Measures factual, unbiased language.</li><li><strong className="text-slate-100">Readability (30%):</strong> Assesses clarity, targeting a 12th-grade reading level.</li><li><strong className="text-slate-100">Sentiment:</strong> Reflects tone (positive/negative) via color, not score value.</li></ul></div></DialogContent></Dialog></div></div></CardHeader>
                    <div className="space-y-6">{card.purple_team_analysis && (<div className="px-6"><motion.div className="p-6 rounded-lg bg-slate-800/50 border border-purple-500/20 cursor-pointer select-none hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-shadow" onClick={() => toggleSection('purple')} role="button" tabIndex={0} aria-expanded={expandedSections.purple} aria-label={`Toggle Key Talking Points section for ${card.title}`} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') toggleSection('purple'); }} whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }}><div className="flex justify-between items-center font-sans font-bold text-xl mb-4"><div className="flex items-center gap-3"><motion.div className="p-2 rounded-lg bg-gradient-to-r from-purple-600 to-purple-400" whileHover={{ scale: 1.2, rotate: 360 }} transition={{ duration: 0.4, type: "spring", stiffness: 200 }}><Shield className="h-5 w-5 text-white" /></motion.div><span className="bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent">Key Talking Points</span></div><motion.div animate={{ rotate: expandedSections.purple ? 180 : 0 }} transition={{ duration: 0.3, type: "spring", damping: 15, stiffness: 200 }}><ChevronDown className="h-5 w-5 text-purple-300" /></motion.div></div><AnimatePresence initial={false}>{expandedSections.purple && (<motion.div key="purpleContent" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.5, type: "spring", damping: 15, stiffness: 200 }}><div className="prose prose-invert prose-purple max-w-none whitespace-pre-wrap font-sans text-base leading-6 text-slate-100 break-words">{card.purple_team_analysis.split('\n').map((point, index) => (<p key={index} className="mb-2">{point}</p>))}</div></motion.div>)}{!expandedSections.purple && (<motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="p-3 bg-purple-600/10 border border-purple-500/30 rounded-lg text-base font-semibold text-slate-100 font-sans leading-6">{card.purple_team_analysis.split('\n\n')[0].slice(0, 200) + (card.purple_team_analysis.length > 200 ? '...' : '')}</motion.div>)}</AnimatePresence></motion.div></div>)}<div className="border-t border-slate-700/50" /><div className="px-6"><motion.div className="p-6 rounded-lg bg-slate-800/50 border border-blue-500/20 cursor-pointer select-none hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-shadow" onClick={() => toggleSection('deep')} role="button" tabIndex={0} aria-expanded={expandedSections.deep} aria-label={`Toggle Deep Analysis section for ${card.title}`} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') toggleSection('deep'); }} whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }}><div className="flex justify-between items-center font-sans font-bold text-xl mb-4"><div className="flex items-center gap-3"><motion.div className="p-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-400" whileHover={{ scale: 1.2, rotate: 360 }} transition={{ duration: 0.4, type: "spring", stiffness: 200 }}><Brain className="h-5 w-5 text-white" /></motion.div><span className="bg-gradient-to-r from-blue-400 to-blue-200 bg-clip-text text-transparent">Deep Analysis</span></div><motion.div animate={{ rotate: expandedSections.deep ? 180 : 0 }} transition={{ duration: 0.3, type: "spring", damping: 15, stiffness: 200 }}><ChevronDown className="h-5 w-5 text-blue-300" /></motion.div></div>{!expandedSections.deep && (<motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="p-3 bg-blue-600/10 border border-blue-500/30 rounded-lg text-base font-semibold text-slate-100 font-sans leading-6">{getTldr()}</motion.div>)}</motion.div></div><AnimatePresence initial={false}>{expandedSections.deep && (<motion.section key="deepContent" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.5, type: "spring", damping: 15, stiffness: 200 }}><div className="px-6 pb-6 space-y-6">{card.blue_team_analysis && (<div className="p-6 rounded-lg bg-blue-900/20 border border-blue-400/30"><h3 className="font-bold text-blue-300 mb-4 font-sans text-xl flex items-center gap-3"><Brain className="w-5 h-5" /><span>A.R.C. Analysis (Blue Team)</span></h3><div className="prose prose-invert prose-blue max-w-none whitespace-pre-wrap font-sans text-base leading-6 text-slate-100 break-words">{card.blue_team_analysis.split('\n').map((point, index) => (<p key={index} className="mb-2">{point}</p>))}</div></div>)}{card.red_team_analysis && (<div className="p-6 rounded-lg bg-rose-900/20 border border-rose-400/30"><h3 className="font-bold text-rose-300 mb-4 font-sans text-xl flex items-center gap-3"><Target className="w-5 h-5" /><span>Counter-Messaging (Red Team)</span></h3><div className="prose prose-invert prose-rose max-w-none whitespace-pre-wrap font-sans text-base leading-6 text-slate-100 break-words">{card.red_team_analysis.split('\n').map((point, index) => (<p key={index} className="mb-2">{point}</p>))}</div></div>)}</div></motion.section>)}</AnimatePresence><div className="border-t border-slate-700/50" /><div className="p-6 bg-slate-800/40 rounded-lg"><CommentSection comments={comments} articleId={card.id} /></div><CardFooter className="p-6"><div className="flex justify-between items-center w-full"><p className="text-xs text-slate-500 font-sans">{formattedDate || '...'}</p><div className="text-xs text-slate-500 font-mono">{card.directive || 'Standard Analysis'}</div></div></CardFooter></div>
                </Card>
            </div>
        </motion.div>
    );
};

const LoadingSpinner = () => ( <div className="flex justify-center items-center min-h-screen w-full"><div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-amber-300"></div></div>);
const ErrorMessage = ({ message, onRetry }) => ( <div className="flex justify-center items-center min-h-screen w-full"><div className="text-center p-4 bg-red-900/50 border border-red-700 rounded-md text-red-300 max-w-md"><p>{message}</p><button onClick={onRetry} className="mt-4 px-4 py-2 bg-amber-500 text-slate-900 font-bold rounded hover:bg-amber-400 transition-colors">Try Again</button></div></div>);

function FeedClient({ initialFeed, initialComments }) {
    const [feed, setFeed] = useState(initialFeed || []);
    const [loading, setLoading] = useState(false);
    
    // --- [FIBONACCI] Changed hasMore initial state logic ---
    const [hasMore, setHasMore] = useState((initialFeed || []).length > 0);
    const [error, setError] = useState(null);
    const observerTarget = useRef(null);

    // --- [FIBONACCI] State for the sequence and offset, using useRef for stability ---
    const fibState = useRef({ a: 1, b: 1, c: 2 });
    const offsetRef = useRef((initialFeed || []).length);


    const fetchMoreItems = useCallback(async () => {
        if (loading || !hasMore) return;
        setLoading(true);
        setError(null);
        
        // --- [FIBONACCI] Calculate the next fetch limit from our ref ---
        const limit = fibState.current.b;
        console.log(`Fetching ${limit} more stories, starting after offset ${offsetRef.current}`);

        try {
            const response = await fetch(`/api/get_feed?limit=${limit}&offset=${offsetRef.current}`);
            if (!response.ok) throw new Error(`API error! status: ${response.status}`);
            
            const newItems = await response.json();
            
            // --- [FIBONACCI] Stop if the API returns fewer items than we asked for ---
            if (newItems.length < limit) {
                setHasMore(false);
            }
            
            setFeed(prevFeed => [...prevFeed, ...newItems]);
            
            // --- [FIBONACCI] Update offset and the sequence for the next fetch ---
            offsetRef.current += newItems.length;
            const next_trib = fibState.current.a + fibState.current.b + fibState.current.c;
            fibState.current.a = fibState.current.b;
            fibState.current.b = fibState.current.c;
            fibState.current.c = next_trib;

        } catch (err) {
            console.error('Error fetching more feed items:', err);
            setError('Failed to load more stories. Please try again.');
        } finally {
            setLoading(false);
        }
    }, [loading, hasMore]); // Simplified dependency array

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0] && entries[0].isIntersecting && hasMore && !loading) {
                    fetchMoreItems();
                }
            },
            { rootMargin: '500px' }
        );

        const currentTarget = observerTarget.current;
        if (currentTarget) observer.observe(currentTarget);

        return () => {
            if (currentTarget) observer.unobserve(currentTarget);
        };
    }, [hasMore, loading, fetchMoreItems]);

    // --- [FIBONACCI] The new logic for attaching the ref to the *last* item ---
    // This ensures the observer is always at the end of the current feed.
    const lastItemRef = useCallback(node => {
        if (observerTarget.current) observerTarget.current = null;
        observerTarget.current = node;
    }, []);

    return (
        <div className="h-screen overflow-y-auto snap-y snap-mandatory">
            <AnimatePresence>
                {feed.map((card, index) => {
                    const cardComments = initialComments ? initialComments.filter(c => c.article_id === card.id) : [];
                    // Check if this is the last card to attach the ref
                    const isLastItem = index === feed.length - 1;
                    return (
                        <div key={card.id} ref={isLastItem ? lastItemRef : null}>
                            <IntelligenceCard card={card} comments={cardComments} />
                        </div>
                    );
                })}
            </AnimatePresence>
            
            {/* The observer target is now dynamically attached, but we keep a small div for safety */}
            <div className="w-full h-4" /> 

            {loading && <LoadingSpinner />}
            {error && <ErrorMessage message={error} onRetry={fetchMoreItems} />}
            {!hasMore && feed.length > 0 && (
                <div className="flex justify-center items-center min-h-screen w-full">
                    <div className="text-center py-8 text-slate-400 font-semibold">
                        <p>End of Feed</p>
                        <p className="text-sm mt-2">Viewed {feed.length} stories</p>
                    </div>
                </div>
            )}
        </div>
    );
}

export default React.memo(FeedClient);
