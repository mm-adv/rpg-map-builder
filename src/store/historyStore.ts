// src/store/historyStore.ts
import { create } from "zustand"
import { useMapStore } from "./mapStore"

export interface TileChange {
  x: number
  y: number
  oldTile: string
  newTile: string
}

export interface Command {
  type: "PAINT_BATCH" | "FILL"
  layerId: string
  changes: TileChange[]
}

interface HistoryStore {
  stack: Command[]
  index: number
  push: (cmd: Command) => void
  undo: () => void
  redo: () => void
  canUndo: () => boolean
  canRedo: () => boolean
  clear: () => void
}

export const useHistoryStore = create<HistoryStore>((set, get) => ({
  stack: [],
  index: -1,

  push: (cmd) =>
    set((s) => ({
      stack: [...s.stack.slice(0, s.index + 1), cmd],
      index: s.index + 1,
    })),

  undo: () => {
    const { stack, index } = get()
    if (index < 0) return
    const cmd = stack[index]
    const { paintTiles } = useMapStore.getState()
    paintTiles(
      cmd.layerId,
      cmd.changes.map(({ x, y, oldTile }) => ({ x, y, tileId: oldTile }))
    )
    set((s) => ({ index: s.index - 1 }))
  },

  redo: () => {
    const { stack, index } = get()
    if (index >= stack.length - 1) return
    const cmd = stack[index + 1]
    const { paintTiles } = useMapStore.getState()
    paintTiles(
      cmd.layerId,
      cmd.changes.map(({ x, y, newTile }) => ({ x, y, tileId: newTile }))
    )
    set((s) => ({ index: s.index + 1 }))
  },

  canUndo: () => get().index >= 0,
  canRedo: () => get().index < get().stack.length - 1,

  clear: () => set({ stack: [], index: -1 }),
}))
