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

import type {
	ZiFlowEndpointDefinition,
	ZiFlowParameterDefinition,
	ZiFlowSchemaDefinition,
} from './ZiFlowOpenApiContract';

export interface ZiFlowDomainNodeConfig {
	displayName: string;
	name: string;
	description: string;
	endpoints: readonly ZiFlowEndpointDefinition[];
}

type JsonValue = IDataObject | IDataObject[] | string | number | boolean | null;

function parseJsonValue(rawValue: unknown, fieldName: string): JsonValue {
	if (rawValue === undefined || rawValue === null || rawValue === '') return {};
	void fieldName;
	return (typeof rawValue === 'string' ? JSON.parse(rawValue) : rawValue) as JsonValue;
}

function parseJsonObject(rawValue: unknown, fieldName: string): IDataObject {
	const parsed = parseJsonValue(rawValue, fieldName);
	if (typeof parsed !== 'object' || Array.isArray(parsed) || parsed === null) {
		throw new Error(`${fieldName} must be a JSON object`);
	}

	return parsed;
}

function displayName(value: string): string {
	return value
		.replace(/([a-z0-9])([A-Z])/g, '$1 $2')
		.replace(/[_-]/g, ' ')
		.replace(/\b\w/g, (character: string) => character.toUpperCase());
}

function conciseDescription(value: string | undefined, fallback: string): string {
	const description = (value || fallback).replace(/\s+/g, ' ').trim();
	return description.length > 500 ? `${description.slice(0, 497)}...` : description;
}

function parameterFieldName(location: 'path' | 'query', name: string): string {
	return `${location}_${name.replace(/[^a-zA-Z0-9_]/g, '_')}`;
}

function operationDisplay(endpoint: ZiFlowEndpointDefinition): { show: { operation: string[] } } {
	return { show: { operation: [endpoint.value] } };
}

function schemaDefault(schema: ZiFlowSchemaDefinition): unknown {
	if (schema.default !== undefined) return schema.default;
	if (schema.type === 'boolean') return false;
	if (schema.type === 'number' || schema.type === 'integer') return 0;
	if (schema.type === 'array') return '[]';
	if (schema.type === 'object' || schema.type === 'json') return '{}';
	return '';
}

function primitiveProperty(
	name: string,
	schema: ZiFlowSchemaDefinition,
	required: boolean,
): INodeProperties {
	const property: INodeProperties = {
		displayName: displayName(name),
		name,
		type: 'string',
		default: schemaDefault(schema) as string,
		description: conciseDescription(schema.description, `ZiFlow ${displayName(name)} value`),
	};

	if (required) property.required = true;
	if (schema.enum?.length) {
		property.type = 'options';
		property.options = schema.enum.map((value) => ({
			name: String(value),
			value: value as string | number | boolean,
		}));
		property.default = (schema.default ?? schema.enum[0]) as string | number | boolean;
		return property;
	}
	if (schema.type === 'boolean') property.type = 'boolean';
	if (schema.type === 'integer' || schema.type === 'number') property.type = 'number';
	if (schema.format === 'date' || schema.format === 'date-time') property.type = 'dateTime';
	if (schema.type === 'json' || schema.type === 'object' || schema.type === 'array') {
		property.type = 'json';
	}

	return property;
}

function schemaProperty(
	name: string,
	schema: ZiFlowSchemaDefinition,
	required: boolean,
	depth = 0,
): INodeProperties {
	if (depth >= 4 || schema.type === 'json' || schema.additionalProperties) {
		return primitiveProperty(name, { ...schema, type: 'json' }, required);
	}

	if (schema.type === 'object') {
		const values = Object.entries(schema.properties || {})
			.map(([childName, childSchema]) =>
				schemaProperty(childName, childSchema, schema.required?.includes(childName) || false, depth + 1),
			)
			.sort((left, right) => left.displayName.localeCompare(right.displayName));
		if (values.length === 0) return primitiveProperty(name, { ...schema, type: 'json' }, required);

		const property: INodeProperties = {
			displayName: displayName(name),
			name,
			type: 'fixedCollection',
			default: {},
			placeholder: `Add ${displayName(name)}`,
			description: conciseDescription(schema.description, `Fields for ${displayName(name)}`),
			typeOptions: { multipleValues: false },
			options: [{ name: 'values', displayName: displayName(name), values }],
		};
		if (required) property.required = true;
		return property;
	}

	if (schema.type === 'array') {
		if (schema.items?.type === 'object' && depth < 3) {
			const values = Object.entries(schema.items.properties || {})
				.map(([childName, childSchema]) =>
					schemaProperty(childName, childSchema, schema.items?.required?.includes(childName) || false, depth + 1),
				)
				.sort((left, right) => left.displayName.localeCompare(right.displayName));
			if (values.length > 0) {
				const property: INodeProperties = {
					displayName: displayName(name),
					name,
					type: 'fixedCollection',
					default: {},
					placeholder: `Add ${displayName(name)} Item`,
					description: conciseDescription(schema.description, `One or more ${displayName(name)} items`),
					typeOptions: { multipleValues: true },
					options: [{ name: 'items', displayName: 'Item', values }],
				};
				if (required) property.required = true;
				return property;
			}
		}

		if (schema.items?.enum?.length) {
			const property: INodeProperties = {
				displayName: displayName(name),
				name,
				type: 'multiOptions',
				default: [],
				options: schema.items.enum.map((value) => ({
					name: String(value),
					value: value as string | number | boolean,
				})),
				description: conciseDescription(schema.description, `Values for ${displayName(name)}`),
			};
			if (required) property.required = true;
			return property;
		}

		return primitiveProperty(name, { ...schema, type: 'json' }, required);
	}

	return primitiveProperty(name, schema, required);
}

function pathProperty(
	endpoint: ZiFlowEndpointDefinition,
	parameter: ZiFlowParameterDefinition,
): INodeProperties {
	return {
		...schemaProperty(parameterFieldName('path', parameter.name), parameter.schema, true),
		displayName: displayName(parameter.name),
		description: conciseDescription(parameter.description, `Path value for ${parameter.name}`),
		displayOptions: operationDisplay(endpoint),
	};
}

function queryProperty(parameter: ZiFlowParameterDefinition): INodeProperties {
	return {
		...schemaProperty(parameter.name, parameter.schema, parameter.required),
		displayName: displayName(parameter.name),
		description: conciseDescription(parameter.description, `Query value for ${parameter.name}`),
	};
}

function buildNativeProperties(endpoints: readonly ZiFlowEndpointDefinition[]): INodeProperties[] {
	const properties: INodeProperties[] = [];
	for (const endpoint of endpoints) {
		const displayOptions = operationDisplay(endpoint);
		for (const parameter of endpoint.parameters.filter((candidate) => candidate.in === 'path')) {
			properties.push(pathProperty(endpoint, parameter));
		}

		const queryValues = endpoint.parameters
			.filter((candidate) => candidate.in === 'query')
			.map(queryProperty)
			.sort((left, right) => left.displayName.localeCompare(right.displayName));
		if (queryValues.length > 0) {
			properties.push({
				displayName: 'Query Parameters',
				name: 'queryParameters',
				type: 'collection',
				default: {},
				placeholder: 'Add Parameter',
				options: queryValues,
				description: 'Optional query-string filters and paging controls for this operation',
				displayOptions: {
					...displayOptions,
					show: { ...displayOptions.show, parameterInputMode: ['fields'] },
				},
			});
		}

		if (!endpoint.hasBody || !endpoint.bodySchema) continue;
		if (endpoint.bodySchema.type === 'array') {
			const bodyItems = schemaProperty('bodyItems', endpoint.bodySchema, endpoint.bodyRequired);
			properties.push({
				...bodyItems,
				displayName: 'Body Items',
				displayOptions: {
					...displayOptions,
					show: { ...displayOptions.show, bodyInputMode: ['fields'] },
				},
			});
			continue;
		}

		const bodyValues = Object.entries(endpoint.bodySchema.properties || {})
			.map(([name, schema]) =>
				schemaProperty(name, schema, endpoint.bodySchema?.required?.includes(name) || false),
			)
			.sort((left, right) => left.displayName.localeCompare(right.displayName));
		properties.push({
			displayName: 'Body Fields',
			name: 'bodyFields',
			type: 'fixedCollection',
			default: {},
			...(endpoint.bodyRequired ? { required: true } : {}),
			placeholder: 'Add Body Fields',
			typeOptions: { multipleValues: false },
			options: [{ name: 'values', displayName: 'Fields', values: bodyValues }],
			description: 'Native request-body fields generated from the official ZiFlow API contract',
			displayOptions: {
				...displayOptions,
				show: { ...displayOptions.show, bodyInputMode: ['fields'] },
			},
		});
	}

	return properties;
}

export function buildZiFlowDomainDescription(
	config: ZiFlowDomainNodeConfig,
): INodeTypeDescription {
	const operationOptions = config.endpoints.map((endpoint) => ({
		name: endpoint.name,
		value: endpoint.value,
		description: conciseDescription(
			[`${endpoint.method} /v1${endpoint.path}`, endpoint.description].filter(Boolean).join(' | '),
			`${endpoint.method} /v1${endpoint.path}`,
		),
		action: endpoint.name,
	}));
	const operationsWithBodies = config.endpoints
		.filter((endpoint) => endpoint.hasBody)
		.map((endpoint) => endpoint.value);

	const properties: INodeProperties[] = [
		{
			displayName: 'Operation',
			name: 'operation',
			type: 'options',
			noDataExpression: true,
			options: operationOptions,
			default: config.endpoints.length > 0 ? config.endpoints[0].value : '',
			description: 'ZiFlow API operation to run',
		},
		{
			displayName: 'Parameter Input',
			name: 'parameterInputMode',
			type: 'options',
			options: [
				{ name: 'Native Fields', value: 'fields' },
				{ name: 'Advanced JSON', value: 'json' },
			],
			default: 'fields',
			description: 'Use native fields for guided setup or JSON for advanced and forward-compatible requests',
		},
		...buildNativeProperties(config.endpoints),
		{
			displayName: 'Path Parameters',
			name: 'pathParametersJson',
			type: 'json',
			default: '{}',
			description: 'Advanced JSON object for endpoint path placeholders',
			displayOptions: { show: { parameterInputMode: ['json'] } },
		},
		{
			displayName: 'Query Parameters',
			name: 'queryParametersJson',
			type: 'json',
			default: '{}',
			description: 'Advanced query-string parameters as a JSON object',
			displayOptions: { show: { parameterInputMode: ['json'] } },
		},
		{
			displayName: 'Body Input',
			name: 'bodyInputMode',
			type: 'options',
			options: [
				{ name: 'Native Fields', value: 'fields' },
				{ name: 'Advanced JSON', value: 'json' },
			],
			default: 'fields',
			description: 'Use generated request fields or supply the complete request body as JSON',
			displayOptions: { show: { operation: operationsWithBodies } },
		},
		{
			displayName: 'Request Body',
			name: 'bodyJson',
			type: 'json',
			default: '{}',
			description: 'Advanced JSON request body',
			displayOptions: { show: { bodyInputMode: ['json'], operation: operationsWithBodies } },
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
		defaults: { name: config.displayName },
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'ziFlowApi', required: true }],
		properties,
	};
}

function hasOwnParameter(context: IExecuteFunctions, name: string): boolean {
	return Object.prototype.hasOwnProperty.call(context.getNode().parameters, name);
}

function parameterMode(context: IExecuteFunctions): 'fields' | 'json' {
	if (hasOwnParameter(context, 'parameterInputMode')) {
		return context.getNodeParameter('parameterInputMode', 0, 'fields') as 'fields' | 'json';
	}
	return hasOwnParameter(context, 'pathParametersJson') || hasOwnParameter(context, 'queryParametersJson')
		? 'json'
		: 'fields';
}

function bodyMode(context: IExecuteFunctions): 'fields' | 'json' {
	if (hasOwnParameter(context, 'bodyInputMode')) {
		return context.getNodeParameter('bodyInputMode', 0, 'fields') as 'fields' | 'json';
	}
	return hasOwnParameter(context, 'bodyJson') ? 'json' : 'fields';
}

function unwrapBySchema(value: unknown, schema: ZiFlowSchemaDefinition | undefined): unknown {
	if (value === undefined || value === null || !schema) return value;
	if (schema.type === 'json') return parseJsonValue(value, 'JSON field');
	if (schema.type === 'object') {
		const source = (value as IDataObject).values ?? value;
		if (typeof source !== 'object' || source === null || Array.isArray(source)) return source;
		const result: IDataObject = {};
		for (const [key, childValue] of Object.entries(source as IDataObject)) {
			if (childValue === '' || childValue === undefined) continue;
			result[key] = unwrapBySchema(childValue, schema.properties?.[key]) as IDataObject[string];
		}
		return result;
	}
	if (schema.type === 'array') {
		if (typeof value === 'string') return parseJsonValue(value, 'Array field');
		const source = Array.isArray(value) ? value : (value as IDataObject).items;
		if (!Array.isArray(source)) return [];
		return source.map((item) => unwrapBySchema(item, schema.items));
	}
	return value;
}

function buildPath(endpoint: ZiFlowEndpointDefinition, pathParameters: IDataObject): string {
	return endpoint.path.replace(/\{([^}]+)\}/g, (_match, parameterName: string) => {
		const value = pathParameters[parameterName];
		if (value === undefined || value === null || value === '') {
			throw new Error(`Missing path parameter "${parameterName}" for ${endpoint.method} ${endpoint.path}`);
		}
		return encodeURIComponent(String(value));
	});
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
			if (!endpoint) throw new Error(`Unsupported ZiFlow operation: ${operation}`);

			let pathParameters: IDataObject;
			let queryParameters: IDataObject;
			if (parameterMode(context) === 'json') {
				pathParameters = parseJsonObject(
					context.getNodeParameter('pathParametersJson', itemIndex, '{}'),
					'Path Parameters',
				);
				queryParameters = parseJsonObject(
					context.getNodeParameter('queryParametersJson', itemIndex, '{}'),
					'Query Parameters',
				);
			} else {
				pathParameters = {};
				for (const parameter of endpoint.parameters.filter((candidate) => candidate.in === 'path')) {
					pathParameters[parameter.name] = context.getNodeParameter(
						parameterFieldName('path', parameter.name),
						itemIndex,
					);
				}
				queryParameters = context.getNodeParameter('queryParameters', itemIndex, {}) as IDataObject;
			}

			let body: JsonValue = {};
			let shouldSendBody = endpoint.hasBody;
			if (endpoint.hasBody) {
				if (bodyMode(context) === 'json') {
					body = parseJsonValue(context.getNodeParameter('bodyJson', itemIndex, '{}'), 'Request Body');
				} else if (endpoint.bodySchema?.type === 'array') {
					body = unwrapBySchema(
						context.getNodeParameter('bodyItems', itemIndex, {}),
						endpoint.bodySchema,
					) as JsonValue;
				} else {
					body = unwrapBySchema(
						context.getNodeParameter('bodyFields', itemIndex, {}),
						endpoint.bodySchema,
					) as JsonValue;
				}
			} else if (bodyMode(context) === 'json' && hasOwnParameter(context, 'bodyJson')) {
				body = parseJsonValue(context.getNodeParameter('bodyJson', itemIndex, '{}'), 'Request Body');
				shouldSendBody = Array.isArray(body)
					? body.length > 0
					: typeof body === 'object' && body !== null
						? Object.keys(body).length > 0
						: body !== '' && body !== null;
			}

			const requestOptions: IHttpRequestOptions = {
				method: endpoint.method,
				url: `${baseUrl}/v1${buildPath(endpoint, pathParameters)}`,
				headers: { 'Content-Type': 'application/json' },
				json: true,
			};
			if (Object.keys(queryParameters).length > 0) requestOptions.qs = queryParameters;
			if (shouldSendBody) requestOptions.body = body;

			const responseData = await context.helpers.httpRequestWithAuthentication.call(
				context,
				'ziFlowApi',
				requestOptions,
			);
			if (Array.isArray(responseData)) returnData.push(...responseData);
			else if (typeof responseData === 'object' && responseData !== null) returnData.push(responseData as IDataObject);
			else returnData.push({ response: responseData });
		} catch (error) {
			if (context.continueOnFail()) {
				returnData.push({ error: error instanceof Error ? error.message : String(error) });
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
