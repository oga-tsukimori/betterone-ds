// Shared option lists for stories. These mirror the real prop types of the components.
export const placements = [
  "bottom", "bottom left", "bottom right", "bottom start", "bottom end",
  "top", "top left", "top right", "top start", "top end",
  "left", "left top", "left bottom", "start", "start top", "start bottom",
  "right", "right top", "right bottom", "end", "end top", "end bottom",
] as const
export type Placement = (typeof placements)[number]
