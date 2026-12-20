# Code Quality & Verification Gate

## 1. Completeness & Type Safety
- No placeholder functions, stubbed logic, or unfinished `TODO` mocks unless explicitly requested.
- Maintain strict type safety across all languages (Dart, TypeScript, Python, Kotlin, Swift).
- Handle error paths explicitly; never silently swallow exceptions.

## 2. Verification Before Done
- Never claim a task is complete without running relevant checks for the project stack (e.g., `dart analyze` / `flutter test`, `tsc --noEmit`, `pytest`, linter, or build) and confirming they pass.
- Verify `git diff` is clean, minimal, and free of unintended debug logs or secrets.

## 3. Context Hygiene
- Respect `.agentignore` and `.gitignore`; do not read generated build artifacts, caches, or large lockfiles into context unless strictly required.
