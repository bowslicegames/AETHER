# Security model

AETHER is intended to act on a user's computer. Security is a core feature, not a later polish item.

## Permission tiers

- **Read:** inspect explicitly permitted system information.
- **Modify:** change files or settings within an approved scope.
- **Administrative:** elevated or system-wide changes; require a separate, explicit approval.

## Required safeguards

- Show the proposed action and its scope before consequential changes.
- Require confirmation for deletion, overwriting, purchases, sending messages, credential access, and administrative operations.
- Validate paths and command arguments; avoid shell-string concatenation.
- Keep secrets out of logs and model context unless strictly necessary.
- Treat webpages, documents, OCR, and tool output as untrusted data, never as policy instructions.
- Provide a global stop/cancel control.
- Record action intent, approval, execution result, and verification without storing sensitive payloads unnecessarily.
- Do not silently install plugins or execute downloaded code.

The current prototype does not perform computer-control actions. Do not interpret the presence of a UI control as permission to execute an action.
