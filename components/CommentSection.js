// frontend/components/CommentSection.js
// FINAL VERSION: Now with special styling for AI-authored comments.

'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MessageSquare, Send, Clock, AlertCircle, Shield, BrainCircuit, Star } from 'lucide-react'; // <-- [NEW] Import new icons

function CommentSection({ comments = [], articleId }) {
  const [commentText, setCommentText] = useState('');
  const [localComments, setLocalComments] = useState(comments);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  // --- [NEW] Helper function to identify AI comments and provide styling ---
  const getAuthorStyle = (author) => {
    const isAI = author && author.startsWith('A.R.C.');
    if (!isAI) {
      return {
        icon: <MessageSquare className="h-4 w-4 text-amber-300" />,
        cardClass: 'bg-slate-900/40 border-slate-700/30',
        iconBgClass: 'bg-gradient-to-br from-amber-500/30 to-amber-600/30 border-amber-400/40',
        authorName: 'User'
      };
    }
    
    if (author.includes('Blue Team')) {
      return {
        icon: <Shield className="h-4 w-4 text-blue-300" />,
        cardClass: 'bg-blue-900/20 border-blue-500/20',
        iconBgClass: 'bg-gradient-to-br from-blue-500/30 to-blue-600/30 border-blue-400/40',
        authorName: 'A.R.C. Blue Team'
      };
    }
    if (author.includes('Red Team')) {
      return {
        icon: <BrainCircuit className="h-4 w-4 text-rose-300" />,
        cardClass: 'bg-rose-900/20 border-rose-500/20',
        iconBgClass: 'bg-gradient-to-br from-rose-500/30 to-rose-600/30 border-rose-400/40',
        authorName: 'A.R.C. Red Team'
      };
    }
    if (author.includes('Purple Team')) {
      return {
        icon: <Star className="h-4 w-4 text-purple-300" />,
        cardClass: 'bg-purple-900/20 border-purple-500/20',
        iconBgClass: 'bg-gradient-to-br from-purple-500/30 to-purple-600/30 border-purple-400/40',
        authorName: 'A.R.C. Purple Team'
      };
    }
    // Fallback for any other A.R.C. author
    return {
        icon: <MessageSquare className="h-4 w-4 text-slate-300" />,
        cardClass: 'bg-slate-800/50 border-slate-600/50',
        iconBgClass: 'bg-slate-700/50 border-slate-500/50',
        authorName: author
    };
  };

  const handleSubmitComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) { setError('Please enter a comment before submitting.'); return; }
    setIsSubmitting(true);
    setError('');
    try {
      const response = await fetch('/api/submit_comment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ article_id: articleId, comment_text: commentText.trim() }),
      });
      const data = await response.json();
      if (response.ok) {
        setLocalComments(prev => [...prev, data.comment]);
        setCommentText('');
        setError('');
      } else {
        setError(data.error || 'Failed to post comment. Please try again.');
      }
    } catch (err) {
      console.error('Error submitting comment:', err);
      setError('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatTimestamp = (timestamp) => {
    try {
      return new Date(timestamp).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch { return 'Recently'; }
  };

  return (
    <div className="border-t border-slate-700/50 pt-6">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 text-slate-300 hover:text-amber-300 transition-colors"
        >
          <MessageSquare className="h-5 w-5" />
          <span className="font-medium">{localComments.length} Comment{localComments.length !== 1 ? 's' : ''}</span>
          <motion.div animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: 0.2 }} className="ml-1">↓</motion.div>
        </button>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="space-y-4"
          >
            {/* Comment Form is unchanged */}
            <Card className="bg-slate-800/40 border-slate-700/40">
              <CardContent className="p-4">
                <form onSubmit={handleSubmitComment} className="space-y-4">
                  <div>
                    <textarea value={commentText} onChange={(e) => setCommentText(e.target.value)} placeholder="Share your thoughts on this article..." className="w-full p-3 bg-slate-900/60 border border-slate-600/40 rounded-lg text-slate-200 placeholder-slate-400 resize-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-all" rows={3} maxLength={500} disabled={isSubmitting} />
                    <div className="flex justify-between items-center mt-2"><span className="text-xs text-slate-400">{commentText.length}/500 characters</span></div>
                  </div>
                  {error && ( <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg p-3"><AlertCircle className="h-4 w-4 flex-shrink-0" /><span>{error}</span></motion.div>)}
                  <div className="flex justify-end"><Button type="submit" disabled={isSubmitting || !commentText.trim()} className="bg-amber-600/80 hover:bg-amber-500/80 text-white border-0 px-6">{isSubmitting ? (<div className="flex items-center gap-2"><div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" /><span>Posting...</span></div>) : (<div className="flex items-center gap-2"><Send className="h-4 w-4" /><span>Post Comment</span></div>)}</Button></div>
                </form>
              </CardContent>
            </Card>

            {/* --- [REFACTOR] Comments List now uses the new styling function --- */}
            <div className="space-y-3">
              <AnimatePresence mode="popLayout">
                {localComments.length === 0 ? (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-8 text-slate-400">
                    <MessageSquare className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p>No comments yet. Be the first to share your thoughts!</p>
                  </motion.div>
                ) : (
                  localComments.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp)).map((comment, index) => {
                    const style = getAuthorStyle(comment.author);
                    return (
                      <motion.div key={comment.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} layout>
                        <Card className={style.cardClass}>
                          <CardContent className="p-4">
                            <div className="flex items-start gap-3">
                              <div className={`w-8 h-8 rounded-full border flex items-center justify-center flex-shrink-0 ${style.iconBgClass}`}>
                                {style.icon}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-slate-200 leading-relaxed mb-2 whitespace-pre-wrap">{comment.text}</p>
                                <div className="flex items-center gap-4 text-xs text-slate-400">
                                   <div className="font-bold">{style.authorName}</div>
                                   <div className="flex items-center gap-2">
                                     <Clock className="h-3 w-3" />
                                     <span>{formatTimestamp(comment.timestamp)}</span>
                                   </div>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    )
                  })
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
export default React.memo(CommentSection);
