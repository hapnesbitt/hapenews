import React, { forwardRef } from 'react';

const IntelligenceCard = forwardRef(({ item, layout = 'grid', className = '', ...props }, ref) => {
  if (layout === 'fullscreen') {
    return (
      <div 
        ref={ref}
        className={`h-full w-full relative ${className}`}
        {...props}
      >
        <div className="h-full w-full bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center text-white text-center p-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold mb-4">{item.title}</h1>
            <p className="text-xl mb-6">{item.content}</p>
            <div className="text-sm opacity-80">
              <span>{item.author}</span> • <span>{new Date(item.timestamp).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      ref={ref}
      className={`bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 ${className}`}
      {...props}
    >
      <div className="p-6">
        <h3 className="font-semibold text-xl mb-3 text-gray-900">{item.title}</h3>
        <p className="text-gray-600 mb-4">{item.content}</p>
        <div className="flex justify-between items-center text-sm text-gray-500">
          <span>{item.author}</span>
          <span>{new Date(item.timestamp).toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
});

IntelligenceCard.displayName = 'IntelligenceCard';
export default IntelligenceCard;
