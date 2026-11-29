import { useState } from "react";
import { Header } from "../components/Header";
import { CATALOG, FURNITURE_TYPES, type FurnitureType } from "./catalog";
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
  const [items, setItems] = useState<FurnitureItem[]>(STARTING_ITEMS);

  function addFurniture(type: FurnitureType) {
    const x = Math.random() * 4 - 2;
    const z = Math.random() * 4 - 2;
    const newItem = createFurnitureItem(type, x, z);
    console.log("New chair data: ", newItem);
    setItems((current) => [...current, newItem]);
  }

  return (
    <>
      <Header title="Mini room planner (R3F)" />

      <main style={{ padding: 24 }}>
        {FURNITURE_TYPES.map((type) => (
          <button
            key={type}
            onClick={() => addFurniture(type)}
            style={{ marginRight: 8 }}
          >
            + {CATALOG[type].label}
          </button>
        ))}
        <RoomScene items={items} />
        <h2 style={{ marginTop: 24 }}>
          Furniture in the room ({items.length})
        </h2>
        {/* A plain text list, to check the data before we draw it in 3D */}
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              {CATALOG[item.type].label} at x = {item.x.toFixed(2)}, z ={" "}
              {item.z.toFixed(2)}, colour {item.color}
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
