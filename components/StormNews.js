// File: /frontend/components/StormNews.js
'use client';

export default function StormNews() {
  return (
    <div className="flex flex-col items-center justify-center mt-8">
      <img
        src="/storm.gif"
        alt="Hurricane Erin"
        className="w-full max-w-4xl rounded-xl shadow-lg"
      />
      <h2 className="text-3xl font-bold mt-4 text-center">
        FlashNews: Hurricane Erin
      </h2>
    </div>
  );
}

