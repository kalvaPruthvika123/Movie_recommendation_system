import { Bell, LogIn, LogOut, Menu, Search, UserPlus } from 'lucide-react';

function Topbar({ isLoggedIn, query, onLogout, onOpenAuth, onOpenMenu, onQueryChange }) {
  return (
    <header className="topbar">
      <button className="icon-button mobile-menu" type="button" onClick={onOpenMenu} aria-label="Open menu">
        <Menu size={20} />
      </button>
      <div className="search-box">
        <Search size={19} />
        <input
          type="search"
          placeholder="Search movies, genres, moods"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
        />
      </div>
      <div className="topbar-actions">
        <button className="icon-button" type="button" aria-label="Notifications">
          <Bell size={19} />
        </button>
        {isLoggedIn ? (
          <button className="ghost-button" type="button" onClick={onLogout}>
            <LogOut size={17} /> Logout
          </button>
        ) : (
          <button className="ghost-button" type="button" onClick={() => onOpenAuth('login')}>
            <LogIn size={17} /> Login
          </button>
        )}
        <button className="primary-button" type="button" onClick={() => onOpenAuth('register')}>
          <UserPlus size={17} /> Register
        </button>
      </div>
    </header>
  );
}

export default Topbar;
