# AETHER architecture

## Design principles

1. Local-first: core operation must not depend on a hosted inference service.
2. CPU-first: optional accelerators are detected and benchmarked, never assumed.
3. Separate UI and execution: a stalled frontend must not corrupt or block the runtime.
4. Verify actions: never report an operation as complete until its outcome is checked.
5. Least privilege: actions require the minimum permission and destructive actions require approval.
6. Measured efficiency: publish real measurements rather than claiming unverified RAM/latency targets.

## Subsystems

| Subsystem | Responsibility |
|---|---|
| THINK | Language understanding and reasoning |
| PLAN | Convert requests into typed, inspectable task plans |
| VISION | On-demand screenshot/OCR perception |
| ACTION | Execute approved computer actions |
| MEMORY | Local working, episodic, semantic, and procedural memory |
| LEARN | Store successful workflows and tool outcomes |
| CONNECT | Integrations behind restricted interfaces |
| GUARD | Permissions, validation, approvals, audit, cancellation |

## Task lifecycle

`received -> understood -> planned -> authorised -> executing -> verifying -> completed`

Tasks may also enter `waiting_user`, `paused`, `retrying`, `failed`, or `cancelled`. Every task should have an ID, bounded timeouts, cancellation support, and a recorded outcome. Rollback is best-effort and must never be promised when an action is not reversible.

## Initial runtime boundary

The Tauri process exposes a small command surface to the frontend. Assistant logic belongs in the Rust runtime crate, not in UI event handlers. Future long-running tasks should be scheduled asynchronously and communicate progress through events rather than blocking UI commands.

## Model routing (planned)

- Deterministic code for simple operations.
- A small quantised local model for ordinary language tasks.
- Optional larger local model escalation for tasks that justify the extra memory and latency.
- Do not use model self-reported confidence as the only routing or safety signal.

The first inference backend is intended to use llama.cpp and GGUF, but the runtime should depend on an adapter interface rather than a specific model file.
