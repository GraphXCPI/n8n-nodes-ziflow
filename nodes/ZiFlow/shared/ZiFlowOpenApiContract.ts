export interface ZiFlowEndpointDefinition {
	tag: string;
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	value: string;
	name: string;
	description: string;
	pathParameters: string[];
	queryParameters: string[];
	hasBody: boolean;
	operationId: string;
}

export const ZIFLOW_OPENAPI_SOURCE = 'https://api-docs.ziflow.com/data/openapi.json';
export const ZIFLOW_OPENAPI_VERSION = "v1";

export const ziflowEndpointsByDomain = {
	"proofs": [
		{
			"tag": "PROOFS",
			"method": "GET",
			"path": "/proofs",
			"value": "getProofs",
			"name": "Get Proofs",
			"description": "Returns a paginated list of proofs available for the user. Proofs are sorted from latest to oldest. Note: If a user is a reviewer on a stage that has not yet started (\"not_started\"), the proof will not be included in the results.",
			"pathParameters": [],
			"queryParameters": [
				"count",
				"page"
			],
			"hasBody": false,
			"operationId": "getProofs"
		},
		{
			"tag": "PROOFS",
			"method": "POST",
			"path": "/proofs",
			"value": "postProofs",
			"name": "Create New Proof",
			"description": "Creates a new proof, version, or batch of proofs in Ziflow with a simple HTTP POST. The POST body must include: 1. At least one URL to a file or a website page. We currently support downloading files using HTTP/HTTPS and S3, also with parameterized URLs. You may also specify a URL for live websites or web capturing by including the type: 'web-interactive' or 'web-static'. 2. At least one stage with the owner present in one of those stages. The proof will be created immediately and start processing. Once processed, reviewers will be notified. Returns proof_id in response body. In the case of stage Lock or Trigger, when referring to a parent or next stage, the name of each stage must be unique. Lock and stage_trigger (except the deadline object) can be edited only in the Enterprise edition. In the case of stage lock or trigger, when referring to a parent or next stage, the name of each stage must be unique. Depending on the edition, a limited number of stage objects can be used: one for Free, two for Standard, three for Pro, and unlimited for Enterprise edition. This does not apply to Legacy editions.",
			"pathParameters": [],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "postProofs"
		},
		{
			"tag": "PROOFS",
			"method": "POST",
			"path": "/proofs/search",
			"value": "postProofsSearch",
			"name": "Search Proofs",
			"description": "Allows you to search proofs based on given criteria. Multiple values provided in one field will be joined by the OR operator. Values from different fields are joined by the AND operator.",
			"pathParameters": [],
			"queryParameters": [
				"count",
				"page"
			],
			"hasBody": true,
			"operationId": "postProofsSearch"
		},
		{
			"tag": "PROOFS",
			"method": "POST",
			"path": "/proofs/search/activity",
			"value": "searchProofsActivity",
			"name": "Search Proofs Activity",
			"description": "<img src=\"img/experimentalLabel.png\" alt=\"label\" class=\"img-responsive\"> Allows you to search proofs by last activity based on given date range. Available only for Enterprise edition. Returns list of Proof IDs where last activity occurred within provided range. <b>Allows only to search proofs 30 days in the past.</b>",
			"pathParameters": [],
			"queryParameters": [
				"count",
				"page"
			],
			"hasBody": true,
			"operationId": "searchProofsActivity"
		},
		{
			"tag": "PROOFS",
			"method": "GET",
			"path": "/proofs/{id}",
			"value": "getProofsId",
			"name": "Get Proof by ID",
			"description": "Returns the proof for the given ID.",
			"pathParameters": [
				"id"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "getProofsId"
		},
		{
			"tag": "PROOFS",
			"method": "PUT",
			"path": "/proofs/{id}",
			"value": "putProofsId",
			"name": "Update an Existing Proof",
			"description": "A specific, existing proof can be updated by making a PUT request on the URL for that proof. Only the fields provided in the data block will be updated. Any unspecified fields will remain unchanged. ### Helpful tips: - It is best to specify only the fields you wish to change. - When working with Stages and Members, you are only able to pass the ID, which means we'll leave that object unchanged. This is useful when adding or deleting stages or members on the proof. Returns the complete updated proof record. The \"lock\" and \"stage_trigger\" can only be updated if on the Enterprise edition. In addition, the dependent stage for \"lock\" and \"stage_trigger\" requires a stage ID.",
			"pathParameters": [
				"id"
			],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "putProofsId"
		},
		{
			"tag": "PROOFS",
			"method": "DELETE",
			"path": "/proofs/{id}",
			"value": "deleteProofsId",
			"name": "Delete Proof",
			"description": "Deletes a proof with the given ID.",
			"pathParameters": [
				"id"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "deleteProofsId"
		},
		{
			"tag": "PROOFS",
			"method": "POST",
			"path": "/proofs/{id}/integration-properties",
			"value": "postProofsIdIntegrationProperties",
			"name": "Add Integration Properties",
			"description": "Add Integration Properties to the proof. You can read more about integration properties on our <a href=\"https://help.ziflow.com/en/articles/6972412-uploading-new-proofs-dashboard-2-0#h_7cf1cc325a\" target=\"_blank\" rel=\"noopener noreferrer\">Help Page</a> and <a href=\"https://www.ziflow.com/integrations\" target=\"_blank\" rel=\"noopener noreferrer\">Website</a>",
			"pathParameters": [
				"id"
			],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "postProofsIdIntegration-properties"
		},
		{
			"tag": "PROOFS",
			"method": "PUT",
			"path": "/proofs/{id}/integration-properties",
			"value": "putProofsIdIntegrationProperties",
			"name": "Update Integration Properties",
			"description": "Update Integration Properties on the proof. If the properties exist on a proof, this is a way of updating them. You can read more about Integration Properties on our <a href=\"https://help.ziflow.com/en/articles/6972412-uploading-new-proofs-dashboard-2-0#h_7cf1cc325a\" target=\"_blank\" rel=\"noopener noreferrer\">Help Page</a> and <a href=\"https://www.ziflow.com/integrations\" target=\"_blank\" rel=\"noopener noreferrer\">Website</a>",
			"pathParameters": [
				"id"
			],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "putProofsIdIntegration-properties"
		},
		{
			"tag": "STAGES",
			"method": "PUT",
			"path": "/proofs/{proof_id}/stages/{stage_id}",
			"value": "putProofsProofIdStagesStageId",
			"name": "Update Stage",
			"description": "Update a specific stage on the proof. Only the fields provided in the data block will be updated. Any unspecified fields will remain unchanged. ### Helpful tips: - It is best to specify only the fields you wish to change. - When working with Members, you are only able to pass the ID, which means we'll leave that object unchanged. This is useful when adding or deleting members on the proof. Returns the complete updated stage record. The \"lock\" and \"stage_trigger\" can only be updated if on the Enterprise edition. In addition, the dependent stage for \"lock\" and \"stage_trigger\" requires a stage ID.",
			"pathParameters": [
				"proof_id",
				"stage_id"
			],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "putProofsProofIdStagesStageId"
		},
		{
			"tag": "STAGES",
			"method": "PUT",
			"path": "/proofs/{proof_id}/stages/{stage_id}/start",
			"value": "putProofsProofIdStagesStageIdStart",
			"name": "Start Stage",
			"description": "Available only on the Enterprise edition, this method starts a specific stage on the proof. The method can only be used by users with Admin or Manager roles, the proof owner, or users with manage rights on the proof.",
			"pathParameters": [
				"proof_id",
				"stage_id"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "putProofsProofIdStagesStageIdStart"
		},
		{
			"tag": "STAGES",
			"method": "PUT",
			"path": "/proofs/{proof_id}/stages/{stage_id}/final-status-calculation",
			"value": "putProofsProofIdStagesStageIdFinalStatusCalculation",
			"name": "Set Final Status Calculation",
			"description": "This method allows you to set the final status calculation type (\"all_decisions\", \"only_one_decision\", \"primary_decision_maker\") for a specific stage. The method can only be used by users with Admin or Manager roles, the proof owner, or users with manage rights on the proof. \"all_decisions\" - all decisions must be made to calculate the stage status. \"only_one_decision\" - any single decision is enough to calculate the stage status. \"primary_decision_maker\" - selected reviewer's decision will calculate the stage status (available on Enterprise edition only. \"reviewer_id\" or \"reviewer_email\" must be provided for the \"primary_decision_maker\" option.",
			"pathParameters": [
				"proof_id",
				"stage_id"
			],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "putProofsProofIdStagesStageIdFinal-status-calculation"
		},
		{
			"tag": "REVIEWERS",
			"method": "POST",
			"path": "/proofs/{proof_id}/stages/{stage_id}/reviewers",
			"value": "postProofsProofIdStagesStageIdReviewers",
			"name": "Add Reviewer",
			"description": "This method adds a reviewer to a specific stage on the proof.",
			"pathParameters": [
				"proof_id",
				"stage_id"
			],
			"queryParameters": [
				"moveReviewers"
			],
			"hasBody": true,
			"operationId": "postProofsProofIdStagesStageIdReviewers"
		},
		{
			"tag": "REVIEWERS",
			"method": "GET",
			"path": "/proofs/{proof_id}/stages/{stage_id}/reviewers/{reviewer_identifier}",
			"value": "getProofsProofIdStagesStageIdReviewersReviewerIdentifier",
			"name": "Get Reviewer by ID or email",
			"description": "This method retrieves a reviewer from a specific stage on the proof. The reviewer can be identified by either ID or email address.",
			"pathParameters": [
				"proof_id",
				"stage_id",
				"reviewer_identifier"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "getProofsProofIdStagesStageIdReviewersReviewerIdentifier"
		},
		{
			"tag": "REVIEWERS",
			"method": "PUT",
			"path": "/proofs/{proof_id}/stages/{stage_id}/reviewers/{reviewer_identifier}",
			"value": "putProofsProofIdStagesStageIdReviewersReviewerIdentifier",
			"name": "Update Reviewer by ID or email",
			"description": "This method updates a reviewer on the specified stage. The reviewer can be identified by either ID or email address.",
			"pathParameters": [
				"proof_id",
				"stage_id",
				"reviewer_identifier"
			],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "putProofsProofIdStagesStageIdReviewersReviewerIdentifier"
		},
		{
			"tag": "REVIEWERS",
			"method": "DELETE",
			"path": "/proofs/{proof_id}/stages/{stage_id}/reviewers/{reviewer_identifier}",
			"value": "deleteProofsProofIdStagesStageIdReviewersReviewerIdentifier",
			"name": "Delete Reviewer by ID or email",
			"description": "This method removes a reviewer from the specified stage on a proof. The reviewer can be identified by either ID or email address.",
			"pathParameters": [
				"proof_id",
				"stage_id",
				"reviewer_identifier"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "deleteProofsProofIdStagesStageIdReviewersReviewerIdentifier"
		},
		{
			"tag": "PROOF CHECKLIST",
			"method": "GET",
			"path": "/proofs/{proof_id}/stages/{stage_id}/checklists/{checklist_id}",
			"value": "getStageChecklist",
			"name": "Get Stage Checklist by ID",
			"description": "Returns a specific checklist associated with given stage, including sections, items, and any decisions made for each item. The endpoint requires the proof ID, stage ID and checklist ID.",
			"pathParameters": [
				"proof_id",
				"stage_id",
				"checklist_id"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "getStageChecklist"
		},
		{
			"tag": "PROOF CHECKLIST",
			"method": "PUT",
			"path": "/proofs/{proof_id}/stages/{stage_id}/checklists/{checklist_id}/items/{item_id}/value",
			"value": "markChecklistItem",
			"name": "Mark Checklist Item",
			"description": "Updates the value of a specific checklist item in a proof stage. This endpoint allows users to mark checklist items with different statuses such as 'pass', 'fail', or 'checked'. Checklists are used to track verification steps or requirements that need to be completed during the review process. The endpoint requires the proof ID, stage ID, checklist ID, and item ID to identify the specific checklist item to update. The response includes information about who made the change and when it was updated.",
			"pathParameters": [
				"proof_id",
				"stage_id",
				"checklist_id",
				"item_id"
			],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "markChecklistItem"
		},
		{
			"tag": "PROOF CHECKLIST",
			"method": "POST",
			"path": "/proofs/{proof_id}/stages/{stage_id}/checklists",
			"value": "postStageChecklist",
			"name": "Add Checklists to Stage",
			"description": "Adds checklists to a specific stage in a proof. This endpoint allows users to associate one or more checklist templates with a stage, which will generate checklists for reviewers to complete during the review process.",
			"pathParameters": [
				"proof_id",
				"stage_id"
			],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "postStageChecklist"
		},
		{
			"tag": "PROOFS",
			"method": "POST",
			"path": "/proofs/{id}/reviewers/status",
			"value": "postProofsIdReviewersStatus",
			"name": "Make Decision/Complete Review",
			"description": "Make a decision or mark the review as complete depending on the reviewer's proof role. If the reviewer_id is not provided, the method will attempt to update the user with this API key on the proof's status.",
			"pathParameters": [
				"id"
			],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "postProofsIdReviewersStatus"
		},
		{
			"tag": "PROOFS",
			"method": "POST",
			"path": "/proofs/{id}/disconnect-version",
			"value": "proofDisconnectVersion",
			"name": "Disconnect proof version",
			"description": "Disconnect proof version from proof set. For detailed description how disconnecting proof versions work, please see our <a href=\"https://help.ziflow.com/hc/en-us/articles/30721745280020-Disconnect-or-move-a-proof-version#h_e67d403dea\" target=\"_blank\" rel=\"noopener noreferrer\">Help Page</a> The method can only be used by Proof Managers.",
			"pathParameters": [
				"id"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "proofDisconnectVersion"
		},
		{
			"tag": "PROOFS",
			"method": "DELETE",
			"path": "/proofs/{id}/allVersions",
			"value": "deleteProofsIdAllVersions",
			"name": "Delete All Proof Versions",
			"description": "This method deletes all versions of a proof.",
			"pathParameters": [
				"id"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "deleteProofsIdAllVersions"
		},
		{
			"tag": "PROOFS",
			"method": "GET",
			"path": "/proofs/{id}/proof-url",
			"value": "getProofsIdProofUrl",
			"name": "Get a Reviewer's Proof URL",
			"description": "This method returns a reviewer's personal proof URL. You can optionally request a one-time URL that expires after first use or a chosen time (default expiration time is 24 hours). The method can only be used by users with Admin or Manager roles, the proof owner, or users with manage rights on the proof.",
			"pathParameters": [
				"id"
			],
			"queryParameters": [
				"oneTimeUrl",
				"expireAfterFirstUse",
				"urlExpiration",
				"email"
			],
			"hasBody": false,
			"operationId": "getProofsIdProof-url"
		},
		{
			"tag": "PROOFS",
			"method": "GET",
			"path": "/proofs/{id}/emails",
			"value": "getProofsIdEmails",
			"name": "Get Emails",
			"description": "<img src=\"img/experimentalLabel.png\" alt=\"label\" class=\"img-responsive\"> Returns information about emails sent for the given proof ID. The method can only be used by users with Admin role. Endpoint is experimental - it can change or be removed in the future.",
			"pathParameters": [
				"id"
			],
			"queryParameters": [
				"count",
				"page",
				"startDate",
				"endDate"
			],
			"hasBody": false,
			"operationId": "getProofsIdEmails"
		},
		{
			"tag": "PROOFS",
			"method": "GET",
			"path": "/proofs/{id}/activities",
			"value": "getProofActivity",
			"name": "Get Proof Activities",
			"description": "<img src=\"img/experimentalLabel.png\" alt=\"label\" class=\"img-responsive\"> Returns information about proof activity log for the given proof ID. The method can only be used by users who can manage the proof. Available on Enterprise or higher edition only. Endpoint is experimental - it can change or be removed in the future. ### WARNING: In response `content` object structure is different depending on the activity type - fields described may appear in the response or not, unless defined as required. When using this endpoint for integrations always check if the field is present in the response.",
			"pathParameters": [
				"id"
			],
			"queryParameters": [
				"count",
				"page",
				"startDate",
				"endDate"
			],
			"hasBody": false,
			"operationId": "getProofActivity"
		},
		{
			"tag": "PROOF EXPORT",
			"method": "GET",
			"path": "/proofs/{id}/summary/pdf",
			"value": "getProofsIdSummaryPdf",
			"name": "Export summary to PDF (Webhook Method)",
			"description": "Exports the summary of a proof to PDF. The process will be completed asynchronously, and Ziflow will send a link to the PDF to the endpoint configured for the \"summary\" webhook.",
			"pathParameters": [
				"id"
			],
			"queryParameters": [
				"allVersions",
				"markupsThumbnail",
				"stageSummary"
			],
			"hasBody": false,
			"operationId": "getProofsIdSummaryPdf"
		},
		{
			"tag": "PROOF EXPORT",
			"method": "POST",
			"path": "/proofs/{id}/summary/pdf",
			"value": "postProofsIdSummaryPdf",
			"name": "Export summary to PDF (Endpoint Method)",
			"description": "Export the summary of a proof to PDF. The process will be completed asynchronously, and Ziflow will send a link to the PDF to the endpoint provided in the body.",
			"pathParameters": [
				"id"
			],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "postProofsIdSummaryPdf"
		},
		{
			"tag": "PROOF EXPORT",
			"method": "GET",
			"path": "/proofs/{id}/summary/pdf/{request_id}",
			"value": "getProofsIdSummaryPdfRequestId",
			"name": "Get status for export summary to PDF",
			"description": "Returns the status of a PDF export request for proof summary and PDF download URL when export is finished. The export will expire in 1 hour from the time it is generated.",
			"pathParameters": [
				"id",
				"request_id"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "getProofsIdSummaryPdfRequestId"
		},
		{
			"tag": "PROOF EXPORT",
			"method": "GET",
			"path": "/proofs/{id}/comments/pdf",
			"value": "getProofsIdCommentsPdf",
			"name": "Export comments to PDF (Webhook Method)",
			"description": "Exports the comments of a proof to PDF. The process will be completed asynchronously, and Ziflow will send a link to the PDF to the endpoint configured for the \"pdf_with_comments\" webhook. Available on Enterprise edition only. Export applicable for static files.",
			"pathParameters": [
				"id"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "getProofsIdCommentsPdf"
		},
		{
			"tag": "PROOF EXPORT",
			"method": "POST",
			"path": "/proofs/{id}/comments/pdf",
			"value": "postProofsIdCommentsPdf",
			"name": "Export comments to PDF (Endpoint Method)",
			"description": "Export the comments of a proof to PDF. The process will be completed asynchronously, and Ziflow will send a link to the PDF to the endpoint provided in the body. Available on Enterprise edition only. Export applicable for static files.",
			"pathParameters": [
				"id"
			],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "postProofsIdCommentsPdf"
		},
		{
			"tag": "PROOF EXPORT",
			"method": "GET",
			"path": "/proofs/{id}/comments/pdf/{request_id}",
			"value": "getProofsIdCommentsPdfRequestId",
			"name": "Get status for export comments to PDF",
			"description": "Returns the status of a PDF export request for proof comments and PDF download URL when export is finished. The export will expire in 1 hour from the time it is generated.",
			"pathParameters": [
				"id",
				"request_id"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "getProofsIdCommentsPdfRequestId"
		}
	],
	"folders": [
		{
			"tag": "FOLDERS",
			"method": "GET",
			"path": "/folders",
			"value": "getFolders",
			"name": "Get root folders",
			"description": "Returns the list of top level folders the user can access.",
			"pathParameters": [],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "getFolders"
		},
		{
			"tag": "FOLDERS",
			"method": "POST",
			"path": "/folders",
			"value": "postFolders",
			"name": "Create new folder",
			"description": "Creates a new public or private folder. Returns the complete folder object.",
			"pathParameters": [],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "postFolders"
		},
		{
			"tag": "FOLDERS",
			"method": "GET",
			"path": "/folders/{id}",
			"value": "getFoldersId",
			"name": "Get folders",
			"description": "Returns the sub-folders within the given folder ID.",
			"pathParameters": [
				"id"
			],
			"queryParameters": [
				"include"
			],
			"hasBody": false,
			"operationId": "getFoldersId"
		},
		{
			"tag": "FOLDERS",
			"method": "PUT",
			"path": "/folders/{id}",
			"value": "putFoldersId",
			"name": "Update an existing folder",
			"description": "A specific, existing folder can be updated by making a PUT request on the URL for that folder. Only the fields provided in the data block will be updated. Any unspecified fields will remain unchanged. A folder can be moved by providing a different \"parent_folder_id\". Returns the complete folder object.",
			"pathParameters": [
				"id"
			],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "putFoldersId"
		},
		{
			"tag": "FOLDERS",
			"method": "DELETE",
			"path": "/folders/{id}",
			"value": "deleteFoldersId",
			"name": "Delete folder",
			"description": "Deletes a specific folder and its sub-folders. Optionally delete proofs within the folder structure.",
			"pathParameters": [
				"id"
			],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "deleteFoldersId"
		},
		{
			"tag": "FOLDERS",
			"method": "GET",
			"path": "/folders/{id}/share",
			"value": "getFoldersIdShare",
			"name": "Get folder sharing settings",
			"description": "Returns information about folder sharing settings and shareable link for the given folder ID.",
			"pathParameters": [
				"id"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "getFoldersIdShare"
		},
		{
			"tag": "FOLDERS",
			"method": "PUT",
			"path": "/folders/{id}/share",
			"value": "putFoldersIdShare",
			"name": "Update folder sharing settings",
			"description": "Request to update folder sharing settings. Returns updated settings and folder shareable link.",
			"pathParameters": [
				"id"
			],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "putFoldersIdShare"
		},
		{
			"tag": "FOLDERS",
			"method": "GET",
			"path": "/folders/{id}/folder-url",
			"value": "getFoldersIdFolderUrl",
			"name": "Generate folder URL (PREVIEW)",
			"description": "This is an early access feature, available for you to explore. It may evolve based on <a href=\"https://www.ziflow.com/ideas\" target=\"_blank\" rel=\"noopener noreferrer\">your feedback</a>. Admin, Manager and Folder Creator can generate folder URL for any contact. Users can obtain only their own folder URL. For more details about this functionality please see our <a href=\"https://help.ziflow.com/en/articles/8099639-creating-and-sharing-folders-dashboard-2-0#h_8e8fdae31b\" target=\"_blank\" rel=\"noopener noreferrer\">Help Page</a> and <a href=\"https://www.ziflow.com/blog/ziflow-gallery-view-the-next-step-in-transforming-creative-review-and-approval\" target=\"_blank\" rel=\"noopener noreferrer\">Blog Post</a>",
			"pathParameters": [
				"id"
			],
			"queryParameters": [
				"expireAfterFirstUse",
				"urlExpiration",
				"email"
			],
			"hasBody": false,
			"operationId": "getFoldersIdFolder-url"
		}
	],
	"comments": [
		{
			"tag": "COMMENTS",
			"method": "GET",
			"path": "/proofs/{id}/comments",
			"value": "getProofsIdComments",
			"name": "Get comments",
			"description": "Returns the comments made on the proof.",
			"pathParameters": [
				"id"
			],
			"queryParameters": [
				"format"
			],
			"hasBody": false,
			"operationId": "getProofsIdComments"
		},
		{
			"tag": "COMMENTS",
			"method": "POST",
			"path": "/proofs/{id}/comments",
			"value": "postProofsIdComments",
			"name": "Add comment",
			"description": "Adds a new comment to the proof.",
			"pathParameters": [
				"id"
			],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "postProofsIdComments"
		},
		{
			"tag": "COMMENTS",
			"method": "GET",
			"path": "/proofs/{id}/comments/{comment_id}",
			"value": "getProofsIdCommentsCommentId",
			"name": "Get comment by ID",
			"description": "Returns a specific comment.",
			"pathParameters": [
				"id",
				"comment_id"
			],
			"queryParameters": [
				"format"
			],
			"hasBody": false,
			"operationId": "getProofsIdCommentsCommentId"
		},
		{
			"tag": "COMMENTS",
			"method": "POST",
			"path": "/proofs/{id}/comments/{comment_id}/like",
			"value": "postProofsIdCommentsCommentIdLike",
			"name": "Like comment",
			"description": "Likes a comment.",
			"pathParameters": [
				"id",
				"comment_id"
			],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "postProofsIdCommentsCommentIdLike"
		},
		{
			"tag": "COMMENTS",
			"method": "PUT",
			"path": "/proofs/{id}/comments/{comment_id}/reactions",
			"value": "putProofsIdCommentsCommentIdReactions",
			"name": "Add comment reactions",
			"description": "Add comment reaction",
			"pathParameters": [
				"id",
				"comment_id"
			],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "putProofsIdCommentsCommentIdReactions"
		},
		{
			"tag": "COMMENTS",
			"method": "PUT",
			"path": "/proofs/{id}/comments/{comment_id}/labels",
			"value": "putProofsIdCommentsCommentIdLabels",
			"name": "Label comment",
			"description": "Labels a comment. Available only on Pro and Enterprise editions. For Standard only one label is available \"To do\"",
			"pathParameters": [
				"id",
				"comment_id"
			],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "putProofsIdCommentsCommentIdLabels"
		},
		{
			"tag": "COMMENTS",
			"method": "PUT",
			"path": "/proofs/{id}/comments/{comment_id}/resolve",
			"value": "putProofsIdCommentsCommentIdResolve",
			"name": "Resolve comment",
			"description": "Resolves or unresolves a comment.",
			"pathParameters": [
				"id",
				"comment_id"
			],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "putProofsIdCommentsCommentIdResolve"
		},
		{
			"tag": "COMMENT LABELS",
			"method": "GET",
			"path": "/comment-labels",
			"value": "getCommentLabels",
			"name": "Get labels",
			"description": "Returns the labels defined on the account. Available on Pro and Enterprise editions. For Standard only one label \"To do\" available",
			"pathParameters": [],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "getComment-labels"
		},
		{
			"tag": "COMMENT LABELS",
			"method": "POST",
			"path": "/comment-labels",
			"value": "postCommentLabels",
			"name": "Add label",
			"description": "Creates a new label for the account. User performing this action must have Admin rights. Returns new label's ID. Available on Pro and Enterprise editions only.",
			"pathParameters": [],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "postComment-labels"
		},
		{
			"tag": "COMMENT LABELS",
			"method": "GET",
			"path": "/comment-labels/{label_id}",
			"value": "getCommentLabelsLabelId",
			"name": "Get label by ID",
			"description": "Returns the label for the given ID. Available only on Pro and Enterprise editions. For Standard only one label \"To do\" available",
			"pathParameters": [
				"label_id"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "getComment-labelsLabelId"
		},
		{
			"tag": "COMMENT LABELS",
			"method": "PUT",
			"path": "/comment-labels/{label_id}",
			"value": "putCommentLabelsLabelId",
			"name": "Update an existing label",
			"description": "Available only for Admins on Pro and Enterprise editions.",
			"pathParameters": [
				"label_id"
			],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "putComment-labelsLabelId"
		},
		{
			"tag": "COMMENT LABELS",
			"method": "DELETE",
			"path": "/comment-labels/{label_id}",
			"value": "deleteCommentLabelsLabelId",
			"name": "Delete label",
			"description": "Delete a label. Available only for Admins on Pro and Enterprise editions.",
			"pathParameters": [
				"label_id"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "deleteComment-labelsLabelId"
		}
	],
	"people": [
		{
			"tag": "PEOPLE",
			"method": "GET",
			"path": "/users",
			"value": "getUsers",
			"name": "Get users",
			"description": "Returns the list of users registered in your account.",
			"pathParameters": [],
			"queryParameters": [
				"count",
				"page"
			],
			"hasBody": false,
			"operationId": "getUsers"
		},
		{
			"tag": "PEOPLE",
			"method": "POST",
			"path": "/users",
			"value": "postUsers",
			"name": "Add user",
			"description": "Add a user to your account. The method can only be performed by users with Admin rights.",
			"pathParameters": [],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "postUsers"
		},
		{
			"tag": "PEOPLE",
			"method": "GET",
			"path": "/users/{identifier}",
			"value": "getUsersIdentifier",
			"name": "Get User by ID or email",
			"description": "Returns information about a specific user in the account. The identifier can be either a user ID or an email address.",
			"pathParameters": [
				"identifier"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "getUsersIdentifier"
		},
		{
			"tag": "PEOPLE",
			"method": "PUT",
			"path": "/users/{identifier}",
			"value": "putUsersIdentifier",
			"name": "Update an existing user",
			"description": "A specific, existing user can be updated by making a PUT request on the URL for that user. Only the fields provided in the data block will be updated. Any unspecified fields will remain unchanged. The method can only be performed by users with Admin rights. Returns the complete updated user object.",
			"pathParameters": [
				"identifier"
			],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "putUsersIdentifier"
		},
		{
			"tag": "PEOPLE",
			"method": "DELETE",
			"path": "/users/{identifier}",
			"value": "deleteUsersIdentifier",
			"name": "Delete user",
			"description": "Deletes specific user. This can only be performed by Admins. Returns empty data record",
			"pathParameters": [
				"identifier"
			],
			"queryParameters": [
				"newOwner"
			],
			"hasBody": false,
			"operationId": "deleteUsersIdentifier"
		},
		{
			"tag": "PEOPLE",
			"method": "GET",
			"path": "/contacts",
			"value": "getContacts",
			"name": "Get all contacts",
			"description": "Returns list of all contacts.",
			"pathParameters": [],
			"queryParameters": [
				"count",
				"page"
			],
			"hasBody": false,
			"operationId": "getContacts"
		},
		{
			"tag": "PEOPLE",
			"method": "GET",
			"path": "/contacts/{identifier}",
			"value": "getContactsIdentifier",
			"name": "Get Contact by ID or email",
			"description": "Returns information about a specific contact in the account. The identifier can be either a contact ID or an email address.",
			"pathParameters": [
				"identifier"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "getContactsIdentifier"
		},
		{
			"tag": "PEOPLE",
			"method": "POST",
			"path": "/guests",
			"value": "postGuests",
			"name": "Add guest",
			"description": "Add a guest to your account.",
			"pathParameters": [],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "postGuests"
		},
		{
			"tag": "PEOPLE",
			"method": "PUT",
			"path": "/guests/{id}",
			"value": "putGuestsId",
			"name": "Update an existing guest",
			"description": "A specific, existing guest can be updated by making a PUT request on the URL for that guest. Only the fields provided in the data block will be updated. Any unspecified fields will remain unchanged. The method can only be performed by users with Admin rights or users who added the guest. Returns the complete updated guest object.",
			"pathParameters": [
				"id"
			],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "putGuestsId"
		},
		{
			"tag": "PEOPLE",
			"method": "DELETE",
			"path": "/guests/{id}",
			"value": "deleteGuestsId",
			"name": "Delete guest",
			"description": "Deletes specific guest. This can only be performed by Admins or users who added the guest. Returns empty data record",
			"pathParameters": [
				"id"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "deleteGuestsId"
		},
		{
			"tag": "SCIM",
			"method": "GET",
			"path": "/scim/v2/Users",
			"value": "getScimV2Users",
			"name": "Get users",
			"description": "Returns a paginated list of users.",
			"pathParameters": [],
			"queryParameters": [
				"count",
				"startIndex"
			],
			"hasBody": false,
			"operationId": "getScimV2Users"
		},
		{
			"tag": "SCIM",
			"method": "POST",
			"path": "/scim/v2/Users",
			"value": "postScimV2Users",
			"name": "Add a user",
			"description": "Add a user to your account. The method can only be performed by users with Admin rights.",
			"pathParameters": [],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "postScimV2Users"
		},
		{
			"tag": "SCIM",
			"method": "GET",
			"path": "/scim/v2/Users/{id}",
			"value": "getScimV2UsersId",
			"name": "Get user by ID",
			"description": "Returns the user for the given ID.",
			"pathParameters": [
				"id"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "getScimV2UsersId"
		},
		{
			"tag": "SCIM",
			"method": "PUT",
			"path": "/scim/v2/Users/{id}",
			"value": "putScimV2UsersId",
			"name": "Update an existing user",
			"description": "Update a user on your account. The method can only be performed by users with Admin rights. Returns updated user object Convert user role to ZIFLOW_LITE_USER is not supported",
			"pathParameters": [
				"id"
			],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "putScimV2UsersId"
		}
	],
	"templates": [
		{
			"tag": "WORKFLOW TEMPLATES",
			"method": "GET",
			"path": "/workflowtemplates",
			"value": "getWorkflowtemplates",
			"name": "Get workflow templates",
			"description": "Workflow templates are an Enterprise edition feature. For users without admin rights, only active templates are returned in response.",
			"pathParameters": [],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "getWorkflowtemplates"
		},
		{
			"tag": "WORKFLOW TEMPLATES",
			"method": "POST",
			"path": "/workflowtemplates",
			"value": "postWorkflowtemplates",
			"name": "Create new workflow template",
			"description": "Creates a new workflow template with a simple HTTP POST. Returns workflowtemplate_id in response body. In case stage lock or trigger, when referring to parent or next stage, the name of each stage must be unique.",
			"pathParameters": [],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "postWorkflowtemplates"
		},
		{
			"tag": "WORKFLOW TEMPLATES",
			"method": "GET",
			"path": "/workflowtemplates/{template_id}",
			"value": "getWorkflowtemplatesTemplateId",
			"name": "Get workflow template by ID",
			"description": "Workflow templates are an Enterprise edition feature. For users without admin rights, only active templates are returned in response.",
			"pathParameters": [
				"template_id"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "getWorkflowtemplatesTemplateId"
		},
		{
			"tag": "WORKFLOW TEMPLATES",
			"method": "PUT",
			"path": "/workflowtemplates/{template_id}",
			"value": "putWorkflowtemplatesTemplateId",
			"name": "Update an existing template",
			"description": "A specific, existing workflow template can be updated by making a PUT request. Only the fields provided in the data block will be updated. Any unspecified fields will remain unchanged. ### Helpful tips: * It is best to specify only the fields you wish to change. * When working with Stages and Members you are only able to pass the ID, which means we'll leave that object unchanged. This is useful when adding or deleting stages or members on the proof. * Mock proof owner cannot be removed from template, nor his manage permissions revoked. Returns the complete updated workflow template record. The dependent stage for \"lock\" and \"stage_trigger\" requires a stage ID.",
			"pathParameters": [
				"template_id"
			],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "putWorkflowtemplatesTemplateId"
		},
		{
			"tag": "WORKFLOW TEMPLATES",
			"method": "DELETE",
			"path": "/workflowtemplates/{template_id}",
			"value": "deleteWorkflowtemplatesTemplateId",
			"name": "Delete a template",
			"description": "Delete a template",
			"pathParameters": [
				"template_id"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "deleteWorkflowtemplatesTemplateId"
		},
		{
			"tag": "CHECKLIST TEMPLATES",
			"method": "GET",
			"path": "/checklist-templates/{id}",
			"value": "getChecklistTemplate",
			"name": "Get Checklist by ID",
			"description": "<img src=\"img/experimentalLabel.png\" alt=\"label\" class=\"img-responsive\"> Returns a single checklist template for the given ID, including its metadata and elements. A checklist template can contain either sections with nested items or top-level items only. For users without Admin rights, only active checklist templates are returned. The method can be performed by users with create proof permission.",
			"pathParameters": [
				"id"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "getChecklistTemplate"
		},
		{
			"tag": "CHECKLIST TEMPLATES",
			"method": "PUT",
			"path": "/checklist-templates/{id}",
			"value": "putChecklistTemplate",
			"name": "Update checklist by ID",
			"description": "<img src=\"img/experimentalLabel.png\" alt=\"label\" class=\"img-responsive\"> Updates an existing checklist template. * A checklist template can contain either sections with nested items or top-level items only — sections and loose items cannot be mixed. * Provide `id` on items and sections to preserve them — any item or section without an `id` will be treated as new. The method can only be performed by users with Admin rights. Returns updated checklist template ID.",
			"pathParameters": [
				"id"
			],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "putChecklistTemplate"
		},
		{
			"tag": "CHECKLIST TEMPLATES",
			"method": "DELETE",
			"path": "/checklist-templates/{id}",
			"value": "deleteChecklistTemplate",
			"name": "Delete checklist by ID",
			"description": "<img src=\"img/experimentalLabel.png\" alt=\"label\" class=\"img-responsive\"> Deletes checklist template. The method can only be performed by users with Admin rights.",
			"pathParameters": [
				"id"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "deleteChecklistTemplate"
		},
		{
			"tag": "CHECKLIST TEMPLATES",
			"method": "POST",
			"path": "/checklist-templates",
			"value": "postChecklistTemplate",
			"name": "Create new checklist template",
			"description": "<img src=\"img/experimentalLabel.png\" alt=\"label\" class=\"img-responsive\"> Creates a new checklist template. * A checklist template can contain either sections with nested items or top-level items only — sections and loose items cannot be mixed. * At least one item is required. The method can only be performed by users with Admin rights. Returns created checklist template ID.",
			"pathParameters": [],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "postChecklistTemplate"
		},
		{
			"tag": "CHECKLIST TEMPLATES",
			"method": "GET",
			"path": "/checklist-templates",
			"value": "getChecklistTemplatesList",
			"name": "Get Checklist templates",
			"description": "<img src=\"img/experimentalLabel.png\" alt=\"label\" class=\"img-responsive\"> Returns a list of checklist templates. For users without Admin rights, only active checklist templates are returned. The method can be performed by users with create proof permission.",
			"pathParameters": [],
			"queryParameters": [
				"count",
				"page"
			],
			"hasBody": false,
			"operationId": "getChecklistTemplatesList"
		}
	],
	"webhooks": [
		{
			"tag": "WEBHOOKS",
			"method": "GET",
			"path": "/webhooks",
			"value": "getWebhooks",
			"name": "Get webhook subscriptions",
			"description": "Returns a list of current webhook subscriptions. This can only be performed by users with admin permissions.",
			"pathParameters": [],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "getWebhooks"
		},
		{
			"tag": "WEBHOOKS",
			"method": "POST",
			"path": "/webhooks",
			"value": "postWebhooks",
			"name": "Create webhook subscription",
			"description": "Creates a new subscription with a simple HTTP POST. This can only be performed by users with admin permissions.",
			"pathParameters": [],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "postWebhooks"
		},
		{
			"tag": "WEBHOOKS",
			"method": "DELETE",
			"path": "/webhooks/{subscription_id}",
			"value": "deleteWebhooksSubscriptionId",
			"name": "Delete webhook subscription",
			"description": "Deletes subscription with a simple HTTP POST. This can only be performed by users with admin permissions.",
			"pathParameters": [
				"subscription_id"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "deleteWebhooksSubscriptionId"
		}
	],
	"admin": [
		{
			"tag": "CUSTOM PROPERTIES",
			"method": "GET",
			"path": "/custom-properties/proofs/groups",
			"value": "getCustomPropertiesProofsGroups",
			"name": "Get Properties Groups",
			"description": "Custom Properties are an Enterprise edition feature. For users without admin rights, only active groups are returned in response.",
			"pathParameters": [],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "getCustom-propertiesProofsGroups"
		},
		{
			"tag": "CUSTOM PROPERTIES",
			"method": "POST",
			"path": "/custom-properties/proofs/groups",
			"value": "postCustomPropertiesProofsGroups",
			"name": "Create Property Group",
			"description": "Creates a new custom property group. Available only for admins on Enterprise edition.",
			"pathParameters": [],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "postCustom-propertiesProofsGroups"
		},
		{
			"tag": "CUSTOM PROPERTIES",
			"method": "GET",
			"path": "/custom-properties/proofs/groups/{group_id}",
			"value": "getCustomPropertiesProofsGroupsGroupId",
			"name": "Get Property Group by ID",
			"description": "Custom Properties are an Enterprise edition feature. For users without admin rights, only active groups are returned in response.",
			"pathParameters": [
				"group_id"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "getCustom-propertiesProofsGroupsGroupId"
		},
		{
			"tag": "CUSTOM PROPERTIES",
			"method": "PUT",
			"path": "/custom-properties/proofs/groups/{group_id}",
			"value": "putCustomPropertiesProofsGroupsGroupId",
			"name": "Update Property Group",
			"description": "Update existing custom property group. Avialable for admins only on Enterprise edition.",
			"pathParameters": [
				"group_id"
			],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "putCustom-propertiesProofsGroupsGroupId"
		},
		{
			"tag": "CUSTOM PROPERTIES",
			"method": "DELETE",
			"path": "/custom-properties/proofs/groups/{group_id}",
			"value": "deleteCustomPropertiesProofsGroupsGroupId",
			"name": "Delete Property Group",
			"description": "Delete existing custom property group. Avialable for admins only on Enterprise edition.",
			"pathParameters": [
				"group_id"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "deleteCustom-propertiesProofsGroupsGroupId"
		},
		{
			"tag": "CUSTOM PROPERTIES",
			"method": "GET",
			"path": "/custom-properties/proofs/groups/{group_id}/properties/{property_id}/options",
			"value": "getCustomPropertiesProofsGroupsGroupIdPropertiesPropertyIdOptions",
			"name": "Get Property's options list",
			"description": "Custom Properties are an Enterprise edition feature. Request returns array of available options for specified property",
			"pathParameters": [
				"group_id",
				"property_id"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "getCustom-propertiesProofsGroupsGroupIdPropertiesPropertyIdOptions"
		},
		{
			"tag": "CUSTOM PROPERTIES",
			"method": "POST",
			"path": "/custom-properties/proofs/groups/{group_id}/properties/{property_id}/options",
			"value": "postCustomPropertiesProofsGroupsGroupIdPropertiesPropertyIdOptions",
			"name": "Add option to property",
			"description": "Add new option to existing property.",
			"pathParameters": [
				"group_id",
				"property_id"
			],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "postCustom-propertiesProofsGroupsGroupIdPropertiesPropertyIdOptions"
		},
		{
			"tag": "CUSTOM PROPERTIES",
			"method": "GET",
			"path": "/custom-properties/proofs/groups/{group_id}/properties/{property_id}/options/{option_id}",
			"value": "getCustomPropertiesProofsGroupsGroupIdPropertiesPropertyIdOptionsOptionId",
			"name": "Get Property's option",
			"description": "Custom Properties are an Enterprise edition feature. Request returns option specified by option_id.",
			"pathParameters": [
				"group_id",
				"property_id",
				"option_id"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "getCustom-propertiesProofsGroupsGroupIdPropertiesPropertyIdOptionsOptionId"
		},
		{
			"tag": "CUSTOM PROPERTIES",
			"method": "PUT",
			"path": "/custom-properties/proofs/groups/{group_id}/properties/{property_id}/options/{option_id}",
			"value": "putCustomPropertiesProofsGroupsGroupIdPropertiesPropertyIdOptionsOptionId",
			"name": "Update Property option",
			"description": "Updates option specified by option_id.",
			"pathParameters": [
				"group_id",
				"property_id",
				"option_id"
			],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "putCustom-propertiesProofsGroupsGroupIdPropertiesPropertyIdOptionsOptionId"
		},
		{
			"tag": "DECISION REASONS",
			"method": "GET",
			"path": "/decision-checklist",
			"value": "getDecisionChecklist",
			"name": "Get checklist",
			"description": "**⚠️ DEPRECATED** - This endpoint is deprecated and will be discontinued within the next couple of months. Please use [GET /decision-reasons](#tag/DECISION-REASONS/operation/getDecision-reasons) instead. Returns decisions checklist settings along with list of options defined on the account.",
			"pathParameters": [],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "getDecision-checklist"
		},
		{
			"tag": "DECISION REASONS",
			"method": "PUT",
			"path": "/decision-checklist",
			"value": "putDecisionChecklist",
			"name": "Update checklist settings",
			"description": "**⚠️ DEPRECATED** - This endpoint is deprecated and will be discontinued within the next couple of months. Please use [PUT /decision-reasons](#tag/DECISION-REASONS/operation/putDecision-reasons) instead. Updates settings for decision checklist. The method can only be performed by users with Admin rights. Returns updated body.",
			"pathParameters": [],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "putDecision-checklist"
		},
		{
			"tag": "DECISION REASONS",
			"method": "POST",
			"path": "/decision-checklist/options",
			"value": "postDecisionChecklistOptions",
			"name": "Add checklist option",
			"description": "**⚠️ DEPRECATED** - This endpoint is deprecated and will be discontinued within the next couple of months. Please use [POST /decision-reasons/options](#tag/DECISION-REASONS/operation/postDecision-reasonsOptions) instead. Creates a new option to chose from while making a decision. The method can only be performed by users with Admin rights. Returns new option's ID.",
			"pathParameters": [],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "postDecision-checklistOptions"
		},
		{
			"tag": "DECISION REASONS",
			"method": "GET",
			"path": "/decision-checklist/options/{option_id}",
			"value": "getDecisionChecklistOptionsOptionId",
			"name": "Get option",
			"description": "**⚠️ DEPRECATED** - This endpoint is deprecated and will be discontinued within the next couple of months. Please use [GET /decision-reasons/options/{option_id}](#tag/DECISION-REASONS/operation/getDecision-reasonsOptionsOptionId) instead. Returns specific decisions checklist option by ID.",
			"pathParameters": [
				"option_id"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "getDecision-checklistOptionsOptionId"
		},
		{
			"tag": "DECISION REASONS",
			"method": "PUT",
			"path": "/decision-checklist/options/{option_id}",
			"value": "putDecisionChecklistOptionsOptionId",
			"name": "Update an existing option",
			"description": "**⚠️ DEPRECATED** - This endpoint is deprecated and will be discontinued within the next couple of months. Please use [PUT /decision-reasons/options/{option_id}](#tag/DECISION-REASONS/operation/putDecision-reasonsOptionsOptionId) instead. Updates specific checklist option by ID. Returns updated body. The method can only be performed by users with Admin rights.",
			"pathParameters": [
				"option_id"
			],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "putDecision-checklistOptionsOptionId"
		},
		{
			"tag": "DECISION REASONS",
			"method": "DELETE",
			"path": "/decision-checklist/options/{option_id}",
			"value": "deleteDecisionChecklistOptionsOptionId",
			"name": "Delete option",
			"description": "**⚠️ DEPRECATED** - This endpoint is deprecated and will be discontinued within the next couple of months. Please use [DELETE /decision-reasons/options/{option_id}](#tag/DECISION-REASONS/operation/deleteDecision-reasonsOptionsOptionId) instead. Deletes option from checklist. The method can only be performed by users with Admin rights.",
			"pathParameters": [
				"option_id"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "deleteDecision-checklistOptionsOptionId"
		},
		{
			"tag": "DECISION REASONS",
			"method": "GET",
			"path": "/decision-reasons",
			"value": "getDecisionReasons",
			"name": "Get reasons",
			"description": "Returns decisions reasons settings along with list of options defined on the account.",
			"pathParameters": [],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "getDecision-reasons"
		},
		{
			"tag": "DECISION REASONS",
			"method": "PUT",
			"path": "/decision-reasons",
			"value": "putDecisionReasons",
			"name": "Update reasons settings",
			"description": "Updates settings for decision reasons. The method can only be performed by users with Admin rights. Returns updated body.",
			"pathParameters": [],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "putDecision-reasons"
		},
		{
			"tag": "DECISION REASONS",
			"method": "POST",
			"path": "/decision-reasons/options",
			"value": "postDecisionReasonsOptions",
			"name": "Add reasons option",
			"description": "Creates a new option to chose from while making a decision. The method can only be performed by users with Admin rights. Returns new option's ID.",
			"pathParameters": [],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "postDecision-reasonsOptions"
		},
		{
			"tag": "DECISION REASONS",
			"method": "GET",
			"path": "/decision-reasons/options/{option_id}",
			"value": "getDecisionReasonsOptionsOptionId",
			"name": "Get option",
			"description": "Returns specific decisions reasons option by ID.",
			"pathParameters": [
				"option_id"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "getDecision-reasonsOptionsOptionId"
		},
		{
			"tag": "DECISION REASONS",
			"method": "PUT",
			"path": "/decision-reasons/options/{option_id}",
			"value": "putDecisionReasonsOptionsOptionId",
			"name": "Update an existing option",
			"description": "Updates specific reasons option by ID. Returns updated body. The method can only be performed by users with Admin rights.",
			"pathParameters": [
				"option_id"
			],
			"queryParameters": [],
			"hasBody": true,
			"operationId": "putDecision-reasonsOptionsOptionId"
		},
		{
			"tag": "DECISION REASONS",
			"method": "DELETE",
			"path": "/decision-reasons/options/{option_id}",
			"value": "deleteDecisionReasonsOptionsOptionId",
			"name": "Delete option",
			"description": "Deletes option from reasons. The method can only be performed by users with Admin rights.",
			"pathParameters": [
				"option_id"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "deleteDecision-reasonsOptionsOptionId"
		},
		{
			"tag": "INTEGRATIONS",
			"method": "GET",
			"path": "/integrations",
			"value": "getIntegrations",
			"name": "Get integration apps",
			"description": "Returns all integration applications for account",
			"pathParameters": [],
			"queryParameters": [
				"integration_properties_enabled"
			],
			"hasBody": false,
			"operationId": "getIntegrations"
		},
		{
			"tag": "INTEGRATIONS",
			"method": "GET",
			"path": "/integrations/{application_key}/connections",
			"value": "getIntegrationsApplicationKeyConnections",
			"name": "Get list of app connections",
			"description": "Returns list of existing connections to given application available for user",
			"pathParameters": [
				"application_key"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "getIntegrationsApplicationKeyConnections"
		},
		{
			"tag": "INTEGRATIONS",
			"method": "GET",
			"path": "/integrations/{application_key}/property-groups",
			"value": "getIntegrationsApplicationKeyPropertyGroups",
			"name": "Get app groups",
			"description": "Returns groups of properties for given application",
			"pathParameters": [
				"application_key"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "getIntegrationsApplicationKeyProperty-groups"
		},
		{
			"tag": "INTEGRATIONS",
			"method": "GET",
			"path": "/integrations/{application_key}/property-groups/{key}/properties",
			"value": "getIntegrationsApplicationKeyPropertyGroupsKeyProperties",
			"name": "Get app group properties",
			"description": "Returns integrations properties for provided application and group",
			"pathParameters": [
				"application_key",
				"key"
			],
			"queryParameters": [],
			"hasBody": false,
			"operationId": "getIntegrationsApplicationKeyProperty-groupsKeyProperties"
		},
		{
			"tag": "INTEGRATIONS",
			"method": "GET",
			"path": "/intake-forms",
			"value": "getIntakeForms",
			"name": "Get list of intake forms",
			"description": "Returns a paginated list of intake forms available on account. Intake Forms feature, allows your designers, customers, and stakeholders to submit proofs directly into your account using a simple link and have a workflow automatically assigned to that proof. Intake Forms are available on Standard, Pro and Enterprise editions.",
			"pathParameters": [],
			"queryParameters": [
				"count",
				"page"
			],
			"hasBody": false,
			"operationId": "getIntake-forms"
		}
	]
} as const satisfies Record<string, readonly ZiFlowEndpointDefinition[]>;
