// Filename: /components/AdSense.js
// This version uses strategy="worker" to activate Partytown.
'use client';

import Script from 'next/script';
import React from 'react';

const AdSense = () => {
  return (
    <Script
      async
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-0393060031409769"
      crossOrigin="anonymous"
      strategy="worker" // <--- This tells the script to run in Partytown
      onError={(e) => {
        console.error('AdSense script failed to load', e);
      }}
    />
  );
};

export default AdSense;
