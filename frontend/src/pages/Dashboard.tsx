import './dashboard.css';

export function Dashboard(props: { onAddCandidate: () => void }) {
  return (
    <main className="Dashboard">
      <header className="Dashboard-header">
        <div>
          <h1 className="Dashboard-title">Recruiter dashboard</h1>
          <p className="Dashboard-subtitle">Manage candidates and keep your pipeline moving.</p>
        </div>

        <button className="Button Button--primary" type="button" onClick={props.onAddCandidate}>
          Add Candidate
        </button>
      </header>

      <section className="Card">
        <h2 className="Card-title">Next steps</h2>
        <p className="Card-body">
          Use the <strong>Add Candidate</strong> button to register a new candidate with education, work experience and (optionally)
          resume metadata.
        </p>
      </section>
    </main>
  );
}

