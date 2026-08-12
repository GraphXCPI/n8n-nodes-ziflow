# Build and Release Semantics

This document defines how `n8n-nodes-ziflow` is built, deployed, and validated.

The short version: `npm run build` proves the package compiles, but it does not prove saved n8n workflows will load correctly. Saved workflow compatibility must be checked separately.

## Package Model

| Layer | Files | Purpose |
| --- | --- | --- |
| Source | `nodes/ZiFlow/*.node.ts`, `nodes/ZiFlow/shared/*.ts`, `credentials/ZiFlowApi.credentials.ts` | Human-edited TypeScript source. |
| Runtime | `dist/nodes/ZiFlow/*.node.js`, `dist/credentials/ZiFlowApi.credentials.js`, `dist/**/*.svg` | Files loaded by n8n. |
| Docs | `README.md`, `docs/*.md`, node-local README | Build, runtime, and compatibility documentation. |

The npm package payload is `dist/`. n8n discovers this node through the `n8n` manifest in `package.json`.

## Build Commands

| Command | Meaning |
| --- | --- |
| `npm install` | Install local build dependencies. |
| `npm run build` | Build the package with the official n8n node tool. |
| `npm run dev` | Watch TypeScript compilation when available. |
| `npm run clean` | Remove `dist/`. Rebuild before testing or committing. |
| `npm run contract:update` | Refresh the checked-in official OpenAPI and schema snapshots, then regenerate native operation metadata. |
| `npm test` | Build and verify 104/104 API mapping, native controls, multiple items, and saved JSON workflow compatibility. |
| `npm run lint` | Run the official n8n community-node lint rules. |
| `npm audit --omit=dev --omit=peer` | Verify the published runtime tree has no known vulnerabilities. |
| `npm run public:export -- --clean` | Generate the sanitized public customer package export. |
| `npm run public:scan` | Scan the public export for private paths, emails, repos, and secrets. |
| `npm run prepublishOnly` | npm publish guard. |

Current build script:

```bash
npm run n8n-node:build
```

Current dev script:

```bash
node ./node_modules/typescript/bin/tsc --watch
```

The build uses `@n8n/node-cli` so static files, icons, TypeScript output, and `dist/package.json` are produced in the shape expected by n8n community nodes.

## TypeScript Output

`tsconfig.json` compiles source TypeScript into `dist/` and emits declaration files.

Primary runtime outputs:

- `dist/nodes/ZiFlow/ZiFlow.node.js`
- `dist/nodes/ZiFlow/ZiFlowProofs.node.js`
- `dist/nodes/ZiFlow/ZiFlowFolders.node.js`
- `dist/nodes/ZiFlow/ZiFlowComments.node.js`
- `dist/nodes/ZiFlow/ZiFlowPeople.node.js`
- `dist/nodes/ZiFlow/ZiFlowTemplates.node.js`
- `dist/nodes/ZiFlow/ZiFlowWebhooks.node.js`
- `dist/nodes/ZiFlow/ZiFlowAdmin.node.js`
- `dist/nodes/ZiFlow/ZiFlowApiRequest.node.js`
- `dist/credentials/ZiFlowApi.credentials.js`

Any source change that affects runtime behavior must be followed by `npm run build` and the matching `dist/` change must be committed.

## Icon Semantics

Icon references:

```ts
icon: { light: 'file:ziflow.svg', dark: 'file:ziflow.dark.svg' }
```

The SVG icons are stored in the package source and copied by the n8n node tool. They must never reference a dev server URL.

If the icon appears broken in n8n, verify the matching SVG exists in the runtime `dist` node folder and credential folder, restart n8n, and confirm the public icon route returns `200 image/svg+xml`.

## Runtime Request Flow

1. Reads API Key and Base URL from ziFlowApi credentials.
2. Normalizes Base URL by trimming a trailing slash.
3. Sends REST requests through n8n credential authentication.
4. Builds requestOptions per resource and operation, then calls `httpRequestWithAuthentication`.
5. Returns response data to n8n or throws NodeOperationError on failure.

## Saved Workflow Validation

Build success does not validate saved workflows.

Minimum compatibility checks:

1. Extract declared node versions from `nodes/ZiFlow/ZiFlow.node.ts` and `dist/nodes/ZiFlow/ZiFlow.node.js`.
2. Query saved n8n workflows for `n8n-nodes-ziflow.ziFlow` nodes.
3. Confirm every saved `typeVersion` is declared by the node.
4. Confirm every saved `parameters.resource` exists in the current resource dropdown.
5. Confirm every saved `parameters.operation` exists for that resource.
6. Confirm legacy parameter names used by active workflows still exist.
7. Open representative active workflows in the browser editor and verify icon, subtitle, resource, operation, and fields.

Current saved workflow export observation: active ZiFlow workflows use the original `n8n-nodes-ziflow.ziFlow` node for folder list/create/getSubfolders and proof list/get/getProofUrl. The legacy node remains in the package for those workflows.

## Release Checklist

1. Understand `git status --short --branch`; do not overwrite unrelated local changes.
2. Run `npm ci`, `npm test`, `npm run lint`, `npm audit --omit=dev --omit=peer`, and `npm pack --dry-run`.
3. Include matching `dist/` changes for runtime source changes.
4. Update README and docs for resource, operation, build, or compatibility changes.
5. Preserve node name, credential name, resource values, operation values, parameter names, and declared versions unless there is an explicit workflow migration.
6. Run saved-workflow validation for deployments that touch existing contracts.
7. Run browser/editor validation after large node changes.
