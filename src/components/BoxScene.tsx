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
      <Canvas shadows camera={{ position: [3, 2, 4], fov: 50 }} dpr={[1, 2]}>
        <Lights />

        <Floor />

        {/* <mesh
          position={[0, isBig ? 0.75 : 0.5, 0]}
          scale={isBig ? 1.5 : 1}
          castShadow
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color={color} />
        </mesh> */}
        <ColorBox color={color} isBig={isBig} />

        <mesh position={[1.5, 0.5, 0]} castShadow>
          <sphereGeometry args={[0.5, 32, 32]} />
          <meshStandardMaterial color={color} />
        </mesh>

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
