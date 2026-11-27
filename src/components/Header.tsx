interface HeaderProps {
  title: string;
}

export function Header({ title }: HeaderProps) {
  return (
    <header
      style={{ padding: "16px 24px", background: "#1e293b", color: "white" }}
    >
      <strong>{title}</strong>
    </header>
  );
}
