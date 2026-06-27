import { Filter, Heart, SlidersHorizontal, Star } from 'lucide-react';
import { useState } from 'react';
import { getAverageRating, getMovieReviews } from '../utils/ratings';

function MovieBrowser({
  activeGenre,
  activeMood,
  genres,
  minimumRating,
  moods,
  movies,
  resultCount,
  reviews,
  saved,
  savedOnly,
  sortBy,
  totalCount,
  onClearFilters,
  onGenreChange,
  onMinimumRatingChange,
  onMoodChange,
  onMovieSelect,
  onSavedOnlyChange,
  onSortChange,
  onToggleSaved,
}) {
  const [filtersOpen, setFiltersOpen] = useState(true);

  return (
    <section className="content-band" id="browse">
      <div className="section-header">
        <div>
          <span className="eyebrow">
            <SlidersHorizontal size={16} /> Search and filter
          </span>
          <h2>Browse Movies</h2>
          <p className="section-note">{resultCount} of {totalCount} movies shown</p>
        </div>
        <button className="filter-button" type="button" onClick={() => setFiltersOpen((open) => !open)}>
          <Filter size={17} /> Filters
        </button>
      </div>

      {filtersOpen && (
        <div className="browse-filters">
          <div>
            <span className="filter-label">Genre</span>
            <div className="genre-tabs" role="tablist" aria-label="Movie genres">
              {genres.map((genre) => (
                <button
                  className={activeGenre === genre ? 'active' : ''}
                  key={genre}
                  type="button"
                  onClick={() => onGenreChange(genre)}
                >
                  {genre}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="filter-label">Mood</span>
            <div className="genre-tabs" role="tablist" aria-label="Movie moods">
              {moods.map((mood) => (
                <button
                  className={activeMood === mood ? 'active' : ''}
                  key={mood}
                  type="button"
                  onClick={() => onMoodChange(mood)}
                >
                  {mood}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-controls">
            <label>
              Minimum rating
              <select value={minimumRating} onChange={(event) => onMinimumRatingChange(Number(event.target.value))}>
                <option value="0">Any rating</option>
                <option value="4">4.0+</option>
                <option value="4.5">4.5+</option>
                <option value="4.8">4.8+</option>
              </select>
            </label>
            <label>
              Sort by
              <select value={sortBy} onChange={(event) => onSortChange(event.target.value)}>
                <option value="match">Best match</option>
                <option value="rating">Highest rating</option>
                <option value="year">Newest</option>
              </select>
            </label>
            <label className="toggle-row">
              <input
                type="checkbox"
                checked={savedOnly}
                onChange={(event) => onSavedOnlyChange(event.target.checked)}
              />
              Saved only
            </label>
            <button className="secondary-button" type="button" onClick={onClearFilters}>
              Clear Filters
            </button>
          </div>
        </div>
      )}

      {movies.length > 0 ? (
        <div className="movie-grid">
          {movies.map((movie) => {
          const movieReviews = getMovieReviews(reviews, movie.id);
          const movieAverage = getAverageRating(movie, reviews);

          return (
            <article className="movie-card" key={movie.id}>
              <button
                className="poster-button"
                type="button"
                onClick={() => onMovieSelect(movie)}
                aria-label={`Select ${movie.title}`}
              >
                <img src={movie.poster} alt={`${movie.title} poster`} />
                <span>{movie.score}% match</span>
              </button>
              <div className="movie-info">
                <div>
                  <h3>{movie.title}</h3>
                  <p>{movie.year} - {movie.genre} - {movie.mood}</p>
                </div>
                <button className="icon-button" type="button" onClick={() => onToggleSaved(movie.id)} aria-label={`Save ${movie.title}`}>
                  <Heart size={18} fill={saved.includes(movie.id) ? 'currentColor' : 'none'} />
                </button>
              </div>
              <div className="rating-row">
                <Star size={16} fill="currentColor" />
                <strong>{movieAverage}</strong>
                <span>{movieReviews.length ? `${movieReviews.length} local reviews` : `${movie.votes} ratings`}</span>
              </div>
            </article>
          );
          })}
        </div>
      ) : (
        <div className="empty-state browse-empty">
          <Filter size={24} />
          <p>No movies match these filters. Clear filters or try another genre.</p>
        </div>
      )}
    </section>
  );
}

export default MovieBrowser;
