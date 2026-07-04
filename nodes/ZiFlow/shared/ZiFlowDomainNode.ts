import {
	IDataObject,
	IExecuteFunctions,
	IHttpRequestOptions,
	INodeExecutionData,
	INodeProperties,
	INodeTypeDescription,
	NodeConnectionTypes,
	NodeOperationError,
} from 'n8n-workflow';

import type { ZiFlowEndpointDefinition } from './ZiFlowOpenApiContract';

export interface ZiFlowDomainNodeConfig {
	displayName: string;
	name: string;
	description: string;
	endpoints: readonly ZiFlowEndpointDefinition[];
}

function parseJsonObject(rawValue: unknown, fieldName: string): IDataObject {
	if (rawValue === undefined || rawValue === null || rawValue === '') {
		return {};
	}

	const parsed = typeof rawValue === 'string' ? JSON.parse(rawValue) : rawValue;
	if (typeof parsed !== 'object' || Array.isArray(parsed) || parsed === null) {
		throw new Error(`${fieldName} must be a JSON object`);
	}

	return parsed as IDataObject;
}

function buildPath(endpoint: ZiFlowEndpointDefinition, pathParameters: IDataObject): string {
	return endpoint.path.replace(/\{([^}]+)\}/g, (_match, parameterName: string) => {
		const value = pathParameters[parameterName];
		if (value === undefined || value === null || value === '') {
			throw new Error(
				`Missing path parameter "${parameterName}" for ${endpoint.method} ${endpoint.path}`,
			);
		}

		return encodeURIComponent(String(value));
	});
}

export function buildZiFlowDomainDescription(
	config: ZiFlowDomainNodeConfig,
): INodeTypeDescription {
	const operationOptions = config.endpoints.map((endpoint) => ({
		name: endpoint.name,
		value: endpoint.value,
		description: [
			`${endpoint.method} /v1${endpoint.path}`,
			endpoint.pathParameters.length > 0
				? `Path params: ${endpoint.pathParameters.join(', ')}`
				: '',
			endpoint.queryParameters.length > 0
				? `Query params: ${endpoint.queryParameters.join(', ')}`
				: '',
			endpoint.description,
		]
			.filter(Boolean)
			.join(' | '),
	}));

	const properties: INodeProperties[] = [
		{
			displayName: 'Operation',
			name: 'operation',
			type: 'options',
			noDataExpression: true,
			options: operationOptions,
			default: config.endpoints.length > 0 ? config.endpoints[0].value : '',
			description:
				'ZiFlow API operation to run. Tooltips include the HTTP method, endpoint, and expected parameters.',
		},
		{
			displayName: 'Path Parameters',
			name: 'pathParametersJson',
			type: 'json',
			default: '{}',
			description:
				'JSON object for endpoint path placeholders, for example {"ID":"proof-id"} or {"proof_id":"proof-id","stage_id":"stage-id"}',
		},
		{
			displayName: 'Query Parameters',
			name: 'queryParametersJson',
			type: 'json',
			default: '{}',
			description: 'Optional query string parameters as a JSON object',
		},
		{
			displayName: 'Request Body',
			name: 'bodyJson',
			type: 'json',
			default: '{}',
			description:
				'JSON body for POST and PUT operations. Leave as {} for endpoints that do not require a body.',
		},
	];

	return {
		displayName: config.displayName,
		name: config.name,
		icon: { light: 'file:ziflow.svg', dark: 'file:ziflow.dark.svg' },
		group: ['transform'],
		version: 1,
		usableAsTool: true,
		subtitle: '={{$parameter["operation"]}}',
		description: config.description,
		defaults: {
			name: config.displayName,
		},
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'ziFlowApi',
				required: true,
			},
		],
		properties,
	};
}

export async function executeZiFlowDomainOperation(
	context: IExecuteFunctions,
	endpoints: readonly ZiFlowEndpointDefinition[],
): Promise<INodeExecutionData[][]> {
	const items = context.getInputData();
	const credentials = await context.getCredentials('ziFlowApi');
	const baseUrl = (credentials.baseUrl as string).replace(/\/$/, '');
		const returnData: IDataObject[] = [];

	for (let itemIndex = 0; itemIndex < items.length; itemIndex++) {
		try {
			const operation = context.getNodeParameter('operation', itemIndex) as string;
			const endpoint = endpoints.find((candidate) => candidate.value === operation);
			if (!endpoint) {
				throw new Error(`Unsupported ZiFlow operation: ${operation}`);
			}

			const pathParameters = parseJsonObject(
				context.getNodeParameter('pathParametersJson', itemIndex, '{}'),
				'Path Parameters',
			);
			const queryParameters = parseJsonObject(
				context.getNodeParameter('queryParametersJson', itemIndex, '{}'),
				'Query Parameters',
			);
			const body = parseJsonObject(
				context.getNodeParameter('bodyJson', itemIndex, '{}'),
				'Request Body',
			);
			const requestPath = buildPath(endpoint, pathParameters);

			const requestOptions: IHttpRequestOptions = {
				method: endpoint.method,
				url: `${baseUrl}/v1${requestPath}`,
				headers: {
					'Content-Type': 'application/json',
				},
				json: true,
			};

			if (Object.keys(queryParameters).length > 0) {
				requestOptions.qs = queryParameters;
			}

			if (endpoint.hasBody || Object.keys(body).length > 0) {
				requestOptions.body = body;
			}

			const responseData = await context.helpers.httpRequestWithAuthentication.call(context, 'ziFlowApi', requestOptions);
			if (Array.isArray(responseData)) {
				returnData.push(...responseData);
			} else if (typeof responseData === 'object' && responseData !== null) {
				returnData.push(responseData as IDataObject);
			} else {
				returnData.push({ response: responseData });
			}
		} catch (error) {
			if (context.continueOnFail()) {
				returnData.push({
					error: error instanceof Error ? error.message : String(error),
				});
				continue;
			}

			throw new NodeOperationError(
				context.getNode(),
				error instanceof Error ? error.message : String(error),
				{ itemIndex },
			);
		}
	}

	return [context.helpers.returnJsonArray(returnData)];
}
