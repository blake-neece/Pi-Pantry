interface StatusCardProps {
  title: string;
  value: string;
}

export default function StatusCard({ title, value }: StatusCardProps) {
  return (
    <div className="card surface-card">
      <h2>{title}</h2>
      <p className="status-label">{value}</p>
    </div>
  );
}
