import { useEffect, useState } from "react";

interface HealthResponse {
  api: string;
  database: string;
  application_name: string;
  api_version: string;
}

export default function SystemStatus() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/v1/health")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to reach API");
        }
        return response.json();
      })
      .then((payload) => {
        setHealth(payload);
      })
      .catch(() => {
        setError("Unable to load system health.");
      });
  }, []);

  return (
    <section className="page-section">
      <div className="page-title-group">
        <p className="eyebrow">System status</p>
        <h1>Live health check</h1>
      </div>

      <div className="status-grid">
        <div className="card surface-card">
          <h2>API status</h2>
          <p className="status-label">{health?.api ?? "loading..."}</p>
        </div>
        <div className="card surface-card">
          <h2>Database status</h2>
          <p className="status-label">{health?.database ?? "loading..."}</p>
        </div>
      </div>

      {error ? <p className="error-text">{error}</p> : null}

      {health ? (
        <div className="card surface-card info-card">
          <p>
            Application: <strong>{health.application_name}</strong>
          </p>
          <p>API version: {health.api_version}</p>
        </div>
      ) : null}
    </section>
  );
}
