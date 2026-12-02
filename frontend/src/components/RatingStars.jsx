import React from 'react';
import { Star } from 'lucide-react';

const RatingStars = ({ rating = 5, count, size = 'sm', showNumber = true }) => {
  const starSizes = {
    xs: 'w-3 h-3',
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };

  const starClass = starSizes[size] || starSizes.sm;
  const roundedRating = Math.round(rating * 10) / 10;

  return (
    <div className="flex items-center space-x-1">
      <div className="flex text-amber-400">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${starClass} ${
              star <= Math.round(rating)
                ? 'fill-amber-400 text-amber-400'
                : 'text-stone-300'
            }`}
          />
        ))}
      </div>
      {showNumber && (
        <span className="text-xs font-semibold text-stone-700 ml-1">
          {roundedRating.toFixed(1)}
        </span>
      )}
      {count !== undefined && (
        <span className="text-xs text-stone-400">
          ({count})
        </span>
      )}
    </div>
  );
};

export default RatingStars;
