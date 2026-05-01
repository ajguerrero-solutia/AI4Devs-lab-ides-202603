import './success.css';

export function CreateCandidateSuccess(props: { candidateId: number; onBackToDashboard: () => void }) {
  return (
    <main className="Success">
      <section className="Card">
        <h1 className="Success-title">Candidate created</h1>
        <p className="Success-body">
          The candidate was created successfully. Candidate ID: <strong>{props.candidateId}</strong>.
        </p>
        <div className="Row Row--right">
          <button className="Button Button--primary" type="button" onClick={props.onBackToDashboard}>
            Back to dashboard
          </button>
        </div>
      </section>
    </main>
  );
}

