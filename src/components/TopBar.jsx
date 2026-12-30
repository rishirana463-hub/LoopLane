import Icon from './Icon.jsx';

export default function TopBar({ progress, onAccount, syncStatus, onPractice, onHome }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a className="brand" href="/">
          <img src="/logo.svg" width="36" height="36" alt="" />
          looplane
        </a>
        <nav aria-label="Main navigation">
          <button aria-current="page" onClick={onHome}>
            <Icon name="book" size={20} />
            Learn
          </button>
          <button onClick={onPractice}>
            <Icon name="refresh" size={20} />
            Practice
          </button>
        </nav>
        <div className="top-stats">
          <div role="img" aria-label={`${progress.streak} day streak`} title="Day streak">
            <Icon name="cycle" />
            {progress.streak}
            <span className="stat-label">day streak</span>
          </div>
          <div role="img" aria-label={`${progress.totalXP} total XP`} title="Total XP">
            <Icon name="bolt" />
            {progress.totalXP}
            <span>XP</span>
          </div>
          <div
            role="img"
            aria-label={`${progress.hearts} hearts remaining`}
            title="One heart refills every 30 minutes"
          >
            <Icon name="heart" />
            {progress.hearts}
          </div>
        </div>
        <button className="avatar" onClick={onAccount} aria-label={`Account and cloud sync: ${syncStatus}`}>
          <Icon name="user" />
        </button>
      </div>
    </header>
  );
}
