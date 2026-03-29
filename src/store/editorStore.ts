// src/store/editorStore.ts
import { create } from "zustand"

export type Tool = "paint" | "erase" | "fill"

interface EditorStore {
  activeTool: Tool
  activeLayerId: string
  selectedTileId: string
  showGrid: boolean
  setTool: (tool: Tool) => void
  setActiveLayer: (id: string) => void
  setSelectedTile: (id: string) => void
  toggleGrid: () => void
}

export const useEditorStore = create<EditorStore>((set) => ({
  activeTool: "paint",
  activeLayerId: "",       // initialized to first layer id on app mount
  selectedTileId: "floor",
  showGrid: true,

  setTool: (tool) => set({ activeTool: tool }),
  setActiveLayer: (id) => set({ activeLayerId: id }),
  setSelectedTile: (id) => set({ selectedTileId: id }),
  toggleGrid: () => set((s) => ({ showGrid: !s.showGrid })),
}))
