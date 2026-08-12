export interface ZiFlowSchemaDefinition {
	type: string;
	title?: string;
	description?: string;
	format?: string;
	default?: unknown;
	example?: unknown;
	enum?: unknown[];
	minimum?: number;
	maximum?: number;
	minLength?: number;
	maxLength?: number;
	nullable?: boolean;
	required?: string[];
	properties?: Record<string, ZiFlowSchemaDefinition>;
	items?: ZiFlowSchemaDefinition;
	variants?: ZiFlowSchemaDefinition[];
	additionalProperties?: boolean;
}

export interface ZiFlowParameterDefinition {
	name: string;
	in: string;
	required: boolean;
	description: string;
	schema: ZiFlowSchemaDefinition;
}

export interface ZiFlowEndpointDefinition {
	tag: string;
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	value: string;
	name: string;
	description: string;
	pathParameters: string[];
	queryParameters: string[];
	parameters: ZiFlowParameterDefinition[];
	hasBody: boolean;
	bodyRequired: boolean;
	bodySchema?: ZiFlowSchemaDefinition;
	operationId: string;
}

export const ZIFLOW_OPENAPI_SOURCE = 'https://api-docs.ziflow.com/data/openapi.json';
export const ZIFLOW_OPENAPI_VERSION = "v1";
export const ZIFLOW_OPENAPI_SHA256 = "e2919ecd048b34668d122fbc063f001c755f771f815c26d3224ecaeec835616d";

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
			"parameters": [
				{
					"name": "count",
					"in": "query",
					"required": false,
					"description": "Specifies number of records to return with max=100",
					"schema": {
						"type": "integer",
						"default": 50
					}
				},
				{
					"name": "page",
					"in": "query",
					"required": false,
					"description": "Used for pagination, starting at 1",
					"schema": {
						"type": "integer",
						"default": 1
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "postProofs",
			"bodySchema": {
				"type": "object",
				"properties": {
					"input": {
						"type": "array",
						"items": {
							"type": "object",
							"required": [
								"source",
								"type"
							],
							"properties": {
								"source": {
									"type": "string",
									"description": "URL to proof file, can be parametrized. <a href=\"https://help.ziflow.com/hc/en-us/articles/30725353774740-Supported-File-Media-Formats\" target=\"_blank\" rel=\"noopener noreferrer\">Supported file types</a> . ",
									"example": "http://google.com"
								},
								"type": {
									"type": "string",
									"example": "web-static",
									"enum": [
										"file",
										"web-static",
										"web-interactive"
									]
								},
								"nickname": {
									"type": "string",
									"description": "Value matching Nickname from AWS Credentials, that should be used to access given file. Credentials should be set in API Account Settings. For more information please see our <a href=\"https://help.ziflow.com/hc/en-us/articles/30725029040148-S3-Credentials\" target=\"_blank\" rel=\"noopener noreferrer\">help section</a>. If you want to use credentials to access your file, please provide URL in format: s3://{bucket-name}/{folder-name}/{file-name}",
									"example": "unique credentials name"
								},
								"subtitles": {
									"type": "array",
									"description": "Allows to define the source of subtitle file for video proofs( *.vtt or *.srt). Currently only one subtitle file can be submitted.",
									"items": {
										"type": "json",
										"description": "Nested schema; enter a JSON value."
									}
								}
							}
						}
					},
					"combine": {
						"type": "boolean",
						"description": "If true, the input sources are combined into one multi-asset proof in the order passed through. Joining different asset types is allowed only on Enterprise edition. On Standard and Pro it's allowed to combine only static files. The Free editions is forced to false",
						"default": false,
						"example": false
					},
					"merge_files": {
						"type": "string",
						"description": "Available only on Enterprise edition. When \"combine\" is set to true and input contains files of different types, this field defines, whether files should be merged into one asset. Field \"merge_files\" overrides \"merge_static_files\" if both provided",
						"default": "none",
						"example": "static_only",
						"enum": [
							"all",
							"static_only",
							"none"
						]
					},
					"merge_static_files": {
						"type": "boolean",
						"description": "Use \"merge_files\" field.",
						"example": false
					},
					"name": {
						"type": "string",
						"default": "First source’s name",
						"example": "Proof Name"
					},
					"locked": {
						"type": "boolean",
						"default": false,
						"example": false
					},
					"archived": {
						"type": "boolean",
						"default": false,
						"example": false
					},
					"lock_on_decisions": {
						"type": "boolean",
						"default": false,
						"example": true
					},
					"allow_source_download": {
						"type": "boolean",
						"default": false,
						"example": true
					},
					"minor_version": {
						"type": "boolean",
						"description": "Available on Pro and Enterprise editions only. If true, \"version\" fields will be returned as X.y where X is last major version and y is number of minor version, i.e. 0.1, 2.3, 1.1",
						"default": false,
						"example": true
					},
					"suppress_all_emails": {
						"type": "boolean",
						"description": "If true, Ziflow will not send any emails regarding this proof. The only emails that can be triggered are the emails that are sent when using the 'remind' function within the web application.",
						"default": false,
						"example": false
					},
					"suppress_creation_email": {
						"type": "boolean",
						"description": "If true, \"New proof created\" email will not be sent to proof owner.",
						"default": false,
						"example": false
					},
					"brief": {
						"type": "object",
						"nullable": true,
						"required": [],
						"properties": {
							"text": {
								"type": "string",
								"description": "Text that will be displayed in Brief section. Available on Standard, Pro and Enterprise editions only.",
								"example": "Example brief text"
							}
						}
					},
					"proof_security": {
						"type": "string",
						"description": "Field describes proof access control settings. If not provided settings are pulled from account settings(on Standard, Pro and Enterprise editions). Value 'users_and_guests_authentication_required' is available only on Enterprise edition. Field overrides 'secure_proofing' and 'require_sign_in' fields.",
						"example": "users_and_guests_no_authentication",
						"enum": [
							"users_and_guests_no_authentication",
							"users_and_guests_authentication_required",
							"users_only_no_authentication",
							"users_authentication_required"
						]
					},
					"pass_through_value": {
						"type": "string",
						"description": "Field allowing to attach a value to a proof that is passed back on the proof and webhook events to easily identify the proof in your own system. Field accepts max of 1024 characters.",
						"example": "1f1782e1",
						"nullable": true
					},
					"email_branding": {
						"type": "object",
						"description": "Available on Pro and Enterprise editions only",
						"nullable": true,
						"required": [],
						"properties": {
							"custom_button": {
								"type": "object",
								"description": "Definition of custom button",
								"required": [],
								"properties": {
									"enabled": {
										"type": "boolean",
										"description": "Enable custom button in proof's emails",
										"default": false,
										"example": true
									},
									"label": {
										"type": "string",
										"description": "Text visible on custom button. Max 50 characters. If custom button is enabled, this field is mandatory.",
										"example": "Open in my app"
									},
									"url": {
										"type": "string",
										"description": "URL where user will be redirected after clicking custom button. If custom button is enabled, this field is mandatory.",
										"example": "https://www.myapp.com/task/123"
									}
								}
							},
							"hide_open_proof_button": {
								"type": "boolean",
								"description": "Hide standard 'Open proof' button in proof's emails",
								"default": false,
								"example": true
							},
							"replace_all_proof_urls": {
								"type": "string",
								"description": "Provide URL that will replace all links pointing to Ziflow Viewer",
								"example": "https://www.myapp.com/task/123"
							}
						}
					},
					"subscription": {
						"type": "object",
						"description": "Available on Standard, Pro and Enterprise editions.",
						"nullable": true,
						"required": [],
						"properties": {
							"enabled": {
								"type": "boolean",
								"default": false,
								"example": true
							},
							"permissions": {
								"type": "string",
								"default": "comment",
								"example": "comment",
								"enum": [
									"comment",
									"comment_decisions"
								]
							},
							"added_to_stage": {
								"type": "string",
								"description": "Stage to which new subscribers will be added, \"new_proof_subscribers\" value available only on Enterprise edition",
								"default": "first_stage",
								"example": "first_stage",
								"enum": [
									"first_stage",
									"last_stage",
									"new_proof_subscribers"
								]
							},
							"stage_name": {
								"type": "string",
								"description": "Stage name for \"new_proof_subscribers\" value",
								"example": "subscribers"
							}
						}
					},
					"require_electronic_signature": {
						"type": "boolean",
						"description": "Available on Enterprise edition only. Enable this setting to request all reviewers to electronically sign their decisions on proof.",
						"default": false,
						"example": true
					},
					"secure_proofing": {
						"type": "boolean",
						"description": "Use \"proof_security\" field.",
						"example": true
					},
					"require_sign_in": {
						"type": "boolean",
						"description": "Use \"proof_security\" field.",
						"example": true
					},
					"owner_email": {
						"type": "string",
						"description": "You can provide an email of a user who you want to be the proof owner",
						"example": "name@domain.com"
					},
					"folder_id": {
						"type": "string",
						"description": "Folder ID may be required if set in Account proof settings - available only for admins on Standard, Pro and Enterprise editions.",
						"example": "1f1782e1-9c2b-428f-b39c-faab8f4efff4"
					},
					"version_previous_id": {
						"type": "string",
						"description": "If provided, it will make this proof a new version of the provided proof with given ID. This does require edit/manage permissions on the proof",
						"example": "14f19fba-6fea-4df6-b0d4-59d4827a4ac5"
					},
					"stages": {
						"type": "array",
						"items": {
							"type": "object",
							"required": [
								"members"
							],
							"properties": {
								"name": {
									"type": "string",
									"default": "Stage 1",
									"example": "Stage name"
								},
								"final_status_calculation": {
									"type": "object",
									"description": "Defines how stage decision status is calculated. \"all_decisions\" - all decisions must be made to calculate the stage status.\n \"only_one_decision\" - any single decision is enough to calculate the stage status. \n \"primary_decision_maker\" - selected reviewer's decision will calculate the stage status.  \"reviewer_id\" or \"reviewer_email\" must be provided for the \"primary_decision_maker\" option.",
									"required": [],
									"properties": {
										"reviewer_id": {
											"type": "json",
											"description": "Nested schema; enter a JSON value."
										},
										"reviewer_email": {
											"type": "json",
											"description": "Nested schema; enter a JSON value."
										},
										"type": {
											"type": "json",
											"description": "Nested schema; enter a JSON value."
										}
									}
								},
								"deadline": {
									"type": "string",
									"description": "Date and time in YYYY-MM-DDTHH:mm:ss.SSSZ format i.e.2019-12-15T08:30:00.000Z. Only used if the stage trigger is \"immediately\" or if the stage has started. If the stage is triggered manually or based on another stage, use the \"stage_trigger\" deadline field.",
									"example": "2018-06-07T09:24:43.919Z",
									"nullable": true
								},
								"only_one_decision": {
									"type": "boolean",
									"default": false,
									"example": true
								},
								"status": {
									"type": "object",
									"required": [],
									"properties": {
										"locked": {
											"type": "boolean",
											"description": "Stage lock can be set on Enterprise edition only.",
											"example": false
										}
									}
								},
								"members": {
									"type": "array",
									"items": {
										"type": "json",
										"description": "Nested schema; enter a JSON value."
									}
								},
								"custom_email_subject": {
									"type": "string",
									"description": "Not allowed on plans below Enterprise.",
									"example": "Custom email subject",
									"nullable": true
								},
								"send_new_proof_email": {
									"type": "boolean",
									"description": "Send new proof/new version email to reviewers on Stage",
									"default": true
								},
								"custom_email_message": {
									"type": "string",
									"description": "Not allowed on plans below Enterprise.",
									"example": "Custom email message",
									"nullable": true
								},
								"lock": {
									"type": "object",
									"description": "Available only on Enterprise edition.",
									"nullable": true,
									"required": [],
									"properties": {
										"type": {
											"type": "json",
											"description": "Nested schema; enter a JSON value."
										},
										"next_stage_name": {
											"type": "json",
											"description": "Nested schema; enter a JSON value."
										}
									}
								},
								"skip": {
									"type": "string",
									"description": "Skip condition. Available for proof from Enterprise edition only",
									"default": "never",
									"example": "on_completion",
									"enum": [
										"never",
										"on_approved_or_approvedwithchanges",
										"on_approved",
										"on_completion"
									]
								},
								"checklists": {
									"type": "array",
									"description": "List of checklist templates to be used for creating checklists in the current stage",
									"items": {
										"type": "object",
										"required": [],
										"properties": {
											"checklist_template_id": {
												"type": "json",
												"description": "Nested schema; enter a JSON value."
											}
										}
									}
								},
								"stage_trigger": {
									"type": "object",
									"description": "Available only on Enterprise edition",
									"nullable": true,
									"required": [],
									"properties": {
										"trigger": {
											"type": "json",
											"description": "Nested schema; enter a JSON value."
										},
										"deadline": {
											"type": "json",
											"description": "Nested schema; enter a JSON value."
										}
									}
								},
								"allow_private_comments": {
									"type": "boolean",
									"description": "Available only on Enterprise edition.",
									"default": false
								},
								"allow_public_comments": {
									"type": "boolean",
									"description": "Default value forced for all editions except Enterprise.",
									"default": true
								},
								"stage_previous_id": {
									"type": "string",
									"description": "When creating a new proof version and stage should be skipped, this field should contain ID of a stage from previous version which indicates the skip. Enterprise edition only.",
									"example": "98ece0e3-7030-42be-8d45-2700109e1577"
								}
							}
						}
					},
					"custom_properties": {
						"type": "array",
						"description": "Available only on Enterprise edition. Values and IDs can be obtained from GET/v1/custom-properties/proofs/groups request.",
						"items": {
							"type": "object",
							"required": [],
							"properties": {
								"id": {
									"type": "string",
									"description": "Property Group ID",
									"example": "7c7f0b55-0a34-4fc7-a009-798051a22b61"
								},
								"name": {
									"type": "string",
									"description": "Property Group name",
									"example": "Property group"
								},
								"properties": {
									"type": "array",
									"description": "List of properties in the group",
									"items": {
										"type": "json",
										"description": "Nested schema; enter a JSON value."
									}
								}
							}
						}
					},
					"workflow_template": {
						"type": "object",
						"description": "Available on proofs from Enterprise edition only",
						"nullable": true,
						"required": [],
						"properties": {
							"id": {
								"type": "string",
								"description": "Available only on Enterprise edition. ID of an active workflow template that should be used to create the proof",
								"example": "43d6beaa-7e00-45a7-b0a7-3ec05f8cae10"
							}
						}
					}
				},
				"required": []
			}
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
			"parameters": [
				{
					"name": "count",
					"in": "query",
					"required": false,
					"description": "Specifies number of records to return with max=100",
					"schema": {
						"type": "integer"
					}
				},
				{
					"name": "page",
					"in": "query",
					"required": false,
					"description": "Used for pagination, starting at 1",
					"schema": {
						"type": "integer"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "postProofsSearch",
			"bodySchema": {
				"type": "object",
				"required": [],
				"properties": {
					"name": {
						"type": "array",
						"items": {
							"type": "string",
							"example": "proof name"
						}
					},
					"owner": {
						"type": "array",
						"items": {
							"type": "object",
							"required": [],
							"properties": {
								"id": {
									"type": "string",
									"description": "User ID",
									"example": "42f9fc7-dg68-48ef-aq22-e1146tg292e8"
								},
								"email": {
									"type": "string",
									"description": "User's email",
									"example": "name@domain.com"
								}
							}
						}
					},
					"reviewer": {
						"type": "array",
						"items": {
							"type": "object",
							"required": [],
							"properties": {
								"id": {
									"type": "string",
									"description": "User ID",
									"example": "42f9fc7-dg68-48ef-aq22-e1146tg292e8"
								},
								"email": {
									"type": "string",
									"description": "User's email",
									"example": "name@domain.com"
								}
							}
						}
					},
					"proof_status": {
						"type": "array",
						"items": {
							"type": "string",
							"example": "late",
							"enum": [
								"in_progress",
								"any_decision",
								"late",
								"failed",
								"changes_required",
								"approved",
								"approved_with_changes",
								"not_relevant"
							]
						}
					},
					"next_deadline": {
						"type": "array",
						"items": {
							"type": "string",
							"description": "Date and time in format YYYY-MM-DDTHH:mm:ss.SSSZ in UTC timezone",
							"example": "2018-06-07T09:24:43.919Z"
						}
					},
					"locked": {
						"type": "array",
						"items": {
							"type": "boolean",
							"example": true
						}
					},
					"archived": {
						"type": "array",
						"items": {
							"type": "boolean",
							"example": true
						}
					},
					"folder": {
						"type": "array",
						"description": "Providing null in folder ID field will search for proofs that are not in any folder.",
						"items": {
							"type": "object",
							"required": [],
							"properties": {
								"id": {
									"type": "string",
									"description": "Folder ID",
									"example": "d446679-7beb-4883-86a8-5da8db72980b"
								},
								"include_subfolders": {
									"type": "boolean",
									"description": "Optional field. If true, subfolders will be included in search operation.",
									"default": false,
									"example": true
								}
							}
						}
					},
					"custom_properties": {
						"type": "array",
						"items": {
							"type": "object",
							"required": [],
							"properties": {
								"id": {
									"type": "string",
									"description": "Property ID",
									"example": "7c7f0b55-0a34-4fc7-a009-798051a22b61"
								},
								"value": {
									"type": "string",
									"description": "Value for single-line, multiline, number, and date property types",
									"example": "some text value"
								},
								"value_user": {
									"type": "object",
									"description": "User email",
									"example": "user.name@domain.com",
									"required": [],
									"properties": {}
								},
								"value_enum": {
									"type": "string",
									"description": "Option ID",
									"example": "42f9fc7-dg68-48ef-aq22-e1146tg292e8"
								}
							}
						}
					},
					"pass_through_value": {
						"type": "array",
						"description": "Searching for null, \"\" or \" \" will return the same results containing all those values.",
						"example": [
							"some value",
							"another value"
						],
						"items": {
							"type": "string",
							"example": "some value"
						}
					},
					"proof_id": {
						"type": "array",
						"description": "An array that can be used to search for multiple proofs by their IDs. Limit proof IDs in array = 100.",
						"example": [
							"f0a9bb5a-a65f-4673-8449-b7162308b3a1",
							"becd5394-ade4-42f3-872c-56f58cd891c7"
						],
						"items": {
							"type": "string"
						}
					},
					"fields": {
						"type": "string",
						"description": "Optional field - if provided, search response body will contain only specified fields in proof objects matching provided search conditions, so that you can filter proofs and only get specific fields from them. For example, \"folder.*\", will return whole folder object; \"stages.name\" will return stages' names.",
						"example": "id,name,folder.*,stages.name"
					},
					"stages": {
						"type": "array",
						"items": {
							"type": "object",
							"required": [],
							"properties": {
								"status": {
									"type": "string",
									"description": "Search by stage status.",
									"example": "approved",
									"enum": [
										"changes_required",
										"approved_with_changes",
										"approved",
										"not_relevant",
										"in_progress",
										"completed"
									]
								},
								"reviewers": {
									"type": "array",
									"description": "Search by reviewer and his decision status",
									"items": {
										"type": "object",
										"description": "Search by stage reviewer and his decision status",
										"required": [],
										"properties": {
											"email": {
												"type": "json",
												"description": "Nested schema; enter a JSON value."
											},
											"decision_status": {
												"type": "json",
												"description": "Nested schema; enter a JSON value."
											}
										}
									}
								}
							}
						}
					},
					"integration_properties": {
						"type": "array",
						"items": {
							"type": "object",
							"required": [],
							"properties": {
								"key": {
									"type": "string",
									"description": "application item ID",
									"example": "ASANA_WORKSPACE_ID"
								},
								"value": {
									"type": "string",
									"description": "some text value",
									"example": "some text value"
								}
							}
						}
					}
				}
			}
		},
		{
			"tag": "PROOFS",
			"method": "POST",
			"path": "/proofs/search/activity",
			"value": "searchProofsActivity",
			"name": "Search Proofs Activity",
			"description": "Allows you to search proofs by last activity based on given date range. Available only for Enterprise edition. Returns list of Proof IDs where last activity occurred within provided range. Allows only to search proofs 30 days in the past.",
			"pathParameters": [],
			"queryParameters": [
				"count",
				"page"
			],
			"parameters": [
				{
					"name": "count",
					"in": "query",
					"required": false,
					"description": "Specifies number of records to return with max=100",
					"schema": {
						"type": "integer"
					}
				},
				{
					"name": "page",
					"in": "query",
					"required": false,
					"description": "Used for pagination, starting at 1",
					"schema": {
						"type": "integer"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "searchProofsActivity",
			"bodySchema": {
				"type": "object",
				"required": [],
				"properties": {
					"start_date": {
						"type": "string",
						"description": "DateTime in format YYYY-MM-DDTHH:mm:ss.SSSZ in UTC timezone",
						"format": "date-time",
						"example": "2025-01-01T10:55:18.478Z"
					},
					"end_date": {
						"type": "string",
						"description": "DateTime in format YYYY-MM-DDTHH:mm:ss.SSSZ in UTC timezone",
						"format": "date-time",
						"example": "2025-01-01T10:55:18.478Z"
					}
				}
			}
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
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Proof ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Proof ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "putProofsId",
			"bodySchema": {
				"type": "object",
				"properties": {
					"stages": {
						"type": "array",
						"items": {
							"type": "object",
							"required": [
								"id",
								"members"
							],
							"properties": {
								"id": {
									"type": "string",
									"description": "Provide ID of every stage you wish to change or leave unchanged - missing stage ID will be deleted.",
									"example": "6fb38b0a-1bbc-40ee-b1d1-656e2c3070f7"
								},
								"name": {
									"type": "string",
									"default": "Stage 1",
									"example": "New Stage name"
								},
								"deadline": {
									"type": "string",
									"description": "Date and time. Only used if the stage trigger is \"immediately\" or if the stage has started. If the stage is triggered manually or based on another stage, use the \"stage_trigger\" deadline field.",
									"example": "2018-06-07T09:24:43.919Z",
									"nullable": true
								},
								"final_status_calculation": {
									"type": "object",
									"description": "Defines how stage decision status is calculated. \"all_decisions\" - all decisions must be made to calculate the stage status.\n \"only_one_decision\" - any single decision is enough to calculate the stage status. \n \"primary_decision_maker\" - selected reviewer's decision will calculate the stage status.  \"reviewer_id\" or \"reviewer_email\" must be provided for the \"primary_decision_maker\" option.",
									"required": [],
									"properties": {
										"reviewer_id": {
											"type": "json",
											"description": "Nested schema; enter a JSON value."
										},
										"reviewer_email": {
											"type": "json",
											"description": "Nested schema; enter a JSON value."
										},
										"type": {
											"type": "json",
											"description": "Nested schema; enter a JSON value."
										}
									}
								},
								"only_one_decision": {
									"type": "boolean",
									"description": "Functionality moved to \"final_status_calculation\" field"
								},
								"status": {
									"type": "object",
									"required": [],
									"properties": {
										"locked": {
											"type": "boolean",
											"description": "Stage lock can be set on Enterprise edition only.",
											"example": false
										}
									}
								},
								"members": {
									"type": "array",
									"items": {
										"type": "json",
										"description": "Nested schema; enter a JSON value."
									}
								},
								"custom_email_subject": {
									"type": "string",
									"description": "Not allowed on plans below Enterprise.",
									"example": "Updated custom subject",
									"nullable": true
								},
								"send_new_proof_email": {
									"type": "boolean",
									"description": "Send new proof/new version email to reviewers on Stage",
									"default": true
								},
								"custom_email_message": {
									"type": "string",
									"description": "Not allowed on plans below Enterprise.",
									"example": "Updated custom message",
									"nullable": true
								},
								"lock": {
									"type": "object",
									"nullable": true,
									"required": [],
									"properties": {
										"type": {
											"type": "json",
											"description": "Nested schema; enter a JSON value."
										},
										"next_stage_name": {
											"type": "json",
											"description": "Nested schema; enter a JSON value."
										},
										"next_stage_id": {
											"type": "json",
											"description": "Nested schema; enter a JSON value."
										}
									}
								},
								"skip": {
									"type": "string",
									"description": "Skip stage in next version condition. Available for proofs created on Enterprise edition only",
									"default": "never",
									"example": "on_completion",
									"enum": [
										"never",
										"on_approved_or_approvedwithchanges",
										"on_approved",
										"on_completion"
									]
								},
								"checklists": {
									"type": "array",
									"description": "List of checklist templates to be used for updating checklists in the current stage",
									"items": {
										"type": "object",
										"required": [],
										"properties": {
											"checklist_template_id": {
												"type": "json",
												"description": "Nested schema; enter a JSON value."
											}
										}
									}
								},
								"stage_trigger": {
									"type": "object",
									"required": [],
									"properties": {
										"trigger": {
											"type": "json",
											"description": "Nested schema; enter a JSON value."
										},
										"deadline": {
											"type": "json",
											"description": "Nested schema; enter a JSON value."
										}
									}
								},
								"allow_private_comments": {
									"type": "boolean",
									"description": "Available only on Enterprise edition.",
									"default": false
								},
								"allow_public_comments": {
									"type": "boolean",
									"description": "Default value forced for all editions except Enterprise.",
									"default": true
								}
							}
						}
					},
					"workflow_template": {
						"type": "object",
						"properties": {
							"id": {
								"type": "string",
								"description": "Available only on Enterprise edition. ID of an active workflow template that should be used to create the proof",
								"example": "43d6beaa-7e00-45a7-b0a7-3ec05f8cae10"
							},
							"append_stages": {
								"type": "boolean",
								"description": "Defines if template stages should be added to the proof at the end of workflow or replace proof's stages",
								"default": false,
								"example": true
							}
						},
						"required": [],
						"description": "Available on proofs from Enterprise edition only",
						"nullable": true
					},
					"custom_properties": {
						"type": "array",
						"description": "Available only on Enterprise edition. Values and IDs can be obtained from GET/v1/custom-properties/proofs/groups request.",
						"items": {
							"type": "object",
							"required": [],
							"properties": {
								"id": {
									"type": "string",
									"description": "Property Group ID",
									"example": "7c7f0b55-0a34-4fc7-a009-798051a22b61"
								},
								"name": {
									"type": "string",
									"description": "Property Group name",
									"example": "Property group"
								},
								"properties": {
									"type": "array",
									"description": "List of properties in the group",
									"items": {
										"type": "json",
										"description": "Nested schema; enter a JSON value."
									}
								}
							}
						}
					},
					"name": {
						"type": "string",
						"default": "First source’s name",
						"example": "Proof Name"
					},
					"locked": {
						"type": "boolean",
						"default": false,
						"example": false
					},
					"archived": {
						"type": "boolean",
						"default": false,
						"example": false
					},
					"lock_on_decisions": {
						"type": "boolean",
						"default": false,
						"example": true
					},
					"allow_source_download": {
						"type": "boolean",
						"default": false,
						"example": true
					},
					"minor_version": {
						"type": "boolean",
						"description": "Available on Pro and Enterprise editions only. If true, \"version\" fields will be returned as X.y where X is last major version and y is number of minor version, i.e. 0.1, 2.3, 1.1",
						"default": false,
						"example": true
					},
					"suppress_all_emails": {
						"type": "boolean",
						"description": "If true, Ziflow will not send any emails regarding this proof. The only emails that can be triggered are the emails that are sent when using the 'remind' function within the web application.",
						"default": false,
						"example": false
					},
					"suppress_creation_email": {
						"type": "boolean",
						"description": "If true, \"New proof created\" email will not be sent to proof owner.",
						"default": false,
						"example": false
					},
					"brief": {
						"type": "object",
						"nullable": true,
						"required": [],
						"properties": {
							"text": {
								"type": "string",
								"description": "Text that will be displayed in Brief section. Available on Standard, Pro and Enterprise editions only.",
								"example": "Example brief text"
							}
						}
					},
					"proof_security": {
						"type": "string",
						"description": "Field describes proof access control settings. If not provided settings are pulled from account settings(on Standard, Pro and Enterprise editions). Value 'users_and_guests_authentication_required' is available only on Enterprise edition. Field overrides 'secure_proofing' and 'require_sign_in' fields.",
						"example": "users_and_guests_no_authentication",
						"enum": [
							"users_and_guests_no_authentication",
							"users_and_guests_authentication_required",
							"users_only_no_authentication",
							"users_authentication_required"
						]
					},
					"pass_through_value": {
						"type": "string",
						"description": "Field allowing to attach a value to a proof that is passed back on the proof and webhook events to easily identify the proof in your own system. Field accepts max of 1024 characters.",
						"example": "1f1782e1",
						"nullable": true
					},
					"email_branding": {
						"type": "object",
						"description": "Available on Pro and Enterprise editions only",
						"nullable": true,
						"required": [],
						"properties": {
							"custom_button": {
								"type": "object",
								"description": "Definition of custom button",
								"required": [],
								"properties": {
									"enabled": {
										"type": "boolean",
										"description": "Enable custom button in proof's emails",
										"default": false,
										"example": true
									},
									"label": {
										"type": "string",
										"description": "Text visible on custom button. Max 50 characters. If custom button is enabled, this field is mandatory.",
										"example": "Open in my app"
									},
									"url": {
										"type": "string",
										"description": "URL where user will be redirected after clicking custom button. If custom button is enabled, this field is mandatory.",
										"example": "https://www.myapp.com/task/123"
									}
								}
							},
							"hide_open_proof_button": {
								"type": "boolean",
								"description": "Hide standard 'Open proof' button in proof's emails",
								"default": false,
								"example": true
							},
							"replace_all_proof_urls": {
								"type": "string",
								"description": "Provide URL that will replace all links pointing to Ziflow Viewer",
								"example": "https://www.myapp.com/task/123"
							}
						}
					},
					"subscription": {
						"type": "object",
						"description": "Available on Standard, Pro and Enterprise editions.",
						"nullable": true,
						"required": [],
						"properties": {
							"enabled": {
								"type": "boolean",
								"default": false,
								"example": true
							},
							"permissions": {
								"type": "string",
								"default": "comment",
								"example": "comment",
								"enum": [
									"comment",
									"comment_decisions"
								]
							},
							"added_to_stage": {
								"type": "string",
								"description": "Stage to which new subscribers will be added, \"new_proof_subscribers\" value available only on Enterprise edition",
								"default": "first_stage",
								"example": "first_stage",
								"enum": [
									"first_stage",
									"last_stage",
									"new_proof_subscribers"
								]
							},
							"stage_name": {
								"type": "string",
								"description": "Stage name for \"new_proof_subscribers\" value",
								"example": "subscribers"
							}
						}
					},
					"require_electronic_signature": {
						"type": "boolean",
						"description": "Available on Enterprise edition only. Enable this setting to request all reviewers to electronically sign their decisions on proof.",
						"default": false,
						"example": true
					},
					"secure_proofing": {
						"type": "boolean",
						"description": "Use \"proof_security\" field.",
						"example": true
					},
					"require_sign_in": {
						"type": "boolean",
						"description": "Use \"proof_security\" field.",
						"example": true
					},
					"owner_email": {
						"type": "string",
						"description": "You can provide an email of a user who you want to be the proof owner",
						"example": "name@domain.com"
					},
					"folder_id": {
						"type": "string",
						"description": "Folder ID may be required if set in Account proof settings - available only for admins on Standard, Pro and Enterprise editions.",
						"example": "1f1782e1-9c2b-428f-b39c-faab8f4efff4"
					},
					"version_previous_id": {
						"type": "string",
						"description": "If provided, it will make this proof a new version of the provided proof with given ID. This does require edit/manage permissions on the proof",
						"example": "14f19fba-6fea-4df6-b0d4-59d4827a4ac5"
					}
				},
				"required": []
			}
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
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Proof ID to delete",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
			"operationId": "deleteProofsId"
		},
		{
			"tag": "PROOFS",
			"method": "POST",
			"path": "/proofs/{id}/integration-properties",
			"value": "postProofsIdIntegrationProperties",
			"name": "Add Integration Properties",
			"description": "Add Integration Properties to the proof. You can read more about integration properties on our Help Page and Website",
			"pathParameters": [
				"id"
			],
			"queryParameters": [],
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Proof ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "postProofsIdIntegration-properties",
			"bodySchema": {
				"type": "array",
				"example": {
					"$ref": "#/PostExample"
				},
				"items": {
					"type": "object",
					"required": [],
					"properties": {
						"key": {
							"type": "string"
						},
						"property_values": {
							"type": "array",
							"items": {
								"type": "object",
								"required": [],
								"properties": {
									"key": {
										"type": "string",
										"description": "Value can be obtained from [Get app properties](#tag/INTEGRATIONS/paths/~1integrations~1{application}~1property-groups~1{key}~1properties/get)"
									},
									"value": {
										"type": "string"
									}
								}
							}
						},
						"labels": {
							"type": "array",
							"description": "Secondary Item id",
							"items": {
								"type": "string"
							}
						}
					}
				}
			}
		},
		{
			"tag": "PROOFS",
			"method": "PUT",
			"path": "/proofs/{id}/integration-properties",
			"value": "putProofsIdIntegrationProperties",
			"name": "Update Integration Properties",
			"description": "Update Integration Properties on the proof. If the properties exist on a proof, this is a way of updating them. You can read more about Integration Properties on our Help Page and Website",
			"pathParameters": [
				"id"
			],
			"queryParameters": [],
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Proof ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "putProofsIdIntegration-properties",
			"bodySchema": {
				"type": "array",
				"example": {
					"$ref": "#/PutExample"
				},
				"items": {
					"type": "object",
					"properties": {
						"id": {
							"type": "string",
							"description": "ID of existing Integration Property Group",
							"format": "uuid"
						},
						"key": {
							"type": "string"
						},
						"property_values": {
							"type": "array",
							"items": {
								"type": "object",
								"required": [],
								"properties": {
									"key": {
										"type": "json",
										"description": "Nested schema; enter a JSON value."
									},
									"value": {
										"type": "json",
										"description": "Nested schema; enter a JSON value."
									}
								}
							}
						},
						"labels": {
							"type": "array",
							"description": "Secondary Item id",
							"items": {
								"type": "string"
							}
						}
					},
					"required": []
				}
			}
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
			"parameters": [
				{
					"name": "proof_id",
					"in": "path",
					"required": true,
					"description": "Proof ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "stage_id",
					"in": "path",
					"required": true,
					"description": "Stage ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "putProofsProofIdStagesStageId",
			"bodySchema": {
				"type": "object",
				"required": [
					"id",
					"members"
				],
				"properties": {
					"id": {
						"type": "string",
						"description": "Provide ID of every stage you wish to change or leave unchanged - missing stage ID will be deleted.",
						"example": "6fb38b0a-1bbc-40ee-b1d1-656e2c3070f7"
					},
					"name": {
						"type": "string",
						"default": "Stage 1",
						"example": "New Stage name"
					},
					"deadline": {
						"type": "string",
						"description": "Date and time. Only used if the stage trigger is \"immediately\" or if the stage has started. If the stage is triggered manually or based on another stage, use the \"stage_trigger\" deadline field.",
						"example": "2018-06-07T09:24:43.919Z",
						"nullable": true
					},
					"final_status_calculation": {
						"type": "object",
						"description": "Defines how stage decision status is calculated. \"all_decisions\" - all decisions must be made to calculate the stage status.\n \"only_one_decision\" - any single decision is enough to calculate the stage status. \n \"primary_decision_maker\" - selected reviewer's decision will calculate the stage status.  \"reviewer_id\" or \"reviewer_email\" must be provided for the \"primary_decision_maker\" option.",
						"required": [],
						"properties": {
							"reviewer_id": {
								"type": "string",
								"description": "Reviewer ID obtained from proof.stages[].members[].id field",
								"example": "ec2b4aee-42b6-42f8-92cd-264d1c9d4d0c"
							},
							"reviewer_email": {
								"type": "string",
								"description": "If type \"primary_decision_maker\" defines the reviewer, who's decision will decide on stage status",
								"example": "reviewer@domain.com"
							},
							"type": {
								"type": "string",
								"description": "\"primary_decision_maker\" option is available on Enterprise edition only",
								"default": "all_decisions",
								"example": "primary_decision_maker",
								"enum": [
									"all_decisions",
									"only_one_decision",
									"primary_decision_maker"
								]
							}
						}
					},
					"only_one_decision": {
						"type": "boolean",
						"description": "Functionality moved to \"final_status_calculation\" field"
					},
					"status": {
						"type": "object",
						"required": [],
						"properties": {
							"locked": {
								"type": "boolean",
								"description": "Stage lock can be set on Enterprise edition only.",
								"example": false
							}
						}
					},
					"members": {
						"type": "array",
						"items": {
							"type": "object",
							"required": [],
							"properties": {
								"id": {
									"type": "string",
									"description": "Provide ID of every member you wish to change or leave unchanged - missing stage ID will be deleted.",
									"example": "6fb38b0a-1bbc-40ee-b1d1-656e2c3070f7"
								},
								"email": {
									"type": "string",
									"example": "new.reviewer@domain.com"
								},
								"comment": {
									"type": "boolean",
									"default": true,
									"example": true
								},
								"decision": {
									"type": "boolean",
									"default": false,
									"example": true
								},
								"manage": {
									"type": "boolean",
									"default": false,
									"example": false
								},
								"share": {
									"type": "boolean",
									"description": "Allows to give guest reviewers permissions to share the proof. Available only on Enterprise edition",
									"example": true
								},
								"notification": {
									"type": "string",
									"description": "Default notification \"hourly_digest\" applies only to new users/guests. Other contacts retain their notification settings as default, unless defined otherwise. Default notification can be changed by Admin in account settings.",
									"default": "hourly_digest",
									"example": "decisions",
									"enum": [
										"all_activity",
										"replies_to_my_comments",
										"decisions",
										"final_decision",
										"hourly_digest",
										"daily_digest",
										"disabled"
									]
								}
							}
						}
					},
					"custom_email_subject": {
						"type": "string",
						"description": "Not allowed on plans below Enterprise.",
						"example": "Updated custom subject",
						"nullable": true
					},
					"send_new_proof_email": {
						"type": "boolean",
						"description": "Send new proof/new version email to reviewers on Stage",
						"default": true
					},
					"custom_email_message": {
						"type": "string",
						"description": "Not allowed on plans below Enterprise.",
						"example": "Updated custom message",
						"nullable": true
					},
					"lock": {
						"type": "object",
						"nullable": true,
						"required": [],
						"properties": {
							"type": {
								"type": "string",
								"description": "When null, then it's set to \"Never\"",
								"example": "manual",
								"enum": [
									"manual",
									"on_completion",
									"all_dependent_stages_started",
									"next_stage_starts",
									"on_deadline"
								]
							},
							"next_stage_name": {
								"type": "string",
								"example": "Marketing Team"
							},
							"next_stage_id": {
								"type": "string",
								"format": "uuid",
								"example": "7c7f0b55-0a34-4fc7-a009-798051a22b61"
							}
						}
					},
					"skip": {
						"type": "string",
						"description": "Skip stage in next version condition. Available for proofs created on Enterprise edition only",
						"default": "never",
						"example": "on_completion",
						"enum": [
							"never",
							"on_approved_or_approvedwithchanges",
							"on_approved",
							"on_completion"
						]
					},
					"checklists": {
						"type": "array",
						"description": "List of checklist templates to be used for updating checklists in the current stage",
						"items": {
							"type": "object",
							"required": [],
							"properties": {
								"checklist_template_id": {
									"type": "string",
									"description": "ID of the checklist template to generate a checklist from.",
									"example": "aa0d6bcb-9ddd-2222-9c7c-07e0113f6111"
								}
							}
						}
					},
					"stage_trigger": {
						"type": "object",
						"required": [],
						"properties": {
							"trigger": {
								"type": "object",
								"nullable": true,
								"required": [],
								"properties": {
									"type": {
										"type": "string",
										"description": "Available on Enterprise edition only. On other editions forced to \"immediately\".",
										"example": "on_approved",
										"enum": [
											"immediately",
											"manual",
											"on_completion",
											"on_approved",
											"on_approved_or_approvedwithchanges",
											"deadline_reached",
											"on_changes_required"
										]
									},
									"parent_stage_id": {
										"type": "string",
										"format": "uuid",
										"example": "7c7f0b55-0a34-4fc7-a009-798051a22b61"
									},
									"parent_stage_name": {
										"type": "string",
										"example": "Stage name"
									},
									"or_deadline": {
										"type": "boolean",
										"default": false,
										"example": true
									}
								}
							},
							"deadline": {
								"type": "object",
								"description": "Available on Enterprise edition only. Object can be successfully set during POST/proofs or PUT/proofs requests only for stages which are \"not_started\" (\"stage_trigger\" type is different than \"immediately\"). On stage start, deadline will be calculated and set in \"deadline\" field where it can be later modified if needed. Updating this object on \"in_progress\" or \"completed\" stage will be ignored.",
								"required": [],
								"properties": {
									"days": {
										"type": "integer",
										"description": "Number of business days. Max 100.",
										"example": 5,
										"nullable": true
									},
									"hours": {
										"type": "integer",
										"example": 8,
										"nullable": true
									},
									"time": {
										"type": "string",
										"description": "UTC time",
										"example": "09:00:00.000Z",
										"nullable": true
									}
								}
							}
						}
					},
					"allow_private_comments": {
						"type": "boolean",
						"description": "Available only on Enterprise edition.",
						"default": false
					},
					"allow_public_comments": {
						"type": "boolean",
						"description": "Default value forced for all editions except Enterprise.",
						"default": true
					}
				}
			}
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
			"parameters": [
				{
					"name": "proof_id",
					"in": "path",
					"required": true,
					"description": "Proof ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "stage_id",
					"in": "path",
					"required": true,
					"description": "Stage ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "proof_id",
					"in": "path",
					"required": true,
					"description": "Proof ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "stage_id",
					"in": "path",
					"required": true,
					"description": "Stage ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "putProofsProofIdStagesStageIdFinal-status-calculation",
			"bodySchema": {
				"type": "object",
				"description": "Defines how stage decision status is calculated. \"all_decisions\" - all decisions must be made to calculate the stage status.\n \"only_one_decision\" - any single decision is enough to calculate the stage status. \n \"primary_decision_maker\" - selected reviewer's decision will calculate the stage status.  \"reviewer_id\" or \"reviewer_email\" must be provided for the \"primary_decision_maker\" option.",
				"required": [],
				"properties": {
					"reviewer_id": {
						"type": "string",
						"description": "Reviewer ID obtained from proof.stages[].members[].id field",
						"example": "ec2b4aee-42b6-42f8-92cd-264d1c9d4d0c"
					},
					"reviewer_email": {
						"type": "string",
						"description": "If type \"primary_decision_maker\" defines the reviewer, who's decision will decide on stage status",
						"example": "reviewer@domain.com"
					},
					"type": {
						"type": "string",
						"description": "\"primary_decision_maker\" option is available on Enterprise edition only",
						"default": "all_decisions",
						"example": "primary_decision_maker",
						"enum": [
							"all_decisions",
							"only_one_decision",
							"primary_decision_maker"
						]
					}
				}
			}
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
			"parameters": [
				{
					"name": "proof_id",
					"in": "path",
					"required": true,
					"description": "Proof ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "stage_id",
					"in": "path",
					"required": true,
					"description": "ID of stage in proof to which you want to add reviewer",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "moveReviewers",
					"in": "query",
					"required": false,
					"description": "If true, reviewer will be deleted from previous stage and added to the one specified by stage_id. If permissions are not defined in request's body, default permissions will be applied",
					"schema": {
						"type": "boolean"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "postProofsProofIdStagesStageIdReviewers",
			"bodySchema": {
				"type": "array",
				"items": {
					"type": "object",
					"required": [
						"email"
					],
					"properties": {
						"email": {
							"type": "string",
							"example": "name@domain.com"
						},
						"view": {
							"type": "boolean",
							"description": "Always true",
							"example": true
						},
						"comment": {
							"type": "boolean",
							"default": true,
							"example": true
						},
						"decision": {
							"type": "boolean",
							"default": false,
							"example": true
						},
						"manage": {
							"type": "boolean",
							"default": false,
							"example": false
						},
						"share": {
							"type": "boolean",
							"description": "Allows to give guest reviewers permissions to share the proof. Available only on Enterprise edition",
							"example": true
						},
						"notification": {
							"type": "string",
							"description": "Default notification \"hourly_digest\" applies only to new users/guests. Other contacts retain their notification settings as default, unless defined otherwise. Default notification can be changed by Admin in account settings.",
							"default": "hourly_digest",
							"example": "decisions",
							"enum": [
								"all_activity",
								"replies_to_my_comments",
								"decisions",
								"final_decision",
								"hourly_digest",
								"daily_digest",
								"disabled"
							]
						}
					}
				}
			}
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
			"parameters": [
				{
					"name": "proof_id",
					"in": "path",
					"required": true,
					"description": "Proof ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "stage_id",
					"in": "path",
					"required": true,
					"description": "Stage ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "reviewer_identifier",
					"in": "path",
					"required": true,
					"description": "ID or email of a reviewer on the specified stage",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "proof_id",
					"in": "path",
					"required": true,
					"description": "Proof ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "stage_id",
					"in": "path",
					"required": true,
					"description": "Stage ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "reviewer_identifier",
					"in": "path",
					"required": true,
					"description": "ID or email of a reviewer on the specified stage",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "putProofsProofIdStagesStageIdReviewersReviewerIdentifier",
			"bodySchema": {
				"type": "object",
				"required": [],
				"properties": {
					"comment": {
						"type": "boolean",
						"description": "Comment permission is updated only on the stage defined by stage_id provided in the request url path parameter.",
						"default": true,
						"example": true
					},
					"decision": {
						"type": "boolean",
						"description": "Decision permission is updated only on the stage defined by stage_id provided in the request url path parameter.",
						"default": false,
						"example": true
					},
					"manage": {
						"type": "boolean",
						"description": "Manage permission is updated on all stages reviewer is on.",
						"default": false,
						"example": false
					},
					"share": {
						"type": "boolean",
						"description": "Share permission is updated on all stages reviewer is on.",
						"example": true
					},
					"notification": {
						"type": "string",
						"description": "Default notification \"hourly_digest\" applies only to new users/guests. Other contacts retain their notification settings as default, unless defined otherwise. Default notification can be changed by Admin in account settings.",
						"default": "hourly_digest",
						"example": "decisions",
						"enum": [
							"all_activity",
							"replies_to_my_comments",
							"decisions",
							"final_decision",
							"hourly_digest",
							"daily_digest",
							"disabled"
						]
					}
				}
			}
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
			"parameters": [
				{
					"name": "proof_id",
					"in": "path",
					"required": true,
					"description": "Proof ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "stage_id",
					"in": "path",
					"required": true,
					"description": "Stage ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "reviewer_identifier",
					"in": "path",
					"required": true,
					"description": "ID or email of a reviewer on the specified stage",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "proof_id",
					"in": "path",
					"required": true,
					"description": "Proof ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "stage_id",
					"in": "path",
					"required": true,
					"description": "Stage ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "checklist_id",
					"in": "path",
					"required": true,
					"description": "Checklist ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "proof_id",
					"in": "path",
					"required": true,
					"description": "Proof ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "stage_id",
					"in": "path",
					"required": true,
					"description": "Stage ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "checklist_id",
					"in": "path",
					"required": true,
					"description": "ID of the checklist containing the item to be updated",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "item_id",
					"in": "path",
					"required": true,
					"description": "ID of the specific checklist item to be marked/updated",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "markChecklistItem",
			"bodySchema": {
				"type": "object",
				"required": [],
				"properties": {
					"value": {
						"type": "string",
						"description": "Use 'pass' or 'fail' for pass/fail items, 'checked' for simple checkboxes, or null to clear the value.",
						"example": "checked",
						"enum": [
							"pass",
							"fail",
							null,
							"checked"
						]
					}
				}
			}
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
			"parameters": [
				{
					"name": "proof_id",
					"in": "path",
					"required": true,
					"description": "Proof ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "stage_id",
					"in": "path",
					"required": true,
					"description": "Stage ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "postStageChecklist",
			"bodySchema": {
				"type": "array",
				"description": "List of checklist templates to be used for creating checklists in the current stage",
				"items": {
					"type": "object",
					"required": [],
					"properties": {
						"checklist_template_id": {
							"type": "string",
							"description": "ID of the checklist template to generate a checklist from.",
							"example": "9e5e8fc9-253a-411b-b50a-b01425982b39"
						}
					}
				}
			}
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
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Proof ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "postProofsIdReviewersStatus",
			"bodySchema": {
				"type": "object",
				"description": "",
				"required": [
					"completed",
					"decision"
				],
				"properties": {
					"reviewer_id": {
						"type": "string",
						"description": "Reviewer ID obtained from proof.stages[].members[].id field",
						"example": "ec2b4aee-42b6-42f8-92cd-264d1c9d4d0c"
					},
					"decision": {
						"type": "string",
						"example": "changes_required",
						"enum": [
							"pending",
							"changes_required",
							"approved_with_changes",
							"approved",
							"not_relevant"
						]
					},
					"completed": {
						"type": "boolean",
						"example": true
					},
					"decision_checklist": {
						"type": "object",
						"required": [],
						"properties": {
							"options": {
								"type": "array",
								"items": {
									"type": "object",
									"description": "Depending on account settings, providing at least one option may be mandatory.",
									"required": [],
									"properties": {
										"id": {
											"type": "string",
											"description": "Option ID",
											"example": "35f9fc7-dg68-48ef-aq22-e1146tg292e7"
										},
										"additional_text": {
											"type": "string",
											"description": "When option has attribute \"text_field_available\": true reviewer can provide more details on selected option. Field accepts up to 255 characters limit",
											"example": "Will accept after the update"
										}
									}
								}
							}
						}
					}
				}
			}
		},
		{
			"tag": "PROOFS",
			"method": "POST",
			"path": "/proofs/{id}/disconnect-version",
			"value": "proofDisconnectVersion",
			"name": "Disconnect proof version",
			"description": "Disconnect proof version from proof set. For detailed description how disconnecting proof versions work, please see our Help Page The method can only be used by Proof Managers.",
			"pathParameters": [
				"id"
			],
			"queryParameters": [],
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "ID of a proof that will be disconnected or split the proof set. Cannot be the first version of the proof.",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Proof ID to delete",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Proof ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "oneTimeUrl",
					"in": "query",
					"required": false,
					"description": "If true, a unique URL will be created which can be restricted to either one-time use or time expiration restrictions.",
					"schema": {
						"type": "boolean"
					}
				},
				{
					"name": "expireAfterFirstUse",
					"in": "query",
					"required": false,
					"description": "If true, URL will expire after first use. Overwrites urlExpiration value.",
					"schema": {
						"type": "boolean",
						"default": false
					}
				},
				{
					"name": "urlExpiration",
					"in": "query",
					"required": false,
					"description": "URL expiration time in hours. Proper range of values: 1 - 336.",
					"schema": {
						"type": "integer",
						"default": 24
					}
				},
				{
					"name": "email",
					"in": "query",
					"required": false,
					"description": "Optionally provide the reviewer's email in a <a href=\"https://www.google.com/search?q=url+encode&oq=url+encode\" target=\"_blank\" rel=\"noopener noreferrer\">URL encoded</a> format, i.e. name%40domain.com. If not provided, the proof URL for the API user is returned.",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
			"operationId": "getProofsIdProof-url"
		},
		{
			"tag": "PROOFS",
			"method": "GET",
			"path": "/proofs/{id}/emails",
			"value": "getProofsIdEmails",
			"name": "Get Emails",
			"description": "Returns information about emails sent for the given proof ID. The method can only be used by users with Admin role. Endpoint is experimental - it can change or be removed in the future.",
			"pathParameters": [
				"id"
			],
			"queryParameters": [
				"count",
				"page",
				"startDate",
				"endDate"
			],
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Proof ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "count",
					"in": "query",
					"required": false,
					"description": "Specifies number of records to return with max=100",
					"schema": {
						"type": "integer",
						"default": 50
					}
				},
				{
					"name": "page",
					"in": "query",
					"required": false,
					"description": "Used for pagination, starting at 1",
					"schema": {
						"type": "integer",
						"default": 1
					}
				},
				{
					"name": "startDate",
					"in": "query",
					"required": false,
					"description": "The start date for filtering results, inclusive",
					"schema": {
						"type": "string",
						"format": "date-time",
						"default": "2025-01-01T12:00:00"
					}
				},
				{
					"name": "endDate",
					"in": "query",
					"required": false,
					"description": "The end date for filtering results, inclusive",
					"schema": {
						"type": "string",
						"format": "date-time",
						"default": "2025-01-01T12:00:00"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
			"operationId": "getProofsIdEmails"
		},
		{
			"tag": "PROOFS",
			"method": "GET",
			"path": "/proofs/{id}/activities",
			"value": "getProofActivity",
			"name": "Get Proof Activities",
			"description": "Returns information about proof activity log for the given proof ID. The method can only be used by users who can manage the proof. Available on Enterprise or higher edition only. Endpoint is experimental - it can change or be removed in the future. ### WARNING: In response `content` object structure is different depending on the activity type - fields described may appear in the response or not, unless defined as required. When using this endpoint for integrations always check if the field is present in the response.",
			"pathParameters": [
				"id"
			],
			"queryParameters": [
				"count",
				"page",
				"startDate",
				"endDate"
			],
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Proof ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "count",
					"in": "query",
					"required": false,
					"description": "Specifies number of records to return with max=100",
					"schema": {
						"type": "integer",
						"default": 50
					}
				},
				{
					"name": "page",
					"in": "query",
					"required": false,
					"description": "Used for pagination, starting at 1",
					"schema": {
						"type": "integer",
						"default": 1
					}
				},
				{
					"name": "startDate",
					"in": "query",
					"required": false,
					"description": "The start date for filtering results, inclusive",
					"schema": {
						"type": "string",
						"format": "date-time",
						"default": "2025-01-01T12:00:00.000Z"
					}
				},
				{
					"name": "endDate",
					"in": "query",
					"required": false,
					"description": "The end date for filtering results, inclusive",
					"schema": {
						"type": "string",
						"format": "date-time",
						"default": "2025-01-01T12:00:00.000Z"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Proof ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "allVersions",
					"in": "query",
					"required": false,
					"description": "Define if you want to export all proof versions or just the specified one",
					"schema": {
						"type": "boolean",
						"default": false
					}
				},
				{
					"name": "markupsThumbnail",
					"in": "query",
					"required": false,
					"description": "Specifies comment's markups layout in the export",
					"schema": {
						"type": "string",
						"default": "small_markup_area",
						"enum": [
							"small_markup_area",
							"small_full_page",
							"big_full_page"
						]
					}
				},
				{
					"name": "stageSummary",
					"in": "query",
					"required": false,
					"description": "Specifies presence and details of proof workflow on PDF export. \"none\" removes workflow section from the export.",
					"schema": {
						"type": "string",
						"default": "all",
						"enum": [
							"all",
							"none"
						]
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Proof ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "postProofsIdSummaryPdf",
			"bodySchema": {
				"type": "object",
				"required": [],
				"properties": {
					"response_url": {
						"type": "string",
						"example": "https://your-webhook-endpoint.com"
					},
					"all_versions": {
						"type": "string",
						"description": "Export all proof versions",
						"default": "false",
						"example": "true"
					},
					"markups_thumbnail": {
						"type": "string",
						"description": "Specifies comment's markups layout in the export",
						"default": "small_markup_area",
						"enum": [
							"small_markup_area",
							"small_full_page",
							"big_full_page"
						]
					},
					"stage_summary": {
						"type": "string",
						"description": "Specifies presence and details of proof workflow on PDF export. \"none\" removes workflow section from the export.",
						"default": "all",
						"enum": [
							"all",
							"none"
						]
					}
				}
			}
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
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Proof ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "request_id",
					"in": "path",
					"required": true,
					"description": "Request ID returned from the PDF export request",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Proof ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Proof ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "postProofsIdCommentsPdf",
			"bodySchema": {
				"type": "object",
				"required": [],
				"properties": {
					"response_url": {
						"type": "string",
						"example": "https://your-webhook-endpoint.com"
					}
				}
			}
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
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Proof ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "request_id",
					"in": "path",
					"required": true,
					"description": "Request ID returned from the PDF export request",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "postFolders",
			"bodySchema": {
				"type": "object",
				"required": [],
				"properties": {
					"name": {
						"type": "string",
						"example": "folder name"
					},
					"parent_folder_id": {
						"type": "string",
						"example": "095c96c5-d582-4f64-8038-95b520e02a98",
						"nullable": true
					},
					"private": {
						"type": "boolean",
						"default": false,
						"example": true
					},
					"archived": {
						"type": "boolean",
						"description": "Field defines if folder will be archived or not. Setting \"false\" on subfolder will unarchive all subfolders and parent folders.",
						"example": true
					}
				}
			}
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
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Folder ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "include",
					"in": "query",
					"required": false,
					"description": "Param receives information about the folder in the URL. \"subfolders_only\" - returns only subfolders, \"folder_and_subfolders\" - returns current folder and subfolders (current folder as the first on the list, then all subfolders), \"this_folder\" - returns only the current folder.",
					"schema": {
						"type": "string",
						"default": "subfolders_only",
						"enum": [
							"subfolders_only",
							"folder_and_subfolders",
							"this_folder"
						]
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Folder ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "putFoldersId",
			"bodySchema": {
				"type": "object",
				"required": [],
				"properties": {
					"name": {
						"type": "string",
						"example": "folder name"
					},
					"parent_folder_id": {
						"type": "string",
						"example": "095c96c5-d582-4f64-8038-95b520e02a98",
						"nullable": true
					},
					"private": {
						"type": "boolean",
						"example": true
					},
					"archived": {
						"type": "boolean",
						"description": "Field defines if folder will be archived or not. Setting \"false\" on subfolder will unarchive all subfolders and parent folders.",
						"example": true
					}
				}
			}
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
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Folder ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "deleteFoldersId",
			"bodySchema": {
				"type": "object",
				"required": [],
				"properties": {
					"delete_proofs": {
						"type": "boolean",
						"description": " * true - request will delete folder, its sub-folders and proofs inside. If user does not have permission to delete specific folder, it will be moved to the root folder. \n * false - request will delete only folder and its sub-folders.",
						"default": false,
						"example": true
					}
				}
			}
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
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Folder ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Folder ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "putFoldersIdShare",
			"bodySchema": {
				"type": "object",
				"required": [],
				"properties": {
					"type": {
						"type": "string",
						"description": "Specifies folder's type",
						"default": "RESTRICTED",
						"enum": [
							"PUBLIC",
							"RESTRICTED",
							"DISABLED"
						]
					}
				}
			}
		},
		{
			"tag": "FOLDERS",
			"method": "GET",
			"path": "/folders/{id}/folder-url",
			"value": "getFoldersIdFolderUrl",
			"name": "Generate folder URL (PREVIEW)",
			"description": "This is an early access feature, available for you to explore. It may evolve based on your feedback . Admin, Manager and Folder Creator can generate folder URL for any contact. Users can obtain only their own folder URL. For more details about this functionality please see our Help Page and Blog Post",
			"pathParameters": [
				"id"
			],
			"queryParameters": [
				"expireAfterFirstUse",
				"urlExpiration",
				"email"
			],
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Folder ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "expireAfterFirstUse",
					"in": "query",
					"required": false,
					"description": "If true, URL will expire after first use. Overwrites urlExpiration value.",
					"schema": {
						"type": "boolean",
						"default": false
					}
				},
				{
					"name": "urlExpiration",
					"in": "query",
					"required": false,
					"description": "URL expiration time in hours. Proper range of values: 1 - 336.",
					"schema": {
						"type": "integer",
						"default": 24
					}
				},
				{
					"name": "email",
					"in": "query",
					"required": false,
					"description": "Optionally provide the reviewer's email in a URL encoded format, i.e. name%40domain.com. If not provided, the folder URL for the API user is returned.",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "format",
					"in": "query",
					"required": false,
					"description": "Param defining comment text formatting.",
					"schema": {
						"type": "string",
						"default": "ziflow",
						"enum": [
							"ziflow",
							"simple"
						]
					}
				},
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Proof ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Proof ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "postProofsIdComments",
			"bodySchema": {
				"type": "object",
				"required": [
					"comment",
					"location"
				],
				"properties": {
					"parent_comment_id": {
						"type": "string",
						"example": null
					},
					"proof_id": {
						"type": "string",
						"example": "ee671e68-e7cb-4fa8-a9fc-9c486bfcad1c"
					},
					"comment": {
						"type": "string",
						"description": "A Reviewer on the proof can be mentioned in the comment using ${reviewer:reviewer_id}. Field accepts max of 10000 characters.",
						"example": "We should change background color for brighter one"
					},
					"reviewer": {
						"type": "object",
						"required": [],
						"properties": {
							"reviewer_id": {
								"type": "string",
								"description": "Reviewer ID obtained from proof.stages[].members[].id field",
								"example": "ec2b4aee-42b6-42f8-92cd-264d1c9d4d0c"
							},
							"email": {
								"type": "string",
								"example": "name@domain.com"
							}
						}
					},
					"location": {
						"type": "object",
						"description": "For static, rich media and live website proof provide page number, for audio and video - start time",
						"required": [],
						"properties": {
							"page": {
								"type": "integer",
								"example": 3
							},
							"start_time": {
								"type": "string",
								"description": "Time in format HH:mm:ss.SSS",
								"example": "00:02:51.258"
							},
							"end_time": {
								"type": "string",
								"description": "Time in format HH:mm:ss.SSS",
								"example": "00:03:15.258"
							},
							"asset_id": {
								"type": "string",
								"example": "8c265dc2-654d-4f10-99d6-b3e82417da70"
							}
						}
					},
					"private": {
						"type": "boolean",
						"description": "Available only on Enterprise edition",
						"default": false
					},
					"markers": {
						"type": "array",
						"items": {
							"type": "object",
							"required": [],
							"properties": {
								"type": {
									"type": "string",
									"enum": [
										"rectangle",
										"ellipse",
										"line",
										"arrow"
									]
								},
								"color": {
									"type": "string",
									"description": "Color in HEX format ",
									"example": "#ADD8E6"
								},
								"start_point": {
									"type": "object",
									"required": [],
									"properties": {
										"x": {
											"type": "integer",
											"example": 154
										},
										"y": {
											"type": "integer",
											"example": 238
										}
									}
								},
								"end_point": {
									"type": "object",
									"required": [],
									"properties": {
										"x": {
											"type": "integer",
											"example": 154
										},
										"y": {
											"type": "integer",
											"example": 238
										}
									}
								}
							}
						}
					},
					"labels": {
						"type": "array",
						"description": "IDs of labels",
						"items": {
							"type": "string",
							"example": "63287582-5228-4b72-b2e2-87759e653ecd"
						}
					},
					"resolved": {
						"type": "boolean",
						"description": "If true, the comment is added and immediately resolved and locked. Available on the Pro and Enterprise editions.",
						"default": false,
						"example": true
					},
					"checklist_items": {
						"type": "array",
						"description": "checklist item to be linked with comment",
						"items": {
							"type": "object",
							"required": [],
							"properties": {
								"checklist_id": {
									"type": "string",
									"description": "ID of the checklist containing the item to be linked with comment",
									"example": "f47ac10b-58cc-4372-a567-0e02b2c3d479"
								},
								"checklist_item_id": {
									"type": "string",
									"description": "ID of the checklist item to be linked with comment",
									"example": "6ba7b810-9dad-11d1-80b4-00c04fd430c8"
								}
							}
						}
					}
				}
			}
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
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Proof ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "comment_id",
					"in": "path",
					"required": true,
					"description": "Comment ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "format",
					"in": "query",
					"required": false,
					"description": "Param defining comment text formatting.",
					"schema": {
						"type": "string",
						"default": "ziflow",
						"enum": [
							"ziflow",
							"simple"
						]
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Proof ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "comment_id",
					"in": "path",
					"required": true,
					"description": "Comment ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "postProofsIdCommentsCommentIdLike",
			"bodySchema": {
				"type": "object",
				"required": [
					"like"
				],
				"properties": {
					"reviewer_id": {
						"type": "string",
						"description": "Reviewer ID obtained from proof.stages[].members[].id field",
						"example": "ec2b4aee-42b6-42f8-92cd-264d1c9d4d0c"
					},
					"like": {
						"type": "boolean",
						"example": true
					}
				}
			}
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
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Proof ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "comment_id",
					"in": "path",
					"required": true,
					"description": "Comment ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "putProofsIdCommentsCommentIdReactions",
			"bodySchema": {
				"type": "object",
				"required": [
					"type"
				],
				"properties": {
					"reviewer_id": {
						"type": "string",
						"description": "Reviewer ID obtained from proof.stages[].members[].id field",
						"example": "ec2b4aee-42b6-42f8-92cd-264d1c9d4d0c"
					},
					"type": {
						"type": "string",
						"example": "like",
						"enum": [
							"like",
							"insightful",
							"verified",
							"rejected"
						]
					},
					"status": {
						"type": "boolean",
						"default": true,
						"example": true
					}
				}
			}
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
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Proof ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "comment_id",
					"in": "path",
					"required": true,
					"description": "Comment ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "putProofsIdCommentsCommentIdLabels",
			"bodySchema": {
				"type": "object",
				"required": [
					"ids"
				],
				"properties": {
					"reviewer_id": {
						"type": "string",
						"description": "Reviewer ID obtained from proof.stages[].members[].id field",
						"example": "ec2b4aee-42b6-42f8-92cd-264d1c9d4d0c"
					},
					"ids": {
						"type": "array",
						"items": {
							"type": "string",
							"example": "13fe76c9-3fb4-7346-a511-b8dd5b5e7fbe"
						}
					}
				}
			}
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
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Proof ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "comment_id",
					"in": "path",
					"required": true,
					"description": "Comment ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "putProofsIdCommentsCommentIdResolve",
			"bodySchema": {
				"type": "object",
				"required": [
					"type"
				],
				"properties": {
					"reviewer_id": {
						"type": "string",
						"description": "Reviewer ID obtained from proof.stages[].members[].id field",
						"example": "ec2b4aee-42b6-42f8-92cd-264d1c9d4d0c"
					},
					"type": {
						"type": "string",
						"example": "resolved",
						"enum": [
							"resolved",
							"unresolved"
						]
					}
				}
			}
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
			"parameters": [],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "postComment-labels",
			"bodySchema": {
				"type": "object",
				"required": [
					"label"
				],
				"properties": {
					"label": {
						"type": "string",
						"description": "Label name",
						"example": "new label"
					},
					"active": {
						"type": "boolean",
						"default": false,
						"example": true
					},
					"order": {
						"type": "integer",
						"description": "The order in which the label is displayed.",
						"example": 0
					}
				}
			}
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
			"parameters": [
				{
					"name": "label_id",
					"in": "path",
					"required": true,
					"description": "Label ID ",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "label_id",
					"in": "path",
					"required": true,
					"description": "Label ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "putComment-labelsLabelId",
			"bodySchema": {
				"type": "object",
				"required": [],
				"properties": {
					"id": {
						"type": "string",
						"example": "13fe76c9-3fb4-7346-a511-b8dd5b5e7fbe"
					},
					"label": {
						"type": "string",
						"example": "To do"
					},
					"active": {
						"type": "boolean",
						"default": false,
						"example": true
					},
					"order": {
						"type": "integer",
						"example": 0
					}
				}
			}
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
			"parameters": [
				{
					"name": "label_id",
					"in": "path",
					"required": true,
					"description": "Label ID to delete",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "count",
					"in": "query",
					"required": false,
					"description": "Specifies number of records to return with max=100",
					"schema": {
						"type": "integer",
						"default": 50
					}
				},
				{
					"name": "page",
					"in": "query",
					"required": false,
					"description": "Used for pagination, starting at 1",
					"schema": {
						"type": "integer",
						"default": 1
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "postUsers",
			"bodySchema": {
				"type": "object",
				"required": [
					"email"
				],
				"properties": {
					"first_name": {
						"type": "string",
						"example": "User"
					},
					"last_name": {
						"type": "string",
						"example": "Name"
					},
					"email": {
						"type": "string",
						"example": "name@domain.com"
					},
					"roles": {
						"type": "array",
						"items": {
							"type": "string",
							"default": "user",
							"example": "manager",
							"enum": [
								"admin",
								"manager",
								"billing",
								"user",
								"lite_user"
							]
						}
					},
					"phone": {
						"type": "string",
						"example": "4412345678911"
					},
					"timezone": {
						"type": "string",
						"description": "Valid time zone identifiers from IANA Time Zone Database",
						"default": "Time zone of the account owner",
						"example": "Europe/London"
					},
					"company": {
						"type": "string",
						"default": "tenant company name",
						"example": "Company name"
					},
					"verified": {
						"type": "boolean",
						"description": "If true, \"password\" field is required and API key will be generated automatically (visible only to Admins).",
						"default": false,
						"example": true
					},
					"group": {
						"type": "array",
						"items": {
							"type": "string",
							"example": "67aab501-7d6d-4b31-9bec-398fd61ec0a3"
						}
					},
					"password": {
						"type": "string",
						"description": "Must be provided if verified=true. Must be at least 8 characters, 1 number and 1 capital letter. Password change may be required from user dependent on Account Settings.",
						"example": "UserPassword123"
					},
					"proofing_defaults": {
						"type": "object",
						"required": [],
						"properties": {
							"comment": {
								"type": "boolean",
								"default": true,
								"example": true
							},
							"decision": {
								"type": "boolean",
								"default": false,
								"example": true
							},
							"share": {
								"type": "boolean",
								"default": false,
								"example": true
							},
							"manage": {
								"type": "boolean",
								"default": false,
								"example": true
							},
							"notification": {
								"type": "string",
								"description": "Default notification \"hourly_digest\" applies only to new users/guests. Other contacts retain their notification settings as default, unless defined otherwise. Default notification can be changed by Admin in account settings.",
								"default": "hourly_digest",
								"example": "decisions",
								"enum": [
									"all_activity",
									"replies_to_my_comments",
									"decisions",
									"final_decision",
									"hourly_digest",
									"daily_digest",
									"disabled"
								]
							}
						}
					},
					"language": {
						"type": "string",
						"description": "Can be changed to: en, zh_cn, de, fr, ja, pt_br, es",
						"default": "tenant language",
						"example": "en"
					}
				}
			}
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
			"parameters": [
				{
					"name": "identifier",
					"in": "path",
					"required": true,
					"description": "User ID or email address",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "identifier",
					"in": "path",
					"required": true,
					"description": "User ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "putUsersIdentifier",
			"bodySchema": {
				"type": "object",
				"required": [],
				"properties": {
					"first_name": {
						"type": "string",
						"example": "User"
					},
					"last_name": {
						"type": "string",
						"example": "Name"
					},
					"roles": {
						"type": "array",
						"items": {
							"type": "string",
							"default": "user",
							"example": "manager",
							"enum": [
								"admin",
								"manager",
								"billing",
								"user",
								"lite_user"
							]
						}
					},
					"phone": {
						"type": "string",
						"example": 4412345678911
					},
					"timezone": {
						"type": "string",
						"description": "Valid time zone identifiers from IANA Time Zone Database",
						"default": "Time zone of the account owner",
						"example": "Europe/London"
					},
					"company": {
						"type": "string",
						"default": "tenant company name",
						"example": "Company name"
					},
					"verified": {
						"type": "boolean",
						"description": "Can only be changed from false to true",
						"default": false,
						"example": true
					},
					"active": {
						"type": "boolean",
						"example": true
					},
					"group": {
						"type": "array",
						"items": {
							"type": "string",
							"example": "67aab501-7d6d-4b31-9bec-398fd61ec0a3"
						}
					},
					"password": {
						"type": "string",
						"description": "Must be provided if \"verified\" changes to true. Must be at least 8 characters, 1 number and 1 capital letter. Password change may be required from user dependent on Account Settings.",
						"example": "UserPassword123"
					},
					"proofing_defaults": {
						"type": "object",
						"required": [],
						"properties": {
							"comment": {
								"type": "boolean",
								"default": true,
								"example": true
							},
							"decision": {
								"type": "boolean",
								"default": false,
								"example": true
							},
							"share": {
								"type": "boolean",
								"default": false,
								"example": true
							},
							"manage": {
								"type": "boolean",
								"default": false,
								"example": true
							},
							"notification": {
								"type": "string",
								"description": "Default notification \"hourly_digest\" applies only to new users/guests. Other contacts retain their notification settings as default, unless defined otherwise. Default notification can be changed by Admin in account settings.",
								"default": "hourly_digest",
								"example": "decisions",
								"enum": [
									"all_activity",
									"replies_to_my_comments",
									"decisions",
									"final_decision",
									"hourly_digest",
									"daily_digest",
									"disabled"
								]
							}
						}
					},
					"language": {
						"type": "string",
						"description": "Can be changed to: en, zh_cn, de, fr, ja, pt_br, es",
						"default": "tenant language",
						"example": "en"
					}
				}
			}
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
			"parameters": [
				{
					"name": "identifier",
					"in": "path",
					"required": true,
					"description": "User ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "newOwner",
					"in": "query",
					"required": false,
					"description": "Optional parameter, will transfer any proofs from this user to the nominated user. Parameter value should be an ID of a user, who should become a new owner of those proofs.",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "count",
					"in": "query",
					"required": false,
					"description": "Specifies number of records to return with max=100",
					"schema": {
						"type": "integer",
						"default": 50
					}
				},
				{
					"name": "page",
					"in": "query",
					"required": false,
					"description": "Used for pagination, starting at 1",
					"schema": {
						"type": "integer",
						"default": 1
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "identifier",
					"in": "path",
					"required": true,
					"description": "Contact ID or email address",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "postGuests",
			"bodySchema": {
				"type": "object",
				"required": [
					"email"
				],
				"properties": {
					"first_name": {
						"type": "string",
						"example": "User"
					},
					"last_name": {
						"type": "string",
						"example": "Name"
					},
					"email": {
						"type": "string",
						"example": "name@domain.com"
					},
					"phone": {
						"type": "string",
						"example": "4412345678911"
					},
					"company": {
						"type": "string",
						"example": "ABC Inc"
					},
					"timezone": {
						"type": "string",
						"description": "Valid time zone identifiers from IANA Time Zone Database",
						"default": "Time zone of the account owner",
						"example": "Europe/London"
					},
					"proofing_defaults": {
						"type": "object",
						"required": [],
						"properties": {
							"comment": {
								"type": "boolean",
								"default": true,
								"example": true
							},
							"decision": {
								"type": "boolean",
								"default": false,
								"example": true
							},
							"share": {
								"type": "boolean",
								"default": false,
								"example": true
							},
							"manage": {
								"type": "boolean",
								"default": false,
								"example": true
							},
							"notification": {
								"type": "string",
								"description": "Default notification \"hourly_digest\" applies only to new users/guests. Other contacts retain their notification settings as default, unless defined otherwise. Default notification can be changed by Admin in account settings.",
								"default": "hourly_digest",
								"example": "decisions",
								"enum": [
									"all_activity",
									"replies_to_my_comments",
									"decisions",
									"final_decision",
									"hourly_digest",
									"daily_digest",
									"disabled"
								]
							}
						}
					},
					"group": {
						"type": "array",
						"items": {
							"type": "string",
							"example": "67aab501-7d6d-4b31-9bec-398fd61ec0a3"
						}
					},
					"language": {
						"type": "string",
						"description": "Default value is pulled from account settings",
						"example": "en",
						"enum": [
							"en",
							"zh_cn",
							"de",
							"fr",
							"ja",
							"pt_br",
							"es"
						]
					}
				}
			}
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
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Guest ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "putGuestsId",
			"bodySchema": {
				"type": "object",
				"required": [],
				"properties": {
					"first_name": {
						"type": "string",
						"example": "Guest"
					},
					"last_name": {
						"type": "string",
						"example": "Name"
					},
					"phone": {
						"type": "string",
						"example": "4412345678911"
					},
					"company": {
						"type": "string",
						"example": "ABC Inc"
					},
					"timezone": {
						"type": "string",
						"description": "Valid time zone identifiers from IANA Time Zone Database",
						"default": "Time zone of the account owner",
						"example": "Europe/London"
					},
					"proofing_defaults": {
						"type": "object",
						"required": [],
						"properties": {
							"comment": {
								"type": "boolean",
								"default": true,
								"example": true
							},
							"decision": {
								"type": "boolean",
								"default": false,
								"example": true
							},
							"share": {
								"type": "boolean",
								"default": false,
								"example": true
							},
							"manage": {
								"type": "boolean",
								"default": false,
								"example": true
							},
							"notification": {
								"type": "string",
								"description": "Default notification \"hourly_digest\" applies only to new users/guests. Other contacts retain their notification settings as default, unless defined otherwise. Default notification can be changed by Admin in account settings.",
								"default": "hourly_digest",
								"example": "decisions",
								"enum": [
									"all_activity",
									"replies_to_my_comments",
									"decisions",
									"final_decision",
									"hourly_digest",
									"daily_digest",
									"disabled"
								]
							}
						}
					},
					"group": {
						"type": "array",
						"items": {
							"type": "string",
							"example": "67aab501-7d6d-4b31-9bec-398fd61ec0a3"
						}
					},
					"language": {
						"type": "string",
						"description": "Can be changed to: en, zh_cn, de, fr, ja, pt_br, es",
						"default": "tenant language",
						"example": "en"
					}
				}
			}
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
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Guest ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "count",
					"in": "query",
					"required": false,
					"description": "Specifies number of records to return with max=100",
					"schema": {
						"type": "integer",
						"default": 50
					}
				},
				{
					"name": "startIndex",
					"in": "query",
					"required": false,
					"description": "Used for pagination, starting at 1",
					"schema": {
						"type": "integer",
						"default": 1
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "postScimV2Users",
			"bodySchema": {
				"type": "object",
				"required": [
					"emails",
					"name"
				],
				"properties": {
					"emails": {
						"type": "array",
						"description": "If multiple email objects are provided in request body, the one with \"primary\":true will be user's Ziflow email. If \"primary\":true is not present, then the first email in the array will be taken.",
						"items": {
							"type": "object",
							"required": [
								"value"
							],
							"properties": {
								"primary": {
									"type": "boolean",
									"default": true,
									"example": true
								},
								"value": {
									"type": "string",
									"description": "User email",
									"example": "name@domain.com"
								}
							}
						}
					},
					"name": {
						"type": "object",
						"required": [],
						"properties": {
							"familyName": {
								"type": "string",
								"example": "Smith"
							},
							"givenName": {
								"type": "string",
								"example": "John"
							}
						}
					},
					"customAttributes": {
						"type": "object",
						"required": [],
						"properties": {
							"role": {
								"type": "string",
								"example": "ZIFLOW_USER, ZIFLOW_BILLING_ADMIN, ZIFLOW_MANAGER, ZIFLOW_ADMIN",
								"enum": [
									"ZIFLOW_ADMIN",
									"ZIFLOW_BILLING_ADMIN",
									"ZIFLOW_MANAGER",
									"ZIFLOW_USER",
									"ZIFLOW_LITE_USER"
								]
							}
						}
					}
				}
			}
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
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "User ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "User ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "putScimV2UsersId",
			"bodySchema": {
				"type": "object",
				"required": [],
				"properties": {
					"schemas": {
						"type": "array",
						"items": {
							"type": "string",
							"example": "urn:ietf:params:scim:schemas:core:2.0:User"
						}
					},
					"name": {
						"type": "object",
						"required": [],
						"properties": {
							"familyName": {
								"type": "string",
								"example": "Smith"
							},
							"givenName": {
								"type": "string",
								"example": "John"
							}
						}
					},
					"customAttributes": {
						"type": "object",
						"required": [],
						"properties": {
							"role": {
								"type": "string",
								"example": "ZIFLOW_USER, ZIFLOW_BILLING_ADMIN, ZIFLOW_MANAGER, ZIFLOW_ADMIN",
								"enum": [
									"ZIFLOW_ADMIN",
									"ZIFLOW_BILLING_ADMIN",
									"ZIFLOW_MANAGER",
									"ZIFLOW_USER",
									"ZIFLOW_LITE_USER"
								]
							}
						}
					},
					"active": {
						"type": "boolean",
						"example": true
					}
				}
			}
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
			"parameters": [],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "postWorkflowtemplates",
			"bodySchema": {
				"type": "object",
				"required": [
					"stages"
				],
				"properties": {
					"name": {
						"type": "string",
						"default": "New Template",
						"example": "my template name"
					},
					"owner_email": {
						"type": "string",
						"description": "Optional field to define template owner different than request's author. Only user with admin permissions can be a template owner.",
						"example": "name@domain.com"
					},
					"stages": {
						"type": "array",
						"items": {
							"type": "object",
							"required": [
								"members"
							],
							"properties": {
								"name": {
									"type": "string",
									"default": "Stage 1",
									"example": "Stage name"
								},
								"final_status_calculation": {
									"type": "object",
									"description": "Defines how stage decision status is calculated. \"all_decisions\" - all decisions must be made to calculate the stage status.\n \"only_one_decision\" - any single decision is enough to calculate the stage status. \n \"primary_decision_maker\" - selected reviewer's decision will calculate the stage status.  \"reviewer_id\" or \"reviewer_email\" must be provided for the \"primary_decision_maker\" option.",
									"required": [],
									"properties": {
										"reviewer_id": {
											"type": "json",
											"description": "Nested schema; enter a JSON value."
										},
										"reviewer_email": {
											"type": "string",
											"description": "If type \"primary_decision_maker\" defines the reviewer, who's decision will decide on stage status",
											"example": "reviewer@domain.com"
										},
										"type": {
											"type": "string",
											"description": "\"primary_decision_maker\" option is available on Enterprise edition only",
											"default": "all_decisions",
											"example": "primary_decision_maker",
											"enum": [
												"all_decisions",
												"only_one_decision",
												"primary_decision_maker"
											]
										}
									}
								},
								"only_one_decision": {
									"type": "boolean",
									"default": false,
									"example": true
								},
								"members": {
									"type": "array",
									"items": {
										"type": "object",
										"required": [
											"email"
										],
										"properties": {
											"email": {
												"type": "json",
												"description": "Nested schema; enter a JSON value."
											},
											"view": {
												"type": "json",
												"description": "Nested schema; enter a JSON value."
											},
											"comment": {
												"type": "json",
												"description": "Nested schema; enter a JSON value."
											},
											"decision": {
												"type": "json",
												"description": "Nested schema; enter a JSON value."
											},
											"manage": {
												"type": "json",
												"description": "Nested schema; enter a JSON value."
											},
											"share": {
												"type": "json",
												"description": "Nested schema; enter a JSON value."
											},
											"notification": {
												"type": "json",
												"description": "Nested schema; enter a JSON value."
											}
										}
									}
								},
								"custom_email_subject": {
									"type": "string",
									"example": "Custom email subject",
									"nullable": true
								},
								"send_new_proof_email": {
									"type": "boolean",
									"description": "Send new proof/new version email to reviewers on Stage",
									"default": true
								},
								"custom_email_message": {
									"type": "string",
									"example": "Custom email message",
									"nullable": true
								},
								"lock": {
									"type": "object",
									"nullable": true,
									"required": [],
									"properties": {
										"type": {
											"type": "string",
											"example": "next_stage_starts",
											"enum": [
												"manual",
												"on_completion",
												"all_dependent_stages_started",
												"next_stage_starts"
											]
										},
										"next_stage_name": {
											"type": "string",
											"example": "Next stage",
											"nullable": true
										}
									}
								},
								"skip": {
									"type": "string",
									"description": "Skip condition",
									"default": "never",
									"example": "on_completion",
									"enum": [
										"never",
										"on_approved_or_approvedwithchanges",
										"on_approved",
										"on_completion"
									]
								},
								"stage_trigger": {
									"type": "object",
									"nullable": true,
									"required": [],
									"properties": {
										"trigger": {
											"type": "json",
											"description": "Nested schema; enter a JSON value."
										},
										"deadline": {
											"type": "json",
											"description": "Nested schema; enter a JSON value."
										}
									}
								},
								"allow_private_comments": {
									"type": "boolean",
									"default": false
								},
								"allow_public_comments": {
									"type": "boolean",
									"default": true
								}
							}
						}
					},
					"active": {
						"type": "boolean",
						"default": true,
						"example": true
					},
					"permissions": {
						"type": "object",
						"required": [],
						"properties": {
							"add_stages": {
								"type": "boolean",
								"default": true
							},
							"remove_stages": {
								"type": "boolean",
								"default": true
							},
							"change_stage_name": {
								"type": "boolean",
								"default": true
							},
							"change_stage_trigger": {
								"type": "boolean",
								"default": true
							},
							"change_stage_deadline": {
								"type": "boolean",
								"default": true
							},
							"change_stage_lock_mechanism": {
								"type": "boolean",
								"default": true
							},
							"change_stage_status_calculation": {
								"type": "boolean",
								"default": true
							},
							"change_stage_private_comments_ability": {
								"type": "boolean",
								"default": true
							},
							"change_stage_invitation_message": {
								"type": "boolean",
								"default": true
							},
							"add_reviewers": {
								"type": "boolean",
								"default": true
							},
							"remove_reviewers": {
								"type": "boolean",
								"default": true
							},
							"change_reviewer_roles": {
								"type": "boolean",
								"default": true
							},
							"change_reviewer_notification_preferences": {
								"type": "boolean",
								"default": true
							}
						}
					}
				}
			}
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
			"parameters": [
				{
					"name": "template_id",
					"in": "path",
					"required": true,
					"description": "Workflow template ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "template_id",
					"in": "path",
					"required": true,
					"description": "Template ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "putWorkflowtemplatesTemplateId",
			"bodySchema": {
				"type": "object",
				"required": [],
				"properties": {
					"id": {
						"type": "string",
						"example": "14f19fba-6fea-4df6-b0d4-59d4827a4ac5"
					},
					"name": {
						"type": "string",
						"example": "template name"
					},
					"owner_email": {
						"type": "string",
						"example": "name@domain.com"
					},
					"stages": {
						"type": "array",
						"items": {
							"type": "object",
							"required": [
								"id"
							],
							"properties": {
								"id": {
									"type": "string",
									"description": "Provide ID of every stage you wish to change or leave unchanged - missing stage ID will be deleted.",
									"example": "6fb38b0a-1bbc-40ee-b1d1-656e2c3070f7"
								},
								"name": {
									"type": "string",
									"default": "Stage 1",
									"example": "New Stage name"
								},
								"final_status_calculation": {
									"type": "object",
									"description": "Defines how stage decision status is calculated. \"all_decisions\" - all decisions must be made to calculate the stage status.\n \"only_one_decision\" - any single decision is enough to calculate the stage status. \n \"primary_decision_maker\" - selected reviewer's decision will calculate the stage status.  \"reviewer_id\" or \"reviewer_email\" must be provided for the \"primary_decision_maker\" option.",
									"required": [],
									"properties": {
										"reviewer_id": {
											"type": "json",
											"description": "Nested schema; enter a JSON value."
										},
										"reviewer_email": {
											"type": "string",
											"description": "If type \"primary_decision_maker\" defines the reviewer, who's decision will decide on stage status",
											"example": "reviewer@domain.com"
										},
										"type": {
											"type": "string",
											"description": "\"primary_decision_maker\" option is available on Enterprise edition only",
											"default": "all_decisions",
											"example": "primary_decision_maker",
											"enum": [
												"all_decisions",
												"only_one_decision",
												"primary_decision_maker"
											]
										}
									}
								},
								"members": {
									"type": "array",
									"items": {
										"type": "object",
										"required": [],
										"properties": {
											"id": {
												"type": "json",
												"description": "Nested schema; enter a JSON value."
											},
											"email": {
												"type": "json",
												"description": "Nested schema; enter a JSON value."
											},
											"comment": {
												"type": "json",
												"description": "Nested schema; enter a JSON value."
											},
											"decision": {
												"type": "json",
												"description": "Nested schema; enter a JSON value."
											},
											"manage": {
												"type": "json",
												"description": "Nested schema; enter a JSON value."
											},
											"share": {
												"type": "json",
												"description": "Nested schema; enter a JSON value."
											},
											"notification": {
												"type": "json",
												"description": "Nested schema; enter a JSON value."
											}
										}
									}
								},
								"custom_email_subject": {
									"type": "string",
									"example": "Updated custom subject",
									"nullable": true
								},
								"send_new_proof_email": {
									"type": "boolean",
									"description": "Send new proof/new version email to reviewers on Stage",
									"default": true
								},
								"custom_email_message": {
									"type": "string",
									"example": "Updated custom message",
									"nullable": true
								},
								"lock": {
									"type": "object",
									"nullable": true,
									"required": [],
									"properties": {
										"type": {
											"type": "string",
											"example": "all_dependent_stages_started",
											"enum": [
												"manual",
												"on_completion",
												"all_dependent_stages_started",
												"next_stage_starts"
											]
										},
										"next_stage_id": {
											"type": "string",
											"example": null,
											"nullable": true
										}
									}
								},
								"skip": {
									"type": "string",
									"description": "Skip condition",
									"default": "never",
									"example": "on_completion",
									"enum": [
										"never",
										"on_approved_or_approvedwithchanges",
										"on_approved",
										"on_completion"
									]
								},
								"stage_trigger": {
									"type": "object",
									"required": [],
									"properties": {
										"trigger": {
											"type": "json",
											"description": "Nested schema; enter a JSON value."
										},
										"deadline": {
											"type": "json",
											"description": "Nested schema; enter a JSON value."
										}
									}
								},
								"allow_private_comments": {
									"type": "boolean",
									"default": false
								},
								"allow_public_comments": {
									"type": "boolean",
									"default": true
								}
							}
						}
					},
					"active": {
						"type": "boolean",
						"example": true
					},
					"permissions": {
						"type": "object",
						"required": [],
						"properties": {
							"add_stages": {
								"type": "boolean",
								"default": true
							},
							"remove_stages": {
								"type": "boolean",
								"default": true
							},
							"change_stage_name": {
								"type": "boolean",
								"default": true
							},
							"change_stage_trigger": {
								"type": "boolean",
								"default": true
							},
							"change_stage_deadline": {
								"type": "boolean",
								"default": true
							},
							"change_stage_lock_mechanism": {
								"type": "boolean",
								"default": true
							},
							"change_stage_status_calculation": {
								"type": "boolean",
								"default": true
							},
							"change_stage_private_comments_ability": {
								"type": "boolean",
								"default": true
							},
							"change_stage_invitation_message": {
								"type": "boolean",
								"default": true
							},
							"add_reviewers": {
								"type": "boolean",
								"default": true
							},
							"remove_reviewers": {
								"type": "boolean",
								"default": true
							},
							"change_reviewer_roles": {
								"type": "boolean",
								"default": true
							},
							"change_reviewer_notification_preferences": {
								"type": "boolean",
								"default": true
							}
						}
					}
				}
			}
		},
		{
			"tag": "WORKFLOW TEMPLATES",
			"method": "DELETE",
			"path": "/workflowtemplates/{template_id}",
			"value": "deleteWorkflowtemplatesTemplateId",
			"name": "Delete a template",
			"description": "",
			"pathParameters": [
				"template_id"
			],
			"queryParameters": [],
			"parameters": [
				{
					"name": "template_id",
					"in": "path",
					"required": true,
					"description": "Template ID to delete",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
			"operationId": "deleteWorkflowtemplatesTemplateId"
		},
		{
			"tag": "CHECKLIST TEMPLATES",
			"method": "GET",
			"path": "/checklist-templates/{id}",
			"value": "getChecklistTemplate",
			"name": "Get Checklist by ID",
			"description": "Returns a single checklist template for the given ID, including its metadata and elements. A checklist template can contain either sections with nested items or top-level items only. For users without Admin rights, only active checklist templates are returned. The method can be performed by users with create proof permission.",
			"pathParameters": [
				"id"
			],
			"queryParameters": [],
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Checklist Template ID ",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
			"operationId": "getChecklistTemplate"
		},
		{
			"tag": "CHECKLIST TEMPLATES",
			"method": "PUT",
			"path": "/checklist-templates/{id}",
			"value": "putChecklistTemplate",
			"name": "Update checklist by ID",
			"description": "Updates an existing checklist template. * A checklist template can contain either sections with nested items or top-level items only — sections and loose items cannot be mixed. * Provide `id` on items and sections to preserve them — any item or section without an `id` will be treated as new. The method can only be performed by users with Admin rights. Returns updated checklist template ID.",
			"pathParameters": [
				"id"
			],
			"queryParameters": [],
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Checklist template ID to update",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "putChecklistTemplate",
			"bodySchema": {
				"type": "object",
				"properties": {
					"name": {
						"type": "string",
						"example": "Checklist name"
					},
					"description": {
						"type": "string",
						"description": "Checklist description that can be formatted using markdown syntax.",
						"example": "## Markdown formatted checklist\n\nWelcome to the **Project Launch Checklist**!"
					},
					"active": {
						"type": "boolean",
						"default": true,
						"example": true
					},
					"elements": {
						"type": "object",
						"required": [],
						"properties": {
							"sections": {
								"type": "array",
								"items": {
									"type": "json",
									"description": "Nested schema; enter a JSON value."
								}
							}
						}
					}
				},
				"required": [
					"elements"
				],
				"variants": [
					{
						"type": "object",
						"properties": {
							"name": {
								"type": "string",
								"example": "Checklist name"
							},
							"description": {
								"type": "string",
								"description": "Checklist description that can be formatted using markdown syntax.",
								"example": "## Markdown formatted checklist\n\nWelcome to the **Project Launch Checklist**!"
							},
							"active": {
								"type": "boolean",
								"default": true,
								"example": true
							},
							"elements": {
								"type": "object",
								"required": [
									"items"
								],
								"properties": {
									"items": {
										"type": "array",
										"items": {
											"type": "json",
											"description": "Nested schema; enter a JSON value."
										}
									}
								}
							}
						},
						"required": [
							"elements"
						]
					},
					{
						"type": "object",
						"properties": {
							"name": {
								"type": "string",
								"example": "Checklist name"
							},
							"description": {
								"type": "string",
								"description": "Checklist description that can be formatted using markdown syntax.",
								"example": "## Markdown formatted checklist\n\nWelcome to the **Project Launch Checklist**!"
							},
							"active": {
								"type": "boolean",
								"default": true,
								"example": true
							},
							"elements": {
								"type": "object",
								"required": [],
								"properties": {
									"sections": {
										"type": "array",
										"items": {
											"type": "json",
											"description": "Nested schema; enter a JSON value."
										}
									}
								}
							}
						},
						"required": [
							"elements"
						]
					}
				]
			}
		},
		{
			"tag": "CHECKLIST TEMPLATES",
			"method": "DELETE",
			"path": "/checklist-templates/{id}",
			"value": "deleteChecklistTemplate",
			"name": "Delete checklist by ID",
			"description": "Deletes checklist template. The method can only be performed by users with Admin rights.",
			"pathParameters": [
				"id"
			],
			"queryParameters": [],
			"parameters": [
				{
					"name": "id",
					"in": "path",
					"required": true,
					"description": "Checklist template ID to delete",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
			"operationId": "deleteChecklistTemplate"
		},
		{
			"tag": "CHECKLIST TEMPLATES",
			"method": "GET",
			"path": "/checklist-templates",
			"value": "getChecklistTemplatesList",
			"name": "Get Checklist templates",
			"description": "Returns a list of checklist templates. For users without Admin rights, only active checklist templates are returned. The method can be performed by users with create proof permission.",
			"pathParameters": [],
			"queryParameters": [
				"count",
				"page"
			],
			"parameters": [
				{
					"name": "count",
					"in": "query",
					"required": false,
					"description": "Specifies number of records to return with max=100",
					"schema": {
						"type": "integer",
						"default": 50
					}
				},
				{
					"name": "page",
					"in": "query",
					"required": false,
					"description": "Used for pagination, starting at 1",
					"schema": {
						"type": "integer",
						"default": 1
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
			"operationId": "getChecklistTemplatesList"
		},
		{
			"tag": "CHECKLIST TEMPLATES",
			"method": "POST",
			"path": "/checklist-templates",
			"value": "postChecklistTemplate",
			"name": "Create new checklist template",
			"description": "Creates a new checklist template. * A checklist template can contain either sections with nested items or top-level items only — sections and loose items cannot be mixed. * At least one item is required. The method can only be performed by users with Admin rights. Returns created checklist template ID.",
			"pathParameters": [],
			"queryParameters": [],
			"parameters": [],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "postChecklistTemplate",
			"bodySchema": {
				"type": "object",
				"properties": {
					"name": {
						"type": "string",
						"example": "Checklist name"
					},
					"description": {
						"type": "string",
						"description": "Checklist description that can be formatted using markdown syntax.",
						"example": "## Markdown formatted checklist\n\nWelcome to the **Project Launch Checklist**!"
					},
					"active": {
						"type": "boolean",
						"default": true,
						"example": true
					},
					"elements": {
						"type": "object",
						"required": [],
						"properties": {
							"sections": {
								"type": "array",
								"items": {
									"type": "json",
									"description": "Nested schema; enter a JSON value."
								}
							}
						}
					}
				},
				"required": [
					"name",
					"elements"
				],
				"variants": [
					{
						"type": "object",
						"properties": {
							"name": {
								"type": "string",
								"example": "Checklist name"
							},
							"description": {
								"type": "string",
								"description": "Checklist description that can be formatted using markdown syntax.",
								"example": "## Markdown formatted checklist\n\nWelcome to the **Project Launch Checklist**!"
							},
							"active": {
								"type": "boolean",
								"default": true,
								"example": true
							},
							"elements": {
								"type": "object",
								"required": [
									"items"
								],
								"properties": {
									"items": {
										"type": "array",
										"items": {
											"type": "json",
											"description": "Nested schema; enter a JSON value."
										}
									}
								}
							}
						},
						"required": [
							"name",
							"elements"
						]
					},
					{
						"type": "object",
						"properties": {
							"name": {
								"type": "string",
								"example": "Checklist name"
							},
							"description": {
								"type": "string",
								"description": "Checklist description that can be formatted using markdown syntax.",
								"example": "## Markdown formatted checklist\n\nWelcome to the **Project Launch Checklist**!"
							},
							"active": {
								"type": "boolean",
								"default": true,
								"example": true
							},
							"elements": {
								"type": "object",
								"required": [],
								"properties": {
									"sections": {
										"type": "array",
										"items": {
											"type": "json",
											"description": "Nested schema; enter a JSON value."
										}
									}
								}
							}
						},
						"required": [
							"name",
							"elements"
						]
					}
				]
			}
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
			"parameters": [],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "postWebhooks",
			"bodySchema": {
				"type": "object",
				"required": [
					"name",
					"subscription_types",
					"target"
				],
				"properties": {
					"name": {
						"type": "string",
						"example": "Subscription name"
					},
					"target": {
						"type": "string",
						"example": "https://yourpage.com"
					},
					"active": {
						"type": "boolean",
						"default": false,
						"example": true
					},
					"subscription_types": {
						"type": "object",
						"required": [],
						"properties": {
							"proof": {
								"type": "object",
								"required": [],
								"properties": {
									"all": {
										"type": "boolean",
										"example": true
									},
									"created": {
										"type": "boolean",
										"example": true
									},
									"processed": {
										"type": "boolean",
										"example": true
									},
									"changed": {
										"type": "boolean",
										"example": true
									},
									"deleted": {
										"type": "boolean",
										"example": true
									},
									"restored": {
										"type": "boolean",
										"example": true
									},
									"status_change": {
										"type": "boolean",
										"example": true
									},
									"comment_reaction": {
										"type": "boolean",
										"example": true
									},
									"comment": {
										"type": "boolean",
										"example": true
									},
									"decision": {
										"type": "boolean",
										"example": true
									},
									"mentions": {
										"type": "boolean",
										"example": true
									},
									"complete_review": {
										"type": "boolean",
										"example": true
									},
									"first_opened": {
										"type": "boolean",
										"example": true
									},
									"summary": {
										"type": "boolean",
										"description": "Export proof's comments to pdf.",
										"example": true
									},
									"stage_started": {
										"type": "boolean",
										"example": true
									},
									"stage_locked": {
										"type": "boolean",
										"example": true
									},
									"shared": {
										"type": "boolean",
										"example": true
									},
									"stage_deadline_passed": {
										"type": "boolean",
										"example": true
									}
								}
							}
						}
					},
					"webhook_signature_key": {
						"type": "string",
						"description": "Key is used to calculate SHA-256 signature passed in webhook header \"x-ziflow-signature\" for each event. You can either use a key generated by Ziflow or provide your own. It should be max 255 chars, alphanumerical with \"-\" and \" \\ \". Algorithm and example can be found on <a href=\"https://help.ziflow.com/hc/en-us/articles/30725068740244-Webhooks\" target=\"_blank\" rel=\"noopener noreferrer\">Help Page</a>",
						"example": "539b1f11-cf33-493f-9195-20ba22fe3d1e"
					},
					"generate_signature_key": {
						"type": "boolean",
						"description": "Defines if \"webhook_signature_key\" should be generated by Ziflow or not. When set to false and value is not provided, signature won't be calculated and passed in request's header. If true, Ziflow will generate the key which will be used to calculate signature. If you want to use your own key, this field should be set to false. If you set value to true and pass your own key, value will be ignored and generated by Ziflow.",
						"default": false,
						"example": true
					}
				}
			}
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
			"parameters": [
				{
					"name": "subscription_id",
					"in": "path",
					"required": true,
					"description": "Subscription ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "postCustom-propertiesProofsGroups",
			"bodySchema": {
				"type": "object",
				"required": [
					"name"
				],
				"properties": {
					"name": {
						"type": "string",
						"description": "Property group name",
						"example": "Property group name"
					},
					"display_order": {
						"type": "integer",
						"description": "Order of the group. If not provided, by default group will be added as last on the list",
						"example": 2
					},
					"active": {
						"type": "boolean",
						"default": true,
						"example": false
					}
				}
			}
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
			"parameters": [
				{
					"name": "group_id",
					"in": "path",
					"required": true,
					"description": "Custom Property Group ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "group_id",
					"in": "path",
					"required": true,
					"description": "Custom Property Group ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "putCustom-propertiesProofsGroupsGroupId",
			"bodySchema": {
				"type": "object",
				"required": [],
				"properties": {
					"name": {
						"type": "string",
						"description": "Property group name",
						"example": "Property group name"
					},
					"display_order": {
						"type": "integer",
						"description": "Order of the group.",
						"example": 2
					},
					"active": {
						"type": "boolean",
						"default": true,
						"example": false
					}
				}
			}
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
			"parameters": [
				{
					"name": "group_id",
					"in": "path",
					"required": true,
					"description": "Custom Property Group ID to delete",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "group_id",
					"in": "path",
					"required": true,
					"description": "Property group ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "property_id",
					"in": "path",
					"required": true,
					"description": "Property ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "group_id",
					"in": "path",
					"required": true,
					"description": "Property group ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "property_id",
					"in": "path",
					"required": true,
					"description": "Property ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "postCustom-propertiesProofsGroupsGroupIdPropertiesPropertyIdOptions",
			"bodySchema": {
				"type": "object",
				"required": [
					"value"
				],
				"properties": {
					"value": {
						"type": "string",
						"example": "Option name"
					},
					"visible": {
						"type": "boolean",
						"default": false,
						"example": true
					},
					"display_order": {
						"type": "integer",
						"description": "Default is last available number on the list",
						"example": 1
					},
					"color": {
						"type": "string",
						"description": "Possible to set only for multi select list options. Default is null or \"default_color\" from Property's \"field_type\" object",
						"example": "#fcba03",
						"nullable": true
					}
				}
			}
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
			"parameters": [
				{
					"name": "group_id",
					"in": "path",
					"required": true,
					"description": "Property group ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "property_id",
					"in": "path",
					"required": true,
					"description": "Property ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "option_id",
					"in": "path",
					"required": true,
					"description": "Option ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "group_id",
					"in": "path",
					"required": true,
					"description": "Property group ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "property_id",
					"in": "path",
					"required": true,
					"description": "Property ID",
					"schema": {
						"type": "string"
					}
				},
				{
					"name": "option_id",
					"in": "path",
					"required": true,
					"description": "Option ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "putCustom-propertiesProofsGroupsGroupIdPropertiesPropertyIdOptionsOptionId",
			"bodySchema": {
				"type": "object",
				"required": [],
				"properties": {
					"value": {
						"type": "string",
						"example": "Option name"
					},
					"visible": {
						"type": "boolean",
						"example": true
					},
					"display_order": {
						"type": "integer",
						"example": 1
					},
					"color": {
						"type": "string",
						"description": "Possible to update only for multi select list options",
						"example": "#fcba03",
						"nullable": true
					}
				}
			}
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
			"parameters": [],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "putDecision-checklist",
			"bodySchema": {
				"type": "object",
				"required": [],
				"properties": {
					"display_text": {
						"type": "string",
						"default": "Decision checklist",
						"example": "Decision checklist"
					},
					"multiple_selection": {
						"type": "boolean",
						"default": false,
						"example": true
					},
					"mandatory": {
						"type": "boolean",
						"default": false,
						"example": true
					}
				}
			}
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
			"parameters": [],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "postDecision-checklistOptions",
			"bodySchema": {
				"type": "object",
				"required": [],
				"properties": {
					"label": {
						"type": "string",
						"default": "Reason",
						"example": "Wrong branding usage"
					},
					"text_field_available": {
						"type": "boolean",
						"default": false,
						"example": true
					},
					"order": {
						"type": "integer",
						"example": 0
					}
				}
			}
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
			"parameters": [
				{
					"name": "option_id",
					"in": "path",
					"required": true,
					"description": "Option ID ",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "option_id",
					"in": "path",
					"required": true,
					"description": "Option ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "putDecision-checklistOptionsOptionId",
			"bodySchema": {
				"type": "object",
				"required": [],
				"properties": {
					"label": {
						"type": "string",
						"default": "Reason",
						"example": "Wrong branding usage"
					},
					"text_field_available": {
						"type": "boolean",
						"default": false,
						"example": true
					},
					"order": {
						"type": "integer",
						"example": 0
					}
				}
			}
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
			"parameters": [
				{
					"name": "option_id",
					"in": "path",
					"required": true,
					"description": "Option ID to delete",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "putDecision-reasons",
			"bodySchema": {
				"type": "object",
				"required": [],
				"properties": {
					"display_text": {
						"type": "string",
						"default": "Decision reasons",
						"example": "Decision reasons"
					},
					"multiple_selection": {
						"type": "boolean",
						"default": false,
						"example": true
					},
					"mandatory": {
						"type": "boolean",
						"default": false,
						"example": true
					}
				}
			}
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
			"parameters": [],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "postDecision-reasonsOptions",
			"bodySchema": {
				"type": "object",
				"required": [],
				"properties": {
					"label": {
						"type": "string",
						"default": "Reason",
						"example": "Wrong branding usage"
					},
					"text_field_available": {
						"type": "boolean",
						"default": false,
						"example": true
					},
					"order": {
						"type": "integer",
						"example": 0
					}
				}
			}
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
			"parameters": [
				{
					"name": "option_id",
					"in": "path",
					"required": true,
					"description": "Option ID ",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "option_id",
					"in": "path",
					"required": true,
					"description": "Option ID",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": true,
			"bodyRequired": true,
			"operationId": "putDecision-reasonsOptionsOptionId",
			"bodySchema": {
				"type": "object",
				"required": [],
				"properties": {
					"label": {
						"type": "string",
						"default": "Reason",
						"example": "Wrong branding usage"
					},
					"text_field_available": {
						"type": "boolean",
						"default": false,
						"example": true
					},
					"order": {
						"type": "integer",
						"example": 0
					}
				}
			}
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
			"parameters": [
				{
					"name": "option_id",
					"in": "path",
					"required": true,
					"description": "Option ID to delete",
					"schema": {
						"type": "string"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "integration_properties_enabled",
					"in": "query",
					"required": false,
					"description": "Specifies visibility of integration properties on proofs",
					"schema": {
						"type": "boolean",
						"default": false
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "application_key",
					"in": "path",
					"required": true,
					"description": "Specifies application e.g. MONDAY or ASANA. Value can be obtained from GET [/integrations](#tag/INTEGRATIONS/paths/~1integrations/get) response \"application_key\" field.",
					"schema": {
						"type": "string",
						"example": "ASANA"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "application_key",
					"in": "path",
					"required": true,
					"description": "Specifies integration application e.g. MONDAY or ASANA. Value can be obtained from GET /integrations response \"application_key\" field. Must be upper-case.",
					"schema": {
						"type": "string",
						"example": "ASANA"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "application_key",
					"in": "path",
					"required": true,
					"description": "Specifies integration application e.g. MONDAY or ASANA. Value can be obtained from GET /integrations response \"application_key\" field. Must be upper-case",
					"schema": {
						"type": "string",
						"example": "ASANA"
					}
				},
				{
					"name": "key",
					"in": "path",
					"required": true,
					"description": "Specifies application integration group key. Value can be obtained from GET /integrations/{application_key}/property-groups response \"key\" field. Must be upper-case.",
					"schema": {
						"type": "string",
						"example": "ASANA_WORKSPACE_ID_PROJECT_ID_TASK_ID"
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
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
			"parameters": [
				{
					"name": "count",
					"in": "query",
					"required": false,
					"description": "Specifies number of records to return with max=100",
					"schema": {
						"type": "integer",
						"default": 50
					}
				},
				{
					"name": "page",
					"in": "query",
					"required": false,
					"description": "Used for pagination, starting at 1",
					"schema": {
						"type": "integer",
						"default": 1
					}
				}
			],
			"hasBody": false,
			"bodyRequired": false,
			"operationId": "getIntake-forms"
		}
	]
} as const satisfies Record<string, readonly ZiFlowEndpointDefinition[]>;
