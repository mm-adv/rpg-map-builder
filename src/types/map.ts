// src/types/map.ts — single source of truth for all map-related types

export interface TileType {
  id: string
  label: string
  color: string        // hex e.g. "#6b6b6b"
  spriteKey?: string   // reserved for future sprite atlas support
}

export interface Layer {
  id: string
  name: string
  visible: boolean
  locked: boolean
  tiles: string[][]    // [y][x] → TileType.id | "void"
}

export interface MapData {
  id: string
  name: string
  width: number        // tile columns
  height: number       // tile rows
  tileSize: number     // pixels per tile, default 32
  layers: Layer[]      // ordered bottom to top; index 0 = bottom
  tileTypes: TileType[] // built-in + user-defined, travels with the map
}
