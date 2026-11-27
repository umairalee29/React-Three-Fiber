interface InfoCardsProps {
  title: string;
  description: string;
  done?: boolean;
}

export function InfoCard({ title, description, done = false }: InfoCardsProps) {
  return (
    <div
      style={{
        border: "1px solid #e2e8f0",
        borderRadius: 8,
        padding: 16,
        marginBottom: 12,
      }}
    >
      <h3 style={{ margin: 0 }}>
        {title}{" "}
        {done && <span style={{ color: "green", fontSize: 14 }}>✓ Done</span>}
      </h3>
      <p style={{ margin: "8px 0 0", color: "gray" }}>{description}</p>
    </div>
  );
}
