// src/constants/defaultTiles.ts
import { TileType } from "../types/map"

export const DEFAULT_TILE_TYPES: TileType[] = [
  { id: "void",         label: "Void",        color: "#1a1a1a" },
  { id: "grass",        label: "Grass",       color: "#4a7c3f" },
  { id: "floor",        label: "Floor",       color: "#c8a96e" },
  { id: "wall",         label: "Wall",        color: "#6b6b6b" },
  { id: "water",        label: "Water",       color: "#3a6ea5" },
  { id: "door",         label: "Door",        color: "#8b4513" },
  { id: "stairs-up",    label: "Stairs Up",   color: "#d4af37" },
  { id: "stairs-down",  label: "Stairs Down", color: "#a0522d" },
]
