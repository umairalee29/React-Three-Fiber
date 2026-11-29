// Furniture.tsx: draws ONE piece of furniture in 3D, from its data.

import { CATALOG } from "./catalog";
import type { FurnitureItem } from "./furniture";

interface FurnitureMeshProps {
  item: FurnitureItem; // the data for this one piece of furniture
}

export function FurnitureMesh({ item }: FurnitureMeshProps) {
  // Look up this item's kind in the catalog, to get its size
  const spec = CATALOG[item.type];

  return (
    <mesh
      // Position is the CENTRE of the box.
      //   x and z come from the data (where it stands on the floor)
      //   y = half its height, so it stands ON the floor (y = 0)
      position={[item.x, spec.height / 2, item.z]}
      // Turn it around the vertical axis, from the data
      rotation-y={item.rotationY}
      castShadow
    >
      {/* The box's size comes from the catalog: width, height, depth */}
      <boxGeometry args={[spec.width, spec.height, spec.depth]} />
      {/* The colour comes from the item's own data */}
      <meshStandardMaterial color={item.color} />
    </mesh>
  );
}
