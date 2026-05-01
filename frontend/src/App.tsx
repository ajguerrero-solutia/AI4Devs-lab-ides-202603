import './App.css';
import { useMemo, useState } from 'react';
import { Dashboard } from './pages/Dashboard';
import { CreateCandidatePage } from './pages/CreateCandidatePage';
import { CreateCandidateSuccess } from './pages/CreateCandidateSuccess';

type ViewState =
  | { name: 'dashboard' }
  | { name: 'createCandidate' }
  | { name: 'createCandidateSuccess'; candidateId: number };

function App() {
  const [view, setView] = useState<ViewState>({ name: 'dashboard' });

  const content = useMemo(() => {
    if (view.name === 'dashboard') {
      return <Dashboard onAddCandidate={() => setView({ name: 'createCandidate' })} />;
    }

    if (view.name === 'createCandidate') {
      return (
        <CreateCandidatePage
          onCancel={() => setView({ name: 'dashboard' })}
          onSuccess={(candidateId) => setView({ name: 'createCandidateSuccess', candidateId })}
        />
      );
    }

    return (
      <CreateCandidateSuccess
        candidateId={view.candidateId}
        onBackToDashboard={() => setView({ name: 'dashboard' })}
      />
    );
  }, [view]);

  return (
    <div className="App">
      <div className="App-shell">{content}</div>
    </div>
  );
}

export default App;
