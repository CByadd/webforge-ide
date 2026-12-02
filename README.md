# WebForge IDE

A browser-based cloud IDE featuring a Monaco code editor, integrated `xterm.js` terminal, real-time Socket.IO workspace sync, and Dockerized runtime support.

## Architecture

- **`client/`**: React + TypeScript + Vite frontend using `@monaco-editor/react` and `@xterm/xterm`.
- **`server/`**: Node.js + Express + TypeScript backend with Socket.IO for live terminal/editor communication, MongoDB persistence, and a `Dockerfile` for containerized execution.

## Getting Started

### Server
```bash
cd server
npm install
npm run dev
```

### Client
```bash
cd client
npm install
npm run dev
```
