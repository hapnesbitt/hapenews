// Filename /frontend/components/IntelligenceCard.js
// V3 - THE FUSION (Complete Code): Our 100% working baseline with title link fix.
'use client';

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Shield, Copy, Check, ExternalLink, Brain, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import CommentSection from '@/components/CommentSection';
import ScoreExplanationModal from '@/components/ScoreExplanationModal';

// --- Helper: Holographic Score Gauge (Unchanged) ---
const ChimeraScoreGauge = ({ score }) => {
    const circumference = 2 * Math.PI * 20;
    const strokeDashoffset = circumference - (score * circumference);
    const scoreColor = score >= 0.75 ? '#6ee7b7' : score >= 0.4 ? '#fcd34d' : '#fda4af';
    return (
        <div className="relative h-16 w-16 flex items-center justify-center">
            <svg className="absolute inset-0" viewBox="0 0 48 48" style={{ transform: 'rotate(-90deg)' }}><circle cx="24" cy="24" r="20" stroke="#e2e8f0" strokeOpacity="0.1" strokeWidth="3" fill="transparent" /><motion.circle cx="24" cy="24" r="20" stroke={scoreColor} strokeWidth="3" fill="transparent" strokeLinecap="round" strokeDasharray={circumference} initial={{ strokeDashoffset: circumference }} animate={{ strokeDashoffset }} transition={{ duration: 1.5, ease: [0.43, 0.13, 0.23, 0.96] }} /></svg>
            <div className="absolute font-mono text-base font-bold" style={{ color: scoreColor, textShadow: `0 0 6px ${scoreColor}` }}>{Math.round(score * 100)}</div>
        </div>
    );
};

const IntelligenceCard = ({ card, comments }) => {
    const [hasCopied, setHasCopied] = useState(false);
    const [formattedDate, setFormattedDate] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [expandedSections, setExpandedSections] = useState({ purple: false, deep: false });

    useEffect(() => {
        if (card && card.timestamp) {
            setFormattedDate(new Date(card.timestamp).toLocaleString([], { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'}));
        }
    }, [card]);

    const handleCopy = (e) => {
        e.stopPropagation();
        const score = card.dossier?.chimera_score || card.dossier?.sentiment || 0;
        const sourceContent = card.original_text || 'No original text available.';
        const fullText = `Source URL: ${card.sourceUrl || card.url}\n\n${sourceContent}\n\n---\nTitle: "${card.title}" (${card.source})\n\n---\nANALYSIS METADATA\nChimera Score: ${score.toFixed(4)}\nView this analysis at: ${card.url}\nAnalyzed by HapEnews.`;
        navigator.clipboard.writeText(fullText);
        setHasCopied(true);
        setTimeout(() => setHasCopied(false), 2000);
    };

    const toggleSection = (section) => setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
    const truncateText = (text, limit = 1000) => text && text.length > limit ? text.slice(0, limit) + '...' : text;
    const score = card.dossier?.chimera_score || card.dossier?.sentiment || 0;
    const isManualUploadWithText = card.source === 'Manual Upload' && card.original_text;

    if (!card) return null;

    return (
        <>
            <ScoreExplanationModal isOpen={isModalOpen} onOpenChange={setIsModalOpen} />
            <motion.div initial={{ opacity: 0, y: 50, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.5, ease: "easeOut" }} className="w-full max-w-2xl mx-auto">
                <div className="group relative w-full h-full rounded-2xl overflow-hidden border border-slate-700/80 bg-slate-900/40 backdrop-blur-lg shadow-2xl shadow-black/30">
                    <div className="absolute inset-0 border-2 rounded-2xl border-transparent group-hover:border-amber-300/50 transition-colors duration-300 pointer-events-none z-10" />

                    {card.imageUrl && ( 
                        <a href={card.sourceUrl} target="_blank" rel="noopener noreferrer">
                            <div className="w-full h-64 bg-slate-950">
                                <img src={card.imageUrl} alt={card.title} className="w-full h-full object-cover" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                            </div>
                        </a> 
                    )}

                    <div className="p-6">
                        <header className="flex justify-between items-start gap-4 mb-6">
                            <div className="flex-1">
                                <a href={card.sourceUrl} target="_blank" rel="noopener noreferrer">
                                    <h2 className="font-serif text-2xl font-bold text-slate-50 mb-2 cursor-pointer group-hover:text-amber-300 transition-colors hover:text-amber-300">
                                        {card.title}
                                    </h2>
                                </a>
                                <a href={card.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-amber-400 transition-colors">
                                    <ExternalLink className="h-4 w-4" />
                                    <span>{card.source || (card.sourceUrl ? new URL(card.sourceUrl).hostname.replace('www.', '') : 'Source')}</span>
                                </a>
                            </div>
                            <div className="flex items-center gap-4">
                                <button onClick={() => setIsModalOpen(true)} className="transition-transform duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-amber-400/50 rounded-full">
                                    <ChimeraScoreGauge score={score} />
                                </button>
                                <Button variant="ghost" size="icon" onClick={handleCopy} className="text-slate-400 hover:text-white hover:bg-white/10">
                                    {hasCopied ? <Check className="text-emerald-400" /> : <Copy />}
                                </Button>
                            </div>
                        </header>

                        <div className="space-y-2">
                            {isManualUploadWithText ? (
                                <div className="prose prose-invert max-w-none text-slate-300 font-serif italic border-l-2 border-slate-700 pl-4">{truncateText(card.original_text, 350)}</div>
                            ) : (
                                <>
                                    {card.purple_team_analysis && (
                                        <div className="border-b border-slate-800 pb-2">
                                            <div onClick={() => toggleSection('purple')} className="flex justify-between items-center cursor-pointer p-2 rounded-md hover:bg-white/5 transition-colors">
                                                <div className="flex items-center gap-3 font-semibold text-slate-200"><Shield className="h-5 w-5 text-purple-400" />Key Talking Points</div>
                                                <motion.div animate={{ rotate: expandedSections.purple ? 180 : 0 }}><ChevronDown className="h-5 w-5 text-slate-400" /></motion.div>
                                            </div>
                                            <AnimatePresence>{expandedSections.purple && ( <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}><div className="prose prose-invert max-w-none text-sm text-slate-300 pt-2 pl-10 pr-4 whitespace-pre-wrap">{truncateText(card.purple_team_analysis)}</div></motion.div> )}</AnimatePresence>
                                        </div>
                                    )}
                                    <div className="pt-2">
                                        <div onClick={() => toggleSection('deep')} className="flex justify-between items-center cursor-pointer p-2 rounded-md hover:bg-white/5 transition-colors">
                                            <div className="flex items-center gap-3 font-semibold text-slate-200"><Brain className="h-5 w-5 text-sky-400" />Deep Analysis (Red/Blue Teams)</div>
                                            <motion.div animate={{ rotate: expandedSections.deep ? 180 : 0 }}><ChevronDown className="h-5 w-5 text-slate-400" /></motion.div>
                                        </div>
                                        <AnimatePresence>{expandedSections.deep && ( <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}><div className="pt-2 pl-10 pr-4 space-y-4">{card.blue_team_analysis && <div><h3 className="font-semibold text-blue-300">Blue Team Analysis</h3><p className="prose prose-invert max-w-none text-sm text-slate-300 whitespace-pre-wrap">{truncateText(card.blue_team_analysis)}</p></div>}{card.red_team_analysis && <div><h3 className="font-semibold text-red-300">Red Team Analysis</h3><p className="prose prose-invert max-w-none text-sm text-slate-300 whitespace-pre-wrap">{truncateText(card.red_team_analysis)}</p></div>}</div></motion.div> )}</AnimatePresence>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>

                    <div className="px-6 pb-6 pt-4"><CommentSection comments={comments} articleId={card.id} /></div>
                    <div className="border-t border-slate-700/50" />
                    <footer className="flex justify-between items-center text-xs text-slate-500 p-4"><span>{formattedDate}</span><span className="font-semibold uppercase tracking-wider">{card.directive}</span></footer>
                </div>
            </motion.div>
        </>
    );
};

export default IntelligenceCard;
