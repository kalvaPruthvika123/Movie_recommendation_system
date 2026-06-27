import { Bookmark, Flame, Play } from 'lucide-react';

function HeroSection({ averageUserRating, isSaved, movie, onToggleSaved }) {
  return (
    <article className="hero-panel" id="recommendations">
      <div className="hero-copy">
        <span className="eyebrow">
          <Flame size={16} /> Top match today
        </span>
        <h1>{movie.title}</h1>
        <p>{movie.reason}</p>
        <div className="hero-meta">
          <span>{movie.year}</span>
          <span>{movie.genre}</span>
          <span>{movie.runtime}</span>
          <span>{movie.score}% match</span>
          <span>{averageUserRating} user rating</span>
        </div>
        <div className="hero-actions">
          <button className="primary-button" type="button">
            <Play size={18} /> Watch Trailer
          </button>
          <button className="secondary-button" type="button" onClick={() => onToggleSaved(movie.id)}>
            <Bookmark size={18} fill={isSaved ? 'currentColor' : 'none'} />
            {isSaved ? 'Saved' : 'Save'}
          </button>
        </div>
      </div>
      <img src={movie.poster} alt={`${movie.title} poster`} />
    </article>
  );
}

export default HeroSection;
