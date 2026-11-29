import { CATALOG, type FurnitureType } from "./catalog";

export interface FurnitureItem {
  id: string; // unique, so we can find this exact item (and use it as a React key)
  type: FurnitureType; // which kind: 'sofa', 'table' or 'chair'
  x: number; // position left/right on the floor, in metres
  z: number; // position back/front on the floor, in metres
  rotationY: number; // rotation around the vertical axis, in radians
  color: string; // its own colour (starts as the catalog's default)
}

export function createFurnitureItem(
  type: FurnitureType,
  x = 0,
  z = 0,
): FurnitureItem {
  return {
    id: crypto.randomUUID(),
    type,
    x,
    z,
    rotationY: 0,
    color: CATALOG[type].color,
  };
}
