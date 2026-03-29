// src/utils/mapSerializer.ts
import { MapData } from "../types/map"

const STORAGE_KEY = "rpg-map-builder:maps"

export const emptyGrid = (width: number, height: number): string[][] =>
  Array.from({ length: height }, () => Array(width).fill("void"))

export const saveMap = (map: MapData): void => {
  const all = loadAllMaps()
  all[map.id] = map
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all))
}

export const loadMap = (id: string): MapData | null => {
  const all = loadAllMaps()
  return all[id] ?? null
}

export const loadAllMaps = (): Record<string, MapData> => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

export const deleteMap = (id: string): void => {
  const all = loadAllMaps()
  delete all[id]
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all))
}

export const exportMapJSON = (map: MapData): void => {
  const blob = new Blob([JSON.stringify(map, null, 2)], { type: "application/json" })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = `${map.name.replace(/\s+/g, "-").toLowerCase()}.map.json`
  a.click()
  URL.revokeObjectURL(url)
}

export const importMapJSON = (file: File): Promise<MapData> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const map = JSON.parse(e.target?.result as string) as MapData
        resolve(map)
      } catch {
        reject(new Error("Invalid map file"))
      }
    }
    reader.onerror = () => reject(new Error("Failed to read file"))
    reader.readAsText(file)
  })
