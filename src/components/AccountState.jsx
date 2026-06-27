import { ShieldCheck } from 'lucide-react';

function AccountState({ isLoggedIn, moods }) {
  return (
    <section className="content-band signal-panel" id="security">
      <div className="section-header">
        <div>
          <span className="eyebrow">
            <ShieldCheck size={16} /> Local storage auth
          </span>
          <h2>Account State</h2>
        </div>
        <span className={isLoggedIn ? 'status-pill success' : 'status-pill'}>{isLoggedIn ? 'Logged in' : 'Guest'}</span>
      </div>
      {moods.map((mood, index) => (
        <div className="signal-row" key={mood}>
          <span>{mood}</span>
          <div className="signal-track">
            <span style={{ width: `${88 - index * 14}%` }} />
          </div>
          <strong>{88 - index * 14}%</strong>
        </div>
      ))}
    </section>
  );
}

export default AccountState;
