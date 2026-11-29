export const FURNITURE_TYPES = ['sofa', 'table', 'chair'] as const;

export type FurnitureType = (typeof FURNITURE_TYPES)[number];

export interface FurnitureSpec {
  label: string;   // the name shown to the user
  width: number;   // left to right (x)
  height: number;  // bottom to top (y)
  depth: number;   // back to front (z)
  color: string;   // the default colour
}

export const CATALOG: Record<FurnitureType, FurnitureSpec> = {
  sofa: { label: 'Sofa', width: 2, height: 0.8, depth: 0.9, color: '#6b7280' },
  table: { label: 'Table', width: 1.2, height: 0.75, depth: 0.8, color: '#a16207' },
  chair: { label: 'Chair', width: 0.5, height: 0.9, depth: 0.5, color: '#78716c' },
};