import { useState } from "react";
import type { BoxColor } from "../color";
import { useCursor } from "@react-three/drei";
import type { ThreeEvent } from "@react-three/fiber";

interface ColorBoxProps {
  x: number;
  color: BoxColor;
  isBig: boolean;
}

export function ColorBox({ x, color, isBig }: ColorBoxProps) {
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
        console.log("Clicked the box!");
        console.log("Hit point (where the ray touched the box):", event.point);
        console.log("Distance from the camera:", event.distance.toFixed(2));
        console.log("The Three.js object that was hit:", event.object);
      }}
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color={color}
        emissive={hovered ? "#ffffff" : "#000000"}
        emissiveIntensity={hovered ? 0.25 : 0}
      />
    </mesh>
  );
}
