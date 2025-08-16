// Filename: /frontend/app/topic/[slug]/page.js
// Final Version, refactored to use the central utils file.

import React from 'react';
import DashboardClient from '@/components/DashboardClient';
import { allDirectives, slugify } from '@/lib/utils'; // <-- IMPORT a single source of truth

async function getFeedData() {
  try {
    const res = await fetch('http://127.0.0.1:5005/api/get_feed', { next: { revalidate: 10 } });
    if (res.ok) return await res.json();
  } catch (error) { console.error("Feed fetch failed:", error); }
  return [];
}

export async function generateMetadata({ params }) {
  const archetypeData = allDirectives.find(arch => slugify(arch.archetype_inspiration) === params.slug);
  const title = archetypeData ? archetypeData.archetype_inspiration : "Topic";
  return { title: `${title} | HapEnews` };
}

export default async function TopicPage({ params }) {
  const allStories = await getFeedData();
  const archetypeData = allDirectives.find(arch => slugify(arch.archetype_inspiration) === params.slug);
  
  const normalize = (text = '') => text.toLowerCase().trim();

  const relevantDirectives = archetypeData ? [
    ...(archetypeData.blue_directives || []).map(d => normalize(d.name)),
    ...(archetypeData.red_directives || []).map(d => normalize(d.name))
  ] : [];

  const filteredStories = allStories.filter(story => {
    const storyDirective = normalize(story.directive);
    return relevantDirectives.includes(storyDirective);
  });
  
  const pageTitle = archetypeData ? archetypeData.archetype_inspiration : "Filtered Feed";
  
  return (
    <DashboardClient 
      initialFeed={filteredStories} 
      isTopicPage={true} 
      pageTitle={pageTitle}
    />
  );
}

export async function generateStaticParams() {
  return allDirectives.map((archetype) => ({
    slug: slugify(archetype.archetype_inspiration),
  }));
}

