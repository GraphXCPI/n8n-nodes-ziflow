# Changelog

## 1.1.1

- Preserved legacy JSON request bodies on saved split-node operations even when the current OpenAPI operation does not declare a body.
- Marked native body collections required when the official request body is required.

## 1.1.0

- Added native operation-specific path, query, and request-body fields to all seven ZiFlow domain nodes.
- Added repeatable native controls for request bodies whose API schema is an array.
- Retained Advanced JSON input and automatic execution compatibility for saved JSON-only split-node workflows.
- Added a checked-in official OpenAPI snapshot, deterministic contract generation, 104/104 coverage verification, and native/legacy execution tests.
