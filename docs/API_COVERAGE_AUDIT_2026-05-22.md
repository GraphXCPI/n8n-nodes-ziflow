
## Sources Checked

- ZiFlow API docs: https://api-docs.ziflow.com/
- ZiFlow OpenAPI document: https://api-docs.ziflow.com/data/openapi.json

## Expansion Added

- Added `apiRequest.make` as an authenticated escape hatch under the configured ZiFlow API base URL.
- Added Proof `disconnectVersion` for `POST /v1/proofs/{id}/disconnect-version`.
- Added Proof PDF webhook/status operations:
  - `exportSummaryPdfWebhook` for `GET /v1/proofs/{id}/summary/pdf`
  - `getSummaryPdfExportStatus` for `GET /v1/proofs/{id}/summary/pdf/{request_id}`
  - `exportCommentsPdfWebhook` for `GET /v1/proofs/{id}/comments/pdf`
  - `getCommentsPdfExportStatus` for `GET /v1/proofs/{id}/comments/pdf/{request_id}`
- Added Checklist Template `list` and `delete`.
- Added Integration `getPropertyGroupProperties`.

## Deferred

The existing ZiFlow node already contains broad legacy coverage. This pass only promoted current OpenAPI endpoints that were unambiguous and fit the existing parameter model. Older non-current operations were not removed because saved workflows may still reference them.

## Compatibility Notes

- Existing saved resource and operation values were not renamed.
- `typeVersion` was not changed.
- Mutating proof/review/team/user/webhook paths still require live-write approval before end-to-end workflow execution.
- `npm run build` must remain green before deployment.
