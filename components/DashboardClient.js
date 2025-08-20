// File: /frontend/components/DashboardClient.js
// THE FINAL UPGRADE: Introduces a master container to give the feed "gravitas" and a defined space.

'use client';

import React from 'react';
import FeedClient from '@/components/FeedClient';

function DashboardClient({ initialFeed, initialComments }) {
  return (
    <>
      {initialFeed.length > 0 ? (
        // ✅ UPGRADE: The entire page content is now wrapped in a master container.
        // This gives the feed a defined, professional "canvas" to live on,
        // perfectly framing our new "Gravitas" cards.
        <div className="p-4 md:p-8">
            <div className="bg-slate-900/40 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-4 sm:p-6 md:p-8">
                <FeedClient initialFeed={initialFeed} initialComments={initialComments} />
            </div>
        </div>
      ) : (
        // The "No Intelligence" card remains the same, it's already perfect.
        <div className="flex h-screen items-center justify-center text-center font-serif text-slate-400">
          <div className="bg-white/10 backdrop-blur-lg p-10 rounded-xl shadow-xl border border-white/20 animate-pulse">
            <p className="text-lg font-semibold text-amber-200">No intelligence has been gathered yet.</p>
            <p className="text-sm mt-2 text-slate-300">The scribe is still hunting...</p>
          </div>
        </div>
      )}
    </>
  );
}

export default DashboardClient;
