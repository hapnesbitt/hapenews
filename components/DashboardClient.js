// File: /frontend/components/DashboardClient.js
// FINAL ARCHITECTURE: This component is now pure. It only renders the feed
// within the application frame provided by layout.js. It has no header logic.

'use client';

import React from 'react';
import FeedClient from '@/components/FeedClient';

function DashboardClient({ initialFeed, initialComments }) {
  return (
    <>
      {initialFeed.length > 0 ? (
        <FeedClient initialFeed={initialFeed} initialComments={initialComments} />
      ) : (
        <div className="flex h-screen items-center justify-center text-center font-serif text-slate-400 -mt-40">
          {/* Negative margin-top pulls this message back into the center of the screen */}
          <div>
            <p className="text-lg">No intelligence has been gathered yet.</p>
            <p className="text-sm mt-2">The scribe is still hunting...</p>
          </div>
        </div>
      )}
    </>
  );
}

export default DashboardClient;
