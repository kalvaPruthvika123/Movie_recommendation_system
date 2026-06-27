export function getMovieReviews(reviews, movieId) {
  return reviews.filter((review) => review.movieId === movieId);
}

export function getAverageRating(movie, reviews) {
  const movieReviews = getMovieReviews(reviews, movie.id);

  if (!movieReviews.length) {
    return movie.rating;
  }

  const total = movieReviews.reduce((sum, review) => sum + review.rating, 0);
  return (total / movieReviews.length).toFixed(1);
}

export function getInitials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}
