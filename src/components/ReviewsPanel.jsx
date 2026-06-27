import { Eye, MessageSquare, Star } from 'lucide-react';

function ReviewsPanel({ reviews }) {
  return (
    <article className="activity-panel" id="reviews">
      <div className="section-header compact">
        <div>
          <span className="eyebrow">
            <Eye size={16} /> Dynamic activity
          </span>
          <h2>Recent Reviews</h2>
        </div>
      </div>
      {reviews.length > 0 ? (
        <div className="review-list">
          {reviews.map((review) => (
            <article className="review-item" key={review.id}>
              <div className="review-heading">
                <strong>{review.author}</strong>
                <span>{review.date}</span>
              </div>
              <div className="rating-row">
                <Star size={16} fill="currentColor" />
                <strong>{review.rating}.0</strong>
              </div>
              <p>{review.text}</p>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <MessageSquare size={24} />
          <p>No local reviews yet. Rate this movie to make the page update.</p>
        </div>
      )}
    </article>
  );
}

export default ReviewsPanel;
