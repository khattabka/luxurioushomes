'use client';

import { useEffect, useState } from 'react';
import { InstagramEmbed } from 'react-social-media-embed';

const postUrls = [
  'https://www.instagram.com/p/DXEVauSgC1F/',
  'https://www.instagram.com/p/DWsw2-YCHhA/',
  'https://www.instagram.com/p/DWlO-65AOgE/',
  'https://www.instagram.com/p/DWlDGXVDVWy/',
  'https://www.instagram.com/p/DWYIiQ0iFKs/',
  'https://www.instagram.com/p/DWbvRPfiNNV/',
];

export default function InstagramFeed() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Return empty placeholders of the exact dimensions to prevent layout shift
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {postUrls.map((_, i) => (
          <div key={i} className="flex justify-center w-full">
            <div style={{ width: '100%', maxWidth: 400, height: 480, borderRadius: '8px' }} className="bg-stone-200 dark:bg-stone-800 animate-pulse" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
      {postUrls.map((url, i) => (
        <div key={i} className="flex justify-center w-full">
          <InstagramEmbed
            url={url}
            width="100%"
            height={480}
            style={{ maxWidth: 400, borderRadius: '8px', overflow: 'hidden' }}
          />
        </div>
      ))}
    </div>
  );
}
