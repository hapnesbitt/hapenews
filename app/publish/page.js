// Filename: /frontend/app/publish/page.js
// FINAL REFRACTORED VERSION: Uses PageWrapper and other components.

'use client';

// React and Next.js imports
import React, { useEffect, useState, useCallback, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

// UI and Animation imports
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { 
  Send, ArrowLeft, Loader, CheckCircle, XCircle, RefreshCw, Upload, 
  Sparkles, Zap, FileText, Link2, Image, Wand2, Star, Heart,
  Rocket, Globe, Coffee, Palette, Crown
} from 'lucide-react';

// Our new, refactored components
import ContentStats from '../../components/ContentStats';
import UploadArea from '../../components/UploadArea';
import StatusMessage from '../../components/StatusMessage';
import PageWrapper from '../../components/layout/PageWrapper'; // <-- The new layout wrapper

// Constants
const AUTOSAVE_KEY = 'hapenews.publish.draft';
const ALLOWED_FILE_TYPES = [
  'text/plain',
  'text/markdown', 
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

// NOTE: The 'particles' array is now removed from here, as it lives in PageWrapper.jsx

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

  // All the logic and useEffect hooks remain unchanged...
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

  // The return statement is now much cleaner.
  // The outer div, main tag, back button, and background effects are all gone from here.
  return (
    <PageWrapper showBackButton={true}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* Header with avatar and stats */}
          <div className="text-center mb-12">
            <motion.div
              className="inline-flex items-center gap-4 mb-6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", bounce: 0.5 }}
            >
              <Avatar className="h-16 w-16 border-4 border-purple-400/50 shadow-lg shadow-purple-500/25">
                <AvatarFallback className="bg-gradient-to-r from-purple-600 to-blue-600 text-white text-xl font-bold">
                  <Sparkles className="h-8 w-8" />
                </AvatarFallback>
              </Avatar>
              <div className="text-left">
                <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                  Create Magic
                </h1>
                <p className="text-slate-400 text-lg">Share your story with the world</p>
              </div>
            </motion.div>

            <div className="flex justify-center gap-6 mb-8">
              <motion.div whileHover={{ scale: 1.05 }} className="text-center">
                <Badge variant="outline" className="border-purple-400/50 text-purple-300 px-4 py-2">
                  <Star className="h-4 w-4 mr-2" />
                  Premium Experience
                </Badge>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} className="text-center">
                <Badge variant="outline" className="border-blue-400/50 text-blue-300 px-4 py-2">
                  <Zap className="h-4 w-4 mr-2" />
                  AI Powered
                </Badge>
              </motion.div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
            {/* Main form - takes up 3 columns */}
            <div className="xl:col-span-3">
              <Card className="border border-purple-500/20 bg-slate-900/40 backdrop-blur-xl shadow-2xl shadow-purple-500/10">
                <CardHeader className="border-b border-purple-500/20">
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <motion.div
                        className="p-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600"
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                      >
                        <Wand2 className="h-6 w-6 text-white" />
                      </motion.div>
                      <div>
                        <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                          Publish to the Feed
                        </h2>
                        <p className="text-slate-400 mt-1">Transform your ideas into something extraordinary</p>
                      </div>
                    </div>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              try {
                                const raw = localStorage.getItem(AUTOSAVE_KEY);
                                if (raw) {
                                  const { title: t, content: c, contentType: ct } = JSON.parse(raw);
                                  setTitle(t || '');
                                  setContent(c || '');
                                  setContentType(ct || 'text');
                                  setFile(null);
                                  if (fileInputRef.current) fileInputRef.current.value = '';
                                  setMessage('✨ Draft restored from the void!');
                                  setStatus('idle');
                                }
                              } catch (err) {
                                setMessage('🔍 No drafts found in the archives');
                                setStatus('error');
                              }
                            }}
                            className="border-purple-500/30 hover:border-purple-400/50"
                          >
                            <RefreshCw className="h-4 w-4 mr-2" />
                            Restore
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Restore your last saved draft</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </CardTitle>
                </CardHeader>

                <CardContent className="p-8">
                  <AnimatePresence>
                    {progress > 0 && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mb-6"
                      >
                        <Progress 
                          value={progress} 
                          className="h-2 bg-slate-800"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Title with character counter */}
                    <motion.div
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.1 }}
                    >
                      <Label htmlFor="title" className="text-lg font-semibold text-slate-200 flex items-center gap-2 mb-3">
                        <Crown className="h-5 w-5 text-yellow-400" />
                        Title
                      </Label>
                      <Input
                        id="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Give your masterpiece a name..."
                        className="bg-slate-800/50 border-slate-600/50 text-slate-100 text-lg h-14 focus:border-purple-400/50 focus:ring-purple-400/25"
                        disabled={status === 'loading' || status === 'success'}
                      />
                      <div className="flex justify-between items-center mt-2">
                        <span className="text-xs text-slate-500">Make it catchy and memorable</span>
                        <Badge variant="secondary" className="text-xs">
                          {title.length}/100
                        </Badge>
                      </div>
                    </motion.div>

                    {/* Enhanced tabs with icons */}
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      <Tabs value={contentType} onValueChange={setContentType} className="w-full">
                        <TabsList className="grid grid-cols-3 w-full max-w-md mx-auto bg-slate-800/50 p-1 h-14">
                          <TabsTrigger 
                            value="text" 
                            className="flex items-center gap-2 text-base data-[state=active]:bg-purple-600 data-[state=active]:text-white"
                          >
                            <FileText className="h-4 w-4" />
                            Text
                          </TabsTrigger>
                          <TabsTrigger 
                            value="url"
                            className="flex items-center gap-2 text-base data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                          >
                            <Link2 className="h-4 w-4" />
                            URL
                          </TabsTrigger>
                          <TabsTrigger 
                            value="file"
                            className="flex items-center gap-2 text-base data-[state=active]:bg-green-600 data-[state=active]:text-white"
                          >
                            <Upload className="h-4 w-4" />
                            File
                          </TabsTrigger>
                        </TabsList>

                        {/* Text tab with enhanced textarea */}
                        <TabsContent value="text" className="mt-8">
                          <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3 }}
                          >
                            <Label className="text-lg font-semibold text-slate-200 flex items-center gap-2 mb-3">
                              <Palette className="h-5 w-5 text-purple-400" />
                              Your Content
                            </Label>
                            <Textarea
                              value={content}
                              onChange={(e) => setContent(e.target.value)}
                              rows={16}
                              placeholder="Start writing something amazing... ✨"
                              className="bg-slate-800/30 border-slate-600/50 text-slate-100 font-mono text-base leading-relaxed focus:border-purple-400/50 focus:ring-purple-400/25 resize-none"
                              disabled={status === 'loading' || status === 'success'}
                            />
                            <div className="flex justify-between items-center mt-3">
                              <div className="flex gap-4 text-sm text-slate-400">
                                <span className="flex items-center gap-1">
                                  <Coffee className="h-4 w-4" />
                                  {wordCount} words
                                </span>
                                <span>{charCount} characters</span>
                              </div>
                              <Badge variant="outline" className="border-purple-400/30 text-purple-300">
                                Press Ctrl+Enter to submit
                              </Badge>
                            </div>
                          </motion.div>
                        </TabsContent>

                        {/* URL tab with validation */}
                        <TabsContent value="url" className="mt-8">
                          <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3 }}
                          >
                            <Label className="text-lg font-semibold text-slate-200 flex items-center gap-2 mb-3">
                              <Globe className="h-5 w-5 text-blue-400" />
                              Web URL
                            </Label>
                            <Input
                              value={content}
                              onChange={(e) => setContent(e.target.value)}
                              placeholder="https://example.com/amazing-article"
                              className="bg-slate-800/30 border-slate-600/50 text-slate-100 text-lg h-14 focus:border-blue-400/50 focus:ring-blue-400/25"
                              disabled={status === 'loading' || status === 'success'}
                            />
                            <div className="flex justify-between items-center mt-3">
                              <span className="text-sm text-slate-400">Share content from anywhere on the web</span>
                              {content && isProbablyUrl(content) && (
                                <Badge className="bg-green-600/20 text-green-300 border-green-500/30">
                                  <CheckCircle className="h-3 w-3 mr-1" />
                                  Valid URL
                                </Badge>
                              )}
                            </div>
                          </motion.div>
                        </TabsContent>

                        {/* Enhanced file upload (now using component) */}
                        <TabsContent value="file" className="mt-8">
                          <UploadArea 
                            file={file} 
                            onFileChange={handleFileChange}
                            disabled={status === 'loading' || status === 'success'}
                          />
                        </TabsContent>
                      </Tabs>
                    </motion.div>

                    {/* Status messages (now using component) */}
                    <StatusMessage status={status} message={message} />

                    {/* Form controls */}
                    <motion.div 
                      className="flex items-center justify-between pt-6 border-t border-slate-700/50"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                    >
                      <div className="flex items-center gap-4">
                        <div className="text-sm text-slate-400">
                          <span className="flex items-center gap-2">
                            <Heart className="h-4 w-4 text-pink-400" />
                            Autosaved: {autosavedAt ? new Date(autosavedAt).toLocaleTimeString() : '—'}
                          </span>
                        </div>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="sm" className="text-slate-400 hover:text-slate-200">
                              Clear All
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent className="bg-slate-900 border-slate-700">
                            <AlertDialogHeader>
                              <AlertDialogTitle>Clear everything?</AlertDialogTitle>
                              <AlertDialogDescription>
                                This will permanently delete your current draft and reset the form.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Keep it</AlertDialogCancel>
                              <AlertDialogAction 
                                onClick={() => {
                                  clearDraft();
                                  setTitle('');
                                  setMessage('✨ Fresh start! Your canvas is clean.');
                                  setStatus('idle');
                                }}
                                className="bg-red-600 hover:bg-red-700"
                              >
                                Clear All
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>

                      <div className="flex items-center gap-3">
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                          <Button
                            type="submit"
                            ref={submitBtnRef}
                            disabled={status === 'loading' || status === 'success'}
                            className="relative overflow-hidden bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold text-lg px-8 py-6 h-auto shadow-xl shadow-purple-500/25"
                          >
                            <motion.div
                              className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0"
                              initial={{ x: '-100%' }}
                              animate={status === 'loading' ? { x: '100%' } : { x: '-100%' }}
                              transition={{ 
                                repeat: status === 'loading' ? Infinity : 0,
                                duration: 1,
                                ease: "linear"
                              }}
                            />
                            <div className="relative flex items-center gap-3">
                              {status === 'loading' ? (
                                <Loader className="animate-spin h-5 w-5" />
                              ) : status === 'success' ? (
                                <CheckCircle className="h-5 w-5" />
                              ) : (
                                <Rocket className="h-5 w-5" />
                              )}
                              <span>
                                {status === 'loading' ? 'Creating Magic...' : 
                                 status === 'success' ? 'Published!' : 
                                 'Publish Now'}
                              </span>
                            </div>
                          </Button>
                        </motion.div>
                      </div>
                    </motion.div>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Right sidebar - enhanced preview and stats */}
            <div className="xl:col-span-1">
              <div className="space-y-6 sticky top-8">
                {/* Live preview card */}
                <motion.div
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <Card className="border border-blue-500/20 bg-slate-900/30 backdrop-blur-xl">
                    <CardHeader className="pb-4">
                      <CardTitle className="flex items-center gap-2 text-xl">
                        <Wand2 className="h-5 w-5 text-blue-400" />
                        Live Preview
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {title && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="p-3 bg-slate-800/50 rounded-lg border border-slate-700/50"
                          >
                            <h3 className="font-bold text-lg text-purple-300 mb-1">{title}</h3>
                            <div className="text-xs text-slate-500">Title Preview</div>
                          </motion.div>
                        )}
                        
                        <div className="p-4 bg-slate-800/30 rounded-lg border border-slate-700/30 min-h-[200px]">
                          {content.trim() ? (
                            <motion.div 
                              className="prose prose-invert prose-sm max-w-none"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ duration: 0.5 }}
                            >
                              {contentType === 'url' && isProbablyUrl(content.trim()) ? (
                                <div className="space-y-3">
                                  <div className="flex items-center gap-2 text-blue-400">
                                    <Link2 className="h-4 w-4" />
                                    <span className="text-sm font-medium">External Link</span>
                                  </div>
                                  <a 
                                    href={content.trim()} 
                                    target="_blank" 
                                    rel="noreferrer" 
                                    className="block p-3 bg-blue-600/10 border border-blue-500/30 rounded-lg hover:bg-blue-600/20 transition-colors"
                                  >
                                    <div className="text-blue-300 text-sm break-all">{content.trim()}</div>
                                  </a>
                                </div>
                              ) : contentType === 'file' && file ? (
                                <div className="space-y-3">
                                  <div className="flex items-center gap-2 text-green-400">
                                    <Upload className="h-4 w-4" />
                                    <span className="text-sm font-medium">File Upload</span>
                                  </div>
                                  <div className="p-4 bg-green-600/10 border border-green-500/30 rounded-lg">
                                    <div className="flex items-center gap-3">
                                      <div className="p-2 bg-green-600/20 rounded-lg">
                                        <FileText className="h-5 w-5 text-green-300" />
                                      </div>
                                      <div>
                                        <div className="text-green-300 font-medium text-sm">{file.name}</div>
                                        <div className="text-green-400/70 text-xs">
                                          {(file.size / 1024).toFixed(1)} KB • {file.type}
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              ) : (
                                <div className="space-y-2">
                                  {content.split('\n').slice(0, 10).map((line, i) => (
                                    <motion.p 
                                      key={i}
                                      initial={{ opacity: 0, x: -10 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      transition={{ delay: i * 0.05 }}
                                      className="text-slate-300 text-sm leading-relaxed"
                                    >
                                      {line || '\u00A0'}
                                    </motion.p>
                                  ))}
                                  {content.split('\n').length > 10 && (
                                    <div className="text-slate-500 text-xs italic">
                                      ... and {content.split('\n').length - 10} more lines
                                    </div>
                                  )}
                                </div>
                              )}
                            </motion.div>
                          ) : (
                            <div className="flex flex-col items-center justify-center h-full text-slate-500 text-center">
                              <motion.div
                                animate={{ 
                                  rotateY: [0, 360],
                                  scale: [1, 1.1, 1] 
                                }}
                                transition={{ 
                                  duration: 4,
                                  repeat: Infinity,
                                  ease: "easeInOut"
                                }}
                              >
                                <Image alt="Preview placeholder" className="h-12 w-12 mb-3 text-slate-600" />
                              </motion.div>
                              <p className="text-sm">Your preview will appear here</p>
                              <p className="text-xs mt-1">Start typing to see the magic ✨</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
               <ContentStats wordCount={wordCount} charCount={charCount} />
              </div>
            </div>
          </div>
        </motion.div>

      {/* The overlays stay outside the main content div, but inside the PageWrapper */}
      {/* Floating action button for mobile */}
      <motion.div 
        className="fixed bottom-8 right-8 z-40 md:hidden"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.8, type: "spring", bounce: 0.6 }}
      >
        <Button
          onClick={() => submitBtnRef.current?.click()}
          disabled={status === 'loading' || status === 'success'}
          className="h-16 w-16 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 shadow-2xl shadow-purple-500/50"
        >
          <Send className="h-6 w-6" />
        </Button>
      </motion.div>

      {/* Success confetti overlay */}
      <AnimatePresence>
        {showConfetti && (
          <motion.div
            className="fixed inset-0 pointer-events-none z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {Array.from({ length: 50 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -200, 400],
                  x: [0, Math.random() * 200 - 100],
                  rotate: [0, 360, 720],
                  scale: [0, 1, 0],
                }}
                transition={{
                  duration: 3,
                  ease: "easeOut",
                  delay: Math.random() * 0.5,
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Loading overlay */}
      <AnimatePresence>
        {status === 'loading' && (
          <motion.div
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="text-center"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              <motion.div
                className="w-24 h-24 border-4 border-purple-500/30 border-t-purple-500 rounded-full mx-auto mb-6"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
              <h3 className="text-2xl font-bold text-purple-300 mb-2">Processing Your Content</h3>
              <p className="text-slate-400">A.R.C. is working its magic...</p>
              <div className="mt-4 w-64 mx-auto">
                <Progress value={progress} className="h-2 bg-slate-800" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
}
