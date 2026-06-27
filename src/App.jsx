import { useEffect, useMemo, useState } from 'react';
import { X } from 'lucide-react';
import AccountState from './components/AccountState';
import AuthModal from './components/AuthModal';
import HeroSection from './components/HeroSection';
import MovieBrowser from './components/MovieBrowser';
import RatingPanel from './components/RatingPanel';
import RecommendationPanel from './components/RecommendationPanel';
import ReviewsPanel from './components/ReviewsPanel';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import { genres, moods, movies } from './data/movies';
import { getAverageRating, getInitials, getMovieReviews } from './utils/ratings';
import { getInitialSessionUser, getRegisteredUsers, guestUser, readArrayStorage } from './utils/storage';

const defaultAuthForm = {
  name: 'Pruthvika',
  email: 'pruthvika@example.com',
  password: '',
};

function App() {
  const [activeGenre, setActiveGenre] = useState('All');
  const [activeMood, setActiveMood] = useState('All');
  const [minimumRating, setMinimumRating] = useState(0);
  const [savedOnly, setSavedOnly] = useState(false);
  const [sortBy, setSortBy] = useState('match');
  const [query, setQuery] = useState('');
  const [selectedMovie, setSelectedMovie] = useState(movies[0]);
  const [saved, setSaved] = useState(() => readArrayStorage('cinematch_saved', [1, 6]));
  const [rating, setRating] = useState(4);
  const [reviewText, setReviewText] = useState('');
  const [reviews, setReviews] = useState(() => readArrayStorage('cinematch_reviews', []));
  const [menuOpen, setMenuOpen] = useState(false);
  const [authMode, setAuthMode] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem('cinematch_logged_in') === 'true');
  const [currentUser, setCurrentUser] = useState(getInitialSessionUser);
  const [authForm, setAuthForm] = useState(defaultAuthForm);

  useEffect(() => {
    localStorage.setItem('cinematch_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('cinematch_saved', JSON.stringify(saved));
  }, [saved]);

  const filteredMovies = useMemo(() => {
    const filtered = movies.filter((movie) => {
      const matchesGenre = activeGenre === 'All' || movie.genre === activeGenre;
      const matchesMood = activeMood === 'All' || movie.mood === activeMood;
      const matchesRating = Number(getAverageRating(movie, reviews)) >= minimumRating;
      const matchesSaved = !savedOnly || saved.includes(movie.id);
      const text = `${movie.title} ${movie.genre} ${movie.mood}`.toLowerCase();
      const matchesSearch = text.includes(query.toLowerCase().trim());

      return matchesGenre && matchesMood && matchesRating && matchesSaved && matchesSearch;
    });

    return [...filtered].sort((first, second) => {
      if (sortBy === 'rating') {
        return Number(getAverageRating(second, reviews)) - Number(getAverageRating(first, reviews));
      }

      if (sortBy === 'year') {
        return second.year - first.year;
      }

      return second.score - first.score;
    });
  }, [activeGenre, activeMood, minimumRating, query, reviews, saved, savedOnly, sortBy]);

  const selectedMovieReviews = getMovieReviews(reviews, selectedMovie.id);
  const averageUserRating = getAverageRating(selectedMovie, reviews);
  const initials = getInitials(currentUser.name);

  const openAuth = (mode) => {
    setAuthMode(mode);
    setMenuOpen(false);
  };

  const updateAuthForm = (changes) => {
    setAuthForm((form) => ({ ...form, ...changes }));
  };

  const toggleSaved = (id) => {
    setSaved((current) =>
      current.includes(id) ? current.filter((movieId) => movieId !== id) : [...current, id],
    );
  };

  const selectMovie = (movie) => {
    setSelectedMovie(movie);
    setRating(4);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearBrowseFilters = () => {
    setActiveGenre('All');
    setActiveMood('All');
    setMinimumRating(0);
    setSavedOnly(false);
    setSortBy('match');
    setQuery('');
  };

  const handleAuthSubmit = (event) => {
    event.preventDefault();
    const email = authForm.email.trim().toLowerCase();
    const password = authForm.password;
    const users = getRegisteredUsers();

    if (authMode === 'register') {
      registerUser(users, email, password);
      return;
    }

    loginUser(users, email, password);
  };

  const registerUser = (users, email, password) => {
    const alreadyRegistered = users.some((user) => user.email.toLowerCase() === email);

    if (alreadyRegistered) {
      alert('User already registered. Please login instead.');
      return;
    }

    const user = {
      name: authForm.name.trim() || 'Pruthvika',
      email,
      password,
    };

    localStorage.setItem('cinematch_users', JSON.stringify([...users, user]));
    setLoggedInUser({ name: user.name, email: user.email });
  };

  const loginUser = (users, email, password) => {
    const registeredUser = users.find((user) => user.email.toLowerCase() === email);

    if (!registeredUser) {
      alert('User is not registered. Please register first.');
      return;
    }

    if (registeredUser.password !== password) {
      alert('Incorrect password. Please try again.');
      return;
    }

    setLoggedInUser({ name: registeredUser.name, email: registeredUser.email });
  };

  const setLoggedInUser = (user) => {
    setCurrentUser(user);
    setIsLoggedIn(true);
    localStorage.setItem('cinematch_session_user', JSON.stringify(user));
    localStorage.setItem('cinematch_logged_in', 'true');
    setAuthMode(null);
    setAuthForm((form) => ({ ...form, password: '' }));
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(guestUser);
    localStorage.removeItem('cinematch_session_user');
    localStorage.setItem('cinematch_logged_in', 'false');
  };

  const submitRating = () => {
    if (!reviewText.trim()) return;

    setReviews((current) => [
      {
        id: crypto.randomUUID(),
        movieId: selectedMovie.id,
        movieTitle: selectedMovie.title,
        rating,
        text: reviewText.trim(),
        author: isLoggedIn ? currentUser.name : 'Guest',
        date: new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
      },
      ...current,
    ]);
    setReviewText('');
  };

  return (
    <div className="app-shell">
      <Sidebar
        currentUser={currentUser}
        initials={initials}
        isLoggedIn={isLoggedIn}
        menuOpen={menuOpen}
        onOpenAuth={openAuth}
      />

      <main className="main-content">
        <Topbar
          isLoggedIn={isLoggedIn}
          query={query}
          onLogout={handleLogout}
          onOpenAuth={openAuth}
          onOpenMenu={() => setMenuOpen(true)}
          onQueryChange={setQuery}
        />

        <section className="dashboard-grid">
          <HeroSection
            averageUserRating={averageUserRating}
            isSaved={saved.includes(selectedMovie.id)}
            movie={selectedMovie}
            onToggleSaved={toggleSaved}
          />
          <RecommendationPanel
            currentUser={currentUser}
            isLoggedIn={isLoggedIn}
            reviewsCount={reviews.length}
            savedCount={saved.length}
            score={selectedMovie.score}
          />
        </section>

        <MovieBrowser
          activeGenre={activeGenre}
          activeMood={activeMood}
          genres={genres}
          minimumRating={minimumRating}
          moods={['All', ...moods]}
          movies={filteredMovies}
          resultCount={filteredMovies.length}
          reviews={reviews}
          saved={saved}
          savedOnly={savedOnly}
          sortBy={sortBy}
          totalCount={movies.length}
          onClearFilters={clearBrowseFilters}
          onGenreChange={setActiveGenre}
          onMinimumRatingChange={setMinimumRating}
          onMoodChange={setActiveMood}
          onMovieSelect={selectMovie}
          onSavedOnlyChange={setSavedOnly}
          onSortChange={setSortBy}
          onToggleSaved={toggleSaved}
        />

        <section className="lower-grid">
          <RatingPanel
            averageUserRating={averageUserRating}
            movie={selectedMovie}
            rating={rating}
            reviewCount={selectedMovieReviews.length}
            reviewText={reviewText}
            onRatingChange={setRating}
            onReviewTextChange={setReviewText}
            onSubmitRating={submitRating}
          />
          <ReviewsPanel reviews={selectedMovieReviews} />
        </section>

        <AccountState isLoggedIn={isLoggedIn} moods={moods} />
      </main>

      {menuOpen && (
        <button className="scrim" type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu">
          <X size={24} />
        </button>
      )}

      {authMode && (
        <AuthModal
          authForm={authForm}
          authMode={authMode}
          onClose={() => setAuthMode(null)}
          onFormChange={updateAuthForm}
          onModeChange={setAuthMode}
          onSubmit={handleAuthSubmit}
        />
      )}
    </div>
  );
}

export default App;
