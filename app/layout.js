// File: /frontend/app/layout.js
// CORRECTED VERSION: Removed the accidental explanatory text.

'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, BookOpen, Send, FileText, Mail, Menu, X } from 'lucide-react';
import { Source_Sans_3, Source_Serif_4 } from 'next/font/google';
import { cn } from "@/lib/utils";
import './globals.css';
import AdSense from '@/components/AdSense';

const fontSans = Source_Sans_3({ subsets: ["latin"], variable: "--font-sans" });
const fontSerif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif" });

const SidebarContent = ({ mainScrollRef, closeSidebar }) => {
  const handleLogoClick = () => {
    if (mainScrollRef.current) mainScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    if (closeSidebar) closeSidebar();
  };

  const links = [
    { href: "/publish", icon: <Send className="h-6 w-6" />, label: "Publish" },
    { href: "/about", icon: <BookOpen className="h-6 w-6" />, label: "About" },
    { divider: true },
    { href: "/privacy", icon: <FileText className="h-6 w-6" />, label: "Privacy" },
    { href: "/terms", icon: <FileText className="h-6 w-6" />, label: "Terms" },
    { href: "/contact", icon: <Mail className="h-6 w-6" />, label: "Contact" },
  ];

  return (
    <>
      <Link href="/" passHref>
        <div onClick={handleLogoClick} className="flex flex-col items-center gap-2 cursor-pointer text-center">
          <motion.div whileHover={{ scale: 1.1, rotate: -5 }}
            className="rounded-lg bg-gradient-to-br from-white/20 via-white/10 to-white/5 p-3 shadow-lg border border-white/20 backdrop-blur-md">
            <Shield className="h-8 w-8 text-amber-300" />
          </motion.div>
          <p className="max-w-full text-[10px] font-bold uppercase tracking-wider text-amber-200/80">{`Hap's News`}</p>
        </div>
      </Link>

      <div className="flex flex-col items-start md:items-center gap-6 w-full px-4 md:px-0 mt-8">
        {links.map((link, idx) =>
          link.divider ? (
            <div key={idx} className="my-2 border-t border-white/20 w-full md:w-1/2"></div>
          ) : (
            <Link key={idx} href={link.href} passHref>
              <div
                onClick={closeSidebar}
                className="flex items-center gap-3 cursor-pointer text-slate-200 transition-all hover:text-white p-2 rounded-md hover:bg-white/10 backdrop-blur-sm">
                {link.icon}<span className="text-sm font-medium">{link.label}</span>
              </div>
            </Link>
          )
        )}
      </div>
    </>
  );
};

export default function RootLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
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
            <nav className="fixed top-0 left-0 z-50 flex h-full w-28 flex-col items-center justify-between border-r border-white/20 bg-white/10 backdrop-blur-md py-8 shadow-xl">
              <SidebarContent mainScrollRef={mainScrollRef} />
            </nav>
          ) : (
            <>
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="fixed top-4 left-4 z-50 p-2 rounded-full bg-white/20 text-slate-300 backdrop-blur-md hover:bg-white/30 transition-colors"
                aria-label="Open navigation menu">
                <Menu />
              </button>
              <AnimatePresence>
                {isSidebarOpen && (
                  <>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, transition: { duration: 0.2 } }}
                      onClick={() => setIsSidebarOpen(false)}
                      className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
                    />
                    <motion.nav
                      initial={{ x: '-100%' }}
                      animate={{ x: 0, transition: { type: 'spring', stiffness: 300, damping: 30 } }}
                      exit={{ x: '-100%' }}
                      transition={{ type: 'tween', ease: 'easeOut', duration: 0.3 }}
                      className="fixed top-0 left-0 z-50 flex h-full w-64 flex-col justify-between border-r border-white/20 bg-white/10 backdrop-blur-md py-8 shadow-xl"
                    >
                      <SidebarContent mainScrollRef={mainScrollRef} closeSidebar={() => setIsSidebarOpen(false)} />
                      <button
                        onClick={() => setIsSidebarOpen(false)}
                        className="absolute top-4 right-4 p-2 text-slate-300"
                        aria-label="Close navigation menu"
                      >
                        <X />
                      </button>
                    </motion.nav>
                  </>
                )}
              </AnimatePresence>
            </>
          )}
          <main ref={mainScrollRef} className={cn("h-screen overflow-y-auto", { "md:pl-28": isDesktop })}>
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
