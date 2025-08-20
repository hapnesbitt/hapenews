// Filename: /home/www/itc_stack/frontend/app/page.js
// FINAL LAZY-LOADING VERSION w/ DASHBOARD HEADER

import React from 'react';
// [FINAL FIX] Importing DashboardClient, which contains our header AND FeedClient.
import DashboardClient from '@/components/DashboardClient';
import PageWrapper from '@/components/layout/PageWrapper';

// --- SERVER-SIDE DATA FETCHING (No changes needed here) ---
async function getData() {
  try {
    const [feedRes, commentsRes] = await Promise.all([
      // Fetching the initial 15 articles.
    fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/get_feed?limit=1`, { next: { revalidate: 60 } }),
    fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/get_comments`, { next: { revalidate: 60 } })
    ]);

    let feedData = [];
    if (feedRes.ok) {
      feedData = await feedRes.json();
    } else {
      console.error(`[SERVER FETCH ERROR] Failed to fetch feed. Status: ${feedRes.status}`);
    }

    let commentsData = [];
    if (commentsRes.ok) {
      commentsData = await commentsRes.json();
    } else {
      console.error(`[SERVER FETCH ERROR] Failed to fetch comments. Status: ${commentsRes.status}`);
    }

    return {
      initialFeed: Array.isArray(feedData) ? feedData : [],
      initialComments: Array.isArray(commentsData) ? commentsData : [],
    };

  } catch (error) {
    console.error('[SERVER NETWORK ERROR] Could not connect to the API.', error);
    return { initialFeed: [], initialComments: [] };
  }
}

// --- METADATA GENERATION (No changes needed here) ---
export async function generateMetadata() {
  const { initialFeed } = await getData();
  const latestPost = initialFeed[0];

  const baseUrl = 'https://itc.mine.nu';
  let title = 'HapEnews - Clarity in Chaos';
  let description = 'An Integrated Thought Clarifier for a complex world.';
  let imageUrl = `${baseUrl}/default-og-image.png`;

  if (latestPost) {
    title = `${latestPost?.title || 'Untitled Post'} | HapEnews`;
    description = `A.R.C. ANALYSIS: ${latestPost?.blue_team_analysis?.substring(0, 250) || ''}...`;
    imageUrl = latestPost?.imageUrl || imageUrl;
  }

  return {
    title,
    description,
    viewport: 'width=device-width, initial-scale=1',
    robots: 'index, follow',
    alternates: {
      canonical: baseUrl,
    },
    openGraph: {
      title,
      description,
      url: baseUrl,
      siteName: 'HapEnews',
      images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
    other: {
      'application/ld+json': JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'NewsMediaOrganization',
        name: 'HapEnews',
        url: baseUrl,
        logo: `${baseUrl}/logo.png`,
        description: description,
      }),
    },
  };
}

// --- THE MAIN PAGE COMPONENT ---
export default async function Dashboard() {
  const { initialFeed, initialComments } = await getData();
  return (
    <PageWrapper>
      <div>
        {/* [FINAL FIX] Using DashboardClient again to restore the header. */}
        <DashboardClient initialFeed={initialFeed} initialComments={initialComments} />
      </div>
    </PageWrapper>
  );
}
