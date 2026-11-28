import { Canvas } from "@react-three/fiber";
import { Lights } from "./Lights";
import { OrbitControls } from "@react-three/drei";

export function BoxScene() {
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
      <Canvas camera={{ position: [3, 2, 4], fov: 50 }} dpr={[1, 2]}>
        <Lights />

        <mesh>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="orange" />
        </mesh>

        <OrbitControls
          makeDefault
          target0={[0, 0, 0]}
          minDistance={2}
          maxDistance={10}
          maxPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </div>
  );
}
