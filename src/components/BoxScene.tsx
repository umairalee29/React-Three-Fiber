import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Lights } from "./Lights";
import { OrbitControls } from "@react-three/drei";
import { Floor } from "./Floor";
import type { BoxColor } from "../color";
import { ColorBox } from "./ColorBox";

interface BoxSceneProps {
  color: BoxColor;
  isBig: boolean;
}

export function BoxScene({ color, isBig }: BoxSceneProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  return (
    <div
      style={{
        width: 480,
        height: 320,
        borderRadius: 12,
        overflow: "hidden",
        background: "#f1f5f9",
        margin: "16px 0",
      }}
    >
      <Canvas
        shadows
        camera={{ position: [3, 2, 4], fov: 50 }}
        dpr={[1, 2]}
        onPointerMissed={() => setSelectedId(null)}
      >
        <Lights />

        <Floor />

        <ColorBox
          x={-1.5}
          color={color}
          isBig={isBig}
          selected={selectedId === "left"}
          onSelect={() => setSelectedId("left")}
        />
        <ColorBox
          x={0}
          color={color}
          isBig={isBig}
          selected={selectedId === "middle"}
          onSelect={() => setSelectedId("middle")}
        />
        <ColorBox
          x={1.5}
          color={color}
          isBig={isBig}
          selected={selectedId === "right"}
          onSelect={() => setSelectedId("right")}
        />

        <OrbitControls
          makeDefault
          target0={[0, 0.5, 0]}
          minDistance={2}
          maxDistance={10}
          maxPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </div>
  );
}
