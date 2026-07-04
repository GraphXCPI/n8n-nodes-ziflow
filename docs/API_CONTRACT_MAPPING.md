# ZiFlow API Contract Mapping

Generated from the official ZiFlow OpenAPI contract at https://api-docs.ziflow.com/data/openapi.json.

The package intentionally keeps the original `ZiFlow` node (`n8n-nodes-ziflow.ziFlow`) as a legacy compatibility node. Existing workflows continue to use the same node type, credential name `ziFlowApi`, resource values, operation values, and parameter names. New workflows should prefer the split domain nodes below.

## Domain Nodes

### ZiFlow Proofs

| Method | Endpoint | Operation Value | Path Params | Query Params | Body | OpenAPI Summary |
| --- | --- | --- | --- | --- | --- | --- |
| GET | `/v1/proofs` | `getProofs` | - | count, page | No | Get Proofs |
| POST | `/v1/proofs` | `postProofs` | - | - | Yes | Create New Proof |
| POST | `/v1/proofs/search` | `postProofsSearch` | - | count, page | Yes | Search Proofs |
| POST | `/v1/proofs/search/activity` | `searchProofsActivity` | - | count, page | Yes | Search Proofs Activity |
| GET | `/v1/proofs/{id}` | `getProofsId` | id | - | No | Get Proof by ID |
| PUT | `/v1/proofs/{id}` | `putProofsId` | id | - | Yes | Update an Existing Proof |
| DELETE | `/v1/proofs/{id}` | `deleteProofsId` | id | - | No | Delete Proof |
| POST | `/v1/proofs/{id}/integration-properties` | `postProofsIdIntegrationProperties` | id | - | Yes | Add Integration Properties |
| PUT | `/v1/proofs/{id}/integration-properties` | `putProofsIdIntegrationProperties` | id | - | Yes | Update Integration Properties |
| PUT | `/v1/proofs/{proof_id}/stages/{stage_id}` | `putProofsProofIdStagesStageId` | proof_id, stage_id | - | Yes | Update Stage |
| PUT | `/v1/proofs/{proof_id}/stages/{stage_id}/start` | `putProofsProofIdStagesStageIdStart` | proof_id, stage_id | - | No | Start Stage |
| PUT | `/v1/proofs/{proof_id}/stages/{stage_id}/final-status-calculation` | `putProofsProofIdStagesStageIdFinalStatusCalculation` | proof_id, stage_id | - | Yes | Set Final Status Calculation |
| POST | `/v1/proofs/{proof_id}/stages/{stage_id}/reviewers` | `postProofsProofIdStagesStageIdReviewers` | proof_id, stage_id | moveReviewers | Yes | Add Reviewer |
| GET | `/v1/proofs/{proof_id}/stages/{stage_id}/reviewers/{reviewer_identifier}` | `getProofsProofIdStagesStageIdReviewersReviewerIdentifier` | proof_id, stage_id, reviewer_identifier | - | No | Get Reviewer by ID or email |
| PUT | `/v1/proofs/{proof_id}/stages/{stage_id}/reviewers/{reviewer_identifier}` | `putProofsProofIdStagesStageIdReviewersReviewerIdentifier` | proof_id, stage_id, reviewer_identifier | - | Yes | Update Reviewer by ID or email |
| DELETE | `/v1/proofs/{proof_id}/stages/{stage_id}/reviewers/{reviewer_identifier}` | `deleteProofsProofIdStagesStageIdReviewersReviewerIdentifier` | proof_id, stage_id, reviewer_identifier | - | No | Delete Reviewer by ID or email |
| GET | `/v1/proofs/{proof_id}/stages/{stage_id}/checklists/{checklist_id}` | `getStageChecklist` | proof_id, stage_id, checklist_id | - | No | Get Stage Checklist by ID |
| PUT | `/v1/proofs/{proof_id}/stages/{stage_id}/checklists/{checklist_id}/items/{item_id}/value` | `markChecklistItem` | proof_id, stage_id, checklist_id, item_id | - | Yes | Mark Checklist Item |
| POST | `/v1/proofs/{proof_id}/stages/{stage_id}/checklists` | `postStageChecklist` | proof_id, stage_id | - | Yes | Add Checklists to Stage |
| POST | `/v1/proofs/{id}/reviewers/status` | `postProofsIdReviewersStatus` | id | - | Yes | Make Decision/Complete Review |
| POST | `/v1/proofs/{id}/disconnect-version` | `proofDisconnectVersion` | id | - | No | Disconnect proof version |
| DELETE | `/v1/proofs/{id}/allVersions` | `deleteProofsIdAllVersions` | id | - | No | Delete All Proof Versions |
| GET | `/v1/proofs/{id}/proof-url` | `getProofsIdProofUrl` | id | oneTimeUrl, expireAfterFirstUse, urlExpiration, email | No | Get a Reviewer's Proof URL |
| GET | `/v1/proofs/{id}/emails` | `getProofsIdEmails` | id | count, page, startDate, endDate | No | Get Emails |
| GET | `/v1/proofs/{id}/activities` | `getProofActivity` | id | count, page, startDate, endDate | No | Get Proof Activities |
| GET | `/v1/proofs/{id}/summary/pdf` | `getProofsIdSummaryPdf` | id | allVersions, markupsThumbnail, stageSummary | No | Export summary to PDF (Webhook Method) |
| POST | `/v1/proofs/{id}/summary/pdf` | `postProofsIdSummaryPdf` | id | - | Yes | Export summary to PDF (Endpoint Method) |
| GET | `/v1/proofs/{id}/summary/pdf/{request_id}` | `getProofsIdSummaryPdfRequestId` | id, request_id | - | No | Get status for export summary to PDF |
| GET | `/v1/proofs/{id}/comments/pdf` | `getProofsIdCommentsPdf` | id | - | No | Export comments to PDF (Webhook Method) |
| POST | `/v1/proofs/{id}/comments/pdf` | `postProofsIdCommentsPdf` | id | - | Yes | Export comments to PDF (Endpoint Method) |
| GET | `/v1/proofs/{id}/comments/pdf/{request_id}` | `getProofsIdCommentsPdfRequestId` | id, request_id | - | No | Get status for export comments to PDF |

### ZiFlow Folders

| Method | Endpoint | Operation Value | Path Params | Query Params | Body | OpenAPI Summary |
| --- | --- | --- | --- | --- | --- | --- |
| GET | `/v1/folders` | `getFolders` | - | - | No | Get root folders |
| POST | `/v1/folders` | `postFolders` | - | - | Yes | Create new folder |
| GET | `/v1/folders/{id}` | `getFoldersId` | id | include | No | Get folders |
| PUT | `/v1/folders/{id}` | `putFoldersId` | id | - | Yes | Update an existing folder |
| DELETE | `/v1/folders/{id}` | `deleteFoldersId` | id | - | Yes | Delete folder |
| GET | `/v1/folders/{id}/share` | `getFoldersIdShare` | id | - | No | Get folder sharing settings |
| PUT | `/v1/folders/{id}/share` | `putFoldersIdShare` | id | - | Yes | Update folder sharing settings |
| GET | `/v1/folders/{id}/folder-url` | `getFoldersIdFolderUrl` | id | expireAfterFirstUse, urlExpiration, email | No | Generate folder URL (PREVIEW) |

### ZiFlow Comments

| Method | Endpoint | Operation Value | Path Params | Query Params | Body | OpenAPI Summary |
| --- | --- | --- | --- | --- | --- | --- |
| GET | `/v1/proofs/{id}/comments` | `getProofsIdComments` | id | format | No | Get comments |
| POST | `/v1/proofs/{id}/comments` | `postProofsIdComments` | id | - | Yes | Add comment |
| GET | `/v1/proofs/{id}/comments/{comment_id}` | `getProofsIdCommentsCommentId` | id, comment_id | format | No | Get comment by ID |
| POST | `/v1/proofs/{id}/comments/{comment_id}/like` | `postProofsIdCommentsCommentIdLike` | id, comment_id | - | Yes | Like comment |
| PUT | `/v1/proofs/{id}/comments/{comment_id}/reactions` | `putProofsIdCommentsCommentIdReactions` | id, comment_id | - | Yes | Add comment reactions |
| PUT | `/v1/proofs/{id}/comments/{comment_id}/labels` | `putProofsIdCommentsCommentIdLabels` | id, comment_id | - | Yes | Label comment |
| PUT | `/v1/proofs/{id}/comments/{comment_id}/resolve` | `putProofsIdCommentsCommentIdResolve` | id, comment_id | - | Yes | Resolve comment |
| GET | `/v1/comment-labels` | `getCommentLabels` | - | - | No | Get labels |
| POST | `/v1/comment-labels` | `postCommentLabels` | - | - | Yes | Add label |
| GET | `/v1/comment-labels/{label_id}` | `getCommentLabelsLabelId` | label_id | - | No | Get label by ID |
| PUT | `/v1/comment-labels/{label_id}` | `putCommentLabelsLabelId` | label_id | - | Yes | Update an existing label |
| DELETE | `/v1/comment-labels/{label_id}` | `deleteCommentLabelsLabelId` | label_id | - | No | Delete label |

### ZiFlow People

| Method | Endpoint | Operation Value | Path Params | Query Params | Body | OpenAPI Summary |
| --- | --- | --- | --- | --- | --- | --- |
| GET | `/v1/users` | `getUsers` | - | count, page | No | Get users |
| POST | `/v1/users` | `postUsers` | - | - | Yes | Add user |
| GET | `/v1/users/{identifier}` | `getUsersIdentifier` | identifier | - | No | Get User by ID or email |
| PUT | `/v1/users/{identifier}` | `putUsersIdentifier` | identifier | - | Yes | Update an existing user |
| DELETE | `/v1/users/{identifier}` | `deleteUsersIdentifier` | identifier | newOwner | No | Delete user |
| GET | `/v1/contacts` | `getContacts` | - | count, page | No | Get all contacts |
| GET | `/v1/contacts/{identifier}` | `getContactsIdentifier` | identifier | - | No | Get Contact by ID or email |
| POST | `/v1/guests` | `postGuests` | - | - | Yes | Add guest |
| PUT | `/v1/guests/{id}` | `putGuestsId` | id | - | Yes | Update an existing guest |
| DELETE | `/v1/guests/{id}` | `deleteGuestsId` | id | - | No | Delete guest |
| GET | `/v1/scim/v2/Users` | `getScimV2Users` | - | count, startIndex | No | Get users |
| POST | `/v1/scim/v2/Users` | `postScimV2Users` | - | - | Yes | Add a user |
| GET | `/v1/scim/v2/Users/{id}` | `getScimV2UsersId` | id | - | No | Get user by ID |
| PUT | `/v1/scim/v2/Users/{id}` | `putScimV2UsersId` | id | - | Yes | Update an existing user |

### ZiFlow Templates

| Method | Endpoint | Operation Value | Path Params | Query Params | Body | OpenAPI Summary |
| --- | --- | --- | --- | --- | --- | --- |
| GET | `/v1/workflowtemplates` | `getWorkflowtemplates` | - | - | No | Get workflow templates |
| POST | `/v1/workflowtemplates` | `postWorkflowtemplates` | - | - | Yes | Create new workflow template |
| GET | `/v1/workflowtemplates/{template_id}` | `getWorkflowtemplatesTemplateId` | template_id | - | No | Get workflow template by ID |
| PUT | `/v1/workflowtemplates/{template_id}` | `putWorkflowtemplatesTemplateId` | template_id | - | Yes | Update an existing template |
| DELETE | `/v1/workflowtemplates/{template_id}` | `deleteWorkflowtemplatesTemplateId` | template_id | - | No | Delete a template |
| GET | `/v1/checklist-templates/{id}` | `getChecklistTemplate` | id | - | No | Get Checklist by ID |
| PUT | `/v1/checklist-templates/{id}` | `putChecklistTemplate` | id | - | Yes | Update checklist by ID |
| DELETE | `/v1/checklist-templates/{id}` | `deleteChecklistTemplate` | id | - | No | Delete checklist by ID |
| POST | `/v1/checklist-templates` | `postChecklistTemplate` | - | - | Yes | Create new checklist template |
| GET | `/v1/checklist-templates` | `getChecklistTemplatesList` | - | count, page | No | Get Checklist templates |

### ZiFlow Webhooks

| Method | Endpoint | Operation Value | Path Params | Query Params | Body | OpenAPI Summary |
| --- | --- | --- | --- | --- | --- | --- |
| GET | `/v1/webhooks` | `getWebhooks` | - | - | No | Get webhook subscriptions |
| POST | `/v1/webhooks` | `postWebhooks` | - | - | Yes | Create webhook subscription |
| DELETE | `/v1/webhooks/{subscription_id}` | `deleteWebhooksSubscriptionId` | subscription_id | - | No | Delete webhook subscription |

### ZiFlow Admin

| Method | Endpoint | Operation Value | Path Params | Query Params | Body | OpenAPI Summary |
| --- | --- | --- | --- | --- | --- | --- |
| GET | `/v1/custom-properties/proofs/groups` | `getCustomPropertiesProofsGroups` | - | - | No | Get Properties Groups |
| POST | `/v1/custom-properties/proofs/groups` | `postCustomPropertiesProofsGroups` | - | - | Yes | Create Property Group |
| GET | `/v1/custom-properties/proofs/groups/{group_id}` | `getCustomPropertiesProofsGroupsGroupId` | group_id | - | No | Get Property Group by ID |
| PUT | `/v1/custom-properties/proofs/groups/{group_id}` | `putCustomPropertiesProofsGroupsGroupId` | group_id | - | Yes | Update Property Group |
| DELETE | `/v1/custom-properties/proofs/groups/{group_id}` | `deleteCustomPropertiesProofsGroupsGroupId` | group_id | - | No | Delete Property Group |
| GET | `/v1/custom-properties/proofs/groups/{group_id}/properties/{property_id}/options` | `getCustomPropertiesProofsGroupsGroupIdPropertiesPropertyIdOptions` | group_id, property_id | - | No | Get Property's options list |
| POST | `/v1/custom-properties/proofs/groups/{group_id}/properties/{property_id}/options` | `postCustomPropertiesProofsGroupsGroupIdPropertiesPropertyIdOptions` | group_id, property_id | - | Yes | Add option to property |
| GET | `/v1/custom-properties/proofs/groups/{group_id}/properties/{property_id}/options/{option_id}` | `getCustomPropertiesProofsGroupsGroupIdPropertiesPropertyIdOptionsOptionId` | group_id, property_id, option_id | - | No | Get Property's option |
| PUT | `/v1/custom-properties/proofs/groups/{group_id}/properties/{property_id}/options/{option_id}` | `putCustomPropertiesProofsGroupsGroupIdPropertiesPropertyIdOptionsOptionId` | group_id, property_id, option_id | - | Yes | Update Property option |
| GET | `/v1/decision-checklist` | `getDecisionChecklist` | - | - | No | Get checklist |
| PUT | `/v1/decision-checklist` | `putDecisionChecklist` | - | - | Yes | Update checklist settings |
| POST | `/v1/decision-checklist/options` | `postDecisionChecklistOptions` | - | - | Yes | Add checklist option |
| GET | `/v1/decision-checklist/options/{option_id}` | `getDecisionChecklistOptionsOptionId` | option_id | - | No | Get option |
| PUT | `/v1/decision-checklist/options/{option_id}` | `putDecisionChecklistOptionsOptionId` | option_id | - | Yes | Update an existing option |
| DELETE | `/v1/decision-checklist/options/{option_id}` | `deleteDecisionChecklistOptionsOptionId` | option_id | - | No | Delete option |
| GET | `/v1/decision-reasons` | `getDecisionReasons` | - | - | No | Get reasons |
| PUT | `/v1/decision-reasons` | `putDecisionReasons` | - | - | Yes | Update reasons settings |
| POST | `/v1/decision-reasons/options` | `postDecisionReasonsOptions` | - | - | Yes | Add reasons option |
| GET | `/v1/decision-reasons/options/{option_id}` | `getDecisionReasonsOptionsOptionId` | option_id | - | No | Get option |
| PUT | `/v1/decision-reasons/options/{option_id}` | `putDecisionReasonsOptionsOptionId` | option_id | - | Yes | Update an existing option |
| DELETE | `/v1/decision-reasons/options/{option_id}` | `deleteDecisionReasonsOptionsOptionId` | option_id | - | No | Delete option |
| GET | `/v1/integrations` | `getIntegrations` | - | integration_properties_enabled | No | Get integration apps |
| GET | `/v1/integrations/{application_key}/connections` | `getIntegrationsApplicationKeyConnections` | application_key | - | No | Get list of app connections |
| GET | `/v1/integrations/{application_key}/property-groups` | `getIntegrationsApplicationKeyPropertyGroups` | application_key | - | No | Get app groups |
| GET | `/v1/integrations/{application_key}/property-groups/{key}/properties` | `getIntegrationsApplicationKeyPropertyGroupsKeyProperties` | application_key, key | - | No | Get app group properties |
| GET | `/v1/intake-forms` | `getIntakeForms` | - | count, page | No | Get list of intake forms |

## Legacy Compatibility Node

| Legacy Resource | Compatibility Note |
| --- | --- |
| `folder` | Legacy ZiFlow node keeps folder list/create/get/getSubfolders/update/delete/share operations for existing workflows. |
| `proof` | Legacy ZiFlow node keeps proof list/get/getProofUrl/search and existing proof actions for current OPS workflows. |

The legacy node also retains older broad resource groups that were already present in the repository. Those are preserved for workflow compatibility, but the split domain nodes are the canonical map for new development.

## Full Coverage Check

The split domain nodes map 104 ZiFlow OpenAPI operations across 7 domain nodes.

Coverage rule for future API updates: every official OpenAPI operation must be mapped to one split domain node operation or explicitly marked unsupported in this document. The `ZiFlow API Request` node remains the authenticated escape hatch for beta or undocumented ZiFlow paths.
