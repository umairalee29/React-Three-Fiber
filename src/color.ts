export const BOX_COLORS = ['orange', 'hotpink', 'royalblue', 'seagreen'] as const;

export type BoxColor = (typeof BOX_COLORS)[number];