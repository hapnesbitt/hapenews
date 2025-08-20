// Filename: /frontend/app/publish/page.js
// FINAL VERSION (COMPLETE): With responsive layout fix for the publish button and hidden stats on mobile.
'use client';

import React, { useEffect, useState, useCallback, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { 
  Send, Loader, CheckCircle, XCircle, RefreshCw, Upload, 
  Sparkles, Zap, FileText, Link2, Image, Wand2, Star, Heart,
  Rocket, Globe, Coffee, Palette, Crown, BookOpen, Shield
} from 'lucide-react';
import ContentStats from '../../components/ContentStats';
import UploadArea from '../../components/UploadArea';
import StatusMessage from '../../components/StatusMessage';
import PageWrapper from '../../components/layout/PageWrapper';

const AUTOSAVE_KEY = 'hapenews.publish.draft';
const ALLOWED_FILE_TYPES = [
  'text/plain',
  'text/markdown', 
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

const Section = ({ title, children, gradient, icon, className = "" }) => (
  <div
    className={`p-8 rounded-2xl bg-slate-900/30 border ${gradient ?? 'border-amber-400/50'} backdrop-blur-2xl shadow-[0_0_20px_rgba(251,191,36,0.3)] transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(251,191,36,0.5)] animate-fade-in ${className}`}
  >
    <div className="flex items-center gap-4 mb-6">
      <div className="group relative">
        {icon}
        <div className="absolute inset-0 scale-0 group-hover:scale-110 transition-transform duration-300 origin-center opacity-0 group-hover:opacity-40 bg-amber-400/20 rounded-full"></div>
      </div>
      <h2 className="text-2xl font-bold text-slate-50 font-sans tracking-tight">{title}</h2>
    </div>
    <div className="prose prose-invert prose-lg max-w-none text-slate-200 font-serif leading-relaxed space-y-5">
      {children}
    </div>
  </div>
);

export default function PublishPage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [contentType, setContentType] = useState('text');
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');
  const [autosavedAt, setAutosavedAt] = useState(null);
  const [progress, setProgress] = useState(0);
  const [wordCount, setWordCount] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const submitBtnRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const words = content.trim().split(/\s+/).filter(word => word.length > 0).length;
    setWordCount(content.trim() === '' ? 0 : words);
    setCharCount(content.length);
  }, [content]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(AUTOSAVE_KEY);
      if (raw) {
        const { title: t, content: c, contentType: ct, at } = JSON.parse(raw);
        if (t) setTitle(t);
        if (c) setContent(c);
        if (ct) setContentType(ct);
        if (at) setAutosavedAt(at);
      }
    } catch (err) {
      console.warn('Failed to load draft:', err);
    }
  }, []);

  useEffect(() => {
    const id = setTimeout(() => {
      try {
        const payload = { title, content, contentType, at: new Date().toISOString() };
        localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(payload));
        setAutosavedAt(payload.at);
        setProgress(100);
        setTimeout(() => setProgress(0), 1000);
      } catch (err) {
        console.warn('Autosave failed:', err);
      }
    }, 3000);
    return () => clearTimeout(id);
  }, [title, content, contentType]);
  
  const clearDraft = useCallback(() => {
    localStorage.removeItem(AUTOSAVE_KEY);
    setAutosavedAt(null);
    setContent('');
    setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        if (submitBtnRef.current && !submitBtnRef.current.disabled) {
          submitBtnRef.current.click();
        }
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        clearDraft();
        setTitle('');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [clearDraft]);

  const handleFileChange = (selectedFile) => {
    if (selectedFile && ALLOWED_FILE_TYPES.includes(selectedFile.type)) {
      setFile(selectedFile);
      setContent(selectedFile.name);
      setMessage('File uploaded successfully! ✨');
      setStatus('idle');
    } else {
      setMessage('Oops! Please upload a supported file type (.txt, .md, .pdf, .docx)');
      setStatus('error');
      setFile(null);
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) { setStatus('error'); setMessage('✋ Hold up! We need a catchy title first.'); return; }
    if (contentType === 'text' && !content.trim()) { setStatus('error'); setMessage('📝 Content is required to create something amazing!'); return; }
    if (contentType === 'url' && (!content.trim() || !isProbablyUrl(content.trim()))) { setStatus('error'); setMessage('🔗 Please provide a valid URL (starting with http:// or https://)'); return; }
    if (contentType === 'file' && !file) { setStatus('error'); setMessage('📁 Please select a file to upload!'); return; }
    setStatus('loading');
    setMessage('🚀 Processing your content...');
    setProgress(0);
    const progressInterval = setInterval(() => { setProgress(prev => prev < 90 ? prev + Math.random() * 30 : prev); }, 200);
    try {
      const formData = new FormData();
      formData.append('title', title.trim());
      formData.append('content_type', contentType);
      if (contentType === 'file' && file) { formData.append('file', file); } else { formData.append('content', content.trim()); }
      const resp = await fetch('/api/submit_content', { method: 'POST', body: formData });
      const data = await resp.json();
      clearInterval(progressInterval);
      setProgress(100);
      if (!resp.ok) { throw new Error(data.error || 'Unknown error from server.'); }
      setStatus('success');
      setMessage('🎉 Amazing! Your content is now live and ready to inspire others!');
      setShowConfetti(true);
      clearDraft();
      setTitle('');
      setContent('');
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      setTimeout(() => {
        setShowConfetti(false);
        const redirectTo = data.redirectUrl || '/';
        router.push(redirectTo);
      }, 2000);
    } catch (err) {
      clearInterval(progressInterval);
      setProgress(0);
      console.error('Submit failed:', err);
      setStatus('error');
      setMessage(`😅 ${err.message || 'Something went wrong, but we\'re on it!'}`);
    }
  };
  
  function isProbablyUrl(s) {
    try {
      const u = new URL(s);
      return ['http:', 'https:'].includes(u.protocol);
    } catch (e) {
      return false;
    }
  }

  return (
    <PageWrapper>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <div className="flex flex-col items-center text-center space-y-6 py-10 animate-pulse-slow">
          <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-500/50 via-purple-500/40 to-blue-500/50 backdrop-blur-2xl border border-amber-400/60 shadow-[0_0_40px_rgba(251,191,36,0.5)] transition-all duration-500 hover:shadow-[0_0_60px_rgba(251,191,36,0.7)]">
            <Wand2 className="h-12 w-12 text-amber-300 animate-spin-slow" />
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black font-sans tracking-tight text-slate-50 drop-shadow-[0_0_10px_rgba(251,191,36,0.8)]">
            Create & Share
          </h1>
          <p className="text-xl md:text-2xl text-amber-300/90 font-serif italic drop-shadow-sm leading-relaxed">
            Transform your ideas into something extraordinary
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-purple-500 rounded-full animate-pulse"></div>
        </div>

        <AnimatePresence>
          {progress > 0 && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="w-full">
              <Progress value={progress} className="h-2 bg-slate-800/50 border border-amber-400/30 rounded-full overflow-hidden" />
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} className="space-y-12">
          <Section title="Title Your Creation" icon={<Crown className="w-8 h-8 text-amber-400 group-hover:animate-pulse" />} gradient="border-amber-400/50 hover:border-amber-300/50">
            <div className="space-y-4">
              <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Give your masterpiece a name..." className="bg-slate-800/30 border-slate-600/50 text-slate-100 text-lg h-14 focus:border-amber-400/50 focus:ring-amber-400/25 font-serif" disabled={status === 'loading' || status === 'success'} />
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-400 font-serif italic">Make it catchy and memorable</span>
                <Badge variant="outline" className="border-amber-400/30 text-amber-300 font-mono text-xs">{title.length}/100</Badge>
              </div>
            </div>
          </Section>

          <Section title="Choose Your Medium" icon={<Palette className="w-8 h-8 text-rose-400 group-hover:animate-spin-slow" />} gradient="border-rose-400/50 hover:border-rose-300/50">
            <div className="flex flex-wrap gap-4 justify-center">
              <motion.button type="button" onClick={() => setContentType('text')} className={`p-4 rounded-xl border-2 transition-all duration-300 flex items-center gap-3 font-serif ${contentType === 'text' ? 'border-amber-400 bg-amber-400/10 text-amber-300' : 'border-slate-600/50 hover:border-slate-500 text-slate-400 hover:text-slate-300'}`} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}><FileText className="h-5 w-5" />Write Text</motion.button>
              <motion.button type="button" onClick={() => setContentType('url')} className={`p-4 rounded-xl border-2 transition-all duration-300 flex items-center gap-3 font-serif ${contentType === 'url' ? 'border-blue-400 bg-blue-400/10 text-blue-300' : 'border-slate-600/50 hover:border-slate-500 text-slate-400 hover:text-slate-300'}`} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}><Link2 className="h-5 w-5" />Share URL</motion.button>
              <motion.button type="button" onClick={() => setContentType('file')} className={`p-4 rounded-xl border-2 transition-all duration-300 flex items-center gap-3 font-serif ${contentType === 'file' ? 'border-green-400 bg-green-400/10 text-green-300' : 'border-slate-600/50 hover:border-slate-500 text-slate-400 hover:text-slate-300'}`} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}><Upload className="h-5 w-5" />Upload File</motion.button>
            </div>
          </Section>

          {contentType === 'text' && (
            <Section title="Write Your Story" icon={<Sparkles className="w-8 h-8 text-purple-400 group-hover:animate-pulse" />} gradient="border-purple-400/50 hover:border-purple-300/50">
              <div className="space-y-4">
                <Textarea value={content} onChange={(e) => setContent(e.target.value)} rows={16} placeholder="Start writing something amazing... ✨" className="bg-slate-800/20 border-slate-600/50 text-slate-100 font-serif text-base leading-relaxed focus:border-purple-400/50 focus:ring-purple-400/25 resize-none" disabled={status === 'loading' || status === 'success'} />
                <div className="flex justify-between items-center">
                  <div className="flex gap-4 text-sm text-slate-400 font-serif"><span className="flex items-center gap-1"><Coffee className="h-4 w-4" />{wordCount} words</span><span>{charCount} characters</span></div>
                  <Badge variant="outline" className="border-purple-400/30 text-purple-300 font-mono text-xs">Press Ctrl+Enter to submit</Badge>
                </div>
              </div>
            </Section>
          )}

          {contentType === 'url' && (
            <Section title="Share from the Web" icon={<Globe className="w-8 h-8 text-blue-400 group-hover:animate-bounce" />} gradient="border-blue-400/50 hover:border-blue-300/50">
              <div className="space-y-4">
                <Input value={content} onChange={(e) => setContent(e.target.value)} placeholder="https://example.com/amazing-article" className="bg-slate-800/20 border-slate-600/50 text-slate-100 text-lg h-14 focus:border-blue-400/50 focus:ring-blue-400/25 font-mono" disabled={status === 'loading' || status === 'success'} />
                <div className="flex justify-between items-center"><span className="text-sm text-slate-400 font-serif italic">Share content from anywhere on the web</span>{content && isProbablyUrl(content) && (<Badge className="bg-green-600/20 text-green-300 border-green-500/30 font-serif"><CheckCircle className="h-3 w-3 mr-1" />Valid URL</Badge>)}</div>
              </div>
            </Section>
          )}

          {contentType === 'file' && (
            <Section title="Upload Your Document" icon={<Upload className="w-8 h-8 text-green-400 group-hover:animate-spin-slow" />} gradient="border-green-400/50 hover:border-green-300/50">
              <UploadArea file={file} onFileChange={handleFileChange} disabled={status === 'loading' || status === 'success'} />
            </Section>
          )}

          <StatusMessage status={status} message={message} />

          <Section title="Publish Controls" icon={<Rocket className="w-8 h-8 text-amber-400 group-hover:animate-bounce" />} gradient="border-amber-400/50 hover:border-amber-300/50">
            {/* ✅ THE RESPONSIVE FIX IS HERE */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="text-sm text-slate-400 font-serif"><span className="flex items-center gap-2"><Heart className="h-4 w-4 text-pink-400" />Autosaved: {autosavedAt ? new Date(autosavedAt).toLocaleTimeString() : '—'}</span></div>
                <AlertDialog>
                  <AlertDialogTrigger asChild><Button variant="ghost" size="sm" className="text-slate-400 hover:text-slate-200 font-serif">Clear All</Button></AlertDialogTrigger>
                  <AlertDialogContent className="bg-slate-900/95 border-slate-700 backdrop-blur-xl">
                    <AlertDialogHeader><AlertDialogTitle className="text-slate-50 font-sans">Clear everything?</AlertDialogTitle><AlertDialogDescription className="text-slate-400 font-serif">This will permanently delete your current draft and reset the form.</AlertDialogDescription></AlertDialogHeader>
                    <AlertDialogFooter><AlertDialogCancel className="font-serif">Keep it</AlertDialogCancel><AlertDialogAction onClick={() => { clearDraft(); setTitle(''); setMessage('✨ Fresh start! Your canvas is clean.'); setStatus('idle'); }} className="bg-red-600 hover:bg-red-700 font-serif">Clear All</AlertDialogAction></AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild><Button variant="ghost" size="sm" onClick={() => { try { const raw = localStorage.getItem(AUTOSAVE_KEY); if (raw) { const { title: t, content: c, contentType: ct } = JSON.parse(raw); setTitle(t || ''); setContent(c || ''); setContentType(ct || 'text'); setFile(null); if (fileInputRef.current) fileInputRef.current.value = ''; setMessage('✨ Draft restored from the void!'); setStatus('idle'); } } catch (err) { setMessage('🔍 No drafts found in the archives'); setStatus('error'); } }} className="text-slate-400 hover:text-slate-200 font-serif"><RefreshCw className="h-4 w-4 mr-2" />Restore</Button></TooltipTrigger>
                    <TooltipContent><p className="font-serif">Restore your last saved draft</p></TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button type="submit" ref={submitBtnRef} disabled={status === 'loading' || status === 'success'} className="relative overflow-hidden bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-900 font-bold text-lg px-8 py-6 h-auto shadow-xl shadow-amber-500/25 border border-amber-400/50 font-serif">
                  <motion.div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0" initial={{ x: '-100%' }} animate={status === 'loading' ? { x: '100%' } : { x: '-100%' }} transition={{ repeat: status === 'loading' ? Infinity : 0, duration: 1, ease: "linear" }} />
                  <div className="relative flex items-center gap-3">{status === 'loading' ? (<Loader className="animate-spin h-5 w-5" />) : status === 'success' ? (<CheckCircle className="h-5 w-5" />) : (<Rocket className="h-5 w-5" />)}<span>{status === 'loading' ? 'Creating Magic...' : status === 'success' ? 'Published!' : 'Publish to the World'}</span></div>
                </Button>
              </motion.div>
            </div>
          </Section>
        </form>

        {(title || content) && (
          <Section title="Live Preview" icon={<BookOpen className="w-8 h-8 text-blue-400 group-hover:animate-spin-slow" />} gradient="border-blue-400/50 hover:border-blue-300/50">
            <div className="space-y-4">
              {title && (<div className="p-4 bg-slate-800/30 rounded-lg border border-slate-700/50"><h3 className="font-bold text-xl text-amber-300 font-sans tracking-tight">{title}</h3><div className="text-xs text-slate-500 font-serif italic mt-1">Title Preview</div></div>)}
              <div className="p-6 bg-slate-800/20 rounded-lg border border-slate-700/30 min-h-[200px]">
                {content.trim() ? (<div className="prose prose-invert prose-sm max-w-none">{contentType === 'url' && isProbablyUrl(content.trim()) ? (<div className="space-y-3"><div className="flex items-center gap-2 text-blue-400 font-serif"><Link2 className="h-4 w-4" /><span className="text-sm font-medium">External Link</span></div><a href={content.trim()} target="_blank" rel="noreferrer" className="block p-3 bg-blue-600/10 border border-blue-500/30 rounded-lg hover:bg-blue-600/20 transition-colors"><div className="text-blue-300 text-sm break-all font-mono">{content.trim()}</div></a></div>) : contentType === 'file' && file ? (<div className="space-y-3"><div className="flex items-center gap-2 text-green-400 font-serif"><Upload className="h-4 w-4" /><span className="text-sm font-medium">File Upload</span></div><div className="p-4 bg-green-600/10 border border-green-500/30 rounded-lg"><div className="flex items-center gap-3"><div className="p-2 bg-green-600/20 rounded-lg"><FileText className="h-5 w-5 text-green-300" /></div><div><div className="text-green-300 font-medium text-sm font-serif">{file.name}</div><div className="text-green-400/70 text-xs font-mono">{(file.size / 1024).toFixed(1)} KB • {file.type}</div></div></div></div></div>) : (<div className="space-y-3">{content.split('\n').slice(0, 10).map((line, i) => (<p key={i} className="text-slate-300 text-sm leading-relaxed font-serif">{line || '\u00A0'}</p>))}{content.split('\n').length > 10 && (<div className="text-slate-500 text-xs italic font-serif">... and {content.split('\n').length - 10} more lines</div>)}</div>)}</div>) : (<div className="flex flex-col items-center justify-center h-full text-slate-500 text-center"><Image className="h-12 w-12 mb-3 text-slate-600" /><p className="text-sm font-serif">Your preview will appear here</p><p className="text-xs mt-1 font-serif italic">Start typing to see the magic ✨</p></div>)}
              </div>
            </div>
          </Section>
        )}

        {/* ✅ THE VISIBILITY FIX IS HERE */}
        <div className="hidden md:block">
          <ContentStats wordCount={wordCount} charCount={charCount} />
        </div>

        <footer className="text-center text-sm text-slate-400 pt-8 pb-4 border-t border-slate-700/50">
          <p className="font-serif">© {new Date().getFullYear()} HapEnews. Crafted with cosmic intent.{' '}<a href="https://github.com/hapnesbitt/hapenews" target="_blank" rel="noopener noreferrer" className="text-amber-300/90 hover:text-amber-200 transition-colors duration-300">Join the Expedition</a>.</p>
        </footer>
      </div>

      <motion.div className="fixed bottom-8 right-8 z-40 md:hidden" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.8, type: "spring", bounce: 0.6 }}>
        <Button onClick={() => submitBtnRef.current?.click()} disabled={status === 'loading' || status === 'success'} className="h-16 w-16 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 shadow-2xl shadow-amber-500/50 border border-amber-400/50"><Send className="h-6 w-6" /></Button>
      </motion.div>

      <AnimatePresence>
        {showConfetti && (
          <motion.div className="fixed inset-0 pointer-events-none z-50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {Array.from({ length: 50 }).map((_, i) => (
              <motion.div key={i} className="absolute w-3 h-3 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full" style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, }} animate={{ y: [0, -200, 400], x: [0, Math.random() * 200 - 100], rotate: [0, 360, 720], scale: [0, 1, 0], }} transition={{ duration: 3, ease: "easeOut", delay: Math.random() * 0.5, }} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {status === 'loading' && (
          <motion.div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 flex items-center justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="text-center p-8 rounded-2xl bg-slate-900/50 border border-amber-400/50 backdrop-blur-xl shadow-[0_0_40px_rgba(251,191,36,0.5)]" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}>
              <motion.div className="w-24 h-24 border-4 border-amber-500/30 border-t-amber-500 rounded-full mx-auto mb-6" animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} />
              <h3 className="text-2xl font-bold text-amber-300 mb-2 font-sans tracking-tight">Processing Your Content</h3>
              <p className="text-slate-400 font-serif italic">A.R.C. is working its magic...</p>
              <div className="mt-6 w-64 mx-auto"><Progress value={progress} className="h-2 bg-slate-800/50 border border-amber-400/30 rounded-full" /></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
}
