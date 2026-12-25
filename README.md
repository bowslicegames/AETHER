# AETHER

**Autonomous Execution, Thinking, Handling and Efficient Reasoning**

AETHER is a Windows-first, local desktop assistant designed around a lightweight floating avatar, a Rust runtime, and permission-controlled computer automation.

## Current status

This repository is at the initial foundation stage. The current application is a desktop-shell prototype: it provides the floating avatar, an expandable assistant panel, and a live runtime-status bridge. It does **not** yet claim to reason with a local model or control the desktop. Those capabilities will be added behind tested interfaces in later milestones.

## Architecture

- **Desktop shell:** Tauri 2 + TypeScript/CSS.
- **Runtime:** Rust, kept separate from the UI.
- **Intelligence:** local GGUF inference through a replaceable inference adapter (planned).
- **Windows control:** native Windows APIs and UI Automation (planned).
- **Memory:** local SQLite store (planned).
- **Safety:** explicit permissions, action verification, cancellation, and audit history (planned).

## Development

Prerequisites: Windows 11, Rust stable, the Visual Studio C++ Build Tools, and Node.js 20+.

```powershell
npm install
npm run tauri dev
```

Build a Windows installer/bundle:

```powershell
npm run tauri build
```

## Resource policy

AETHER is CPU-first and must detect available hardware at runtime. It must not assume a particular Ryzen AI processor or require a discrete GPU. Memory targets are provisional until measured on supported hardware.

## Roadmap

1. Desktop shell and Rust runtime foundation.
2. Local model integration and model routing.
3. Windows accessibility/UI Automation bridge.
4. Guarded task execution with approval, cancellation, and verification.
5. Persistent memory and workflow learning.
6. On-demand vision and sandboxed integrations.
7. Installer, benchmarks, security review, and regression testing.

See [ARCHITECTURE.md](ARCHITECTURE.md) and [SECURITY.md](SECURITY.md).
