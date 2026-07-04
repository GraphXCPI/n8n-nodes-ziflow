import {
	IDataObject,
	IExecuteFunctions,
	IHttpRequestMethods,
	IHttpRequestOptions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
	NodeConnectionTypes,
	NodeOperationError,
} from 'n8n-workflow';

function parseJsonObject(rawValue: unknown, fieldName: string): IDataObject {
	if (rawValue === undefined || rawValue === null || rawValue === '') return {};
	const parsed = typeof rawValue === 'string' ? JSON.parse(rawValue) : rawValue;
	if (typeof parsed !== 'object' || Array.isArray(parsed) || parsed === null) {
		throw new Error(`${fieldName} must be a JSON object`);
	}
	return parsed as IDataObject;
}

export class ZiFlowApiRequest implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'ZiFlow API Request',
		name: 'ziFlowApiRequest',
		icon: { light: 'file:ziflow.svg', dark: 'file:ziflow.dark.svg' },
		group: ['transform'],
		version: 1,
		usableAsTool: true,
		subtitle: '={{$parameter["method"] + " " + $parameter["path"]}}',
		description: 'Make an authenticated request to any ZiFlow API endpoint.',
		defaults: { name: 'ZiFlow API Request' },
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'ziFlowApi', required: true }],
		properties: [
			{
				displayName: 'Method',
				name: 'method',
				type: 'options',
				options: [
					{ name: 'DELETE', value: 'DELETE' },
					{ name: 'GET', value: 'GET' },
					{ name: 'PATCH', value: 'PATCH' },
					{ name: 'POST', value: 'POST' },
					{ name: 'PUT', value: 'PUT' },
				],
				default: 'GET',
			},
			{
				displayName: 'Path',
				name: 'path',
				type: 'string',
				default: '/v1/proofs',
				description:
					'ZiFlow API path. Include /v1 for normal API endpoints; use /scim/v2/Users for SCIM endpoints.',
				required: true,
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
				description: 'Optional request body as a JSON object',
			},
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const credentials = await this.getCredentials('ziFlowApi');
		const baseUrl = (credentials.baseUrl as string).replace(/\/$/, '');
				const returnData: IDataObject[] = [];

		for (let itemIndex = 0; itemIndex < this.getInputData().length; itemIndex++) {
			try {
				const method = this.getNodeParameter('method', itemIndex) as IHttpRequestMethods;
				const rawPath = this.getNodeParameter('path', itemIndex) as string;
				const normalizedPath = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
				const queryParameters = parseJsonObject(
					this.getNodeParameter('queryParametersJson', itemIndex, '{}'),
					'Query Parameters',
				);
				const body = parseJsonObject(
					this.getNodeParameter('bodyJson', itemIndex, '{}'),
					'Request Body',
				);

				const requestOptions: IHttpRequestOptions = {
					method,
					url: `${baseUrl}${normalizedPath}`,
					headers: { 'Content-Type': 'application/json' },
					json: true,
				};
				if (Object.keys(queryParameters).length > 0) requestOptions.qs = queryParameters;
				if (Object.keys(body).length > 0) requestOptions.body = body;

				const responseData = await this.helpers.httpRequestWithAuthentication.call(this, 'ziFlowApi', requestOptions);
				if (Array.isArray(responseData)) returnData.push(...responseData);
				else if (typeof responseData === 'object' && responseData !== null) {
					returnData.push(responseData as IDataObject);
				} else returnData.push({ response: responseData });
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({ error: error instanceof Error ? error.message : String(error) });
					continue;
				}
				throw new NodeOperationError(
					this.getNode(),
					error instanceof Error ? error.message : String(error),
					{ itemIndex },
				);
			}
		}

		return [this.helpers.returnJsonArray(returnData)];
	}
}
