# ZiFlow API Contract Mapping

Generated from the official ZiFlow OpenAPI contract at https://api-docs.ziflow.com/data/openapi.json.

- Contract version: `v1`
- Contract SHA-256: `e2919ecd048b34668d122fbc063f001c755f771f815c26d3224ecaeec835616d`
- Paths: 64
- Operations: 104
- Native domain mapping: 104/104

Each domain operation exposes native path, query, and request-body fields generated from the contract. Advanced JSON mode remains available for complex or forward-compatible payloads. The legacy `ZiFlow` node and stable split-node operation values remain available for saved workflows.

## ZiFlow Proofs

| Method | Endpoint | Operation Value | Native Path Fields | Native Query Fields | Native Body |
| --- | --- | --- | --- | --- | --- |
| GET | `/v1/proofs` | `getProofs` | - | count, page | - |
| POST | `/v1/proofs` | `postProofs` | - | - | input, combine, merge_files, merge_static_files, name, locked, archived, lock_on_decisions, allow_source_download, minor_version, suppress_all_emails, suppress_creation_email, brief, proof_security, pass_through_value, email_branding, subscription, require_electronic_signature, secure_proofing, require_sign_in, owner_email, folder_id, version_previous_id, stages, custom_properties, workflow_template |
| POST | `/v1/proofs/search` | `postProofsSearch` | - | count, page | name, owner, reviewer, proof_status, next_deadline, locked, archived, folder, custom_properties, pass_through_value, proof_id, fields, stages, integration_properties |
| POST | `/v1/proofs/search/activity` | `searchProofsActivity` | - | count, page | start_date, end_date |
| GET | `/v1/proofs/{id}` | `getProofsId` | id | - | - |
| PUT | `/v1/proofs/{id}` | `putProofsId` | id | - | stages, workflow_template, custom_properties, name, locked, archived, lock_on_decisions, allow_source_download, minor_version, suppress_all_emails, suppress_creation_email, brief, proof_security, pass_through_value, email_branding, subscription, require_electronic_signature, secure_proofing, require_sign_in, owner_email, folder_id, version_previous_id |
| DELETE | `/v1/proofs/{id}` | `deleteProofsId` | id | - | - |
| POST | `/v1/proofs/{id}/integration-properties` | `postProofsIdIntegrationProperties` | id | - | array |
| PUT | `/v1/proofs/{id}/integration-properties` | `putProofsIdIntegrationProperties` | id | - | array |
| PUT | `/v1/proofs/{proof_id}/stages/{stage_id}` | `putProofsProofIdStagesStageId` | proof_id, stage_id | - | id, name, deadline, final_status_calculation, only_one_decision, status, members, custom_email_subject, send_new_proof_email, custom_email_message, lock, skip, checklists, stage_trigger, allow_private_comments, allow_public_comments |
| PUT | `/v1/proofs/{proof_id}/stages/{stage_id}/start` | `putProofsProofIdStagesStageIdStart` | proof_id, stage_id | - | - |
| PUT | `/v1/proofs/{proof_id}/stages/{stage_id}/final-status-calculation` | `putProofsProofIdStagesStageIdFinalStatusCalculation` | proof_id, stage_id | - | reviewer_id, reviewer_email, type |
| POST | `/v1/proofs/{proof_id}/stages/{stage_id}/reviewers` | `postProofsProofIdStagesStageIdReviewers` | proof_id, stage_id | moveReviewers | array |
| GET | `/v1/proofs/{proof_id}/stages/{stage_id}/reviewers/{reviewer_identifier}` | `getProofsProofIdStagesStageIdReviewersReviewerIdentifier` | proof_id, stage_id, reviewer_identifier | - | - |
| PUT | `/v1/proofs/{proof_id}/stages/{stage_id}/reviewers/{reviewer_identifier}` | `putProofsProofIdStagesStageIdReviewersReviewerIdentifier` | proof_id, stage_id, reviewer_identifier | - | comment, decision, manage, share, notification |
| DELETE | `/v1/proofs/{proof_id}/stages/{stage_id}/reviewers/{reviewer_identifier}` | `deleteProofsProofIdStagesStageIdReviewersReviewerIdentifier` | proof_id, stage_id, reviewer_identifier | - | - |
| GET | `/v1/proofs/{proof_id}/stages/{stage_id}/checklists/{checklist_id}` | `getStageChecklist` | proof_id, stage_id, checklist_id | - | - |
| PUT | `/v1/proofs/{proof_id}/stages/{stage_id}/checklists/{checklist_id}/items/{item_id}/value` | `markChecklistItem` | proof_id, stage_id, checklist_id, item_id | - | value |
| POST | `/v1/proofs/{proof_id}/stages/{stage_id}/checklists` | `postStageChecklist` | proof_id, stage_id | - | array |
| POST | `/v1/proofs/{id}/reviewers/status` | `postProofsIdReviewersStatus` | id | - | reviewer_id, decision, completed, decision_checklist |
| POST | `/v1/proofs/{id}/disconnect-version` | `proofDisconnectVersion` | id | - | - |
| DELETE | `/v1/proofs/{id}/allVersions` | `deleteProofsIdAllVersions` | id | - | - |
| GET | `/v1/proofs/{id}/proof-url` | `getProofsIdProofUrl` | id | oneTimeUrl, expireAfterFirstUse, urlExpiration, email | - |
| GET | `/v1/proofs/{id}/emails` | `getProofsIdEmails` | id | count, page, startDate, endDate | - |
| GET | `/v1/proofs/{id}/activities` | `getProofActivity` | id | count, page, startDate, endDate | - |
| GET | `/v1/proofs/{id}/summary/pdf` | `getProofsIdSummaryPdf` | id | allVersions, markupsThumbnail, stageSummary | - |
| POST | `/v1/proofs/{id}/summary/pdf` | `postProofsIdSummaryPdf` | id | - | response_url, all_versions, markups_thumbnail, stage_summary |
| GET | `/v1/proofs/{id}/summary/pdf/{request_id}` | `getProofsIdSummaryPdfRequestId` | id, request_id | - | - |
| GET | `/v1/proofs/{id}/comments/pdf` | `getProofsIdCommentsPdf` | id | - | - |
| POST | `/v1/proofs/{id}/comments/pdf` | `postProofsIdCommentsPdf` | id | - | response_url |
| GET | `/v1/proofs/{id}/comments/pdf/{request_id}` | `getProofsIdCommentsPdfRequestId` | id, request_id | - | - |

## ZiFlow Folders

| Method | Endpoint | Operation Value | Native Path Fields | Native Query Fields | Native Body |
| --- | --- | --- | --- | --- | --- |
| GET | `/v1/folders` | `getFolders` | - | - | - |
| POST | `/v1/folders` | `postFolders` | - | - | name, parent_folder_id, private, archived |
| GET | `/v1/folders/{id}` | `getFoldersId` | id | include | - |
| PUT | `/v1/folders/{id}` | `putFoldersId` | id | - | name, parent_folder_id, private, archived |
| DELETE | `/v1/folders/{id}` | `deleteFoldersId` | id | - | delete_proofs |
| GET | `/v1/folders/{id}/share` | `getFoldersIdShare` | id | - | - |
| PUT | `/v1/folders/{id}/share` | `putFoldersIdShare` | id | - | type |
| GET | `/v1/folders/{id}/folder-url` | `getFoldersIdFolderUrl` | id | expireAfterFirstUse, urlExpiration, email | - |

## ZiFlow Comments

| Method | Endpoint | Operation Value | Native Path Fields | Native Query Fields | Native Body |
| --- | --- | --- | --- | --- | --- |
| GET | `/v1/proofs/{id}/comments` | `getProofsIdComments` | id | format | - |
| POST | `/v1/proofs/{id}/comments` | `postProofsIdComments` | id | - | parent_comment_id, proof_id, comment, reviewer, location, private, markers, labels, resolved, checklist_items |
| GET | `/v1/proofs/{id}/comments/{comment_id}` | `getProofsIdCommentsCommentId` | id, comment_id | format | - |
| POST | `/v1/proofs/{id}/comments/{comment_id}/like` | `postProofsIdCommentsCommentIdLike` | id, comment_id | - | reviewer_id, like |
| PUT | `/v1/proofs/{id}/comments/{comment_id}/reactions` | `putProofsIdCommentsCommentIdReactions` | id, comment_id | - | reviewer_id, type, status |
| PUT | `/v1/proofs/{id}/comments/{comment_id}/labels` | `putProofsIdCommentsCommentIdLabels` | id, comment_id | - | reviewer_id, ids |
| PUT | `/v1/proofs/{id}/comments/{comment_id}/resolve` | `putProofsIdCommentsCommentIdResolve` | id, comment_id | - | reviewer_id, type |
| GET | `/v1/comment-labels` | `getCommentLabels` | - | - | - |
| POST | `/v1/comment-labels` | `postCommentLabels` | - | - | label, active, order |
| GET | `/v1/comment-labels/{label_id}` | `getCommentLabelsLabelId` | label_id | - | - |
| PUT | `/v1/comment-labels/{label_id}` | `putCommentLabelsLabelId` | label_id | - | id, label, active, order |
| DELETE | `/v1/comment-labels/{label_id}` | `deleteCommentLabelsLabelId` | label_id | - | - |

## ZiFlow People

| Method | Endpoint | Operation Value | Native Path Fields | Native Query Fields | Native Body |
| --- | --- | --- | --- | --- | --- |
| GET | `/v1/users` | `getUsers` | - | count, page | - |
| POST | `/v1/users` | `postUsers` | - | - | first_name, last_name, email, roles, phone, timezone, company, verified, group, password, proofing_defaults, language |
| GET | `/v1/users/{identifier}` | `getUsersIdentifier` | identifier | - | - |
| PUT | `/v1/users/{identifier}` | `putUsersIdentifier` | identifier | - | first_name, last_name, roles, phone, timezone, company, verified, active, group, password, proofing_defaults, language |
| DELETE | `/v1/users/{identifier}` | `deleteUsersIdentifier` | identifier | newOwner | - |
| GET | `/v1/contacts` | `getContacts` | - | count, page | - |
| GET | `/v1/contacts/{identifier}` | `getContactsIdentifier` | identifier | - | - |
| POST | `/v1/guests` | `postGuests` | - | - | first_name, last_name, email, phone, company, timezone, proofing_defaults, group, language |
| PUT | `/v1/guests/{id}` | `putGuestsId` | id | - | first_name, last_name, phone, company, timezone, proofing_defaults, group, language |
| DELETE | `/v1/guests/{id}` | `deleteGuestsId` | id | - | - |
| GET | `/v1/scim/v2/Users` | `getScimV2Users` | - | count, startIndex | - |
| POST | `/v1/scim/v2/Users` | `postScimV2Users` | - | - | emails, name, customAttributes |
| GET | `/v1/scim/v2/Users/{id}` | `getScimV2UsersId` | id | - | - |
| PUT | `/v1/scim/v2/Users/{id}` | `putScimV2UsersId` | id | - | schemas, name, customAttributes, active |

## ZiFlow Templates

| Method | Endpoint | Operation Value | Native Path Fields | Native Query Fields | Native Body |
| --- | --- | --- | --- | --- | --- |
| GET | `/v1/workflowtemplates` | `getWorkflowtemplates` | - | - | - |
| POST | `/v1/workflowtemplates` | `postWorkflowtemplates` | - | - | name, owner_email, stages, active, permissions |
| GET | `/v1/workflowtemplates/{template_id}` | `getWorkflowtemplatesTemplateId` | template_id | - | - |
| PUT | `/v1/workflowtemplates/{template_id}` | `putWorkflowtemplatesTemplateId` | template_id | - | id, name, owner_email, stages, active, permissions |
| DELETE | `/v1/workflowtemplates/{template_id}` | `deleteWorkflowtemplatesTemplateId` | template_id | - | - |
| GET | `/v1/checklist-templates/{id}` | `getChecklistTemplate` | id | - | - |
| PUT | `/v1/checklist-templates/{id}` | `putChecklistTemplate` | id | - | name, description, active, elements |
| DELETE | `/v1/checklist-templates/{id}` | `deleteChecklistTemplate` | id | - | - |
| GET | `/v1/checklist-templates` | `getChecklistTemplatesList` | - | count, page | - |
| POST | `/v1/checklist-templates` | `postChecklistTemplate` | - | - | name, description, active, elements |

## ZiFlow Webhooks

| Method | Endpoint | Operation Value | Native Path Fields | Native Query Fields | Native Body |
| --- | --- | --- | --- | --- | --- |
| GET | `/v1/webhooks` | `getWebhooks` | - | - | - |
| POST | `/v1/webhooks` | `postWebhooks` | - | - | name, target, active, subscription_types, webhook_signature_key, generate_signature_key |
| DELETE | `/v1/webhooks/{subscription_id}` | `deleteWebhooksSubscriptionId` | subscription_id | - | - |

## ZiFlow Admin

| Method | Endpoint | Operation Value | Native Path Fields | Native Query Fields | Native Body |
| --- | --- | --- | --- | --- | --- |
| GET | `/v1/custom-properties/proofs/groups` | `getCustomPropertiesProofsGroups` | - | - | - |
| POST | `/v1/custom-properties/proofs/groups` | `postCustomPropertiesProofsGroups` | - | - | name, display_order, active |
| GET | `/v1/custom-properties/proofs/groups/{group_id}` | `getCustomPropertiesProofsGroupsGroupId` | group_id | - | - |
| PUT | `/v1/custom-properties/proofs/groups/{group_id}` | `putCustomPropertiesProofsGroupsGroupId` | group_id | - | name, display_order, active |
| DELETE | `/v1/custom-properties/proofs/groups/{group_id}` | `deleteCustomPropertiesProofsGroupsGroupId` | group_id | - | - |
| GET | `/v1/custom-properties/proofs/groups/{group_id}/properties/{property_id}/options` | `getCustomPropertiesProofsGroupsGroupIdPropertiesPropertyIdOptions` | group_id, property_id | - | - |
| POST | `/v1/custom-properties/proofs/groups/{group_id}/properties/{property_id}/options` | `postCustomPropertiesProofsGroupsGroupIdPropertiesPropertyIdOptions` | group_id, property_id | - | value, visible, display_order, color |
| GET | `/v1/custom-properties/proofs/groups/{group_id}/properties/{property_id}/options/{option_id}` | `getCustomPropertiesProofsGroupsGroupIdPropertiesPropertyIdOptionsOptionId` | group_id, property_id, option_id | - | - |
| PUT | `/v1/custom-properties/proofs/groups/{group_id}/properties/{property_id}/options/{option_id}` | `putCustomPropertiesProofsGroupsGroupIdPropertiesPropertyIdOptionsOptionId` | group_id, property_id, option_id | - | value, visible, display_order, color |
| GET | `/v1/decision-checklist` | `getDecisionChecklist` | - | - | - |
| PUT | `/v1/decision-checklist` | `putDecisionChecklist` | - | - | display_text, multiple_selection, mandatory |
| POST | `/v1/decision-checklist/options` | `postDecisionChecklistOptions` | - | - | label, text_field_available, order |
| GET | `/v1/decision-checklist/options/{option_id}` | `getDecisionChecklistOptionsOptionId` | option_id | - | - |
| PUT | `/v1/decision-checklist/options/{option_id}` | `putDecisionChecklistOptionsOptionId` | option_id | - | label, text_field_available, order |
| DELETE | `/v1/decision-checklist/options/{option_id}` | `deleteDecisionChecklistOptionsOptionId` | option_id | - | - |
| GET | `/v1/decision-reasons` | `getDecisionReasons` | - | - | - |
| PUT | `/v1/decision-reasons` | `putDecisionReasons` | - | - | display_text, multiple_selection, mandatory |
| POST | `/v1/decision-reasons/options` | `postDecisionReasonsOptions` | - | - | label, text_field_available, order |
| GET | `/v1/decision-reasons/options/{option_id}` | `getDecisionReasonsOptionsOptionId` | option_id | - | - |
| PUT | `/v1/decision-reasons/options/{option_id}` | `putDecisionReasonsOptionsOptionId` | option_id | - | label, text_field_available, order |
| DELETE | `/v1/decision-reasons/options/{option_id}` | `deleteDecisionReasonsOptionsOptionId` | option_id | - | - |
| GET | `/v1/integrations` | `getIntegrations` | - | integration_properties_enabled | - |
| GET | `/v1/integrations/{application_key}/connections` | `getIntegrationsApplicationKeyConnections` | application_key | - | - |
| GET | `/v1/integrations/{application_key}/property-groups` | `getIntegrationsApplicationKeyPropertyGroups` | application_key | - | - |
| GET | `/v1/integrations/{application_key}/property-groups/{key}/properties` | `getIntegrationsApplicationKeyPropertyGroupsKeyProperties` | application_key, key | - | - |
| GET | `/v1/intake-forms` | `getIntakeForms` | - | count, page | - |

## Compatibility

- Credential type remains `ziFlowApi`.
- Legacy node type remains `n8n-nodes-ziflow.ziFlow`.
- Split node type names and operation values are preserved.
- Saved `pathParametersJson`, `queryParametersJson`, and `bodyJson` values are detected and executed as Advanced JSON input.
- `ZiFlow API Request` remains the authenticated escape hatch for undocumented or newly released endpoints.
