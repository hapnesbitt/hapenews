// Filename: /frontend/components/IntelligenceCard.js
// FINAL VERSION: Based on bak4 with corrected link logic for manual uploads.

'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Copy, Check, ExternalLink, ChevronDown, MessageSquare, BrainCircuit, Shield, Crosshair, Combine } from "lucide-react";
import { Button } from "@/components/ui/button";
import CommentSection from '@/components/CommentSection';
import ScoreExplanationModal from '@/components/ScoreExplanationModal';

// --- Helper: Text with "Read More" Accordion (Unchanged from your version) ---
const AccordionText = ({ text, characterLimit = 400 }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    if (!text || text.length <= characterLimit) {
        return <div className="prose prose-invert max-w-none text-slate-300 font-serif whitespace-pre-wrap"><p>{text}</p></div>;
    }
    const toggleExpansion = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsExpanded(!isExpanded);
    };
    const displayText = isExpanded ? text : `${text.slice(0, characterLimit)}...`;
    return (
        <div>
            <div className="prose prose-invert max-w-none text-slate-300 font-serif whitespace-pre-wrap"><p>{displayText}</p></div>
            <button onClick={toggleExpansion} className="text-amber-400 hover:text-amber-300 font-semibold mt-2 transition-colors">
                {isExpanded ? "Show Less" : "Read More"}
            </button>
        </div>
    );
};

// --- Helper: Holographic Score Gauge (Unchanged from your version) ---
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

// --- Reusable collapsible section component (Unchanged from your version) ---
const AnalysisSection = ({ title, icon, children, isExpanded, onToggle }) => {
    // ... (This component is unchanged from your bak4 version)
    return (
        <div className="border-t border-slate-700/50">
            <button onClick={onToggle} className="w-full flex justify-between items-center p-4 text-left hover:bg-slate-800/50 transition-colors">
                <div className="flex items-center gap-3">{icon}<h3 className="font-semibold text-slate-200">{title}</h3></div>
                <ChevronDown className={`h-5 w-5 text-slate-400 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
                {isExpanded && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: 'easeInOut' }} className="overflow-hidden">
                        <div className="prose prose-invert max-w-none text-slate-300 font-serif whitespace-pre-wrap p-4 pt-0">{children}</div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const IntelligenceCard = ({ card, comments }) => {
    const [hasCopied, setHasCopied] = useState(false);
    const [formattedDate, setFormattedDate] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [expandedSections, setExpandedSections] = useState({
        talkingPoints: false,
        deepAnalysis: false,
        blueTeam: false,
        redTeam: false,
        purpleTeam: false,
    });

    // --- FIX STARTS HERE: Added link handling logic ---
    const isManualUpload = card.source === 'Manual Upload';
    const articleUrl = `/article/${card.id}`;
    // If it's a manual upload, link to our site. Otherwise, link to the source.
    const sourceUrl = isManualUpload ? articleUrl : (card.sourceUrl || '#'); 
    // --- FIX ENDS HERE ---

    const dossier = useMemo(() => {
        if (!card?.dossier) return {};
        try { return typeof card.dossier === 'string' ? JSON.parse(card.dossier) : card.dossier; } 
        catch (e) { console.error("Failed to parse dossier:", e); return {}; }
    }, [card?.dossier]);

    useEffect(() => {
        if (card && card.timestamp) {
            setFormattedDate(new Date(card.timestamp).toLocaleString([], { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }));
        }
    }, [card]);

    const handleCopy = (e) => {
        e.stopPropagation();
        const score = dossier?.chimera_score || 0;
        const sourceContent = card.original_text || 'No original text available.';
        // FIX: Added your site's full article URL to the copy function
        const fullArticleUrl = `https://hapenews.mine.nu/article/${card.id}`;
        const fullText = `Source URL: ${card.sourceUrl || card.url}\n\n${sourceContent}\n\n---\nTitle: "${card.title}" (${card.source})\n\n---\nANALYSIS METADATA\nChimera Score: ${score.toFixed(4)}\nView this analysis at: ${fullArticleUrl}\nAnalyzed by HapEnews.`;
        navigator.clipboard.writeText(fullText);
        setHasCopied(true);
        setTimeout(() => setHasCopied(false), 2000);
    };
    
    const toggleSection = (section) => {
        setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
    };

    const score = dossier?.chimera_score || 0;
    const talkingPoints = dossier?.talking_points;
    const deepAnalysis = dossier?.deep_analysis;

    if (!card) return null;

    return (
        <>
            <ScoreExplanationModal isOpen={isModalOpen} onOpenChange={setIsModalOpen} />
            <motion.div initial={{ opacity: 0, y: 50, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.5, ease: "easeOut" }} className="w-full max-w-2xl mx-auto">
                <div className="group relative w-full h-full rounded-2xl overflow-hidden border border-slate-700/80 bg-slate-900/40 backdrop-blur-lg shadow-2xl shadow-black/30">
                    <div className="absolute inset-0 border-2 rounded-2xl border-transparent group-hover:border-amber-300/50 transition-colors duration-300 pointer-events-none z-10" />
                    
                    {/* FIX: Image link now uses the corrected sourceUrl */}
                    {card.imageUrl && (<a href={sourceUrl} target={isManualUpload ? "_self" : "_blank"} rel={isManualUpload ? undefined : "noopener noreferrer"}><div className="w-full h-64 bg-slate-950"><img src={card.imageUrl} alt={card.title} className="w-full h-full object-cover" /></div></a>)}

                    <div className="p-6">
                        <header className="flex justify-between items-start gap-4 mb-6">
                            <div className="flex-1">
                                {/* FIX: Title link now uses corrected sourceUrl and target */}
                                <a href={sourceUrl} target={isManualUpload ? "_self" : "_blank"} rel={isManualUpload ? undefined : "noopener noreferrer"}><h2 className="font-serif text-2xl font-bold text-slate-50 mb-2 cursor-pointer group-hover:text-amber-300 transition-colors hover:text-amber-300">{card.title}</h2></a>
                                
                                {/* FIX: Source link now uses corrected sourceUrl and target, and displays "Manual Upload" */}
                                <a href={sourceUrl} target={isManualUpload ? "_self" : "_blank"} rel={isManualUpload ? undefined : "noopener noreferrer"} className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-amber-400 transition-colors">
                                    <ExternalLink className="h-4 w-4" />
                                    <span>
                                        {isManualUpload 
                                            ? "Manual Upload" 
                                            : (card.source || (card.sourceUrl ? new URL(card.sourceUrl).hostname.replace('www.', '') : 'Source'))
                                        }
                                    </span>
                                </a>
                            </div>
                            <div className="flex items-center gap-4">
                                <button onClick={() => setIsModalOpen(true)} className="transition-transform duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-amber-400/50 rounded-full"><ChimeraScoreGauge score={score} /></button>
                                <Button variant="ghost" size="icon" onClick={handleCopy} className="text-slate-400 hover:text-white hover:bg-white/10">{hasCopied ? <Check className="text-emerald-400" /> : <Copy />}</Button>
                            </div>
                        </header>
                        <div className="space-y-2"><AccordionText text={card.original_text} /></div>
                    </div>
                    
                    {/* --- All Dossier and A.R.C. Sections are preserved from your original --- */}
                    {talkingPoints && Array.isArray(talkingPoints) && talkingPoints.length > 0 && (
                        <AnalysisSection title="Talking Points" icon={<MessageSquare className="h-5 w-5 text-amber-400" />} isExpanded={expandedSections.talkingPoints} onToggle={() => toggleSection('talkingPoints')}>
                           <ul className="list-disc pl-5 space-y-2">{talkingPoints.map((point, index) => ( <li key={index}>{point}</li> ))}</ul>
                        </AnalysisSection>
                    )}
                    {deepAnalysis && (
                         <AnalysisSection title="Deep Analysis" icon={<BrainCircuit className="h-5 w-5 text-amber-400" />} isExpanded={expandedSections.deepAnalysis} onToggle={() => toggleSection('deepAnalysis')}>
                            <AccordionText text={deepAnalysis} characterLimit={500} />
                        </AnalysisSection>
                    )}
                    {card.blue_team_analysis && (
                        <AnalysisSection title="Blue Team: Defensive Analysis" icon={<Shield className="h-5 w-5 text-blue-400" />} isExpanded={expandedSections.blueTeam} onToggle={() => toggleSection('blueTeam')}>
                           <AccordionText text={card.blue_team_analysis} characterLimit={500} />
                        </AnalysisSection>
                    )}
                     {card.red_team_analysis && (
                        <AnalysisSection title="Red Team: Counter-Messaging" icon={<Crosshair className="h-5 w-5 text-red-400" />} isExpanded={expandedSections.redTeam} onToggle={() => toggleSection('redTeam')}>
                           <AccordionText text={card.red_team_analysis} characterLimit={500} />
                        </AnalysisSection>
                    )}
                     {card.purple_team_analysis && (
                        <AnalysisSection title="Purple Team: Synthesis & Strategy" icon={<Combine className="h-5 w-5 text-purple-400" />} isExpanded={expandedSections.purpleTeam} onToggle={() => toggleSection('purpleTeam')}>
                           <AccordionText text={card.purple_team_analysis} characterLimit={500} />
                        </AnalysisSection>
                    )}

                    <div className="px-6 pb-6 pt-4"><CommentSection comments={comments} articleId={card.id} /></div>
                    <div className="border-t border-slate-700/50" />
                    <footer className="flex justify-between items-center text-xs text-slate-500 p-4"><span>{formattedDate}</span><span className="font-semibold uppercase tracking-wider">{card.directive}</span></footer>
                </div>
            </motion.div>
        </>
    );
};

export default IntelligenceCard;
