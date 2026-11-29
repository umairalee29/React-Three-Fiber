import { useState, useRef } from "react";
import { useCursor } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import type { ThreeEvent } from "@react-three/fiber";
import { MathUtils, type Mesh } from "three";
import type { BoxColor } from "../color";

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

  const meshRef = useRef<Mesh>(null);

  const size = isBig ? 1.5 : 1;
  const targetScale = size * (hovered ? 1.15 : 1);

  useFrame((_state, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    if (selected) {
      mesh.rotation.y += delta * 1;
    }

    const newScale = MathUtils.damp(mesh.scale.x, targetScale, 10, delta);
    mesh.scale.setScalar(newScale);
    mesh.position.y = newScale / 2;
  });

  return (
    <mesh
      ref={meshRef}
      position={[x, size / 2, 0]}
      castShadow
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={(event: ThreeEvent<MouseEvent>) => {
        event.stopPropagation();
        if (event.delta > 4) return;
        onSelect();

        if (meshRef.current) {
          meshRef.current.rotation.y += Math.PI / 4;
          console.log(
            "Box rotation y is now: ",
            meshRef.current.rotation.y.toFixed(2),
          );
        }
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
