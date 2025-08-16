'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Copy, Check, ExternalLink, Zap, Brain, Target, AlertTriangle, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

// --- THE ABSOLUTELY STUNNING AND NOW COLLAPSIBLE INTELLIGENCE CARD ---
const IntelligenceCard = ({ card, isCenter }) => {
    const cardRef = useRef(null);
    const [hasCopied, setHasCopied] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false);

    useEffect(() => {
        if (isCenter) {
            cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }, [isCenter]);

    const handleCopy = (e) => {
        e.stopPropagation(); // Prevent card from expanding when copying
        const fullText = `A.R.C. ANALYSIS (BLUE TEAM)\n\n${card.blue_team_analysis}\n\n---\n\nCOUNTER-MESSAGING PLAN (RED TEAM)\n\n${card.red_team_analysis}\n\n---\nSource: "${card.title}" (${card.source})\n${card.url}`;
        navigator.clipboard.writeText(fullText);
        setHasCopied(true);
        setTimeout(() => setHasCopied(false), 2000);
    };

    const getSentimentColor = (score) => {
        if (score >= 0.5) return 'text-emerald-300 drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]';
        if (score <= -0.5) return 'text-rose-300 drop-shadow-[0_0_8px_rgba(244,63,94,0.8)]';
        return 'text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.8)]';
    };

    const getSentimentGlow = (score) => {
        if (score >= 0.5) return 'bg-gradient-to-br from-emerald-500/30 via-emerald-400/20 to-emerald-600/30 border-emerald-400/60 shadow-[0_0_30px_rgba(16,185,129,0.4)]';
        if (score <= -0.5) return 'bg-gradient-to-br from-rose-500/30 via-rose-400/20 to-rose-600/30 border-rose-400/60 shadow-[0_0_30px_rgba(244,63,94,0.4)]';
        return 'bg-gradient-to-br from-amber-500/30 via-amber-400/20 to-amber-600/30 border-amber-400/60 shadow-[0_0_30px_rgba(251,191,36,0.4)]';
    };

    const sentiment = card.dossier?.sentiment || 0;

    const renderTldr = (text) => {
        if (!text) return "No analysis available.";
        return text.split(' ').slice(0, 30).join(' ') + '...';
    }

    return (
        <motion.div
            ref={cardRef}
            initial={{ opacity: 0, y: 40, scale: 0.9, rotateX: -15 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            transition={{
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
                type: "spring",
                damping: 20,
                stiffness: 100
            }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            className="group perspective-1000"
            onClick={() => setIsExpanded(!isExpanded)}
        >
            <Card className={`
                relative overflow-hidden transform-gpu cursor-pointer
                bg-gradient-to-br from-slate-900/40 via-slate-800/30 to-slate-900/40
                backdrop-blur-3xl border border-slate-700/50
                shadow-[0_8px_32px_rgba(0,0,0,0.8),0_0_0_1px_rgba(255,255,255,0.05)]
                hover:shadow-[0_20px_60px_rgba(0,0,0,0.9),0_0_100px_rgba(251,191,36,0.15)]
                transition-all duration-700 ease-out
                hover:scale-[1.02] hover:border-amber-500/40
                hover:-translate-y-2
                ${isCenter ? 'ring-2 ring-amber-500/70 shadow-[0_0_50px_rgba(251,191,36,0.3)]' : ''}
                before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/[0.02] before:to-transparent before:pointer-events-none
                after:absolute after:inset-0 after:bg-gradient-to-t after:from-black/20 after:to-transparent after:pointer-events-none
            `}>
                {/* Animated holographic overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />

                {/* Floating particles effect */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-4 left-8 w-1 h-1 bg-amber-400/60 rounded-full animate-pulse" />
                    <div className="absolute top-12 right-16 w-0.5 h-0.5 bg-blue-400/40 rounded-full animate-pulse delay-300" />
                    <div className="absolute bottom-8 left-12 w-0.5 h-0.5 bg-rose-400/40 rounded-full animate-pulse delay-700" />
                </div>

                <CardHeader className="relative z-10 bg-gradient-to-r from-slate-900/60 via-slate-800/40 to-slate-900/60 backdrop-blur-2xl border-b border-slate-700/40">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                        <div className="flex-1 min-w-0 space-y-3">
                            <CardTitle className="text-xl font-bold text-slate-100 font-serif leading-tight group-hover:text-amber-100 transition-colors duration-500 drop-shadow-lg">
                                {card.title}
                            </CardTitle>
                             <div className="flex items-center gap-3">
                                <a
                                    href={card.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={(e) => e.stopPropagation()} // Prevent card from expanding when clicking link
                                    className="
                                        inline-flex items-center gap-2 group/link
                                        text-sm font-semibold font-sans
                                        text-amber-300 hover:text-amber-100
                                        bg-gradient-to-r from-amber-500/20 via-amber-400/15 to-yellow-500/20
                                        hover:from-amber-400/30 hover:via-amber-300/25 hover:to-yellow-400/30
                                        border border-amber-500/50 hover:border-amber-400/80
                                        px-4 py-2 rounded-xl
                                        backdrop-blur-xl
                                        transition-all duration-400 ease-out
                                        hover:shadow-[0_0_30px_rgba(251,191,36,0.6)]
                                        hover:scale-105 hover:-translate-y-0.5
                                        active:scale-95
                                        font-mono text-xs tracking-wider uppercase
                                    "
                                >
                                    <ExternalLink className="h-3.5 w-3.5 opacity-80 group-hover/link:opacity-100 group-hover/link:rotate-12 transition-all duration-300" />
                                    <span className="drop-shadow-sm">{card.source}</span>
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/link:translate-x-full transition-transform duration-500" />
                                </a>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <Button
                                variant="ghost"
                                size="icon"
                                className="
                                    h-12 w-12
                                    backdrop-blur-2xl bg-slate-800/40
                                    hover:bg-slate-700/60 hover:scale-110
                                    border border-slate-600/40 hover:border-amber-500/60
                                    transition-all duration-400 ease-out
                                    shadow-lg hover:shadow-[0_0_25px_rgba(251,191,36,0.4)]
                                    group-hover:rotate-12
                                "
                                onClick={handleCopy}
                            >
                                <motion.div
                                    animate={hasCopied ? { rotate: 360, scale: 1.3 } : { rotate: 0, scale: 1 }}
                                    transition={{ duration: 0.5, type: "spring" }}
                                >
                                    {hasCopied ?
                                        <Check className="h-5 w-5 text-emerald-400 drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]"/> :
                                        <Copy className="h-5 w-5 text-slate-300 group-hover:text-amber-300 transition-colors duration-300"/>
                                    }
                                </motion.div>
                            </Button>

                            <motion.div
                                className={`
                                    flex-shrink-0 font-mono text-2xl font-black
                                    ${getSentimentColor(sentiment)}
                                    ${getSentimentGlow(sentiment)}
                                    px-5 py-3 rounded-2xl backdrop-blur-2xl
                                    border-2 shadow-2xl
                                    transform hover:scale-110 transition-all duration-400
                                    cursor-default relative overflow-hidden
                                `}
                                whileHover={{ y: -2 }}
                                transition={{ type: "spring", stiffness: 400 }}
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-700" />
                                <span className="relative z-10">{sentiment.toFixed(4)}</span>
                            </motion.div>
                        </div>
                    </div>
                </CardHeader>
                <AnimatePresence initial={false}>
                    {isExpanded && (
                        <motion.section
                            key="content"
                            initial="collapsed"
                            animate="open"
                            exit="collapsed"
                            variants={{
                                open: { opacity: 1, height: "auto" },
                                collapsed: { opacity: 0, height: 0 }
                            }}
                            transition={{ duration: 0.8, ease: [0.04, 0.62, 0.23, 0.98] }}
                        >
                <CardContent className="space-y-8 p-8 relative z-10">
                <motion.div
                        className="
                            p-6 sm:p-8 rounded-2xl
                            bg-gradient-to-br from-blue-600/20 via-blue-500/15 to-cyan-600/20
                            backdrop-blur-2xl
                            border border-blue-400/50
                            shadow-[0_8px_32px_rgba(59,130,246,0.3)]
                            hover:shadow-[0_16px_48px_rgba(59,130,246,0.4)]
                            transition-all duration-500 ease-out
                            hover:border-blue-300/70 hover:-translate-y-1
                            group/blue relative overflow-hidden
                        "
                        whileHover={{ scale: 1.01 }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400/10 to-transparent -translate-x-full group-hover/blue:translate-x-full transition-transform duration-1000" />

                        <h3 className="font-bold text-blue-200 mb-6 font-sans text-xl sm:text-2xl flex items-center gap-3 group-hover/blue:text-blue-100 transition-colors drop-shadow-lg">
                            <div className="p-2 rounded-lg bg-blue-500/30 backdrop-blur-sm">
                                <Brain className="w-5 h-5 sm:w-6 sm:h-6 text-blue-300 drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                            </div>
                            <span className="tracking-wide">A.R.C. Analysis (Blue Team)</span>
                        </h3>

                        {/* ENHANCED TEXT CONTAINER */}
                        <div className="relative">
                            {/* Subtle text glow background */}
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/[0.02] via-transparent to-blue-50/[0.01] rounded-xl pointer-events-none" />

                            <div className="relative prose prose-invert prose-blue max-w-none">
                                <p className="
                                    whitespace-pre-wrap
                                    font-serif font-light
                                    text-slate-50/95
                                    group-hover/blue:text-slate-50
                                    transition-all duration-500
                                    tracking-wide
                                    selection:bg-blue-400/30 selection:text-blue-100

                                    /* Enhanced readability improvements */
                                    [text-shadow:0_1px_2px_rgba(0,0,0,0.8)]
                                    group-hover/blue:[text-shadow:0_1px_3px_rgba(0,0,0,0.9),0_0_8px_rgba(59,130,246,0.15)]

                                    /* Responsive font sizing */
                                    text-[15px] sm:text-[17px] md:text-[18px] lg:text-[20px] xl:text-[22px]

                                    /* Better line spacing for different screen sizes */
                                    leading-[1.6] sm:leading-[1.65] md:leading-[1.7] lg:leading-[1.75]

                                    /* Improved paragraph spacing */
                                    [&>*+*]:mt-4 sm:[&>*+*]:mt-5 lg:[&>*+*]:mt-6

                                    /* Better text contrast on large screens */
                                    lg:text-slate-50/98

                                    /* Subtle animation on scroll/hover */
                                    transition-all duration-700 ease-out
                                ">
                                    {card.blue_team_analysis}
                                </p>
                            </div>
                        </div>
                    </motion.div>
                    <motion.div
                        className="
                            p-6 sm:p-8 rounded-2xl
                            bg-gradient-to-br from-rose-600/20 via-rose-500/15 to-red-600/20
                            backdrop-blur-2xl
                            border border-rose-400/50
                            shadow-[0_8px_32px_rgba(244,63,94,0.3)]
                            hover:shadow-[0_16px_48px_rgba(244,63,94,0.4)]
                            transition-all duration-500 ease-out
                            hover:border-rose-300/70 hover:-translate-y-1
                            group/red relative overflow-hidden
                        "
                        whileHover={{ scale: 1.01 }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-rose-400/10 to-transparent -translate-x-full group-hover/red:translate-x-full transition-transform duration-1000" />

                        <h3 className="font-bold text-rose-200 mb-6 font-sans text-xl sm:text-2xl flex items-center gap-3 group-hover/red:text-rose-100 transition-colors drop-shadow-lg">
                            <div className="p-2 rounded-lg bg-rose-500/30 backdrop-blur-sm">
                                <Target className="w-5 h-5 sm:w-6 sm:h-6 text-rose-300 drop-shadow-[0_0_8px_rgba(244,63,94,0.8)]" />
                            </div>
                            <span className="tracking-wide">Counter-Messaging Plan (Red Team)</span>
                        </h3>

                        {/* ENHANCED TEXT CONTAINER */}
                        <div className="relative">
                            {/* Subtle text glow background */}
                            <div className="absolute inset-0 bg-gradient-to-br from-rose-50/[0.02] via-transparent to-rose-50/[0.01] rounded-xl pointer-events-none" />

                            <div className="relative prose prose-invert prose-rose max-w-none">
                                <p className="
                                    whitespace-pre-wrap
                                    font-serif font-light
                                    text-slate-50/95
                                    group-hover/red:text-slate-50
                                    transition-all duration-500
                                    tracking-wide
                                    selection:bg-rose-400/30 selection:text-rose-100

                                    /* Enhanced readability improvements */
                                    [text-shadow:0_1px_2px_rgba(0,0,0,0.8)]
                                    group-hover/red:[text-shadow:0_1px_3px_rgba(0,0,0,0.9),0_0_8px_rgba(244,63,94,0.15)]

                                    /* Responsive font sizing */
                                    text-[15px] sm:text-[17px] md:text-[18px] lg:text-[20px] xl:text-[22px]

                                    /* Better line spacing for different screen sizes */
                                    leading-[1.6] sm:leading-[1.65] md:leading-[1.7] lg:leading-[1.75]

                                    /* Improved paragraph spacing */
                                    [&>*+*]:mt-4 sm:[&>*+*]:mt-5 lg:[&>*+*]:mt-6

                                    /* Better text contrast on large screens */
                                    lg:text-slate-50/98

                                    /* Subtle animation on scroll/hover */
                                    transition-all duration-700 ease-out
                                ">
                                    {card.red_team_analysis}
                                </p>
                            </div>
                        </div>
                    </motion.div>

                </CardContent>
                </motion.section>
                    )}
                </AnimatePresence>
                <CardFooter className="
                    relative z-10 p-6
                    border-t border-slate-700/50
                    bg-gradient-to-r from-slate-900/50 via-slate-800/30 to-slate-900/50
                    backdrop-blur-2xl
                ">
                    <div className="flex justify-between items-center w-full">
                    <p className="text-xs text-slate-400/90 font-sans font-medium tracking-wide">
                        Published: {new Date(card.timestamp).toLocaleString()}
                    </p>
                    <div className="flex items-center gap-2 text-amber-400/80">
                       <span>{isExpanded ? 'Collapse' : 'Expand'}</span>
                        <motion.div animate={{ rotate: isExpanded ? 180 : 0}} transition={{duration: 0.5}}>
                        <ChevronDown className="h-4 w-4" />
                        </motion.div>
                    </div>
                    </div>
                </CardFooter>
            </Card>
        </motion.div>
    );
};
// --- THE ABSOLUTELY GORGEOUS DASHBOARD ---
export default function Dashboard() {
    const [feed, setFeed] = useState([]);
    const [centerIndex, setCenterIndex] = useState(-1);
    const [isLoading, setIsLoading] = useState(true);
    const prevFeedLength = useRef(0);

    useEffect(() => {
        const fetchFeed = async () => {
            try {
                const res = await fetch('/api/get_feed');
                if (res.ok) {
                    const data = await res.json();
                    setFeed(data.sort((a, b) => (b.dossier?.sentiment || 0) - (a.dossier?.sentiment || 0)));
                    setIsLoading(false);
                }
            } catch (error) {
                console.error("Failed to fetch feed:", error);
                setIsLoading(false);
            }
        };
        fetchFeed();
        const interval = setInterval(fetchFeed, 15 * 1000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (feed.length === 0) return;
        if (prevFeedLength.current === 0) {
            let closestIndex = 0;
            let minDiff = Infinity;
            feed.forEach((item, index) => {
                const diff = Math.abs(item.dossier?.sentiment || 0);
                if (diff < minDiff) {
                    minDiff = diff;
                    closestIndex = index;
                }
            });
            setCenterIndex(closestIndex);
        } else if (feed.length > prevFeedLength.current) {
            const oldIds = new Set(feed.slice(1).map(item => item.id));
            const newIndex = feed.findIndex(item => !oldIds.has(item.id));
            if (newIndex !== -1) {
                setCenterIndex(newIndex);
            }
        }
        prevFeedLength.current = feed.length;
    }, [feed]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black relative overflow-hidden">
            {/* Epic animated background */}
            <div className="absolute inset-0">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(251,191,36,0.1),transparent_50%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.08),transparent_50%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_40%,rgba(244,63,94,0.06),transparent_50%)]" />

                {/* Floating orbs */}
                <motion.div
                    className="absolute top-20 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl"
                    animate={{
                        x: [0, 100, 0],
                        y: [0, -50, 0],
                        scale: [1, 1.1, 1]
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
                <motion.div
                    className="absolute bottom-20 right-1/4 w-96 h-96 bg-blue-500/8 rounded-full blur-3xl"
                    animate={{
                        x: [0, -80, 0],
                        y: [0, 60, 0],
                        scale: [1, 0.9, 1]
                    }}
                    transition={{
                        duration: 25,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 10
                    }}
                />
            </div>

            <main className="relative z-10 container mx-auto p-6 sm:p-8 md:p-12 space-y-12">
                <motion.header
                    className="
                        flex justify-between items-center py-8 px-10
                        border border-slate-700/60
                        backdrop-blur-3xl bg-gradient-to-r from-slate-900/50 via-slate-800/40 to-slate-900/50
                        rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.8),0_0_0_1px_rgba(255,255,255,0.05)]
                        hover:shadow-[0_20px_60px_rgba(0,0,0,0.9),0_0_100px_rgba(251,191,36,0.1)]
                        transition-all duration-700 ease-out
                        relative overflow-hidden
                    "
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, type: "spring" }}
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent -translate-x-full hover:translate-x-full transition-transform duration-1000" />

                    <div className="flex items-center gap-6 relative z-10">
                        <motion.div
                            className="
                                p-4 rounded-2xl
                                bg-gradient-to-br from-amber-500/30 via-amber-400/20 to-yellow-500/30
                                backdrop-blur-2xl border border-amber-400/60
                                shadow-[0_0_30px_rgba(251,191,36,0.4)]
                            "
                            whileHover={{
                                scale: 1.1,
                                rotate: 360,
                                boxShadow: "0 0 50px rgba(251,191,36,0.6)"
                            }}
                            transition={{
                                type: "spring",
                                stiffness: 300,
                                duration: 0.6
                            }}
                        >
                            <Shield className="h-8 w-8 text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
                        </motion.div>
                        <div>
                            <h1 className="text-4xl font-black font-sans tracking-tight text-slate-100 drop-shadow-2xl">
                                <span className="bg-gradient-to-r from-amber-300 via-amber-200 to-yellow-300 bg-clip-text text-transparent">
                                    VADER 1000
                                </span>
                            </h1>
                            <div className="text-sm text-amber-400/80 font-sans font-medium tracking-wider uppercase mt-1">
                                Advanced Reconnaissance & Counter-intelligence
                            </div>
                        </div>
                    </div>

                    <motion.div
                        className="
                            text-base text-slate-300 font-serif font-medium italic
                            bg-gradient-to-r from-slate-800/60 via-slate-700/40 to-slate-800/60
                            backdrop-blur-2xl px-8 py-4 rounded-2xl
                            border border-slate-600/40 shadow-lg
                            relative overflow-hidden
                        "
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-700" />
                        <span className="relative z-10">An Epistemic Arena</span>
                    </motion.div>
                </motion.header>

                {isLoading ? (
                    <motion.div
                        className="flex justify-center items-center py-32"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        <div className="flex items-center gap-4 text-slate-300 font-serif text-lg">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                            >
                                <Zap className="h-6 w-6 text-amber-400" />
                            </motion.div>
                            Loading intelligence feed...
                        </div>
                    </motion.div>
                ) : (
                    <div className="space-y-12">
                        <AnimatePresence mode="popLayout">
                            {feed.map((card, index) => (
                                <IntelligenceCard
                                    key={card.id}
                                    card={card}
                                    isCenter={index === centerIndex}
                                />
                            ))}
                        </AnimatePresence>
                    </div>
                )}
            </main>
        </div>
    );
}
