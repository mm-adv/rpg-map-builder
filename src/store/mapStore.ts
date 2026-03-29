// src/store/mapStore.ts
import { create } from "zustand"
import { MapData, Layer, TileType } from "../types/map"
import { DEFAULT_TILE_TYPES } from "../constants/defaultTiles"
import { emptyGrid } from "../utils/mapSerializer"

const W = 20
const H = 20

const DEFAULT_MAP: MapData = {
  id: crypto.randomUUID(),
  name: "Untitled Map",
  width: W,
  height: H,
  tileSize: 32,
  tileTypes: [...DEFAULT_TILE_TYPES],
  layers: [
    {
      id: crypto.randomUUID(),
      name: "Ground",
      visible: true,
      locked: false,
      tiles: emptyGrid(W, H),
    },
  ],
}

interface MapStore {
  mapData: MapData
  setMapData: (map: MapData) => void
  paintTile: (layerId: string, x: number, y: number, tileId: string) => void
  paintTiles: (layerId: string, changes: Array<{ x: number; y: number; tileId: string }>) => void
  addLayer: (name: string) => void
  removeLayer: (layerId: string) => void
  reorderLayers: (layers: Layer[]) => void
  toggleLayerVisibility: (layerId: string) => void
  toggleLayerLock: (layerId: string) => void
  renameLayer: (layerId: string, name: string) => void
  addTileType: (tile: TileType) => void
  removeTileType: (tileId: string) => void
}

export const useMapStore = create<MapStore>((set) => ({
  mapData: DEFAULT_MAP,

  setMapData: (map) => set({ mapData: map }),

  paintTile: (layerId, x, y, tileId) =>
    set((state) => ({
      mapData: {
        ...state.mapData,
        layers: state.mapData.layers.map((layer) => {
          if (layer.id !== layerId || layer.locked) return layer
          const tiles = layer.tiles.map((row) => [...row])
          tiles[y][x] = tileId
          return { ...layer, tiles }
        }),
      },
    })),

  paintTiles: (layerId, changes) =>
    set((state) => ({
      mapData: {
        ...state.mapData,
        layers: state.mapData.layers.map((layer) => {
          if (layer.id !== layerId || layer.locked) return layer
          const tiles = layer.tiles.map((row) => [...row])
          for (const { x, y, tileId } of changes) {
            tiles[y][x] = tileId
          }
          return { ...layer, tiles }
        }),
      },
    })),

  addLayer: (name) =>
    set((state) => ({
      mapData: {
        ...state.mapData,
        layers: [
          ...state.mapData.layers,
          {
            id: crypto.randomUUID(),
            name,
            visible: true,
            locked: false,
            tiles: emptyGrid(state.mapData.width, state.mapData.height),
          },
        ],
      },
    })),

  removeLayer: (layerId) =>
    set((state) => ({
      mapData: {
        ...state.mapData,
        layers: state.mapData.layers.filter((l) => l.id !== layerId),
      },
    })),

  reorderLayers: (layers) =>
    set((state) => ({ mapData: { ...state.mapData, layers } })),

  toggleLayerVisibility: (layerId) =>
    set((state) => ({
      mapData: {
        ...state.mapData,
        layers: state.mapData.layers.map((l) =>
          l.id === layerId ? { ...l, visible: !l.visible } : l
        ),
      },
    })),

  toggleLayerLock: (layerId) =>
    set((state) => ({
      mapData: {
        ...state.mapData,
        layers: state.mapData.layers.map((l) =>
          l.id === layerId ? { ...l, locked: !l.locked } : l
        ),
      },
    })),

  renameLayer: (layerId, name) =>
    set((state) => ({
      mapData: {
        ...state.mapData,
        layers: state.mapData.layers.map((l) =>
          l.id === layerId ? { ...l, name } : l
        ),
      },
    })),

  addTileType: (tile) =>
    set((state) => ({
      mapData: {
        ...state.mapData,
        tileTypes: [...state.mapData.tileTypes, tile],
      },
    })),

  removeTileType: (tileId) =>
    set((state) => ({
      mapData: {
        ...state.mapData,
        tileTypes: state.mapData.tileTypes.filter((t) => t.id !== tileId),
      },
    })),
}))
