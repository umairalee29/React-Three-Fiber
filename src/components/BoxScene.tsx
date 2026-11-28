import { Canvas } from "@react-three/fiber";
import { Lights } from "./Lights";
import { OrbitControls } from "@react-three/drei";
import { Floor } from "./Floor";
import type { BoxColor } from "../color";
import { ColorBox } from "./ColorBox";

export type BoxId = "left" | "middle" | "right";
interface BoxSceneProps {
  boxColors: Record<BoxId, BoxColor>;
  selectedId: BoxId | null;
  isBig: boolean;
  onSelect: (id: BoxId | null) => void;
}

export function BoxScene({
  boxColors,
  selectedId,
  isBig,
  onSelect,
}: BoxSceneProps) {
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
        onPointerMissed={() => onSelect(null)}
      >
        <Lights />
        <Floor />

        <ColorBox
          x={-1.5}
          color={boxColors.left}
          isBig={isBig}
          selected={selectedId === "left"}
          onSelect={() => onSelect("left")}
        />
        <ColorBox
          x={0}
          color={boxColors.middle}
          isBig={isBig}
          selected={selectedId === "middle"}
          onSelect={() => onSelect("middle")}
        />
        <ColorBox
          x={1.5}
          color={boxColors.right}
          isBig={isBig}
          selected={selectedId === "right"}
          onSelect={() => onSelect("right")}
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
