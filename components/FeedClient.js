// File: /frontend/components/FeedClient.js
// VERSION: Fibonacci Lazy Loading (Fixed Scroll)
// ✅ FIXED: Removed internal h-screen/overflow-y-auto that caused double scrollbars
// ✅ IMPROVED: Comments are now properly rendered below each IntelligenceCard

'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import IntelligenceCard from '@/components/IntelligenceCard';

const LoadingSpinner = () => (
  <div className="flex justify-center items-center py-12 w-full">
    <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-amber-300"></div>
  </div>
);

const ErrorMessage = ({ message, onRetry }) => (
  <div className="flex justify-center items-center py-12 w-full">
    <div className="text-center p-4 bg-red-900/50 border border-red-700 rounded-md text-red-300 max-w-md">
      <p>{message}</p>
      <button
        onClick={onRetry}
        className="mt-4 px-4 py-2 bg-amber-500 text-slate-900 font-bold rounded hover:bg-amber-400 transition-colors"
      >
        Try Again
      </button>
    </div>
  </div>
);

function FeedClient({ initialFeed, initialComments }) {
  const [feed, setFeed] = useState(initialFeed || []);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState((initialFeed || []).length > 0);
  const [error, setError] = useState(null);

  const observerTarget = useRef(null);

  // Fibonacci-like sequence for progressive loading
  const fibState = useRef({ a: 1, b: 1, c: 2 });
  const offsetRef = useRef((initialFeed || []).length);

  const fetchMoreItems = useCallback(async () => {
    if (loading || !hasMore) return;
    setLoading(true);
    setError(null);

    const limit = fibState.current.b;
    console.log(`Fetching ${limit} more stories, starting after offset ${offsetRef.current}`);

    try {
      const response = await fetch(`/api/get_feed?limit=${limit}&offset=${offsetRef.current}`);
      if (!response.ok) throw new Error(`API error! status: ${response.status}`);

      const newItems = await response.json();

      if (newItems.length < limit) setHasMore(false);

      setFeed(prevFeed => [...prevFeed, ...newItems]);

      offsetRef.current += newItems.length;
      const next_trib = fibState.current.a + fibState.current.b + fibState.current.c;
      fibState.current.a = fibState.current.b;
      fibState.current.b = fibState.current.c;
      fibState.current.c = next_trib;
    } catch (err) {
      console.error('Error fetching more feed items:', err);
      setError('Failed to load more stories. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [loading, hasMore]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0] && entries[0].isIntersecting && hasMore && !loading) {
          fetchMoreItems();
        }
      },
      { rootMargin: '500px' }
    );

    const currentTarget = observerTarget.current;
    if (currentTarget) observer.observe(currentTarget);

    return () => {
      if (currentTarget) observer.unobserve(currentTarget);
    };
  }, [hasMore, loading, fetchMoreItems]);

  // Attach the observer to the last item
  const lastItemRef = useCallback(node => {
    if (observerTarget.current) observerTarget.current = null;
    observerTarget.current = node;
  }, []);

  return (
    <div className="space-y-12">
      <AnimatePresence>
        {feed.map((card, index) => {
          const cardComments = initialComments
            ? initialComments.filter(c => c.article_id === card.id)
            : [];
          const isLastItem = index === feed.length - 1;

          return (
            <div key={card.id} ref={isLastItem ? lastItemRef : null} className="space-y-4">
              <IntelligenceCard card={card} comments={cardComments} />
              
              {/* Comments section */}
              {cardComments.length > 0 && (
                <div className="ml-6 border-l-2 border-slate-700 pl-4 text-slate-300 space-y-2">
                  {cardComments.map((comment) => (
                    <p key={comment.id} className="text-sm italic">
                      “{comment.text}”
                    </p>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </AnimatePresence>

      {loading && <LoadingSpinner />}
      {error && <ErrorMessage message={error} onRetry={fetchMoreItems} />}
      {!hasMore && feed.length > 0 && (
        <div className="flex justify-center items-center py-12 w-full">
          <div className="text-center text-slate-400 font-semibold">
            <p>End of Feed</p>
            <p className="text-sm mt-2">Viewed {feed.length} stories</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default React.memo(FeedClient);

