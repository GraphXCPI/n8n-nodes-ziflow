import {
	IExecuteFunctions,
	IHttpRequestOptions,
	IHttpRequestMethods,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
	IDataObject,
	NodeConnectionTypes,
	NodeOperationError,
} from 'n8n-workflow';

export class ZiFlow implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'ZiFlow',
		name: 'ziFlow',
		icon: { light: 'file:ziflow.svg', dark: 'file:ziflow.dark.svg' },
		group: ['transform'],
		version: 10,
		usableAsTool: true,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Interact with ZiFlow API for proof management',
		defaults: {
			name: 'ZiFlow',
		},
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'ziFlowApi',
				required: true,
			},
		],
		properties: [
			// Resource Selector
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Folder',
						value: 'folder',
						description: 'Manage proof folders',
					},
					{
						name: 'Proof',
						value: 'proof',
						description: 'Manage proofs',
					},
					{
						name: 'File',
						value: 'file',
						description: 'Manage proof files',
					},
					{
						name: 'Review',
						value: 'review',
						description: 'Submit and manage reviews',
					},
					{
						name: 'Comment',
						value: 'comment',
						description: 'Manage proof comments',
					},
					{
						name: 'Reviewer',
						value: 'reviewer',
						description: 'Manage proof reviewers',
					},
					{
						name: 'Webhook',
						value: 'webhook',
						description: 'Manage webhooks',
					},
					{
						name: 'Template',
						value: 'template',
						description: 'Manage proof templates',
					},
					{
						name: 'Version',
						value: 'version',
						description: 'Manage proof versions',
					},
					{
						name: 'User',
						value: 'user',
						description: 'Manage users',
					},
					{
						name: 'Team',
						value: 'team',
						description: 'Manage teams',
					},
					{
						name: 'Workflow Stage',
						value: 'workflowStage',
						description: 'Manage workflow stages',
					},
					{
						name: 'Decision',
						value: 'decision',
						description: 'Manage proof decisions',
					},
					{
						name: 'Comment Label',
						value: 'commentLabel',
						description: 'Manage comment labels',
					},
					{
						name: 'Contact',
						value: 'contact',
						description: 'Manage contacts',
					},
					{
						name: 'Checklist Template',
						value: 'checklistTemplate',
						description: 'Manage checklist templates',
					},
					{
						name: 'Decision Checklist',
						value: 'decisionChecklist',
						description: 'Manage decision checklist settings and options',
					},
					{
						name: 'Decision Reason',
						value: 'decisionReason',
						description: 'Manage decision reason settings and options',
					},
					{
						name: 'Guest',
						value: 'guest',
						description: 'Manage guests',
					},
					{
						name: 'Intake Form',
						value: 'intakeForm',
						description: 'Manage intake forms',
					},
					{
						name: 'Integration',
						value: 'integration',
						description: 'Manage integrations',
					},
					{
						name: 'Workflow Template',
						value: 'workflowTemplate',
						description: 'Manage workflow templates',
					},
					{
						name: 'SCIM User',
						value: 'scimUser',
						description: 'Manage users via SCIM protocol',
					},
					{
						name: 'Custom Property',
						value: 'customProperty',
						description: 'Manage custom property groups',
					},
						{
							name: 'Proof Stage',
							value: 'proofStage',
							description: 'Manage proof stages and stage reviewers/checklists',
						},
						{
							name: 'API Request',
							value: 'apiRequest',
							description: 'Make an authenticated request to a ZiFlow API endpoint',
						},
					],
					default: 'folder',
				},

				// ============================================
				// API REQUEST OPERATION
				// ============================================
				{
					displayName: 'Operation',
					name: 'operation',
					type: 'options',
					noDataExpression: true,
					displayOptions: {
						show: {
							resource: ['apiRequest'],
						},
					},
					options: [
						{
							name: 'Make Request',
							value: 'make',
							description: 'Make an authenticated request under the ZiFlow API base URL',
							action: 'Make an API request',
						},
					],
					default: 'make',
				},
				{
					displayName: 'Method',
					name: 'apiRequestMethod',
					type: 'options',
					displayOptions: {
						show: {
							resource: ['apiRequest'],
							operation: ['make'],
						},
					},
					options: [
						{ name: 'GET', value: 'GET' },
						{ name: 'POST', value: 'POST' },
						{ name: 'PUT', value: 'PUT' },
						{ name: 'PATCH', value: 'PATCH' },
						{ name: 'DELETE', value: 'DELETE' },
					],
					default: 'GET',
					description: 'HTTP method to use',
				},
				{
					displayName: 'Path',
					name: 'apiRequestPath',
					type: 'string',
					required: true,
					displayOptions: {
						show: {
							resource: ['apiRequest'],
							operation: ['make'],
						},
					},
					default: '/v1/proofs',
					description: 'Path under the ZiFlow API base URL; include a leading slash',
				},
				{
					displayName: 'Query Parameters (JSON)',
					name: 'apiRequestQuery',
					type: 'json',
					displayOptions: {
						show: {
							resource: ['apiRequest'],
							operation: ['make'],
						},
					},
					default: '{}',
					description: 'Optional query parameters as a JSON object',
				},
				{
					displayName: 'Body (JSON)',
					name: 'apiRequestBody',
					type: 'json',
					displayOptions: {
						show: {
							resource: ['apiRequest'],
							operation: ['make'],
						},
					},
					default: '{}',
					description: 'Optional request body as a JSON object',
				},

				// ============================================
				// FOLDER OPERATIONS
				// ============================================
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['folder'],
					},
				},
				options: [
					{
						name: 'List',
						value: 'list',
						description: 'List all folders',
						action: 'List folders',
					},
					{
						name: 'Get',
						value: 'get',
						description: 'Get a specific folder',
						action: 'Get a folder',
					},
					{
						name: 'Get Subfolders',
						value: 'getSubfolders',
						description: 'Get subfolders of a specific folder',
						action: 'Get subfolders',
					},
					{
						name: 'Create',
						value: 'create',
						description: 'Create a new folder',
						action: 'Create a folder',
					},
					{
						name: 'Update',
						value: 'update',
						description: 'Update a folder',
						action: 'Update a folder',
					},
					{
						name: 'Delete',
						value: 'delete',
						description: 'Delete a folder',
						action: 'Delete a folder',
					},
					{
						name: 'Archive',
						value: 'archive',
						description: 'Archive a folder',
						action: 'Archive a folder',
					},
					{
						name: 'Unarchive',
						value: 'unarchive',
						description: 'Unarchive a folder',
						action: 'Unarchive a folder',
					},
					{
						name: 'Move',
						value: 'move',
						description: 'Move a folder',
						action: 'Move a folder',
					},
					{
						name: 'Search',
						value: 'search',
						description: 'Search folders',
						action: 'Search folders',
					},
					{
						name: 'Get Folder URL',
						value: 'getFolderUrl',
						description: 'Generate a folder URL',
						action: 'Get folder URL',
					},
					{
						name: 'Get Share Settings',
						value: 'getShare',
						description: 'Get folder sharing settings',
						action: 'Get folder share settings',
					},
					{
						name: 'Update Share Settings',
						value: 'updateShare',
						description: 'Update folder sharing settings',
						action: 'Update folder share settings',
					},
				],
				default: 'list',
			},
			// Folder: Folder ID (for Get, Update, Delete, GetSubfolders, Archive, Unarchive, Move, getFolderUrl, getShare, updateShare)
			{
				displayName: 'Folder ID',
				name: 'folderId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['folder'],
						operation: ['get', 'update', 'delete', 'getSubfolders', 'archive', 'unarchive', 'move', 'getFolderUrl', 'getShare', 'updateShare'],
					},
				},
				default: '',
				description: 'The ID of the folder',
			},
			// Folder: Include (for Get Subfolders)
			{
				displayName: 'Include',
				name: 'include',
				type: 'options',
				displayOptions: {
					show: {
						resource: ['folder'],
						operation: ['getSubfolders'],
					},
				},
				options: [
					{
						name: 'Subfolders Only',
						value: 'subfolders_only',
						description: 'Returns only subfolders',
					},
					{
						name: 'Folder and Subfolders',
						value: 'folder_and_subfolders',
						description: 'Returns current folder and subfolders (current folder first)',
					},
					{
						name: 'This Folder',
						value: 'this_folder',
						description: 'Returns only the current folder',
					},
				],
				default: 'folder_and_subfolders',
				description: 'What to include in the response',
			},
			// Folder: Name (for Create, Update)
			{
				displayName: 'Folder Name',
				name: 'folderName',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['folder'],
						operation: ['create'],
					},
				},
				default: '',
				description: 'Name of the folder',
			},
			{
				displayName: 'Folder Name',
				name: 'folderName',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['folder'],
						operation: ['update'],
					},
				},
				default: '',
				description: 'New name of the folder',
			},
			// Folder: Parent Folder ID (optional for Create, Update)
			{
				displayName: 'Parent Folder ID',
				name: 'parentFolderId',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['folder'],
						operation: ['create', 'update'],
					},
				},
				default: '',
				description: 'ID of the parent folder (leave empty for root level)',
			},
			// Folder: Private (for Create, Update)
			{
				displayName: 'Private',
				name: 'private',
				type: 'boolean',
				displayOptions: {
					show: {
						resource: ['folder'],
						operation: ['create', 'update'],
					},
				},
				default: false,
				description: 'Whether the folder is private',
			},
			// Folder: Archived (for Create, Update)
			{
				displayName: 'Archived',
				name: 'archived',
				type: 'boolean',
				displayOptions: {
					show: {
						resource: ['folder'],
						operation: ['create', 'update'],
					},
				},
				default: false,
				description: 'Whether the folder is archived',
			},
			// Folder: New Parent Folder ID (for Move)
			{
				displayName: 'New Parent Folder ID',
				name: 'newParentFolderId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['folder'],
						operation: ['move'],
					},
				},
				default: '',
				description: 'ID of the new parent folder to move to',
			},
			// Folder: Search Query (for Search)
			{
				displayName: 'Search Query',
				name: 'searchQuery',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['folder'],
						operation: ['search'],
					},
				},
				default: '',
				description: 'Search query for folder names',
			},
			// Folder: Email (for getFolderUrl)
			{
				displayName: 'Email',
				name: 'folderUrlEmail',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['folder'],
						operation: ['getFolderUrl'],
					},
				},
				default: '',
				description: 'Email address to associate with the folder URL',
			},
			// Folder: Expire After First Use (for getFolderUrl)
			{
				displayName: 'Expire After First Use',
				name: 'expireAfterFirstUse',
				type: 'boolean',
				displayOptions: {
					show: {
						resource: ['folder'],
						operation: ['getFolderUrl'],
					},
				},
				default: false,
				description: 'Whether the URL expires after first use',
			},

			// ============================================
			// PROOF OPERATIONS
			// ============================================
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['proof'],
					},
				},
				options: [
					{
						name: 'List',
						value: 'list',
						description: 'List all proofs',
						action: 'List proofs',
					},
					{
						name: 'Get',
						value: 'get',
						description: 'Get a specific proof',
						action: 'Get a proof',
					},
					{
						name: 'Create',
						value: 'create',
						description: 'Create a new proof',
						action: 'Create a proof',
					},
					{
						name: 'Update',
						value: 'update',
						description: 'Update a proof',
						action: 'Update a proof',
					},
					{
						name: 'Delete',
						value: 'delete',
						description: 'Delete a proof',
						action: 'Delete a proof',
					},
					{
						name: 'Archive',
						value: 'archive',
						description: 'Archive a proof',
						action: 'Archive a proof',
					},
					{
						name: 'Get Proof URL',
						value: 'getProofUrl',
						description: 'Get proof URL for a reviewer',
						action: 'Get proof URL',
					},
					{
						name: 'Get Review URL',
						value: 'getReviewUrl',
						description: 'Get review URL for a proof',
						action: 'Get review URL',
					},
					{
						name: 'Add File',
						value: 'addFile',
						description: 'Add a file to a proof',
						action: 'Add a file',
					},
					{
						name: 'Upload File',
						value: 'uploadFile',
						description: 'Upload a file to a proof',
						action: 'Upload a file',
					},
					{
						name: 'List Files',
						value: 'listFiles',
						description: 'List files in a proof',
						action: 'List files',
					},
					{
						name: 'Lock',
						value: 'lock',
						description: 'Lock a proof',
						action: 'Lock a proof',
					},
					{
						name: 'Unlock',
						value: 'unlock',
						description: 'Unlock a proof',
						action: 'Unlock a proof',
					},
					{
						name: 'List Versions',
						value: 'listVersions',
						description: 'List versions of a proof',
						action: 'List versions',
					},
					{
						name: 'Copy',
						value: 'copy',
						description: 'Copy a proof',
						action: 'Copy a proof',
					},
					{
						name: 'Search',
						value: 'search',
						description: 'Search proofs',
						action: 'Search proofs',
					},
					{
						name: 'Search Activity',
						value: 'searchActivity',
						description: 'Search proof activity',
						action: 'Search proof activity',
					},
						{
							name: 'Get Activities',
							value: 'getActivities',
							description: 'Get activities for a proof',
							action: 'Get proof activities',
						},
						{
							name: 'Delete All Versions',
							value: 'deleteAllVersions',
							description: 'Delete all versions of a proof',
							action: 'Delete all proof versions',
						},
						{
							name: 'Disconnect Version',
							value: 'disconnectVersion',
							description: 'Disconnect a proof version from the current proof version stack',
							action: 'Disconnect a proof version',
						},
					{
						name: 'Get Emails',
						value: 'getEmails',
						description: 'Get emails for a proof',
						action: 'Get proof emails',
					},
					{
						name: 'Add Integration Properties',
						value: 'addIntegrationProperties',
						description: 'Add integration properties to a proof',
						action: 'Add integration properties',
					},
					{
						name: 'Update Integration Properties',
						value: 'updateIntegrationProperties',
						description: 'Update integration properties of a proof',
						action: 'Update integration properties',
					},
						{
							name: 'Make Decision',
							value: 'makeDecision',
							description: 'Make a decision on a proof',
							action: 'Make proof decision',
						},
						{
							name: 'Export Summary to PDF',
							value: 'exportSummaryPdf',
							description: 'Export proof summary to PDF',
							action: 'Export summary to PDF',
						},
						{
							name: 'Export Summary to PDF (Webhook)',
							value: 'exportSummaryPdfWebhook',
							description: 'Request a proof summary PDF using the webhook method',
							action: 'Export summary to PDF with webhook method',
						},
						{
							name: 'Get Summary PDF Export Status',
							value: 'getSummaryPdfExportStatus',
							description: 'Get status for a proof summary PDF export request',
							action: 'Get summary PDF export status',
						},
						{
							name: 'Export Comments to PDF',
							value: 'exportCommentsPdf',
							description: 'Export proof comments to PDF',
							action: 'Export comments to PDF',
						},
						{
							name: 'Export Comments to PDF (Webhook)',
							value: 'exportCommentsPdfWebhook',
							description: 'Request a proof comments PDF using the webhook method',
							action: 'Export comments to PDF with webhook method',
						},
						{
							name: 'Get Comments PDF Export Status',
							value: 'getCommentsPdfExportStatus',
							description: 'Get status for a proof comments PDF export request',
							action: 'Get comments PDF export status',
						},
				],
				default: 'list',
			},
			// Proof: Proof ID
			{
				displayName: 'Proof ID',
				name: 'proofId',
				type: 'string',
				required: true,
				displayOptions: {
						show: {
							resource: ['proof'],
							operation: ['get', 'update', 'delete', 'archive', 'getProofUrl', 'getReviewUrl', 'addFile', 'uploadFile', 'listFiles', 'lock', 'unlock', 'listVersions', 'copy', 'getActivities', 'deleteAllVersions', 'disconnectVersion', 'getEmails', 'addIntegrationProperties', 'updateIntegrationProperties', 'makeDecision', 'exportSummaryPdf', 'exportSummaryPdfWebhook', 'getSummaryPdfExportStatus', 'exportCommentsPdf', 'exportCommentsPdfWebhook', 'getCommentsPdfExportStatus'],
						},
					},
				default: '',
				description: 'The ID of the proof',
			},
			{
				displayName: 'Limit',
				name: 'limit',
				type: 'number',
				displayOptions: {
					show: {
						resource: ['proof'],
						operation: ['list'],
					},
				},
				typeOptions: {
					minValue: 1,
				},
				default: 50,
				description: 'Max number of results to return',
			},
			// Proof: Email (for Get Proof URL)
			{
				displayName: 'Reviewer Email',
				name: 'reviewerEmail',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['proof'],
						operation: ['getProofUrl'],
					},
				},
				default: '',
				description: 'Email of the reviewer to get proof URL for',
			},
			// Proof: Create Fields
			{
				displayName: 'Proof Name',
				name: 'proofName',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['proof'],
						operation: ['create'],
					},
				},
				default: '',
				description: 'Name of the proof',
			},
			{
				displayName: 'Folder ID',
				name: 'folderId',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['proof'],
						operation: ['create'],
					},
				},
				default: '',
				description: 'ID of the folder to create proof in',
			},
			{
				displayName: 'Pass Through Value',
				name: 'passThroughValue',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['proof'],
						operation: ['create'],
					},
				},
				default: '',
				description: 'Custom data to pass through (e.g., orderID|lineID)',
			},
			// Proof: Update Fields
			{
				displayName: 'Proof Name',
				name: 'proofNameUpdate',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['proof'],
						operation: ['update'],
					},
				},
				default: '',
				description: 'New name for the proof',
			},
			// Proof: File URL (for Add File)
			{
				displayName: 'File URL',
				name: 'fileUrl',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['proof'],
						operation: ['addFile'],
					},
				},
				default: '',
				description: 'URL of the file to add to the proof',
			},
			// Proof: File Data (for Upload File)
			{
				displayName: 'File Data',
				name: 'fileData',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['proof'],
						operation: ['uploadFile'],
					},
				},
				default: '',
				description: 'Binary file data to upload',
			},
			// Proof: Target Folder ID (for Copy)
			{
				displayName: 'Target Folder ID',
				name: 'targetFolderId',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['proof'],
						operation: ['copy'],
					},
				},
				default: '',
				description: 'ID of the folder to copy the proof to',
			},
			// Proof: Search Body (for Search)
			{
				displayName: 'Search Filters',
				name: 'proofSearchBody',
				type: 'json',
				displayOptions: {
					show: {
						resource: ['proof'],
						operation: ['search', 'searchActivity'],
					},
				},
				default: '{}',
				description: 'JSON body with search filters (e.g. {"name":"my proof","folder_id":"123"})',
			},
			// Proof: Make Decision fields
			{
				displayName: 'Reviewer ID',
				name: 'decisionReviewerId',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['proof'],
						operation: ['makeDecision'],
					},
				},
				default: '',
				description: 'ID of the reviewer making the decision',
			},
			{
				displayName: 'Decision',
				name: 'makeDecisionValue',
				type: 'options',
				displayOptions: {
					show: {
						resource: ['proof'],
						operation: ['makeDecision'],
					},
				},
				options: [
					{ name: 'Approved', value: 'approved' },
					{ name: 'Approved with Changes', value: 'approved_with_changes' },
					{ name: 'Changes Required', value: 'changes_required' },
					{ name: 'Not Decided', value: 'not_decided' },
				],
				default: 'approved',
				description: 'Decision value',
			},
			{
				displayName: 'Completed',
				name: 'makeDecisionCompleted',
				type: 'boolean',
				displayOptions: {
					show: {
						resource: ['proof'],
						operation: ['makeDecision'],
					},
				},
				default: false,
				description: 'Whether to mark the review as completed',
			},
			// Proof: Integration Properties Body
			{
				displayName: 'Integration Properties (JSON)',
				name: 'integrationPropertiesBody',
				type: 'json',
				displayOptions: {
					show: {
						resource: ['proof'],
						operation: ['addIntegrationProperties', 'updateIntegrationProperties'],
					},
				},
				default: '{}',
				description: 'JSON body with integration properties',
			},
			// Proof: Export Summary PDF options
			{
				displayName: 'Response URL',
				name: 'exportResponseUrl',
				type: 'string',
				displayOptions: {
						show: {
							resource: ['proof'],
							operation: ['exportSummaryPdf', 'exportCommentsPdf'],
						},
					},
					default: '',
					description: 'Webhook URL to receive the exported PDF',
				},
				{
					displayName: 'PDF Export Request ID',
					name: 'pdfExportRequestId',
					type: 'string',
					required: true,
					displayOptions: {
						show: {
							resource: ['proof'],
							operation: ['getSummaryPdfExportStatus', 'getCommentsPdfExportStatus'],
						},
					},
					default: '',
					description: 'Request ID returned by a PDF export request',
				},

				// ============================================
			// REVIEW OPERATIONS
			// ============================================
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['review'],
					},
				},
				options: [
					{
						name: 'List',
						value: 'list',
						description: 'List all reviews',
						action: 'List reviews',
					},
					{
						name: 'Get',
						value: 'get',
						description: 'Get a specific review',
						action: 'Get a review',
					},
					{
						name: 'Submit',
						value: 'submit',
						description: 'Submit a review decision',
						action: 'Submit a review',
					},
					{
						name: 'Update',
						value: 'update',
						description: 'Update a review',
						action: 'Update a review',
					},
					{
						name: 'Delete',
						value: 'delete',
						description: 'Delete a review',
						action: 'Delete a review',
					},
					{
						name: 'Get All for Proof',
						value: 'getAllForProof',
						description: 'Get all reviews for a proof',
						action: 'Get all reviews for proof',
					},
				],
				default: 'list',
			},
			// Review: Review ID
			{
				displayName: 'Review ID',
				name: 'reviewId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['review'],
						operation: ['get', 'update', 'delete'],
					},
				},
				default: '',
				description: 'The ID of the review',
			},
			// Review: Proof ID
			{
				displayName: 'Proof ID',
				name: 'proofId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['review'],
						operation: ['submit', 'getAllForProof'],
					},
				},
				default: '',
				description: 'The ID of the proof to review',
			},
			// Review: Decision
			{
				displayName: 'Decision',
				name: 'decision',
				type: 'options',
				required: true,
				displayOptions: {
					show: {
						resource: ['review'],
						operation: ['submit'],
					},
				},
				options: [
					{
						name: 'Approved',
						value: 'approved',
					},
					{
						name: 'Approved with Changes',
						value: 'approved_with_changes',
					},
					{
						name: 'Changes Required',
						value: 'changes_required',
					},
				],
				default: 'approved',
				description: 'Review decision',
			},
			// Review: Comment
			{
				displayName: 'Comment',
				name: 'reviewComment',
				type: 'string',
				typeOptions: {
					rows: 4,
				},
				displayOptions: {
					show: {
						resource: ['review'],
						operation: ['submit'],
					},
				},
				default: '',
				description: 'Review comment',
			},

			// ============================================
			// COMMENT OPERATIONS
			// ============================================
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['comment'],
					},
				},
				options: [
					{
						name: 'List',
						value: 'list',
						description: 'List comments on a proof',
						action: 'List comments',
					},
					{
						name: 'Get',
						value: 'get',
						description: 'Get a specific comment',
						action: 'Get a comment',
					},
					{
						name: 'Add',
						value: 'add',
						description: 'Add a comment to a proof',
						action: 'Add a comment',
					},
					{
						name: 'Update',
						value: 'update',
						description: 'Update a comment',
						action: 'Update a comment',
					},
					{
						name: 'Reply',
						value: 'reply',
						description: 'Reply to a comment',
						action: 'Reply to a comment',
					},
					{
						name: 'Delete',
						value: 'delete',
						description: 'Delete a comment',
						action: 'Delete a comment',
					},
					{
						name: 'Label',
						value: 'label',
						description: 'Label a comment',
						action: 'Label a comment',
					},
					{
						name: 'Like',
						value: 'like',
						description: 'Like a comment',
						action: 'Like a comment',
					},
					{
						name: 'Add Reactions',
						value: 'addReactions',
						description: 'Add reactions to a comment',
						action: 'Add comment reactions',
					},
					{
						name: 'Resolve',
						value: 'resolve',
						description: 'Resolve a comment',
						action: 'Resolve a comment',
					},
				],
				default: 'list',
			},
			// Comment: Proof ID
			{
				displayName: 'Proof ID',
				name: 'proofId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['comment'],
						operation: ['add', 'list'],
					},
				},
				default: '',
				description: 'The ID of the proof',
			},
			// Comment: Comment ID
			{
				displayName: 'Comment ID',
				name: 'commentId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['comment'],
						operation: ['get', 'update', 'reply', 'delete', 'label', 'like', 'addReactions', 'resolve'],
					},
				},
				default: '',
				description: 'The ID of the comment',
			},
			// Comment: Proof ID (for operations that need it with comment ID)
			{
				displayName: 'Proof ID',
				name: 'proofId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['comment'],
						operation: ['label', 'like', 'addReactions', 'resolve'],
					},
				},
				default: '',
				description: 'The ID of the proof',
			},
			// Comment: Label ID (for label operation)
			{
				displayName: 'Label ID',
				name: 'commentLabelId',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['comment'],
						operation: ['label'],
					},
				},
				default: '',
				description: 'ID of the label to apply',
			},
			// Comment: Reactions (for addReactions)
			{
				displayName: 'Reactions (JSON)',
				name: 'commentReactions',
				type: 'json',
				displayOptions: {
					show: {
						resource: ['comment'],
						operation: ['addReactions'],
					},
				},
				default: '[]',
				description: 'Array of reaction objects',
			},
			// Comment: Resolve value
			{
				displayName: 'Resolved',
				name: 'commentResolved',
				type: 'boolean',
				displayOptions: {
					show: {
						resource: ['comment'],
						operation: ['resolve'],
					},
				},
				default: true,
				description: 'Whether to resolve (true) or unresolve (false) the comment',
			},
			// Comment: Text
			{
				displayName: 'Comment Text',
				name: 'commentText',
				type: 'string',
				required: true,
				typeOptions: {
					rows: 4,
				},
				displayOptions: {
					show: {
						resource: ['comment'],
						operation: ['add', 'update', 'reply'],
					},
				},
				default: '',
			},

			// ============================================
			// REVIEWER OPERATIONS
			// ============================================
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['reviewer'],
					},
				},
				options: [
					{
						name: 'List',
						value: 'list',
						description: 'List reviewers on a proof',
						action: 'List reviewers',
					},
					{
						name: 'Get',
						value: 'get',
						description: 'Get a specific reviewer',
						action: 'Get a reviewer',
					},
					{
						name: 'Add',
						value: 'add',
						description: 'Add a reviewer to a proof',
						action: 'Add a reviewer',
					},
					{
						name: 'Update',
						value: 'update',
						description: 'Update a reviewer',
						action: 'Update a reviewer',
					},
					{
						name: 'Remove',
						value: 'remove',
						description: 'Remove a reviewer from a proof',
						action: 'Remove a reviewer',
					},
				],
				default: 'list',
			},
			// Reviewer: Proof ID
			{
				displayName: 'Proof ID',
				name: 'proofId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['reviewer'],
						operation: ['list', 'get', 'add', 'update', 'remove'],
					},
				},
				default: '',
				description: 'The ID of the proof',
			},
			// Reviewer: Reviewer ID
			{
				displayName: 'Reviewer ID',
				name: 'reviewerId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['reviewer'],
						operation: ['get', 'update'],
					},
				},
				default: '',
				description: 'The ID of the reviewer',
			},
			// Reviewer: Email
			{
				displayName: 'Reviewer Email',
				name: 'reviewerEmail',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['reviewer'],
						operation: ['add', 'remove'],
					},
				},
				default: '',
				description: 'Email address of the reviewer',
			},
			// Reviewer: Name
			{
				displayName: 'Reviewer Name',
				name: 'reviewerName',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['reviewer'],
						operation: ['add', 'update'],
					},
				},
				default: '',
				description: 'Name of the reviewer',
			},

			// ============================================
			// FILE OPERATIONS
			// ============================================
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['file'],
					},
				},
				options: [
					{
						name: 'List',
						value: 'list',
						description: 'List all files',
						action: 'List files',
					},
					{
						name: 'Get',
						value: 'get',
						description: 'Get a specific file',
						action: 'Get a file',
					},
					{
						name: 'Upload',
						value: 'upload',
						description: 'Upload a file',
						action: 'Upload a file',
					},
					{
						name: 'Download',
						value: 'download',
						description: 'Download a file',
						action: 'Download a file',
					},
					{
						name: 'Update',
						value: 'update',
						description: 'Update a file',
						action: 'Update a file',
					},
					{
						name: 'Delete',
						value: 'delete',
						description: 'Delete a file',
						action: 'Delete a file',
					},
				],
				default: 'list',
			},
			// File: File ID
			{
				displayName: 'File ID',
				name: 'fileId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['file'],
						operation: ['get', 'download', 'update', 'delete'],
					},
				},
				default: '',
				description: 'The ID of the file',
			},
			// File: File Name (for Upload)
			{
				displayName: 'File Name',
				name: 'fileName',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['file'],
						operation: ['upload'],
					},
				},
				default: '',
				description: 'Name of the file to upload',
			},

			// ============================================
			// WEBHOOK OPERATIONS
			// ============================================
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['webhook'],
					},
				},
				options: [
					{
						name: 'List',
						value: 'list',
						description: 'List all webhooks',
						action: 'List webhooks',
					},
					{
						name: 'Get',
						value: 'get',
						description: 'Get a specific webhook',
						action: 'Get a webhook',
					},
					{
						name: 'Create',
						value: 'create',
						description: 'Create a new webhook',
						action: 'Create a webhook',
					},
					{
						name: 'Update',
						value: 'update',
						description: 'Update a webhook',
						action: 'Update a webhook',
					},
					{
						name: 'Delete',
						value: 'delete',
						description: 'Delete a webhook',
						action: 'Delete a webhook',
					},
					{
						name: 'Test',
						value: 'test',
						description: 'Test a webhook',
						action: 'Test a webhook',
					},
				],
				default: 'list',
			},
			// Webhook: Webhook ID
			{
				displayName: 'Webhook ID',
				name: 'webhookId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['webhook'],
						operation: ['get', 'update', 'delete', 'test'],
					},
				},
				default: '',
				description: 'The ID of the webhook',
			},
			// Webhook: URL (for Create/Update)
			{
				displayName: 'Webhook URL',
				name: 'webhookUrl',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['webhook'],
						operation: ['create', 'update'],
					},
				},
				default: '',
				description: 'The URL to send webhook events to',
			},
			// Webhook: Events (for Create/Update)
			{
				displayName: 'Events',
				name: 'webhookEvents',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['webhook'],
						operation: ['create', 'update'],
					},
				},
				default: '',
				description: 'Comma-separated list of events (e.g., proof.created,proof.approved)',
			},

			// ============================================
			// TEMPLATE OPERATIONS
			// ============================================
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['template'],
					},
				},
				options: [
					{
						name: 'List',
						value: 'list',
						description: 'List all templates',
						action: 'List templates',
					},
					{
						name: 'Get',
						value: 'get',
						description: 'Get a specific template',
						action: 'Get a template',
					},
					{
						name: 'Create',
						value: 'create',
						description: 'Create a new template',
						action: 'Create a template',
					},
					{
						name: 'Update',
						value: 'update',
						description: 'Update a template',
						action: 'Update a template',
					},
					{
						name: 'Delete',
						value: 'delete',
						description: 'Delete a template',
						action: 'Delete a template',
					},
				],
				default: 'list',
			},
			// Template: Template ID
			{
				displayName: 'Template ID',
				name: 'templateId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['template'],
						operation: ['get', 'update', 'delete'],
					},
				},
				default: '',
				description: 'The ID of the template',
			},
			// Template: Name (for Create/Update)
			{
				displayName: 'Template Name',
				name: 'templateName',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['template'],
						operation: ['create'],
					},
				},
				default: '',
				description: 'Name of the template',
			},

			// ============================================
			// VERSION OPERATIONS
			// ============================================
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['version'],
					},
				},
				options: [
					{
						name: 'List',
						value: 'list',
						description: 'List versions of a proof',
						action: 'List versions',
					},
					{
						name: 'Get',
						value: 'get',
						description: 'Get a specific version',
						action: 'Get a version',
					},
					{
						name: 'Compare',
						value: 'compare',
						description: 'Compare two versions',
						action: 'Compare versions',
					},
					{
						name: 'Restore',
						value: 'restore',
						description: 'Restore a version',
						action: 'Restore a version',
					},
				],
				default: 'list',
			},
			// Version: Proof ID
			{
				displayName: 'Proof ID',
				name: 'proofId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['version'],
						operation: ['list', 'get', 'compare', 'restore'],
					},
				},
				default: '',
				description: 'The ID of the proof',
			},
			// Version: Version ID
			{
				displayName: 'Version ID',
				name: 'versionId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['version'],
						operation: ['get', 'restore'],
					},
				},
				default: '',
				description: 'The ID of the version',
			},

			// ============================================
			// USER OPERATIONS
			// ============================================
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['user'],
					},
				},
				options: [
					{
						name: 'List',
						value: 'list',
						description: 'List all users',
						action: 'List users',
					},
					{
						name: 'Get',
						value: 'get',
						description: 'Get a specific user',
						action: 'Get a user',
					},
					{
						name: 'Create',
						value: 'create',
						description: 'Create a new user',
						action: 'Create a user',
					},
					{
						name: 'Update',
						value: 'update',
						description: 'Update a user',
						action: 'Update a user',
					},
					{
						name: 'Delete',
						value: 'delete',
						description: 'Delete a user',
						action: 'Delete a user',
					},
					{
						name: 'Invite',
						value: 'invite',
						description: 'Invite a user',
						action: 'Invite a user',
					},
				],
				default: 'list',
			},
			// User: User ID
			{
				displayName: 'User ID',
				name: 'userId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['user'],
						operation: ['get', 'update', 'delete'],
					},
				},
				default: '',
				description: 'The ID of the user',
			},
			// User: Email (for Create/Invite)
			{
				displayName: 'Email',
				name: 'userEmail',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['user'],
						operation: ['create', 'invite'],
					},
				},
				default: '',
				description: 'Email address of the user',
			},
			// User: Name (for Create/Update)
			{
				displayName: 'Name',
				name: 'userName',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['user'],
						operation: ['create', 'update'],
					},
				},
				default: '',
				description: 'Name of the user',
			},

			// ============================================
			// TEAM OPERATIONS
			// ============================================
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['team'],
					},
				},
				options: [
					{
						name: 'List',
						value: 'list',
						description: 'List all teams',
						action: 'List teams',
					},
					{
						name: 'Get',
						value: 'get',
						description: 'Get a specific team',
						action: 'Get a team',
					},
					{
						name: 'Create',
						value: 'create',
						description: 'Create a new team',
						action: 'Create a team',
					},
					{
						name: 'Update',
						value: 'update',
						description: 'Update a team',
						action: 'Update a team',
					},
					{
						name: 'Delete',
						value: 'delete',
						description: 'Delete a team',
						action: 'Delete a team',
					},
					{
						name: 'Add Member',
						value: 'addMember',
						description: 'Add a member to a team',
						action: 'Add a member',
					},
					{
						name: 'Remove Member',
						value: 'removeMember',
						description: 'Remove a member from a team',
						action: 'Remove a member',
					},
				],
				default: 'list',
			},
			// Team: Team ID
			{
				displayName: 'Team ID',
				name: 'teamId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['team'],
						operation: ['get', 'update', 'delete', 'addMember', 'removeMember'],
					},
				},
				default: '',
				description: 'The ID of the team',
			},
			// Team: Name (for Create/Update)
			{
				displayName: 'Team Name',
				name: 'teamName',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['team'],
						operation: ['create'],
					},
				},
				default: '',
				description: 'Name of the team',
			},
			// Team: Member User ID (for Add/Remove Member)
			{
				displayName: 'Member User ID',
				name: 'memberUserId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['team'],
						operation: ['addMember', 'removeMember'],
					},
				},
				default: '',
				description: 'The ID of the user to add/remove',
			},

			// ============================================
			// WORKFLOW STAGE OPERATIONS
			// ============================================
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['workflowStage'],
					},
				},
				options: [
					{
						name: 'List',
						value: 'list',
						description: 'List all workflow stages',
						action: 'List workflow stages',
					},
					{
						name: 'Get',
						value: 'get',
						description: 'Get a specific workflow stage',
						action: 'Get a workflow stage',
					},
					{
						name: 'Create',
						value: 'create',
						description: 'Create a new workflow stage',
						action: 'Create a workflow stage',
					},
					{
						name: 'Update',
						value: 'update',
						description: 'Update a workflow stage',
						action: 'Update a workflow stage',
					},
					{
						name: 'Delete',
						value: 'delete',
						description: 'Delete a workflow stage',
						action: 'Delete a workflow stage',
					},
				],
				default: 'list',
			},
			// Workflow Stage: Stage ID
			{
				displayName: 'Stage ID',
				name: 'stageId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['workflowStage'],
						operation: ['get', 'update', 'delete'],
					},
				},
				default: '',
				description: 'The ID of the workflow stage',
			},
			// Workflow Stage: Name (for Create/Update)
			{
				displayName: 'Stage Name',
				name: 'stageName',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['workflowStage'],
						operation: ['create'],
					},
				},
				default: '',
				description: 'Name of the workflow stage',
			},

			// ============================================
			// DECISION OPERATIONS
			// ============================================
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['decision'],
					},
				},
				options: [
					{
						name: 'List',
						value: 'list',
						description: 'List all decisions',
						action: 'List decisions',
					},
					{
						name: 'Get',
						value: 'get',
						description: 'Get a specific decision',
						action: 'Get a decision',
					},
					{
						name: 'Submit',
						value: 'submit',
						description: 'Submit a decision for a proof',
						action: 'Submit a decision',
					},
					{
						name: 'Update',
						value: 'update',
						description: 'Update a decision',
						action: 'Update a decision',
					},
				],
				default: 'list',
			},
			// Decision: Decision ID
			{
				displayName: 'Decision ID',
				name: 'decisionId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['decision'],
						operation: ['get', 'update'],
					},
				},
				default: '',
				description: 'The ID of the decision',
			},
			// Decision: Proof ID (for Submit)
			{
				displayName: 'Proof ID',
				name: 'proofId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['decision'],
						operation: ['submit'],
					},
				},
				default: '',
				description: 'The ID of the proof',
			},
			// Decision: Decision Type (for Submit/Update)
			{
				displayName: 'Decision Type',
				name: 'decisionType',
				type: 'options',
				options: [
					{
						name: 'Approved',
						value: 'approved',
					},
					{
						name: 'Rejected',
						value: 'rejected',
					},
					{
						name: 'Changes Required',
						value: 'changes_required',
					},
				],
				displayOptions: {
					show: {
						resource: ['decision'],
						operation: ['submit', 'update'],
					},
				},
				default: 'approved',
				description: 'Type of decision',
			},

			// ============================================
			// COMMENT LABEL OPERATIONS
			// ============================================
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['commentLabel'],
					},
				},
				options: [
					{
						name: 'List',
						value: 'list',
						description: 'Get all comment labels',
						action: 'List comment labels',
					},
					{
						name: 'Get',
						value: 'get',
						description: 'Get a comment label by ID',
						action: 'Get a comment label',
					},
					{
						name: 'Create',
						value: 'create',
						description: 'Create a new comment label',
						action: 'Create a comment label',
					},
					{
						name: 'Update',
						value: 'update',
						description: 'Update a comment label',
						action: 'Update a comment label',
					},
					{
						name: 'Delete',
						value: 'delete',
						description: 'Delete a comment label',
						action: 'Delete a comment label',
					},
				],
				default: 'list',
			},
			{
				displayName: 'Label ID',
				name: 'labelId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['commentLabel'],
						operation: ['get', 'update', 'delete'],
					},
				},
				default: '',
				description: 'The ID of the comment label',
			},
			{
				displayName: 'Label Name',
				name: 'labelName',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['commentLabel'],
						operation: ['create', 'update'],
					},
				},
				default: '',
				description: 'Name of the comment label',
			},
			{
				displayName: 'Active',
				name: 'labelActive',
				type: 'boolean',
				displayOptions: {
					show: {
						resource: ['commentLabel'],
						operation: ['create', 'update'],
					},
				},
				default: true,
				description: 'Whether the label is active',
			},

			// ============================================
			// CONTACT OPERATIONS
			// ============================================
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['contact'],
					},
				},
				options: [
					{
						name: 'List',
						value: 'list',
						description: 'Get all contacts',
						action: 'List contacts',
					},
					{
						name: 'Get',
						value: 'get',
						description: 'Get a contact by ID or email',
						action: 'Get a contact',
					},
				],
				default: 'list',
			},
			{
				displayName: 'Contact Identifier',
				name: 'contactIdentifier',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['contact'],
						operation: ['get'],
					},
				},
				default: '',
				description: 'The ID or email of the contact',
			},

			// ============================================
			// CHECKLIST TEMPLATE OPERATIONS
			// ============================================
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['checklistTemplate'],
					},
				},
				options: [
					{
						name: 'List',
						value: 'list',
						description: 'Get checklist templates',
						action: 'List checklist templates',
					},
					{
						name: 'Create',
						value: 'create',
						description: 'Create a new checklist template',
						action: 'Create a checklist template',
					},
					{
						name: 'Get',
						value: 'get',
						description: 'Get a checklist template by ID',
						action: 'Get a checklist template',
					},
					{
						name: 'Delete',
						value: 'delete',
						description: 'Delete a checklist template by ID',
						action: 'Delete a checklist template',
					},
				],
				default: 'list',
			},
			{
				displayName: 'Checklist Template ID',
				name: 'checklistTemplateId',
				type: 'string',
				required: true,
				displayOptions: {
						show: {
							resource: ['checklistTemplate'],
							operation: ['get', 'delete'],
						},
					},
				default: '',
				description: 'The ID of the checklist template',
			},
			{
				displayName: 'Checklist Template (JSON)',
				name: 'checklistTemplateBody',
				type: 'json',
				displayOptions: {
					show: {
						resource: ['checklistTemplate'],
						operation: ['create'],
					},
				},
				default: '{}',
				description: 'JSON body for the checklist template',
			},

			// ============================================
			// DECISION CHECKLIST OPERATIONS
			// ============================================
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['decisionChecklist'],
					},
				},
				options: [
					{
						name: 'Get',
						value: 'get',
						description: 'Get decision checklist settings',
						action: 'Get decision checklist',
					},
					{
						name: 'Update',
						value: 'update',
						description: 'Update decision checklist settings',
						action: 'Update decision checklist',
					},
					{
						name: 'Add Option',
						value: 'addOption',
						description: 'Add an option to the checklist',
						action: 'Add checklist option',
					},
					{
						name: 'Get Option',
						value: 'getOption',
						description: 'Get a checklist option',
						action: 'Get checklist option',
					},
					{
						name: 'Update Option',
						value: 'updateOption',
						description: 'Update a checklist option',
						action: 'Update checklist option',
					},
					{
						name: 'Delete Option',
						value: 'deleteOption',
						description: 'Delete a checklist option',
						action: 'Delete checklist option',
					},
				],
				default: 'get',
			},
			{
				displayName: 'Option ID',
				name: 'checklistOptionId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['decisionChecklist'],
						operation: ['getOption', 'updateOption', 'deleteOption'],
					},
				},
				default: '',
				description: 'The ID of the checklist option',
			},
			{
				displayName: 'Settings (JSON)',
				name: 'decisionChecklistBody',
				type: 'json',
				displayOptions: {
					show: {
						resource: ['decisionChecklist'],
						operation: ['update', 'addOption', 'updateOption'],
					},
				},
				default: '{}',
				description: 'JSON body for the checklist settings or option',
			},

			// ============================================
			// DECISION REASON OPERATIONS
			// ============================================
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['decisionReason'],
					},
				},
				options: [
					{
						name: 'Get',
						value: 'get',
						description: 'Get decision reason settings',
						action: 'Get decision reasons',
					},
					{
						name: 'Update',
						value: 'update',
						description: 'Update decision reason settings',
						action: 'Update decision reasons',
					},
					{
						name: 'Add Option',
						value: 'addOption',
						description: 'Add a reason option',
						action: 'Add reason option',
					},
					{
						name: 'Get Option',
						value: 'getOption',
						description: 'Get a reason option',
						action: 'Get reason option',
					},
					{
						name: 'Update Option',
						value: 'updateOption',
						description: 'Update a reason option',
						action: 'Update reason option',
					},
					{
						name: 'Delete Option',
						value: 'deleteOption',
						description: 'Delete a reason option',
						action: 'Delete reason option',
					},
				],
				default: 'get',
			},
			{
				displayName: 'Option ID',
				name: 'reasonOptionId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['decisionReason'],
						operation: ['getOption', 'updateOption', 'deleteOption'],
					},
				},
				default: '',
				description: 'The ID of the reason option',
			},
			{
				displayName: 'Settings (JSON)',
				name: 'decisionReasonBody',
				type: 'json',
				displayOptions: {
					show: {
						resource: ['decisionReason'],
						operation: ['update', 'addOption', 'updateOption'],
					},
				},
				default: '{}',
				description: 'JSON body for the reason settings or option',
			},

			// ============================================
			// GUEST OPERATIONS
			// ============================================
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['guest'],
					},
				},
				options: [
					{
						name: 'Add',
						value: 'add',
						description: 'Add a new guest',
						action: 'Add a guest',
					},
					{
						name: 'Update',
						value: 'update',
						description: 'Update a guest',
						action: 'Update a guest',
					},
					{
						name: 'Delete',
						value: 'delete',
						description: 'Delete a guest',
						action: 'Delete a guest',
					},
				],
				default: 'add',
			},
			{
				displayName: 'Guest ID',
				name: 'guestId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['guest'],
						operation: ['update', 'delete'],
					},
				},
				default: '',
				description: 'The ID of the guest',
			},
			{
				displayName: 'Guest Email',
				name: 'guestEmail',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['guest'],
						operation: ['add'],
					},
				},
				default: '',
				description: 'Email address of the guest',
			},
			{
				displayName: 'Guest First Name',
				name: 'guestFirstName',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['guest'],
						operation: ['add', 'update'],
					},
				},
				default: '',
				description: 'First name of the guest',
			},
			{
				displayName: 'Guest Last Name',
				name: 'guestLastName',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['guest'],
						operation: ['add', 'update'],
					},
				},
				default: '',
				description: 'Last name of the guest',
			},

			// ============================================
			// INTAKE FORM OPERATIONS
			// ============================================
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['intakeForm'],
					},
				},
				options: [
					{
						name: 'List',
						value: 'list',
						description: 'Get all intake forms',
						action: 'List intake forms',
					},
				],
				default: 'list',
			},

			// ============================================
			// INTEGRATION OPERATIONS
			// ============================================
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['integration'],
					},
				},
				options: [
					{
						name: 'List',
						value: 'list',
						description: 'Get all integration apps',
						action: 'List integrations',
					},
					{
						name: 'Get Connections',
						value: 'getConnections',
						description: 'Get connections for an integration app',
						action: 'Get integration connections',
					},
					{
						name: 'Get Property Groups',
						value: 'getPropertyGroups',
						description: 'Get property groups for an integration app',
						action: 'Get integration property groups',
					},
					{
						name: 'Get Property Group Properties',
						value: 'getPropertyGroupProperties',
						description: 'Get properties for an integration property group',
						action: 'Get integration property group properties',
					},
				],
				default: 'list',
			},
			{
				displayName: 'Application Key',
				name: 'applicationKey',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['integration'],
							operation: ['getConnections', 'getPropertyGroups', 'getPropertyGroupProperties'],
					},
				},
				default: '',
				description: 'The application key of the integration',
			},
			{
				displayName: 'Property Group Key',
				name: 'integrationPropertyGroupKey',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['integration'],
						operation: ['getPropertyGroupProperties'],
					},
				},
				default: '',
				description: 'The property group key returned by Get Property Groups',
			},

			// ============================================
			// WORKFLOW TEMPLATE OPERATIONS
			// ============================================
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['workflowTemplate'],
					},
				},
				options: [
					{
						name: 'List',
						value: 'list',
						description: 'Get all workflow templates',
						action: 'List workflow templates',
					},
					{
						name: 'Get',
						value: 'get',
						description: 'Get a workflow template by ID',
						action: 'Get a workflow template',
					},
					{
						name: 'Create',
						value: 'create',
						description: 'Create a new workflow template',
						action: 'Create a workflow template',
					},
					{
						name: 'Update',
						value: 'update',
						description: 'Update a workflow template',
						action: 'Update a workflow template',
					},
					{
						name: 'Delete',
						value: 'delete',
						description: 'Delete a workflow template',
						action: 'Delete a workflow template',
					},
				],
				default: 'list',
			},
			{
				displayName: 'Workflow Template ID',
				name: 'workflowTemplateId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['workflowTemplate'],
						operation: ['get', 'update', 'delete'],
					},
				},
				default: '',
				description: 'The ID of the workflow template',
			},
			{
				displayName: 'Template Name',
				name: 'workflowTemplateName',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['workflowTemplate'],
						operation: ['create'],
					},
				},
				default: '',
				description: 'Name of the workflow template',
			},
			{
				displayName: 'Template Body (JSON)',
				name: 'workflowTemplateBody',
				type: 'json',
				displayOptions: {
					show: {
						resource: ['workflowTemplate'],
						operation: ['create', 'update'],
					},
				},
				default: '{}',
				description: 'Additional JSON fields for the workflow template (stages, active, permissions, etc.)',
			},

			// ============================================
			// SCIM USER OPERATIONS
			// ============================================
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['scimUser'],
					},
				},
				options: [
					{
						name: 'List',
						value: 'list',
						description: 'Get all SCIM users',
						action: 'List SCIM users',
					},
					{
						name: 'Get',
						value: 'get',
						description: 'Get a SCIM user by ID',
						action: 'Get a SCIM user',
					},
					{
						name: 'Create',
						value: 'create',
						description: 'Create a new SCIM user',
						action: 'Create a SCIM user',
					},
					{
						name: 'Update',
						value: 'update',
						description: 'Update a SCIM user',
						action: 'Update a SCIM user',
					},
				],
				default: 'list',
			},
			{
				displayName: 'SCIM User ID',
				name: 'scimUserId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['scimUser'],
						operation: ['get', 'update'],
					},
				},
				default: '',
				description: 'The ID of the SCIM user',
			},
			{
				displayName: 'SCIM User Body (JSON)',
				name: 'scimUserBody',
				type: 'json',
				displayOptions: {
					show: {
						resource: ['scimUser'],
						operation: ['create', 'update'],
					},
				},
				default: '{}',
				description: 'JSON body for the SCIM user (userName, name, emails, etc.)',
			},

			// ============================================
			// CUSTOM PROPERTY OPERATIONS
			// ============================================
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['customProperty'],
					},
				},
				options: [
					{
						name: 'List Groups',
						value: 'listGroups',
						description: 'Get all custom property groups',
						action: 'List property groups',
					},
					{
						name: 'Get Group',
						value: 'getGroup',
						description: 'Get a custom property group by ID',
						action: 'Get property group',
					},
					{
						name: 'Create Group',
						value: 'createGroup',
						description: 'Create a new custom property group',
						action: 'Create property group',
					},
					{
						name: 'Update Group',
						value: 'updateGroup',
						description: 'Update a custom property group',
						action: 'Update property group',
					},
					{
						name: 'Delete Group',
						value: 'deleteGroup',
						description: 'Delete a custom property group',
						action: 'Delete property group',
					},
					{
						name: 'Get Property Options',
						value: 'getPropertyOptions',
						description: 'Get options for a property',
						action: 'Get property options',
					},
					{
						name: 'Add Property Option',
						value: 'addPropertyOption',
						description: 'Add an option to a property',
						action: 'Add property option',
					},
					{
						name: 'Get Property Option',
						value: 'getPropertyOption',
						description: 'Get a specific property option',
						action: 'Get property option',
					},
					{
						name: 'Update Property Option',
						value: 'updatePropertyOption',
						description: 'Update a property option',
						action: 'Update property option',
					},
				],
				default: 'listGroups',
			},
			{
				displayName: 'Group ID',
				name: 'propertyGroupId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['customProperty'],
						operation: ['getGroup', 'updateGroup', 'deleteGroup', 'getPropertyOptions', 'addPropertyOption', 'getPropertyOption', 'updatePropertyOption'],
					},
				},
				default: '',
				description: 'The ID of the custom property group',
			},
			{
				displayName: 'Property ID',
				name: 'propertyId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['customProperty'],
						operation: ['getPropertyOptions', 'addPropertyOption', 'getPropertyOption', 'updatePropertyOption'],
					},
				},
				default: '',
				description: 'The ID of the custom property',
			},
			{
				displayName: 'Option ID',
				name: 'propertyOptionId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['customProperty'],
						operation: ['getPropertyOption', 'updatePropertyOption'],
					},
				},
				default: '',
				description: 'The ID of the property option',
			},
			{
				displayName: 'Body (JSON)',
				name: 'customPropertyBody',
				type: 'json',
				displayOptions: {
					show: {
						resource: ['customProperty'],
						operation: ['createGroup', 'updateGroup', 'addPropertyOption', 'updatePropertyOption'],
					},
				},
				default: '{}',
				description: 'JSON body for the property group or option',
			},

			// ============================================
			// PROOF STAGE OPERATIONS
			// ============================================
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['proofStage'],
					},
				},
				options: [
					{
						name: 'Update Stage',
						value: 'updateStage',
						description: 'Update a proof stage',
						action: 'Update proof stage',
					},
					{
						name: 'Start Stage',
						value: 'startStage',
						description: 'Start a proof stage',
						action: 'Start proof stage',
					},
					{
						name: 'Set Final Status Calculation',
						value: 'setFinalStatus',
						description: 'Set the final status calculation for a stage',
						action: 'Set final status calculation',
					},
					{
						name: 'Add Reviewer',
						value: 'addReviewer',
						description: 'Add a reviewer to a stage',
						action: 'Add stage reviewer',
					},
					{
						name: 'Get Reviewer',
						value: 'getReviewer',
						description: 'Get a stage reviewer',
						action: 'Get stage reviewer',
					},
					{
						name: 'Update Reviewer',
						value: 'updateReviewer',
						description: 'Update a stage reviewer',
						action: 'Update stage reviewer',
					},
					{
						name: 'Delete Reviewer',
						value: 'deleteReviewer',
						description: 'Delete a stage reviewer',
						action: 'Delete stage reviewer',
					},
					{
						name: 'Add Checklists',
						value: 'addChecklists',
						description: 'Add checklists to a stage',
						action: 'Add stage checklists',
					},
					{
						name: 'Get Checklist',
						value: 'getChecklist',
						description: 'Get a stage checklist',
						action: 'Get stage checklist',
					},
					{
						name: 'Mark Checklist Item',
						value: 'markChecklistItem',
						description: 'Mark a checklist item value',
						action: 'Mark checklist item',
					},
				],
				default: 'updateStage',
			},
			{
				displayName: 'Proof ID',
				name: 'proofId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['proofStage'],
					},
				},
				default: '',
				description: 'The ID of the proof',
			},
			{
				displayName: 'Stage ID',
				name: 'stageId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['proofStage'],
					},
				},
				default: '',
				description: 'The ID of the stage',
			},
			{
				displayName: 'Reviewer Identifier',
				name: 'stageReviewerIdentifier',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['proofStage'],
						operation: ['getReviewer', 'updateReviewer', 'deleteReviewer'],
					},
				},
				default: '',
				description: 'The ID or email of the stage reviewer',
			},
			{
				displayName: 'Checklist ID',
				name: 'stageChecklistId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['proofStage'],
						operation: ['getChecklist', 'markChecklistItem'],
					},
				},
				default: '',
				description: 'The ID of the stage checklist',
			},
			{
				displayName: 'Item ID',
				name: 'stageChecklistItemId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['proofStage'],
						operation: ['markChecklistItem'],
					},
				},
				default: '',
				description: 'The ID of the checklist item',
			},
			{
				displayName: 'Body (JSON)',
				name: 'proofStageBody',
				type: 'json',
				displayOptions: {
					show: {
						resource: ['proofStage'],
						operation: ['updateStage', 'setFinalStatus', 'addReviewer', 'updateReviewer', 'addChecklists', 'markChecklistItem'],
					},
				},
				default: '{}',
				description: 'JSON body for the stage operation',
			},
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: IDataObject[] = [];
		const credentials = await this.getCredentials('ziFlowApi');
		const baseUrl = (credentials.baseUrl as string).replace(/\/$/, '');

		for (let i = 0; i < items.length; i++) {
			try {
				const resource = this.getNodeParameter('resource', i) as string;
				const operation = this.getNodeParameter('operation', i) as string;

					const requestOptions: IHttpRequestOptions = {
						headers: {
							'Content-Type': 'application/json',
					},
					url: '',
					method: 'GET',
						json: true,
					};

					// ============================================
					// API REQUEST RESOURCE
					// ============================================
					if (resource === 'apiRequest') {
						const method = this.getNodeParameter('apiRequestMethod', i) as IHttpRequestMethods;
						const rawPath = this.getNodeParameter('apiRequestPath', i) as string;
						const queryJson = this.getNodeParameter('apiRequestQuery', i, '{}') as string;
						const bodyJson = this.getNodeParameter('apiRequestBody', i, '{}') as string;
						const query = typeof queryJson === 'string' ? JSON.parse(queryJson) : queryJson;
						const body = typeof bodyJson === 'string' ? JSON.parse(bodyJson) : bodyJson;
						const normalizedPath = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;

						requestOptions.url = `${baseUrl}${normalizedPath}`;
						requestOptions.method = method;
						requestOptions.qs = query;
						if (Object.keys(body as IDataObject).length > 0) requestOptions.body = body;
					}

					// ============================================
					// FOLDER RESOURCE
					// ============================================
					else if (resource === 'folder') {
					if (operation === 'list') {
						requestOptions.url = `${baseUrl}/v1/folders`;
						requestOptions.method = 'GET';
					} else if (operation === 'get') {
						const folderId = this.getNodeParameter('folderId', i) as string;
						requestOptions.url = `${baseUrl}/v1/folders/${folderId}`;
						requestOptions.method = 'GET';
					} else if (operation === 'getSubfolders') {
						const folderId = this.getNodeParameter('folderId', i) as string;
						const include = this.getNodeParameter('include', i, 'folder_and_subfolders') as string;
						
						// Use the ZiFlow API's include parameter
						requestOptions.url = `${baseUrl}/v1/folders/${folderId}`;
						requestOptions.method = 'GET';
						requestOptions.qs = { include: include };
					} else if (operation === 'create') {
						const folderName = this.getNodeParameter('folderName', i) as string;
						const parentFolderId = this.getNodeParameter('parentFolderId', i) as string;
						const privateFolder = this.getNodeParameter('private', i) as boolean;
						const archived = this.getNodeParameter('archived', i) as boolean;

						requestOptions.url = `${baseUrl}/v1/folders`;
						requestOptions.method = 'POST';
						requestOptions.body = {
							name: folderName,
							parent_folder_id: parentFolderId || null,
							private: privateFolder,
							archived: archived,
						};
					} else if (operation === 'update') {
						const folderId = this.getNodeParameter('folderId', i) as string;
						const folderName = this.getNodeParameter('folderName', i) as string;
						const parentFolderId = this.getNodeParameter('parentFolderId', i) as string;
						const privateFolder = this.getNodeParameter('private', i) as boolean;
						const archived = this.getNodeParameter('archived', i) as boolean;

						requestOptions.url = `${baseUrl}/v1/folders/${folderId}`;
						requestOptions.method = 'PUT';
						requestOptions.body = {};
						if (folderName) (requestOptions.body as IDataObject).name = folderName;
						if (parentFolderId) (requestOptions.body as IDataObject).parent_folder_id = parentFolderId;
						(requestOptions.body as IDataObject).private = privateFolder;
						(requestOptions.body as IDataObject).archived = archived;
					} else if (operation === 'delete') {
						const folderId = this.getNodeParameter('folderId', i) as string;
						requestOptions.url = `${baseUrl}/v1/folders/${folderId}`;
						requestOptions.method = 'DELETE';
					} else if (operation === 'archive') {
						const folderId = this.getNodeParameter('folderId', i) as string;
						requestOptions.url = `${baseUrl}/v1/folders/${folderId}/archive`;
						requestOptions.method = 'POST';
					} else if (operation === 'unarchive') {
						const folderId = this.getNodeParameter('folderId', i) as string;
						requestOptions.url = `${baseUrl}/v1/folders/${folderId}/unarchive`;
						requestOptions.method = 'POST';
					} else if (operation === 'move') {
						const folderId = this.getNodeParameter('folderId', i) as string;
						const newParentFolderId = this.getNodeParameter('newParentFolderId', i) as string;
						requestOptions.url = `${baseUrl}/v1/folders/${folderId}/move`;
						requestOptions.method = 'PUT';
						requestOptions.body = {
							parent_folder_id: newParentFolderId,
						};
					} else if (operation === 'search') {
						const searchQuery = this.getNodeParameter('searchQuery', i) as string;
						requestOptions.url = `${baseUrl}/v1/folders/search`;
						requestOptions.method = 'GET';
						requestOptions.qs = { query: searchQuery };
					} else if (operation === 'getFolderUrl') {
						const folderId = this.getNodeParameter('folderId', i) as string;
						const folderUrlEmail = this.getNodeParameter('folderUrlEmail', i) as string;
						const expireAfterFirstUse = this.getNodeParameter('expireAfterFirstUse', i) as boolean;
						requestOptions.url = `${baseUrl}/v1/folders/${folderId}/folder-url`;
						requestOptions.method = 'GET';
						requestOptions.qs = {};
						if (folderUrlEmail) (requestOptions.qs as IDataObject).email = folderUrlEmail;
						if (expireAfterFirstUse) (requestOptions.qs as IDataObject).expireAfterFirstUse = expireAfterFirstUse;
					} else if (operation === 'getShare') {
						const folderId = this.getNodeParameter('folderId', i) as string;
						requestOptions.url = `${baseUrl}/v1/folders/${folderId}/share`;
						requestOptions.method = 'GET';
					} else if (operation === 'updateShare') {
						const folderId = this.getNodeParameter('folderId', i) as string;
						requestOptions.url = `${baseUrl}/v1/folders/${folderId}/share`;
						requestOptions.method = 'PUT';
						requestOptions.body = {};
					}
				}

				// ============================================
				// PROOF RESOURCE
				// ============================================
				else if (resource === 'proof') {
					if (operation === 'list') {
						const limit = this.getNodeParameter('limit', i, 50) as number;
						requestOptions.url = `${baseUrl}/v1/proofs`;
						requestOptions.method = 'GET';
						requestOptions.qs = { count: limit };
					} else if (operation === 'get') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}`;
						requestOptions.method = 'GET';
					} else if (operation === 'create') {
						const proofName = this.getNodeParameter('proofName', i) as string;
						const folderId = this.getNodeParameter('folderId', i) as string;
						const passThroughValue = this.getNodeParameter('passThroughValue', i) as string;

						requestOptions.url = `${baseUrl}/v1/proofs`;
						requestOptions.method = 'POST';
						requestOptions.body = {
							name: proofName,
						};
						if (folderId) (requestOptions.body as IDataObject).folder_id = folderId;
						if (passThroughValue) (requestOptions.body as IDataObject).pass_through_value = passThroughValue;
					} else if (operation === 'getProofUrl') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						const reviewerEmail = this.getNodeParameter('reviewerEmail', i) as string;
						
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/proof-url`;
						requestOptions.method = 'GET';
						if (reviewerEmail) {
							requestOptions.qs = { email: reviewerEmail };
						}
					} else if (operation === 'getReviewUrl') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/review-url`;
						requestOptions.method = 'GET';
					} else if (operation === 'update') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						const proofNameUpdate = this.getNodeParameter('proofNameUpdate', i) as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}`;
						requestOptions.method = 'PUT';
						requestOptions.body = {};
						if (proofNameUpdate) (requestOptions.body as IDataObject).name = proofNameUpdate;
					} else if (operation === 'delete') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}`;
						requestOptions.method = 'DELETE';
					} else if (operation === 'archive') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/archive`;
						requestOptions.method = 'POST';
					} else if (operation === 'addFile') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						const fileUrl = this.getNodeParameter('fileUrl', i) as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/files`;
						requestOptions.method = 'POST';
						requestOptions.body = {
							file_url: fileUrl,
						};
					} else if (operation === 'uploadFile') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						const fileData = this.getNodeParameter('fileData', i) as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/upload`;
						requestOptions.method = 'POST';
						requestOptions.body = {
							file_data: fileData,
						};
					} else if (operation === 'listFiles') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/files`;
						requestOptions.method = 'GET';
					} else if (operation === 'lock') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/lock`;
						requestOptions.method = 'POST';
					} else if (operation === 'unlock') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/unlock`;
						requestOptions.method = 'POST';
					} else if (operation === 'listVersions') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/versions`;
						requestOptions.method = 'GET';
					} else if (operation === 'copy') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						const targetFolderId = this.getNodeParameter('targetFolderId', i) as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/copy`;
						requestOptions.method = 'POST';
						requestOptions.body = {};
						if (targetFolderId) (requestOptions.body as IDataObject).folder_id = targetFolderId;
					} else if (operation === 'search') {
						const proofSearchBody = this.getNodeParameter('proofSearchBody', i, '{}') as string;
						requestOptions.url = `${baseUrl}/v1/proofs/search`;
						requestOptions.method = 'POST';
						requestOptions.body = typeof proofSearchBody === 'string' ? JSON.parse(proofSearchBody) : proofSearchBody;
						} else if (operation === 'searchActivity') {
							const proofSearchBody = this.getNodeParameter('proofSearchBody', i, '{}') as string;
							requestOptions.url = `${baseUrl}/v1/proofs/search/activity`;
							requestOptions.method = 'POST';
							requestOptions.body = typeof proofSearchBody === 'string' ? JSON.parse(proofSearchBody) : proofSearchBody;
						} else if (operation === 'getActivities') {
							const proofId = this.getNodeParameter('proofId', i) as string;
							requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/activities`;
							requestOptions.method = 'GET';
						} else if (operation === 'deleteAllVersions') {
							const proofId = this.getNodeParameter('proofId', i) as string;
							requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/allVersions`;
							requestOptions.method = 'DELETE';
						} else if (operation === 'disconnectVersion') {
							const proofId = this.getNodeParameter('proofId', i) as string;
							requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/disconnect-version`;
							requestOptions.method = 'POST';
						} else if (operation === 'getEmails') {
							const proofId = this.getNodeParameter('proofId', i) as string;
							requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/emails`;
							requestOptions.method = 'GET';
					} else if (operation === 'addIntegrationProperties') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						const integrationPropertiesBody = this.getNodeParameter('integrationPropertiesBody', i, '{}') as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/integration-properties`;
						requestOptions.method = 'POST';
						requestOptions.body = typeof integrationPropertiesBody === 'string' ? JSON.parse(integrationPropertiesBody) : integrationPropertiesBody;
					} else if (operation === 'updateIntegrationProperties') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						const integrationPropertiesBody = this.getNodeParameter('integrationPropertiesBody', i, '{}') as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/integration-properties`;
						requestOptions.method = 'PUT';
						requestOptions.body = typeof integrationPropertiesBody === 'string' ? JSON.parse(integrationPropertiesBody) : integrationPropertiesBody;
						} else if (operation === 'makeDecision') {
							const proofId = this.getNodeParameter('proofId', i) as string;
							const decisionReviewerId = this.getNodeParameter('decisionReviewerId', i) as string;
							const makeDecisionValue = this.getNodeParameter('makeDecisionValue', i) as string;
							const makeDecisionCompleted = this.getNodeParameter('makeDecisionCompleted', i) as boolean;
							requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/reviewers/status`;
							requestOptions.method = 'POST';
							requestOptions.body = {
								decision: makeDecisionValue,
								completed: makeDecisionCompleted,
							};
							if (decisionReviewerId) (requestOptions.body as IDataObject).reviewer_id = decisionReviewerId;
						} else if (operation === 'exportSummaryPdf') {
							const proofId = this.getNodeParameter('proofId', i) as string;
							const exportResponseUrl = this.getNodeParameter('exportResponseUrl', i) as string;
							requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/summary/pdf`;
							requestOptions.method = 'POST';
							requestOptions.body = {};
							if (exportResponseUrl) (requestOptions.body as IDataObject).response_url = exportResponseUrl;
						} else if (operation === 'exportSummaryPdfWebhook') {
							const proofId = this.getNodeParameter('proofId', i) as string;
							requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/summary/pdf`;
							requestOptions.method = 'GET';
						} else if (operation === 'getSummaryPdfExportStatus') {
							const proofId = this.getNodeParameter('proofId', i) as string;
							const pdfExportRequestId = this.getNodeParameter('pdfExportRequestId', i) as string;
							requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/summary/pdf/${pdfExportRequestId}`;
							requestOptions.method = 'GET';
						} else if (operation === 'exportCommentsPdf') {
							const proofId = this.getNodeParameter('proofId', i) as string;
							const exportResponseUrl = this.getNodeParameter('exportResponseUrl', i) as string;
							requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/comments/pdf`;
							requestOptions.method = 'POST';
							requestOptions.body = {};
							if (exportResponseUrl) (requestOptions.body as IDataObject).response_url = exportResponseUrl;
						} else if (operation === 'exportCommentsPdfWebhook') {
							const proofId = this.getNodeParameter('proofId', i) as string;
							requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/comments/pdf`;
							requestOptions.method = 'GET';
						} else if (operation === 'getCommentsPdfExportStatus') {
							const proofId = this.getNodeParameter('proofId', i) as string;
							const pdfExportRequestId = this.getNodeParameter('pdfExportRequestId', i) as string;
							requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/comments/pdf/${pdfExportRequestId}`;
							requestOptions.method = 'GET';
						}
					}

					// ============================================
				// REVIEW RESOURCE
				// ============================================
				else if (resource === 'review') {
					if (operation === 'list') {
						requestOptions.url = `${baseUrl}/v1/reviews`;
						requestOptions.method = 'GET';
					} else if (operation === 'get') {
						const reviewId = this.getNodeParameter('reviewId', i) as string;
						requestOptions.url = `${baseUrl}/v1/reviews/${reviewId}`;
						requestOptions.method = 'GET';
					} else if (operation === 'submit') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						const decision = this.getNodeParameter('decision', i) as string;
						const reviewComment = this.getNodeParameter('reviewComment', i) as string;

						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/review`;
						requestOptions.method = 'POST';
						requestOptions.body = {
							decision: decision,
						};
						if (reviewComment) (requestOptions.body as IDataObject).comment = reviewComment;
					} else if (operation === 'update') {
						const reviewId = this.getNodeParameter('reviewId', i) as string;
						const decision = this.getNodeParameter('decision', i) as string;
						requestOptions.url = `${baseUrl}/v1/reviews/${reviewId}`;
						requestOptions.method = 'PUT';
						requestOptions.body = {
							decision: decision,
						};
					} else if (operation === 'delete') {
						const reviewId = this.getNodeParameter('reviewId', i) as string;
						requestOptions.url = `${baseUrl}/v1/reviews/${reviewId}`;
						requestOptions.method = 'DELETE';
					} else if (operation === 'getAllForProof') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/reviews`;
						requestOptions.method = 'GET';
					}
				}

				// ============================================
				// COMMENT RESOURCE
				// ============================================
				else if (resource === 'comment') {
					if (operation === 'list') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/comments`;
						requestOptions.method = 'GET';
					} else if (operation === 'get') {
						const commentId = this.getNodeParameter('commentId', i) as string;
						requestOptions.url = `${baseUrl}/v1/comments/${commentId}`;
						requestOptions.method = 'GET';
					} else if (operation === 'add') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						const commentText = this.getNodeParameter('commentText', i) as string;

						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/comments`;
						requestOptions.method = 'POST';
						requestOptions.body = {
							comment: commentText,
						};
					} else if (operation === 'update') {
						const commentId = this.getNodeParameter('commentId', i) as string;
						const commentText = this.getNodeParameter('commentText', i) as string;
						requestOptions.url = `${baseUrl}/v1/comments/${commentId}`;
						requestOptions.method = 'PUT';
						requestOptions.body = {
							comment: commentText,
						};
					} else if (operation === 'reply') {
						const commentId = this.getNodeParameter('commentId', i) as string;
						const commentText = this.getNodeParameter('commentText', i) as string;
						requestOptions.url = `${baseUrl}/v1/comments/${commentId}/reply`;
						requestOptions.method = 'POST';
						requestOptions.body = {
							comment: commentText,
						};
					} else if (operation === 'delete') {
						const commentId = this.getNodeParameter('commentId', i) as string;
						requestOptions.url = `${baseUrl}/v1/comments/${commentId}`;
						requestOptions.method = 'DELETE';
					} else if (operation === 'label') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						const commentId = this.getNodeParameter('commentId', i) as string;
						const commentLabelId = this.getNodeParameter('commentLabelId', i) as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/comments/${commentId}/labels`;
						requestOptions.method = 'PUT';
						requestOptions.body = {};
						if (commentLabelId) (requestOptions.body as IDataObject).label_id = commentLabelId;
					} else if (operation === 'like') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						const commentId = this.getNodeParameter('commentId', i) as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/comments/${commentId}/like`;
						requestOptions.method = 'POST';
						requestOptions.body = {};
					} else if (operation === 'addReactions') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						const commentId = this.getNodeParameter('commentId', i) as string;
						const commentReactions = this.getNodeParameter('commentReactions', i, '[]') as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/comments/${commentId}/reactions`;
						requestOptions.method = 'PUT';
						requestOptions.body = typeof commentReactions === 'string' ? JSON.parse(commentReactions) : commentReactions;
					} else if (operation === 'resolve') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						const commentId = this.getNodeParameter('commentId', i) as string;
						const commentResolved = this.getNodeParameter('commentResolved', i) as boolean;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/comments/${commentId}/resolve`;
						requestOptions.method = 'PUT';
						requestOptions.body = { resolved: commentResolved };
					}
				}

				// ============================================
				// REVIEWER RESOURCE
				// ============================================
				else if (resource === 'reviewer') {
					if (operation === 'list') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/reviewers`;
						requestOptions.method = 'GET';
					} else if (operation === 'get') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						const reviewerId = this.getNodeParameter('reviewerId', i) as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/reviewers/${reviewerId}`;
						requestOptions.method = 'GET';
					} else if (operation === 'add') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						const reviewerEmail = this.getNodeParameter('reviewerEmail', i) as string;
						const reviewerName = this.getNodeParameter('reviewerName', i) as string;

						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/reviewers`;
						requestOptions.method = 'POST';
						requestOptions.body = {
							email: reviewerEmail,
						};
						if (reviewerName) (requestOptions.body as IDataObject).name = reviewerName;
					} else if (operation === 'update') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						const reviewerId = this.getNodeParameter('reviewerId', i) as string;
						const reviewerName = this.getNodeParameter('reviewerName', i) as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/reviewers/${reviewerId}`;
						requestOptions.method = 'PUT';
						requestOptions.body = {};
						if (reviewerName) (requestOptions.body as IDataObject).name = reviewerName;
					} else if (operation === 'remove') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						const reviewerEmail = this.getNodeParameter('reviewerEmail', i) as string;

						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/reviewers/${encodeURIComponent(reviewerEmail)}`;
						requestOptions.method = 'DELETE';
					}
				}

				// ============================================
				// FILE RESOURCE
				// ============================================
				else if (resource === 'file') {
					if (operation === 'list') {
						requestOptions.url = `${baseUrl}/v1/files`;
						requestOptions.method = 'GET';
					} else if (operation === 'get') {
						const fileId = this.getNodeParameter('fileId', i) as string;
						requestOptions.url = `${baseUrl}/v1/files/${fileId}`;
						requestOptions.method = 'GET';
					} else if (operation === 'upload') {
						const fileName = this.getNodeParameter('fileName', i) as string;
						requestOptions.url = `${baseUrl}/v1/files/upload`;
						requestOptions.method = 'POST';
						requestOptions.body = {
							name: fileName,
						};
					} else if (operation === 'download') {
						const fileId = this.getNodeParameter('fileId', i) as string;
						requestOptions.url = `${baseUrl}/v1/files/${fileId}/download`;
						requestOptions.method = 'GET';
					} else if (operation === 'update') {
						const fileId = this.getNodeParameter('fileId', i) as string;
						requestOptions.url = `${baseUrl}/v1/files/${fileId}`;
						requestOptions.method = 'PUT';
						requestOptions.body = {};
					} else if (operation === 'delete') {
						const fileId = this.getNodeParameter('fileId', i) as string;
						requestOptions.url = `${baseUrl}/v1/files/${fileId}`;
						requestOptions.method = 'DELETE';
					}
				}

				// ============================================
				// WEBHOOK RESOURCE
				// ============================================
				else if (resource === 'webhook') {
					if (operation === 'list') {
						requestOptions.url = `${baseUrl}/v1/webhooks`;
						requestOptions.method = 'GET';
					} else if (operation === 'get') {
						const webhookId = this.getNodeParameter('webhookId', i) as string;
						requestOptions.url = `${baseUrl}/v1/webhooks/${webhookId}`;
						requestOptions.method = 'GET';
					} else if (operation === 'create') {
						const webhookUrl = this.getNodeParameter('webhookUrl', i) as string;
						const webhookEvents = this.getNodeParameter('webhookEvents', i) as string;
						requestOptions.url = `${baseUrl}/v1/webhooks`;
						requestOptions.method = 'POST';
						requestOptions.body = {
							url: webhookUrl,
						};
						if (webhookEvents) (requestOptions.body as IDataObject).events = webhookEvents.split(',');
					} else if (operation === 'update') {
						const webhookId = this.getNodeParameter('webhookId', i) as string;
						const webhookUrl = this.getNodeParameter('webhookUrl', i) as string;
						const webhookEvents = this.getNodeParameter('webhookEvents', i) as string;
						requestOptions.url = `${baseUrl}/v1/webhooks/${webhookId}`;
						requestOptions.method = 'PUT';
						requestOptions.body = {
							url: webhookUrl,
						};
						if (webhookEvents) (requestOptions.body as IDataObject).events = webhookEvents.split(',');
					} else if (operation === 'delete') {
						const webhookId = this.getNodeParameter('webhookId', i) as string;
						requestOptions.url = `${baseUrl}/v1/webhooks/${webhookId}`;
						requestOptions.method = 'DELETE';
					} else if (operation === 'test') {
						const webhookId = this.getNodeParameter('webhookId', i) as string;
						requestOptions.url = `${baseUrl}/v1/webhooks/${webhookId}/test`;
						requestOptions.method = 'POST';
					}
				}

				// ============================================
				// TEMPLATE RESOURCE
				// ============================================
				else if (resource === 'template') {
					if (operation === 'list') {
						requestOptions.url = `${baseUrl}/v1/templates`;
						requestOptions.method = 'GET';
					} else if (operation === 'get') {
						const templateId = this.getNodeParameter('templateId', i) as string;
						requestOptions.url = `${baseUrl}/v1/templates/${templateId}`;
						requestOptions.method = 'GET';
					} else if (operation === 'create') {
						const templateName = this.getNodeParameter('templateName', i) as string;
						requestOptions.url = `${baseUrl}/v1/templates`;
						requestOptions.method = 'POST';
						requestOptions.body = {
							name: templateName,
						};
					} else if (operation === 'update') {
						const templateId = this.getNodeParameter('templateId', i) as string;
						requestOptions.url = `${baseUrl}/v1/templates/${templateId}`;
						requestOptions.method = 'PUT';
						requestOptions.body = {};
					} else if (operation === 'delete') {
						const templateId = this.getNodeParameter('templateId', i) as string;
						requestOptions.url = `${baseUrl}/v1/templates/${templateId}`;
						requestOptions.method = 'DELETE';
					}
				}

				// ============================================
				// VERSION RESOURCE
				// ============================================
				else if (resource === 'version') {
					if (operation === 'list') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/versions`;
						requestOptions.method = 'GET';
					} else if (operation === 'get') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						const versionId = this.getNodeParameter('versionId', i) as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/versions/${versionId}`;
						requestOptions.method = 'GET';
					} else if (operation === 'compare') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/versions/compare`;
						requestOptions.method = 'POST';
						requestOptions.body = {};
					} else if (operation === 'restore') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						const versionId = this.getNodeParameter('versionId', i) as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/versions/${versionId}/restore`;
						requestOptions.method = 'POST';
					}
				}

				// ============================================
				// USER RESOURCE
				// ============================================
				else if (resource === 'user') {
					if (operation === 'list') {
						requestOptions.url = `${baseUrl}/v1/users`;
						requestOptions.method = 'GET';
					} else if (operation === 'get') {
						const userId = this.getNodeParameter('userId', i) as string;
						requestOptions.url = `${baseUrl}/v1/users/${userId}`;
						requestOptions.method = 'GET';
					} else if (operation === 'create') {
						const userEmail = this.getNodeParameter('userEmail', i) as string;
						const userName = this.getNodeParameter('userName', i) as string;
						requestOptions.url = `${baseUrl}/v1/users`;
						requestOptions.method = 'POST';
						requestOptions.body = {
							email: userEmail,
						};
						if (userName) (requestOptions.body as IDataObject).name = userName;
					} else if (operation === 'update') {
						const userId = this.getNodeParameter('userId', i) as string;
						const userName = this.getNodeParameter('userName', i) as string;
						requestOptions.url = `${baseUrl}/v1/users/${userId}`;
						requestOptions.method = 'PUT';
						requestOptions.body = {};
						if (userName) (requestOptions.body as IDataObject).name = userName;
					} else if (operation === 'delete') {
						const userId = this.getNodeParameter('userId', i) as string;
						requestOptions.url = `${baseUrl}/v1/users/${userId}`;
						requestOptions.method = 'DELETE';
					} else if (operation === 'invite') {
						const userEmail = this.getNodeParameter('userEmail', i) as string;
						requestOptions.url = `${baseUrl}/v1/users/invite`;
						requestOptions.method = 'POST';
						requestOptions.body = {
							email: userEmail,
						};
					}
				}

				// ============================================
				// TEAM RESOURCE
				// ============================================
				else if (resource === 'team') {
					if (operation === 'list') {
						requestOptions.url = `${baseUrl}/v1/teams`;
						requestOptions.method = 'GET';
					} else if (operation === 'get') {
						const teamId = this.getNodeParameter('teamId', i) as string;
						requestOptions.url = `${baseUrl}/v1/teams/${teamId}`;
						requestOptions.method = 'GET';
					} else if (operation === 'create') {
						const teamName = this.getNodeParameter('teamName', i) as string;
						requestOptions.url = `${baseUrl}/v1/teams`;
						requestOptions.method = 'POST';
						requestOptions.body = {
							name: teamName,
						};
					} else if (operation === 'update') {
						const teamId = this.getNodeParameter('teamId', i) as string;
						requestOptions.url = `${baseUrl}/v1/teams/${teamId}`;
						requestOptions.method = 'PUT';
						requestOptions.body = {};
					} else if (operation === 'delete') {
						const teamId = this.getNodeParameter('teamId', i) as string;
						requestOptions.url = `${baseUrl}/v1/teams/${teamId}`;
						requestOptions.method = 'DELETE';
					} else if (operation === 'addMember') {
						const teamId = this.getNodeParameter('teamId', i) as string;
						const memberUserId = this.getNodeParameter('memberUserId', i) as string;
						requestOptions.url = `${baseUrl}/v1/teams/${teamId}/members`;
						requestOptions.method = 'POST';
						requestOptions.body = {
							user_id: memberUserId,
						};
					} else if (operation === 'removeMember') {
						const teamId = this.getNodeParameter('teamId', i) as string;
						const memberUserId = this.getNodeParameter('memberUserId', i) as string;
						requestOptions.url = `${baseUrl}/v1/teams/${teamId}/members/${memberUserId}`;
						requestOptions.method = 'DELETE';
					}
				}

				// ============================================
				// WORKFLOW STAGE RESOURCE
				// ============================================
				else if (resource === 'workflowStage') {
					if (operation === 'list') {
						requestOptions.url = `${baseUrl}/v1/workflow-stages`;
						requestOptions.method = 'GET';
					} else if (operation === 'get') {
						const stageId = this.getNodeParameter('stageId', i) as string;
						requestOptions.url = `${baseUrl}/v1/workflow-stages/${stageId}`;
						requestOptions.method = 'GET';
					} else if (operation === 'create') {
						const stageName = this.getNodeParameter('stageName', i) as string;
						requestOptions.url = `${baseUrl}/v1/workflow-stages`;
						requestOptions.method = 'POST';
						requestOptions.body = {
							name: stageName,
						};
					} else if (operation === 'update') {
						const stageId = this.getNodeParameter('stageId', i) as string;
						requestOptions.url = `${baseUrl}/v1/workflow-stages/${stageId}`;
						requestOptions.method = 'PUT';
						requestOptions.body = {};
					} else if (operation === 'delete') {
						const stageId = this.getNodeParameter('stageId', i) as string;
						requestOptions.url = `${baseUrl}/v1/workflow-stages/${stageId}`;
						requestOptions.method = 'DELETE';
					}
				}

				// ============================================
				// DECISION RESOURCE
				// ============================================
				else if (resource === 'decision') {
					if (operation === 'list') {
						requestOptions.url = `${baseUrl}/v1/decisions`;
						requestOptions.method = 'GET';
					} else if (operation === 'get') {
						const decisionId = this.getNodeParameter('decisionId', i) as string;
						requestOptions.url = `${baseUrl}/v1/decisions/${decisionId}`;
						requestOptions.method = 'GET';
					} else if (operation === 'submit') {
						const proofId = this.getNodeParameter('proofId', i) as string;
						const decisionType = this.getNodeParameter('decisionType', i) as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/decisions`;
						requestOptions.method = 'POST';
						requestOptions.body = {
							decision: decisionType,
						};
					} else if (operation === 'update') {
						const decisionId = this.getNodeParameter('decisionId', i) as string;
						const decisionType = this.getNodeParameter('decisionType', i) as string;
						requestOptions.url = `${baseUrl}/v1/decisions/${decisionId}`;
						requestOptions.method = 'PUT';
						requestOptions.body = {
							decision: decisionType,
						};
					}
				}

				// ============================================
				// COMMENT LABEL RESOURCE
				// ============================================
				else if (resource === 'commentLabel') {
					if (operation === 'list') {
						requestOptions.url = `${baseUrl}/v1/comment-labels`;
						requestOptions.method = 'GET';
					} else if (operation === 'get') {
						const labelId = this.getNodeParameter('labelId', i) as string;
						requestOptions.url = `${baseUrl}/v1/comment-labels/${labelId}`;
						requestOptions.method = 'GET';
					} else if (operation === 'create') {
						const labelName = this.getNodeParameter('labelName', i) as string;
						const labelActive = this.getNodeParameter('labelActive', i) as boolean;
						requestOptions.url = `${baseUrl}/v1/comment-labels`;
						requestOptions.method = 'POST';
						requestOptions.body = {
							label: labelName,
							active: labelActive,
						};
					} else if (operation === 'update') {
						const labelId = this.getNodeParameter('labelId', i) as string;
						const labelName = this.getNodeParameter('labelName', i) as string;
						const labelActive = this.getNodeParameter('labelActive', i) as boolean;
						requestOptions.url = `${baseUrl}/v1/comment-labels/${labelId}`;
						requestOptions.method = 'PUT';
						requestOptions.body = {
							label: labelName,
							active: labelActive,
						};
					} else if (operation === 'delete') {
						const labelId = this.getNodeParameter('labelId', i) as string;
						requestOptions.url = `${baseUrl}/v1/comment-labels/${labelId}`;
						requestOptions.method = 'DELETE';
					}
				}

				// ============================================
				// CONTACT RESOURCE
				// ============================================
				else if (resource === 'contact') {
					if (operation === 'list') {
						requestOptions.url = `${baseUrl}/v1/contacts`;
						requestOptions.method = 'GET';
					} else if (operation === 'get') {
						const contactIdentifier = this.getNodeParameter('contactIdentifier', i) as string;
						requestOptions.url = `${baseUrl}/v1/contacts/${encodeURIComponent(contactIdentifier)}`;
						requestOptions.method = 'GET';
					}
				}

				// ============================================
				// CHECKLIST TEMPLATE RESOURCE
				// ============================================
				else if (resource === 'checklistTemplate') {
					if (operation === 'list') {
						requestOptions.url = `${baseUrl}/v1/checklist-templates`;
						requestOptions.method = 'GET';
					} else if (operation === 'create') {
						const checklistTemplateBody = this.getNodeParameter('checklistTemplateBody', i, '{}') as string;
						requestOptions.url = `${baseUrl}/v1/checklist-templates`;
						requestOptions.method = 'POST';
						requestOptions.body = typeof checklistTemplateBody === 'string' ? JSON.parse(checklistTemplateBody) : checklistTemplateBody;
					} else if (operation === 'get') {
						const checklistTemplateId = this.getNodeParameter('checklistTemplateId', i) as string;
						requestOptions.url = `${baseUrl}/v1/checklist-templates/${checklistTemplateId}`;
						requestOptions.method = 'GET';
					} else if (operation === 'delete') {
						const checklistTemplateId = this.getNodeParameter('checklistTemplateId', i) as string;
						requestOptions.url = `${baseUrl}/v1/checklist-templates/${checklistTemplateId}`;
						requestOptions.method = 'DELETE';
					}
				}

				// ============================================
				// DECISION CHECKLIST RESOURCE
				// ============================================
				else if (resource === 'decisionChecklist') {
					if (operation === 'get') {
						requestOptions.url = `${baseUrl}/v1/decision-checklist`;
						requestOptions.method = 'GET';
					} else if (operation === 'update') {
						const decisionChecklistBody = this.getNodeParameter('decisionChecklistBody', i, '{}') as string;
						requestOptions.url = `${baseUrl}/v1/decision-checklist`;
						requestOptions.method = 'PUT';
						requestOptions.body = typeof decisionChecklistBody === 'string' ? JSON.parse(decisionChecklistBody) : decisionChecklistBody;
					} else if (operation === 'addOption') {
						const decisionChecklistBody = this.getNodeParameter('decisionChecklistBody', i, '{}') as string;
						requestOptions.url = `${baseUrl}/v1/decision-checklist/options`;
						requestOptions.method = 'POST';
						requestOptions.body = typeof decisionChecklistBody === 'string' ? JSON.parse(decisionChecklistBody) : decisionChecklistBody;
					} else if (operation === 'getOption') {
						const checklistOptionId = this.getNodeParameter('checklistOptionId', i) as string;
						requestOptions.url = `${baseUrl}/v1/decision-checklist/options/${checklistOptionId}`;
						requestOptions.method = 'GET';
					} else if (operation === 'updateOption') {
						const checklistOptionId = this.getNodeParameter('checklistOptionId', i) as string;
						const decisionChecklistBody = this.getNodeParameter('decisionChecklistBody', i, '{}') as string;
						requestOptions.url = `${baseUrl}/v1/decision-checklist/options/${checklistOptionId}`;
						requestOptions.method = 'PUT';
						requestOptions.body = typeof decisionChecklistBody === 'string' ? JSON.parse(decisionChecklistBody) : decisionChecklistBody;
					} else if (operation === 'deleteOption') {
						const checklistOptionId = this.getNodeParameter('checklistOptionId', i) as string;
						requestOptions.url = `${baseUrl}/v1/decision-checklist/options/${checklistOptionId}`;
						requestOptions.method = 'DELETE';
					}
				}

				// ============================================
				// DECISION REASON RESOURCE
				// ============================================
				else if (resource === 'decisionReason') {
					if (operation === 'get') {
						requestOptions.url = `${baseUrl}/v1/decision-reasons`;
						requestOptions.method = 'GET';
					} else if (operation === 'update') {
						const decisionReasonBody = this.getNodeParameter('decisionReasonBody', i, '{}') as string;
						requestOptions.url = `${baseUrl}/v1/decision-reasons`;
						requestOptions.method = 'PUT';
						requestOptions.body = typeof decisionReasonBody === 'string' ? JSON.parse(decisionReasonBody) : decisionReasonBody;
					} else if (operation === 'addOption') {
						const decisionReasonBody = this.getNodeParameter('decisionReasonBody', i, '{}') as string;
						requestOptions.url = `${baseUrl}/v1/decision-reasons/options`;
						requestOptions.method = 'POST';
						requestOptions.body = typeof decisionReasonBody === 'string' ? JSON.parse(decisionReasonBody) : decisionReasonBody;
					} else if (operation === 'getOption') {
						const reasonOptionId = this.getNodeParameter('reasonOptionId', i) as string;
						requestOptions.url = `${baseUrl}/v1/decision-reasons/options/${reasonOptionId}`;
						requestOptions.method = 'GET';
					} else if (operation === 'updateOption') {
						const reasonOptionId = this.getNodeParameter('reasonOptionId', i) as string;
						const decisionReasonBody = this.getNodeParameter('decisionReasonBody', i, '{}') as string;
						requestOptions.url = `${baseUrl}/v1/decision-reasons/options/${reasonOptionId}`;
						requestOptions.method = 'PUT';
						requestOptions.body = typeof decisionReasonBody === 'string' ? JSON.parse(decisionReasonBody) : decisionReasonBody;
					} else if (operation === 'deleteOption') {
						const reasonOptionId = this.getNodeParameter('reasonOptionId', i) as string;
						requestOptions.url = `${baseUrl}/v1/decision-reasons/options/${reasonOptionId}`;
						requestOptions.method = 'DELETE';
					}
				}

				// ============================================
				// GUEST RESOURCE
				// ============================================
				else if (resource === 'guest') {
					if (operation === 'add') {
						const guestEmail = this.getNodeParameter('guestEmail', i) as string;
						const guestFirstName = this.getNodeParameter('guestFirstName', i) as string;
						const guestLastName = this.getNodeParameter('guestLastName', i) as string;
						requestOptions.url = `${baseUrl}/v1/guests`;
						requestOptions.method = 'POST';
						requestOptions.body = {
							email: guestEmail,
						};
						if (guestFirstName) (requestOptions.body as IDataObject).first_name = guestFirstName;
						if (guestLastName) (requestOptions.body as IDataObject).last_name = guestLastName;
					} else if (operation === 'update') {
						const guestId = this.getNodeParameter('guestId', i) as string;
						const guestFirstName = this.getNodeParameter('guestFirstName', i) as string;
						const guestLastName = this.getNodeParameter('guestLastName', i) as string;
						requestOptions.url = `${baseUrl}/v1/guests/${guestId}`;
						requestOptions.method = 'PUT';
						requestOptions.body = {};
						if (guestFirstName) (requestOptions.body as IDataObject).first_name = guestFirstName;
						if (guestLastName) (requestOptions.body as IDataObject).last_name = guestLastName;
					} else if (operation === 'delete') {
						const guestId = this.getNodeParameter('guestId', i) as string;
						requestOptions.url = `${baseUrl}/v1/guests/${guestId}`;
						requestOptions.method = 'DELETE';
					}
				}

				// ============================================
				// INTAKE FORM RESOURCE
				// ============================================
				else if (resource === 'intakeForm') {
					if (operation === 'list') {
						requestOptions.url = `${baseUrl}/v1/intake-forms`;
						requestOptions.method = 'GET';
					}
				}

				// ============================================
				// INTEGRATION RESOURCE
				// ============================================
				else if (resource === 'integration') {
					if (operation === 'list') {
						requestOptions.url = `${baseUrl}/v1/integrations`;
						requestOptions.method = 'GET';
					} else if (operation === 'getConnections') {
						const applicationKey = this.getNodeParameter('applicationKey', i) as string;
						requestOptions.url = `${baseUrl}/v1/integrations/${applicationKey}/connections`;
						requestOptions.method = 'GET';
					} else if (operation === 'getPropertyGroups') {
						const applicationKey = this.getNodeParameter('applicationKey', i) as string;
						requestOptions.url = `${baseUrl}/v1/integrations/${applicationKey}/property-groups`;
						requestOptions.method = 'GET';
					} else if (operation === 'getPropertyGroupProperties') {
						const applicationKey = this.getNodeParameter('applicationKey', i) as string;
						const propertyGroupKey = this.getNodeParameter('integrationPropertyGroupKey', i) as string;
						requestOptions.url = `${baseUrl}/v1/integrations/${applicationKey}/property-groups/${propertyGroupKey}/properties`;
						requestOptions.method = 'GET';
					}
				}

				// ============================================
				// WORKFLOW TEMPLATE RESOURCE
				// ============================================
				else if (resource === 'workflowTemplate') {
					if (operation === 'list') {
						requestOptions.url = `${baseUrl}/v1/workflowtemplates`;
						requestOptions.method = 'GET';
					} else if (operation === 'get') {
						const workflowTemplateId = this.getNodeParameter('workflowTemplateId', i) as string;
						requestOptions.url = `${baseUrl}/v1/workflowtemplates/${workflowTemplateId}`;
						requestOptions.method = 'GET';
					} else if (operation === 'create') {
						const workflowTemplateName = this.getNodeParameter('workflowTemplateName', i) as string;
						const workflowTemplateBody = this.getNodeParameter('workflowTemplateBody', i, '{}') as string;
						const bodyObj = typeof workflowTemplateBody === 'string' ? JSON.parse(workflowTemplateBody) : workflowTemplateBody;
						requestOptions.url = `${baseUrl}/v1/workflowtemplates`;
						requestOptions.method = 'POST';
						requestOptions.body = { name: workflowTemplateName, ...bodyObj };
					} else if (operation === 'update') {
						const workflowTemplateId = this.getNodeParameter('workflowTemplateId', i) as string;
						const workflowTemplateBody = this.getNodeParameter('workflowTemplateBody', i, '{}') as string;
						const bodyObj = typeof workflowTemplateBody === 'string' ? JSON.parse(workflowTemplateBody) : workflowTemplateBody;
						requestOptions.url = `${baseUrl}/v1/workflowtemplates/${workflowTemplateId}`;
						requestOptions.method = 'PUT';
						requestOptions.body = bodyObj;
					} else if (operation === 'delete') {
						const workflowTemplateId = this.getNodeParameter('workflowTemplateId', i) as string;
						requestOptions.url = `${baseUrl}/v1/workflowtemplates/${workflowTemplateId}`;
						requestOptions.method = 'DELETE';
					}
				}

				// ============================================
				// SCIM USER RESOURCE
				// ============================================
				else if (resource === 'scimUser') {
					if (operation === 'list') {
						requestOptions.url = `${baseUrl}/scim/v2/Users`;
						requestOptions.method = 'GET';
					} else if (operation === 'get') {
						const scimUserId = this.getNodeParameter('scimUserId', i) as string;
						requestOptions.url = `${baseUrl}/scim/v2/Users/${scimUserId}`;
						requestOptions.method = 'GET';
					} else if (operation === 'create') {
						const scimUserBody = this.getNodeParameter('scimUserBody', i, '{}') as string;
						requestOptions.url = `${baseUrl}/scim/v2/Users`;
						requestOptions.method = 'POST';
						requestOptions.body = typeof scimUserBody === 'string' ? JSON.parse(scimUserBody) : scimUserBody;
					} else if (operation === 'update') {
						const scimUserId = this.getNodeParameter('scimUserId', i) as string;
						const scimUserBody = this.getNodeParameter('scimUserBody', i, '{}') as string;
						requestOptions.url = `${baseUrl}/scim/v2/Users/${scimUserId}`;
						requestOptions.method = 'PUT';
						requestOptions.body = typeof scimUserBody === 'string' ? JSON.parse(scimUserBody) : scimUserBody;
					}
				}

				// ============================================
				// CUSTOM PROPERTY RESOURCE
				// ============================================
				else if (resource === 'customProperty') {
					if (operation === 'listGroups') {
						requestOptions.url = `${baseUrl}/v1/custom-properties/proofs/groups`;
						requestOptions.method = 'GET';
					} else if (operation === 'getGroup') {
						const propertyGroupId = this.getNodeParameter('propertyGroupId', i) as string;
						requestOptions.url = `${baseUrl}/v1/custom-properties/proofs/groups/${propertyGroupId}`;
						requestOptions.method = 'GET';
					} else if (operation === 'createGroup') {
						const customPropertyBody = this.getNodeParameter('customPropertyBody', i, '{}') as string;
						requestOptions.url = `${baseUrl}/v1/custom-properties/proofs/groups`;
						requestOptions.method = 'POST';
						requestOptions.body = typeof customPropertyBody === 'string' ? JSON.parse(customPropertyBody) : customPropertyBody;
					} else if (operation === 'updateGroup') {
						const propertyGroupId = this.getNodeParameter('propertyGroupId', i) as string;
						const customPropertyBody = this.getNodeParameter('customPropertyBody', i, '{}') as string;
						requestOptions.url = `${baseUrl}/v1/custom-properties/proofs/groups/${propertyGroupId}`;
						requestOptions.method = 'PUT';
						requestOptions.body = typeof customPropertyBody === 'string' ? JSON.parse(customPropertyBody) : customPropertyBody;
					} else if (operation === 'deleteGroup') {
						const propertyGroupId = this.getNodeParameter('propertyGroupId', i) as string;
						requestOptions.url = `${baseUrl}/v1/custom-properties/proofs/groups/${propertyGroupId}`;
						requestOptions.method = 'DELETE';
					} else if (operation === 'getPropertyOptions') {
						const propertyGroupId = this.getNodeParameter('propertyGroupId', i) as string;
						const propertyId = this.getNodeParameter('propertyId', i) as string;
						requestOptions.url = `${baseUrl}/v1/custom-properties/proofs/groups/${propertyGroupId}/properties/${propertyId}/options`;
						requestOptions.method = 'GET';
					} else if (operation === 'addPropertyOption') {
						const propertyGroupId = this.getNodeParameter('propertyGroupId', i) as string;
						const propertyId = this.getNodeParameter('propertyId', i) as string;
						const customPropertyBody = this.getNodeParameter('customPropertyBody', i, '{}') as string;
						requestOptions.url = `${baseUrl}/v1/custom-properties/proofs/groups/${propertyGroupId}/properties/${propertyId}/options`;
						requestOptions.method = 'POST';
						requestOptions.body = typeof customPropertyBody === 'string' ? JSON.parse(customPropertyBody) : customPropertyBody;
					} else if (operation === 'getPropertyOption') {
						const propertyGroupId = this.getNodeParameter('propertyGroupId', i) as string;
						const propertyId = this.getNodeParameter('propertyId', i) as string;
						const propertyOptionId = this.getNodeParameter('propertyOptionId', i) as string;
						requestOptions.url = `${baseUrl}/v1/custom-properties/proofs/groups/${propertyGroupId}/properties/${propertyId}/options/${propertyOptionId}`;
						requestOptions.method = 'GET';
					} else if (operation === 'updatePropertyOption') {
						const propertyGroupId = this.getNodeParameter('propertyGroupId', i) as string;
						const propertyId = this.getNodeParameter('propertyId', i) as string;
						const propertyOptionId = this.getNodeParameter('propertyOptionId', i) as string;
						const customPropertyBody = this.getNodeParameter('customPropertyBody', i, '{}') as string;
						requestOptions.url = `${baseUrl}/v1/custom-properties/proofs/groups/${propertyGroupId}/properties/${propertyId}/options/${propertyOptionId}`;
						requestOptions.method = 'PUT';
						requestOptions.body = typeof customPropertyBody === 'string' ? JSON.parse(customPropertyBody) : customPropertyBody;
					}
				}

				// ============================================
				// PROOF STAGE RESOURCE
				// ============================================
				else if (resource === 'proofStage') {
					const proofId = this.getNodeParameter('proofId', i) as string;
					const stageId = this.getNodeParameter('stageId', i) as string;

					if (operation === 'updateStage') {
						const proofStageBody = this.getNodeParameter('proofStageBody', i, '{}') as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/stages/${stageId}`;
						requestOptions.method = 'PUT';
						requestOptions.body = typeof proofStageBody === 'string' ? JSON.parse(proofStageBody) : proofStageBody;
					} else if (operation === 'startStage') {
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/stages/${stageId}/start`;
						requestOptions.method = 'PUT';
						requestOptions.body = {};
					} else if (operation === 'setFinalStatus') {
						const proofStageBody = this.getNodeParameter('proofStageBody', i, '{}') as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/stages/${stageId}/final-status-calculation`;
						requestOptions.method = 'PUT';
						requestOptions.body = typeof proofStageBody === 'string' ? JSON.parse(proofStageBody) : proofStageBody;
					} else if (operation === 'addReviewer') {
						const proofStageBody = this.getNodeParameter('proofStageBody', i, '{}') as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/stages/${stageId}/reviewers`;
						requestOptions.method = 'POST';
						requestOptions.body = typeof proofStageBody === 'string' ? JSON.parse(proofStageBody) : proofStageBody;
					} else if (operation === 'getReviewer') {
						const stageReviewerIdentifier = this.getNodeParameter('stageReviewerIdentifier', i) as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/stages/${stageId}/reviewers/${encodeURIComponent(stageReviewerIdentifier)}`;
						requestOptions.method = 'GET';
					} else if (operation === 'updateReviewer') {
						const stageReviewerIdentifier = this.getNodeParameter('stageReviewerIdentifier', i) as string;
						const proofStageBody = this.getNodeParameter('proofStageBody', i, '{}') as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/stages/${stageId}/reviewers/${encodeURIComponent(stageReviewerIdentifier)}`;
						requestOptions.method = 'PUT';
						requestOptions.body = typeof proofStageBody === 'string' ? JSON.parse(proofStageBody) : proofStageBody;
					} else if (operation === 'deleteReviewer') {
						const stageReviewerIdentifier = this.getNodeParameter('stageReviewerIdentifier', i) as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/stages/${stageId}/reviewers/${encodeURIComponent(stageReviewerIdentifier)}`;
						requestOptions.method = 'DELETE';
					} else if (operation === 'addChecklists') {
						const proofStageBody = this.getNodeParameter('proofStageBody', i, '{}') as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/stages/${stageId}/checklists`;
						requestOptions.method = 'POST';
						requestOptions.body = typeof proofStageBody === 'string' ? JSON.parse(proofStageBody) : proofStageBody;
					} else if (operation === 'getChecklist') {
						const stageChecklistId = this.getNodeParameter('stageChecklistId', i) as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/stages/${stageId}/checklists/${stageChecklistId}`;
						requestOptions.method = 'GET';
					} else if (operation === 'markChecklistItem') {
						const stageChecklistId = this.getNodeParameter('stageChecklistId', i) as string;
						const stageChecklistItemId = this.getNodeParameter('stageChecklistItemId', i) as string;
						const proofStageBody = this.getNodeParameter('proofStageBody', i, '{}') as string;
						requestOptions.url = `${baseUrl}/v1/proofs/${proofId}/stages/${stageId}/checklists/${stageChecklistId}/items/${stageChecklistItemId}/value`;
						requestOptions.method = 'PUT';
						requestOptions.body = typeof proofStageBody === 'string' ? JSON.parse(proofStageBody) : proofStageBody;
					}
				}

				// Make the HTTP request
				const responseData = await this.helpers.httpRequestWithAuthentication.call(this, 'ziFlowApi', requestOptions);

				if (Array.isArray(responseData)) {
					returnData.push(...responseData);
				} else if (typeof responseData === 'object') {
					returnData.push(responseData as IDataObject);
				} else {
					returnData.push({ response: responseData });
				}

			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({
						json: {
							error: error.message,
						},
						pairedItem: { item: i },
					});
					continue;
				}
				throw new NodeOperationError(this.getNode(), error.message, { itemIndex: i });
			}
		}

		return [this.helpers.returnJsonArray(returnData)];
	}
}
