import { useState } from "react";
import type { BoxColor } from "../color";
import { useCursor } from "@react-three/drei";
import type { ThreeEvent } from "@react-three/fiber";

interface ColorBoxProps {
  x: number;
  color: BoxColor;
  isBig: boolean;
  selected: boolean;
  onSelect: () => void;
}

export function ColorBox({
  x,
  color,
  isBig,
  selected,
  onSelect,
}: ColorBoxProps) {
  const [hovered, setHovered] = useState(false);
  useCursor(hovered);
  const size = isBig ? 1.5 : 1;

  return (
    <mesh
      position={[x, size / 2, 0]}
      scale={size}
      castShadow
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={(event: ThreeEvent<MouseEvent>) => {
        event.stopPropagation();
        if (event.delta > 4) return;
        onSelect();
      }}
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color={color}
        emissive={selected ? "#2563eb" : hovered ? "#ffffff" : "#000000"}
        emissiveIntensity={selected ? 0.5 : hovered ? 0.25 : 0}
      />
    </mesh>
  );
}
