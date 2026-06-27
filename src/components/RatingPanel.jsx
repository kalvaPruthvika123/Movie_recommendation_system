import { Star, ThumbsUp } from 'lucide-react';

function RatingPanel({
  averageUserRating,
  movie,
  rating,
  reviewCount,
  reviewText,
  onRatingChange,
  onReviewTextChange,
  onSubmitRating,
}) {
  return (
    <article className="rating-panel" id="ratings">
      <div className="section-header compact">
        <div>
          <span className="eyebrow">
            <Star size={16} /> Review and rating module
          </span>
          <h2>Rate {movie.title}</h2>
        </div>
        <span className="rating-value">{rating}.0</span>
      </div>
      <div className="rating-control" aria-label="Rate selected movie">
        {[1, 2, 3, 4, 5].map((value) => (
          <button key={value} type="button" onClick={() => onRatingChange(value)} aria-label={`${value} stars`}>
            <Star size={30} fill={value <= rating ? 'currentColor' : 'none'} />
          </button>
        ))}
      </div>
      <textarea
        placeholder={`Write a review for ${movie.title}`}
        value={reviewText}
        onChange={(event) => onReviewTextChange(event.target.value)}
      />
      <button className="primary-button wide" type="button" onClick={onSubmitRating}>
        <ThumbsUp size={17} /> Submit Rating
      </button>
      <div className="rating-summary">
        <span>Average user rating</span>
        <strong>{averageUserRating}</strong>
        <span>{reviewCount} local review{reviewCount === 1 ? '' : 's'}</span>
      </div>
    </article>
  );
}

export default RatingPanel;
