export default function About() {
  return (
    <section className="page-section">
      <div className="page-title-group">
        <p className="eyebrow">About Pi Pantry</p>
        <h1>Foundation release</h1>
      </div>

      <div className="card surface-card">
        <p>
          Pi Pantry is a self-hosted recipe management application designed to run on
          Raspberry Pi hardware. This foundation release includes the frontend, backend,
          PostgreSQL persistence, migrations, and container orchestration.
        </p>
      </div>
    </section>
  );
}
