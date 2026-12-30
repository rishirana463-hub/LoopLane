import React from 'react';
import { createRoot } from 'react-dom/client';
import { NotebookMotion } from './components/Motion.jsx';
import App from './App.jsx';
import WebAnalytics from './components/WebAnalytics.jsx';
import './styles.css';
import './notebook.css';
import './motion-tokens.css';
import './motion.css';

class ErrorBoundary extends React.Component {
  state = { error: false };
  static getDerivedStateFromError() { return { error: true }; }
  render() {
    return this.state.error ? <main className="error-page"><h1>Screen unavailable</h1><p>The app could not open this screen. Your saved progress is still on this device.</p><button className="button" onClick={() => location.reload()}>Reload app</button></main> : this.props.children;
  }
}
createRoot(document.getElementById('root')).render(<ErrorBoundary><NotebookMotion><App/><WebAnalytics/></NotebookMotion></ErrorBoundary>);
