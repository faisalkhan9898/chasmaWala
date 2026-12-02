import React from 'react';

const LoadingSkeleton = ({ count = 8, type = 'card' }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="bg-white rounded-2xl border border-stone-200 overflow-hidden p-4 space-y-4 animate-pulse"
        >
          <div className="aspect-4/3 w-full bg-stone-200 rounded-xl" />
          <div className="space-y-2">
            <div className="h-3 bg-stone-200 rounded-full w-1/4" />
            <div className="h-4 bg-stone-200 rounded-full w-3/4" />
            <div className="h-3 bg-stone-200 rounded-full w-1/2" />
          </div>
          <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
            <div className="h-4 bg-stone-200 rounded-full w-1/3" />
            <div className="h-4 bg-stone-200 rounded-full w-1/4" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;
