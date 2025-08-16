import React from 'react';
// frontend/app/publish/head.tsx

export default function Head() {
  return (
    <>
      <title>Publish - Ross Nesbitt</title>
      <meta name="description" content="Publish your articles and content on Ross Nesbitt's site." />
      {/* Add other meta tags like keywords, og:image etc. as needed */}
    </>
  );
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

