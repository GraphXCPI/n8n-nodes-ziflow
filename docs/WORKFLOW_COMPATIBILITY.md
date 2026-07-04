# Workflow Compatibility Contract

This node is used by existing n8n workflows. The compatibility contract is the set of values saved in workflow JSON plus the node metadata n8n uses to hydrate the editor.

## Stable Node Identity

| Surface | Current Value | Why It Matters |
| --- | --- | --- |
| Package name | `n8n-nodes-ziflow` | Part of the saved workflow node type. |
| Node internal name | `ziFlow` | Saved workflows use `n8n-nodes-ziflow.ziFlow`. |
| Display name | `ZiFlow` | Editor-facing node name. |
| Credential name | `ziFlowApi` | Existing node credentials reference this credential type. |
| Declared versions | `[10]` | Live saved workflows include `typeVersion: 10`. |
| Subtitle | `={$parameter["operation"] + ": " + $parameter["resource"]}` | Editor-visible proof that saved resource and operation hydrate correctly. |

Do not rename these fields without an explicit migration plan.

## Saved Values Are Public API

n8n stores selected node options as plain values inside workflow JSON. For this node, the critical saved values are:

- `type`
- `typeVersion`
- `credentials`
- `parameters.resource`
- `parameters.operation`
- operation-specific parameter names
- expression strings that reference upstream or downstream node output

Changing a display name is usually safe. Changing a saved `value` is not safe.

## Resource Compatibility

Current resource values:

```text
folder
proof
file
review
comment
reviewer
webhook
template
version
user
team
workflowStage
decision
commentLabel
contact
checklistTemplate
decisionChecklist
decisionReason
guest
intakeForm
integration
workflowTemplate
scimUser
customProperty
proofStage
apiRequest
```

Current operations by resource:

| Resource | Value | Operations |
| --- | --- | --- |
| Folder | `folder` | list, get, getSubfolders, create, update, delete, archive, unarchive, move, search, getFolderUrl, getShare, updateShare |
| Proof | `proof` | list, get, create, update, delete, archive, getProofUrl, getReviewUrl, addFile, uploadFile, listFiles, lock, unlock, listVersions, copy, search, searchActivity, getActivities, deleteAllVersions, disconnectVersion, getEmails, addIntegrationProperties, updateIntegrationProperties, makeDecision, exportSummaryPdf, exportSummaryPdfWebhook, getSummaryPdfExportStatus, exportCommentsPdf, exportCommentsPdfWebhook, getCommentsPdfExportStatus |
| File | `file` | list, get, upload, download, update, delete |
| Review | `review` | list, get, submit, update, delete, getAllForProof |
| Comment | `comment` | list, get, add, update, reply, delete, label, like, addReactions, resolve |
| Reviewer | `reviewer` | list, get, add, update, remove |
| Webhook | `webhook` | list, get, create, update, delete, test |
| Template | `template` | list, get, create, update, delete |
| Version | `version` | list, get, compare, restore |
| User | `user` | list, get, create, update, delete, invite |
| Team | `team` | list, get, create, update, delete, addMember, removeMember |
| Workflow Stage | `workflowStage` | list, get, create, update, delete |
| Decision | `decision` | list, get, submit, update |
| Comment Label | `commentLabel` | list, get, create, update, delete |
| Contact | `contact` | list, get |
| Checklist Template | `checklistTemplate` | list, create, get, delete |
| Decision Checklist | `decisionChecklist` | get, update, addOption, getOption, updateOption, deleteOption |
| Decision Reason | `decisionReason` | get, update, addOption, getOption, updateOption, deleteOption |
| Guest | `guest` | add, update, delete |
| Intake Form | `intakeForm` | list |
| Integration | `integration` | list, getConnections, getPropertyGroups, getPropertyGroupProperties |
| Workflow Template | `workflowTemplate` | list, get, create, update, delete |
| SCIM User | `scimUser` | list, get, create, update |
| Custom Property | `customProperty` | listGroups, getGroup, createGroup, updateGroup, deleteGroup, getPropertyOptions, addPropertyOption, getPropertyOption, updatePropertyOption |
| Proof Stage | `proofStage` | updateStage, startStage, setFinalStatus, addReviewer, getReviewer, updateReviewer, deleteReviewer, addChecklists, getChecklist, markChecklistItem |
| API Request | `apiRequest` | make |

## Type Version Rules

This node currently declares:

```ts
version: [10]
```

Live workflow observation: 11 saved ZiFlow nodes currently use typeVersion 10 in the live n8n database.

Treat `typeVersion` as public API. If a future change needs a new version, add support for old and new versions first, migrate saved workflows deliberately, then verify representative workflows in the editor.

## UI Compatibility

The editor must be part of validation. A workflow can pass database-level checks and still be visibly broken.

Check:

- node icon renders;
- subtitle shows the expected operation and resource;
- operation dropdown shows the expected selected operation;
- required fields hydrate with saved values;
- expressions are still present;
- no unknown-node or missing-credential state appears.

## Mutation Policy

Some operations write to external systems. Do not execute mutating workflows end-to-end during compatibility validation unless live writes are approved.

Use non-mutating checks first:

1. Static build.
2. Saved workflow row validation.
3. n8n logs.
4. Browser/editor hydration.
5. Read-only node execution only where the selected operation is safe.

## Service-Specific Guardrails

- ZiFlow already declares version 10, matching live saved workflows.
- Many resources are mutating proof, review, webhook, team, user, and decision state; validate with read operations first.
- API Request appends the requested path under the configured API base URL and preserves the ZiFlow bearer authorization header.
- The repo previously still had starter README content; this documentation replaces that with node-specific runtime details.

## Recovery Rule

If saved workflow parameters are corrupted, prefer restoring from workflow history or exported workflow JSON:

1. Back up current workflow rows or workflow JSON.
2. Find the latest known-good snapshot.
3. Patch only affected nodes.
4. Preserve node type, typeVersion, resource, operation, credentials, and expressions.
5. Restart n8n if the node package changed.
6. Validate in the browser editor.

Do not blindly overwrite workflow JSON or guess at parameter values.
