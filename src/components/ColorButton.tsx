import type { BoxColor } from "../color";

interface ColorButtonProps {
  color: BoxColor;
  selected: boolean;
  onPick: (color: BoxColor) => void;
}

export function ColorButton({ color, selected, onPick }: ColorButtonProps) {
  return (
    <button
      onClick={() => onPick(color)}
      style={{
        background: color,
        color: "white",
        border: "none",
        borderRadius: 6,
        padding: "8px 12px",
        marginRight: 8,
        cursor: "pointer",
        outline: selected ? "3px solid #1e293b" : "none",
      }}
    >
      {color}
    </button>
  );
}
