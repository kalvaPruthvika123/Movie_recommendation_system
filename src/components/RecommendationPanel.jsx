function RecommendationPanel({ currentUser, isLoggedIn, reviewsCount, savedCount, score }) {
  return (
    <aside className="insights-panel">
      <div>
        <h2>Recommendation Engine</h2>
        <p>Preference score blends ratings, watch history, genre affinity, saved movies, and reviews.</p>
      </div>
      <div className="score-ring" aria-label={`${score} percent recommendation match`}>
        <span>{score}%</span>
      </div>
      <div className="pipeline">
        <span>{isLoggedIn ? currentUser.name : 'Guest'}</span>
        <span>{reviewsCount} Reviews</span>
        <span>{savedCount} Saved</span>
        <span>Recommendations</span>
      </div>
    </aside>
  );
}

export default RecommendationPanel;
