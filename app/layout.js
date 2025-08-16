// File: /frontend/app/layout.js
// FINAL ARCHITECTURE v9: Implementing a programmatic "scroll to top"
// for the logo link to ensure it works reliably in all browsers.

'use client';

import React, { useState, useEffect, useRef } from 'react'; // Import useRef
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, BookOpen, Send, FileText, Mail, Menu, X } from 'lucide-react'; 
import { Source_Sans_3, Source_Serif_4 } from 'next/font/google';
import { cn } from "@/lib/utils";
import './globals.css';
import AdSense from '@/components/AdSense';

const fontSans = Source_Sans_3({ subsets: ["latin"], variable: "--font-sans" });
const fontSerif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif" });

// --- Reusable Sidebar Component ---
// [THE FIX] The component now accepts a ref to the main scrollable area.
const SidebarContent = ({ mainScrollRef }) => {
  
  // This function handles the click on the logo.
  const handleLogoClick = () => {
    // Check if the ref is connected to an element
    if (mainScrollRef.current) {
      // Command the element to scroll to the top smoothly.
      mainScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* [THE FIX] The Link still handles navigation, but the div now has an onClick handler. */}
      <Link href="/" passHref>
        <div onClick={handleLogoClick} className="flex flex-col items-center gap-2 cursor-pointer text-center">
          <motion.div whileHover={{ scale: 1.1, rotate: -5 }} className="rounded-lg bg-gradient-to-br from-amber-500/30 via-amber-400/20 to-yellow-500/30 p-3 shadow-lg border border-amber-400/60">
            <Shield className="h-8 w-8 text-amber-300" />
          </motion.div>
          <p className="max-w-full text-[10px] font-bold uppercase tracking-wider text-amber-200/80">Hap's News</p>
        </div>
      </Link>

      {/* ... The rest of the links are unchanged ... */}
      <div className="flex flex-col items-start md:items-center gap-8 w-full px-4 md:px-0">
        <Link href="/publish" passHref><div className="flex items-center gap-4 cursor-pointer text-slate-300 transition-colors hover:text-white"><Send className="h-6 w-6" /><span className="text-sm">Publish</span></div></Link>
        <Link href="/about" passHref><div className="flex items-center gap-4 cursor-pointer text-slate-300 transition-colors hover:text-white"><BookOpen className="h-6 w-6" /><span className="text-sm">About</span></div></Link>
        <div className="my-2 border-t border-slate-700 w-full md:w-1/2"></div>
        <Link href="/privacy" passHref><div className="flex items-center gap-4 cursor-pointer text-slate-400 transition-colors hover:text-white"><FileText className="h-6 w-6" /><span className="text-sm">Privacy</span></div></Link>
        <Link href="/terms" passHref><div className="flex items-center gap-4 cursor-pointer text-slate-400 transition-colors hover:text-white"><FileText className="h-6 w-6" /><span className="text-sm">Terms</span></div></Link>
        <Link href="/contact" passHref><div className="flex items-center gap-4 cursor-pointer text-slate-400 transition-colors hover:text-white"><Mail className="h-6 w-6" /><span className="text-sm">Contact</span></div></Link>
      </div>
      <div></div>
    </>
  );
};


export default function RootLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  
  // [THE FIX] Create the ref that will be attached to our main scrolling element.
  const mainScrollRef = useRef(null);

  useEffect(() => {
    const checkIsDesktop = () => setIsDesktop(window.innerWidth >= 768);
    checkIsDesktop();
    window.addEventListener('resize', checkIsDesktop);
    return () => window.removeEventListener('resize', checkIsDesktop);
  }, []);

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="description" content="Advanced analysis and strategic intelligence" />
        <title>Ross Newsbitt</title>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <AdSense />
      </head>
      <body className={cn("min-h-screen bg-background font-sans antialiased", fontSans.variable, fontSerif.variable)}>
        <div className="relative min-h-screen">
          {isDesktop ? (
            <nav className="fixed top-0 left-0 z-50 flex h-full w-24 flex-col items-center justify-between border-r border-slate-700/50 bg-slate-900/60 py-8 backdrop-blur-xl">
              <SidebarContent mainScrollRef={mainScrollRef} />
            </nav>
          ) : (
            <>
              <button onClick={() => setIsSidebarOpen(true)} className="fixed top-4 left-4 z-50 p-2 rounded-full bg-slate-800/50 text-slate-300 backdrop-blur-md transition-colors hover:bg-slate-700" aria-label="Open navigation menu"><Menu /></button>
              <AnimatePresence>{isSidebarOpen && (<><motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsSidebarOpen(false)} className="fixed inset-0 z-40 bg-black/60" /><motion.nav initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', stiffness: 300, damping: 30 }} className="fixed top-0 left-0 z-50 flex h-full w-64 flex-col justify-between border-r border-slate-700/50 bg-slate-900 py-8"><SidebarContent mainScrollRef={mainScrollRef} /><button onClick={() => setIsSidebarOpen(false)} className="absolute top-4 right-4 p-2 text-slate-400" aria-label="Close navigation menu"><X/></button></motion.nav></>)}</AnimatePresence>
            </>
          )}
          
          {/* [THE FIX] Attach the ref to the <main> element. */}
          <main ref={mainScrollRef} className={cn("h-screen overflow-y-auto", { "md:pl-24": isDesktop })}>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};
