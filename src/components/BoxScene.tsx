import { Canvas } from "@react-three/fiber";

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
      <Canvas>
        <mesh rotation={[0.5, 0.7, 0]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial color="orange" />
        </mesh>
      </Canvas>
    </div>
  );
}
