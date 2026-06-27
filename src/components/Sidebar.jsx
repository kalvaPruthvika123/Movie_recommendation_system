import {
  Clapperboard,
  Film,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Star,
  UserPlus,
} from 'lucide-react';

function Sidebar({ currentUser, initials, isLoggedIn, menuOpen, onOpenAuth }) {
  return (
    <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
      <div className="brand">
        <span className="brand-mark">
          <Clapperboard size={22} />
        </span>
        <span>CineMatch</span>
      </div>

      <nav className="nav-list" aria-label="Main navigation">
        <a className="active" href="#recommendations">
          <Sparkles size={18} /> Recommendations
        </a>
        <a href="#browse">
          <Film size={18} /> Browse Movies
        </a>
        <a href="#ratings">
          <Star size={18} /> Ratings
        </a>
        <a href="#reviews">
          <MessageSquare size={18} /> Reviews
        </a>
        <a
          href="#login"
          onClick={(event) => {
            event.preventDefault();
            onOpenAuth('login');
          }}
        >
          <ShieldCheck size={18} /> Login
        </a>
        <a
          href="#register"
          onClick={(event) => {
            event.preventDefault();
            onOpenAuth('register');
          }}
        >
          <UserPlus size={18} /> Register
        </a>
      </nav>

      <div className="profile-panel">
        <div className="avatar">{initials || 'PR'}</div>
        <div>
          <strong>{currentUser.name}</strong>
          <span>{isLoggedIn ? 'Logged in profile' : 'Guest profile'}</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
