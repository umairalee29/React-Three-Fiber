// RoomScene.tsx: the 3D view of the room, with one Furniture per item.

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Lights } from "../components/Lights"; // reused from Lesson 2
import { Floor } from "../components/Floor"; // reused from Lesson 2
import { FurnitureMesh } from "./FurnitureMesh";
import type { FurnitureItem } from "./furniture";

interface RoomSceneProps {
  items: FurnitureItem[]; // all the furniture to draw
}

export function RoomScene({ items }: RoomSceneProps) {
  return (
    // The Canvas fills its parent, so the parent needs a size
    <div
      style={{
        width: "100%",
        height: 420,
        borderRadius: 12,
        overflow: "hidden",
        background: "#f1f5f9",
      }}
    >
      <Canvas shadows camera={{ position: [5, 5, 6], fov: 50 }} dpr={[1, 2]}>
        <Lights />
        <Floor />

        {/* ONE Furniture per item in the data.
            The same map + key pattern as the <li> list, but drawing 3D objects. */}
        {items.map((item) => (
          <FurnitureMesh key={item.id} item={item} />
        ))}

        <OrbitControls
          makeDefault
          target={[0, 0.5, 0]}
          minDistance={3}
          maxDistance={15}
          maxPolarAngle={Math.PI / 2 - 0.05}
        />
      </Canvas>
    </div>
  );
}
