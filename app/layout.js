// File: layout.js - Fixed version with proper mobile support
'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, BookOpen, Send, FileText, Mail, Menu, X } from 'lucide-react';
import { Source_Sans_3, Source_Serif_4 } from 'next/font/google';
import { cn } from "@/lib/utils";
import styles from './LayoutTheme.module.css';
import './globals.css';
import AdSense from '@/components/AdSense';

const fontSans = Source_Sans_3({ subsets: ["latin"], variable: "--font-sans" });
const fontSerif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif" });

const SidebarContent = ({ mainScrollRef, closeSidebar, isMobile = false }) => {
  const handleLogoClick = () => {
    if (mainScrollRef?.current) {
      mainScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
    if (closeSidebar) closeSidebar();
  };

  const handleLinkClick = () => {
    if (closeSidebar && isMobile) closeSidebar();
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
    <div className={`flex flex-col ${isMobile ? 'items-start' : 'items-center'} h-full`}>
      {/* Logo Section */}
      <div className={`${isMobile ? 'mb-8' : 'mb-6'}`}>
        <Link href="/" passHref>
          <div 
            onClick={handleLogoClick} 
            className={`flex ${isMobile ? 'flex-row gap-3' : 'flex-col gap-2'} items-center cursor-pointer text-center`}
          >
            <motion.div 
              whileHover={{ scale: 1.1, rotate: -5 }}
              className="rounded-lg bg-gradient-to-br from-white/20 via-white/10 to-white/5 p-3 shadow-lg border border-white/20 backdrop-blur-md"
            >
              <Shield className="h-8 w-8 text-amber-300" />
            </motion.div>
            <p className={`${styles.sidebarText} ${isMobile ? 'text-base' : 'text-[10px]'} font-bold uppercase tracking-wider text-amber-200/80`}>
              Learn To Be Free
            </p>
          </div>
        </Link>
      </div>

      {/* Navigation Links */}
      <nav className={`flex flex-col ${isMobile ? 'items-start gap-4 w-full' : 'items-center gap-6'}`}>
        {links.map((link, idx) =>
          link.divider ? (
            <div key={idx} className={`border-t border-white/20 ${isMobile ? 'w-full my-2' : 'w-1/2 my-2'}`} />
          ) : (
            <Link key={idx} href={link.href} passHref>
              <div
                onClick={handleLinkClick}
                className={cn(
                  styles.sidebarLink,
                  "flex items-center gap-3 cursor-pointer transition-all p-2 rounded-md hover:bg-white/10 backdrop-blur-sm",
                  isMobile ? "w-full" : ""
                )}
              >
                {link.icon}
                <span className="text-sm font-medium">{link.label}</span>
              </div>
            </Link>
          )
        )}
      </nav>
    </div>
  );
};

const MobileMenu = ({ isOpen, onClose, mainScrollRef }) => (
  <AnimatePresence>
    {isOpen && (
      <>
        {/* Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className={styles.mobileOverlay}
          onClick={onClose}
        />
        
        {/* Menu Panel */}
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: 0 }}
          exit={{ x: '-100%' }}
          transition={{ type: 'tween', duration: 0.3 }}
          className={styles.mobileMenu}
        >
          {/* Menu Header */}
          <div className={styles.mobileMenuHeader}>
            <h2 className="text-lg font-semibold text-white">Menu</h2>
            <button
              onClick={onClose}
              className={cn(styles.button, "p-2")}
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          
          {/* Menu Content */}
          <SidebarContent 
            mainScrollRef={mainScrollRef} 
            closeSidebar={onClose} 
            isMobile={true}
          />
        </motion.div>
      </>
    )}
  </AnimatePresence>
);

export default function RootLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const mainScrollRef = useRef(null);

  // Handle responsive behavior
  useEffect(() => {
    const checkIsDesktop = () => {
      const desktop = window.innerWidth >= 768;
      setIsDesktop(desktop);
      
      // Close mobile menu if switching to desktop
      if (desktop && isSidebarOpen) {
        setIsSidebarOpen(false);
      }
    };
    
    checkIsDesktop();
    window.addEventListener('resize', checkIsDesktop);
    return () => window.removeEventListener('resize', checkIsDesktop);
  }, [isSidebarOpen]);

  // Handle escape key for mobile menu
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isSidebarOpen) {
        setIsSidebarOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isSidebarOpen]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isSidebarOpen && !isDesktop) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isSidebarOpen, isDesktop]);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="description" content="Advanced analysis and strategic intelligence" />
        <title>Ross Newsbitt</title>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <AdSense />
      </head>
      <body className={cn(styles.wrapper, fontSans.variable, fontSerif.variable)}>
        {/* Desktop Sidebar */}
        {isDesktop && (
          <nav className={cn(
            styles.sidebar,
            "fixed top-0 left-0 z-40 flex h-full w-28 flex-col items-center justify-between py-8 shadow-xl"
          )}>
            <SidebarContent mainScrollRef={mainScrollRef} />
          </nav>
        )}

        {/* Mobile Menu Button */}
        {!isDesktop && (
          <button
            onClick={toggleSidebar}
            className={styles.menuToggle}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        )}

        {/* Mobile Menu */}
        {!isDesktop && (
          <MobileMenu 
            isOpen={isSidebarOpen} 
            onClose={() => setIsSidebarOpen(false)}
            mainScrollRef={mainScrollRef}
          />
        )}

        {/* Main Content */}
        <div className={`relative min-h-screen ${isDesktop ? 'md:pl-28' : ''}`}>
          <main ref={mainScrollRef} className={styles.mainContent}>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}

export const viewport = { 
  width: 'device-width', 
  initialScale: 1 
};
