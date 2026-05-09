import { useState } from 'react';
import Hero from './components/Hero';
import LoadingState from './components/LoadingState';
import ResultsDashboard from './components/ResultsDashboard';
import { analyzeInput, type AnalysisResult } from './utils/mockAi';

type AppState = 'idle' | 'loading' | 'results';

function App() {
  const [appState, setAppState] = useState<AppState>('idle');
  const [results, setResults] = useState<AnalysisResult | null>(null);

  const handleAnalyze = async (input: string) => {
    setAppState('loading');
    try {
      const resultData = await analyzeInput(input);
      setResults(resultData);
      setAppState('results');
    } catch (err) {
      console.error(err);
      setAppState('idle');
    }
  };

  const handleReset = () => {
    setResults(null);
    setAppState('idle');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {appState !== 'results' && (
        <header style={{ padding: '24px' }} className="container fade-in">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }} onClick={() => handleReset()}>
            <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'linear-gradient(135deg, var(--gradient-end), var(--gradient-start))' }} />
            <span style={{ fontSize: '20px', fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--text-main)' }}>
              Pathfinder <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>AI</span>
            </span>
          </div>
        </header>
      )}

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {appState === 'idle' && (
          <Hero onAnalyze={handleAnalyze} />
        )}

        {appState === 'loading' && (
          <LoadingState />
        )}

        {appState === 'results' && results && (
          <ResultsDashboard data={results} onReset={handleReset} />
        )}
      </main>

      {appState !== 'results' && (
        <footer className="container fade-in" style={{ padding: '40px 24px', textAlign: 'center', opacity: 0.6, fontSize: '14px', borderTop: '1px solid var(--panel-border)' }}>
          <p>Built with React & Vite. Powered by conceptual AI analysis.</p>
        </footer>
      )}
    </div>
  );
}

export default App;
