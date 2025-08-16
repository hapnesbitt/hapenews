// File: /frontend/components/DashboardClient.js
// FINAL CLEANED VERSION: All self-contained layout code has been removed.
// This component now relies on PageWrapper to provide the page's look and feel.

'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Shield, BookOpen, Layers, Send } from 'lucide-react';
import FeedClient from '@/components/FeedClient';
import { allDirectives } from '@/lib/utils';

export default function DashboardClient({ initialFeed, initialComments, pageTitle, isTopicPage = false }) {
    // We return a simple fragment because PageWrapper now provides the main div.
    return (
        <>
            {/* --- HEADER --- */}
            {/* This header is part of the content, so it stays. */}
            <motion.header 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col sm:flex-row justify-between items-center gap-6 py-8 px-6 sm:px-10 bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 rounded-2xl shadow-2xl shadow-black/40 mb-12" // Added mb-12 for spacing
            >
                <Link href="/" passHref>
                    <div className="flex items-center gap-4 cursor-pointer">
                        <motion.div whileHover={{ scale: 1.1, rotate: -5 }} className="p-3 rounded-lg bg-gradient-to-br from-amber-500/30 via-amber-400/20 to-yellow-500/30 border border-amber-400/60 shadow-lg">
                            <Shield className="h-8 w-8 text-amber-300" />
                        </motion.div>
                        <div className="text-left">
                            <h1 className="text-3xl sm:text-4xl font-black font-sans tracking-tight text-slate-50">
                                <span className="bg-gradient-to-r from-amber-300 to-yellow-300 bg-clip-text text-transparent">Ross Newsbitt</span>
                            </h1>
                            <p className="text-sm text-amber-400/80 font-sans font-medium tracking-wider uppercase mt-1">News Not Noise</p>
                        </div>
                    </div>
                </Link>
                <div className="flex items-center gap-4">
                    <Link href="/publish" passHref>
                        <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }} className="flex items-center gap-2 text-slate-300 font-serif font-medium bg-slate-800/60 backdrop-blur-sm rounded-lg border border-slate-600/40 shadow-lg px-4 py-2 cursor-pointer transition-colors hover:bg-slate-700/80">
                            <Send className="h-4 w-4 text-amber-400" />
                            <span>Publish</span>
                        </motion.div>
                    </Link>
                    <Link href="/about" passHref>
                        <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }} className="flex items-center gap-2 text-slate-300 font-serif font-medium bg-slate-800/60 backdrop-blur-sm rounded-lg border border-slate-600/40 shadow-lg px-4 py-2 cursor-pointer transition-colors hover:bg-slate-700/80">
                            <BookOpen className="h-4 w-4 text-cyan-400" />
                            <span>About</span>
                        </motion.div>
                    </Link>
                </div>
            </motion.header>

            {/* --- CONTEXTUAL SUB-HEADER (No changes needed) --- */}
            {isTopicPage && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.1 } }} className="text-center">
                    <h2 className="text-3xl sm:text-4xl font-black font-sans tracking-tight text-slate-100">{pageTitle}</h2>
                </motion.div>
            )}
            
            {/* --- FEED SECTION (No changes needed) --- */}
            {initialFeed.length > 0 ? (
                <FeedClient initialFeed={initialFeed} initialComments={initialComments} />
            ) : (
                <div className="text-center py-32 font-serif text-slate-400">
                    <p className="text-lg">No intelligence has been gathered for this category yet.</p>
                    <p className="text-sm mt-2">The scribe is still hunting...</p>
                </div>
            )}
        </>
    );
}
