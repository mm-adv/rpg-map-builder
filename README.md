# RPG Map Builder

A browser-based RPG map editor built with React + Pixi.js. Create multi-layered tile maps with a full editor toolset. Playable token mode coming in v2.

## Tech Stack

- **React + Vite** — UI and component structure
- **Pixi.js** — High-performance canvas rendering
- **Zustand** — State management (map data, editor state, undo/redo)
- **TypeScript** — Full type safety throughout

## Features (V1)

- 🎨 Tile-based map editor (paint, erase, fill tools)
- 📚 Multi-layer support (ground, objects, overlay)
- ↩️ Undo / redo with drag-paint batching
- 🧱 Custom tile types with color picker
- 💾 Save / load maps via localStorage
- 📤 Export maps as JSON

## Getting Started

```bash
npm install
npm run dev
```

## Project Structure

```
src/
├── components/     # React UI components
├── store/          # Zustand stores (map, history, editor)
├── types/          # TypeScript interfaces
├── pixi/           # Pixi.js canvas rendering
├── utils/          # Flood fill, serialization
└── constants/      # Default tile types
```

## Roadmap

- **V2** — Playable token movement, fog of war
- **V3** — GitHub sync, map sharing, multiplayer
