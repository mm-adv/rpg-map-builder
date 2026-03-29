// src/utils/floodFill.ts

export interface FillChange {
  x: number
  y: number
  oldTile: string
}

export function floodFill(
  tiles: string[][],
  startX: number,
  startY: number,
  newTileId: string
): FillChange[] {
  const targetId = tiles[startY]?.[startX]
  if (targetId === undefined || targetId === newTileId) return []

  const height = tiles.length
  const width = tiles[0].length
  const changes: FillChange[] = []
  const queue: [number, number][] = [[startX, startY]]
  const visited = new Set<string>()

  while (queue.length) {
    const [x, y] = queue.shift()!
    const key = `${x},${y}`
    if (visited.has(key)) continue
    visited.add(key)
    if (x < 0 || x >= width || y < 0 || y >= height) continue
    if (tiles[y][x] !== targetId) continue

    changes.push({ x, y, oldTile: tiles[y][x] })
    tiles[y][x] = newTileId

    queue.push([x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1])
  }

  return changes
}
