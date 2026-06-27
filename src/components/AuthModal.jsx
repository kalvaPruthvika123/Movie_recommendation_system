import { LogIn, UserPlus, X } from 'lucide-react';

function AuthModal({ authForm, authMode, onClose, onFormChange, onModeChange, onSubmit }) {
  return (
    <div className="modal-layer" role="presentation">
      <form className="auth-card" onSubmit={onSubmit}>
        <div className="section-header compact">
          <div>
            <span className="eyebrow">
              {authMode === 'register' ? <UserPlus size={16} /> : <LogIn size={16} />}
              {authMode === 'register' ? 'Create account' : 'Welcome back'}
            </span>
            <h2>{authMode === 'register' ? 'Register' : 'Login'}</h2>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close auth form">
            <X size={18} />
          </button>
        </div>

        {authMode === 'register' && (
          <label>
            Name
            <input
              type="text"
              value={authForm.name}
              onChange={(event) => onFormChange({ name: event.target.value })}
              required
            />
          </label>
        )}
        <label>
          Email
          <input
            type="email"
            value={authForm.email}
            onChange={(event) => onFormChange({ email: event.target.value })}
            required
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={authForm.password}
            onChange={(event) => onFormChange({ password: event.target.value })}
            required
            minLength={4}
          />
        </label>
        <button className="primary-button wide" type="submit">
          {authMode === 'register' ? <UserPlus size={17} /> : <LogIn size={17} />}
          {authMode === 'register' ? 'Create Account' : 'Login'}
        </button>
        <button
          className="text-button"
          type="button"
          onClick={() => onModeChange(authMode === 'register' ? 'login' : 'register')}
        >
          {authMode === 'register' ? 'Already registered? Login' : 'New user? Register'}
        </button>
      </form>
    </div>
  );
}

export default AuthModal;
