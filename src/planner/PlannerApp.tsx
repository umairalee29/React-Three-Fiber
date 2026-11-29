import { useState } from "react";
import { Header } from "../components/Header";
import { CATALOG } from "./catalog";
import { createFurnitureItem, type FurnitureItem } from "./furniture";
import { RoomScene } from "./RoomScene";

const STARTING_ITEMS: FurnitureItem[] = [
  createFurnitureItem("sofa", 0, -1.5), // near the back
  createFurnitureItem("table", 0, 0), // in the middle
  createFurnitureItem("chair", 1.2, 0), // to the right of the table
];

export function PlannerApp() {
  // ALL the furniture in the room, as STATE.
  // This array is the single source of truth: the 3D scene will be built from it.
  const [items, _setItems] = useState<FurnitureItem[]>(STARTING_ITEMS);

  return (
    <>
      <Header title="Mini room planner (R3F)" />

      <main style={{ padding: 24 }}>
        <RoomScene items={items} />
        <h2 style={{ marginTop: 24 }}>
          Furniture in the room ({items.length})
        </h2>

        {/* A plain text list, to check the data before we draw it in 3D */}
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              {CATALOG[item.type].label} at x = {item.x}, z = {item.z}, colour{" "}
              {item.color}
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
