#!/usr/bin/env node

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..');
const contractsRoot = path.join(repoRoot, 'contracts');
const openApiPath = path.join(contractsRoot, 'openapi.json');
const generatedContractPath = path.join(
	repoRoot,
	'nodes/ZiFlow/shared/ZiFlowOpenApiContract.ts',
);
const mappingPath = path.join(repoRoot, 'docs/API_CONTRACT_MAPPING.md');

const HTTP_METHODS = ['get', 'post', 'put', 'patch', 'delete'];
const DOMAIN_ORDER = ['proofs', 'folders', 'comments', 'people', 'templates', 'webhooks', 'admin'];
const DOMAIN_NAMES = {
	proofs: 'ZiFlow Proofs',
	folders: 'ZiFlow Folders',
	comments: 'ZiFlow Comments',
	people: 'ZiFlow People',
	templates: 'ZiFlow Templates',
	webhooks: 'ZiFlow Webhooks',
	admin: 'ZiFlow Admin',
};

function readJson(filePath) {
	return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function decodePointerPart(value) {
	return value.replaceAll('~1', '/').replaceAll('~0', '~');
}

function readPointer(document, fragment) {
	if (!fragment || fragment === '#') return document;
	return fragment
		.replace(/^#\/?/, '')
		.split('/')
		.filter(Boolean)
		.map(decodePointerPart)
		.reduce((value, key) => value?.[key], document);
}

function normalizeDocumentPath(referencePath, currentDocument) {
	if (!referencePath) return currentDocument;
	if (referencePath.endsWith('openapi.json')) return 'openapi.json';

	const currentDirectory = path.posix.dirname(currentDocument);
	return path.posix.normalize(path.posix.join(currentDirectory, referencePath));
}

function loadDocuments() {
	const documents = new Map([['openapi.json', readJson(openApiPath)]]);
	const schemaRoot = path.join(contractsRoot, 'schemas');
	for (const fileName of fs.readdirSync(schemaRoot).filter((name) => name.endsWith('.json'))) {
		documents.set(`schemas/${fileName}`, readJson(path.join(schemaRoot, fileName)));
	}
	return documents;
}

function resolveReference(reference, currentDocument, documents) {
	const [referencePath, fragment = ''] = reference.split('#');
	const documentName = normalizeDocumentPath(referencePath, currentDocument);
	const document = documents.get(documentName);
	if (!document) throw new Error(`Missing contract document for ${reference} from ${currentDocument}`);
	const value = readPointer(document, fragment ? `#${fragment}` : '');
	if (value === undefined) throw new Error(`Missing contract pointer ${reference} from ${currentDocument}`);
	return { value, documentName, identity: `${documentName}#${fragment}` };
}

function mergeObjectSchemas(schemas) {
	const merged = { type: 'object', properties: {}, required: [] };
	for (const schema of schemas) {
		if (!schema || typeof schema !== 'object') continue;
		Object.assign(merged.properties, schema.properties || {});
		merged.required.push(...(schema.required || []));
		for (const [key, value] of Object.entries(schema)) {
			if (!['properties', 'required', 'type'].includes(key) && merged[key] === undefined) {
				merged[key] = value;
			}
		}
	}
	merged.required = [...new Set(merged.required)];
	return merged;
}

function normalizeSchema(schema, currentDocument, documents, state = {}) {
	const depth = state.depth || 0;
	const seen = state.seen || new Set();
	if (!schema || typeof schema !== 'object') return { type: 'json' };
	if (depth > 7) return { type: 'json', description: 'Nested schema; enter a JSON value.' };

	if (schema.$ref) {
		const resolved = resolveReference(schema.$ref, currentDocument, documents);
		if (seen.has(resolved.identity)) {
			return { type: 'json', description: 'Recursive schema; enter a JSON value.' };
		}
		const nextSeen = new Set(seen);
		nextSeen.add(resolved.identity);
		return normalizeSchema(resolved.value, resolved.documentName, documents, {
			depth: depth + 1,
			seen: nextSeen,
		});
	}

	if (Array.isArray(schema.allOf)) {
		return mergeObjectSchemas(
			schema.allOf.map((entry) => normalizeSchema(entry, currentDocument, documents, {
				depth: depth + 1,
				seen: new Set(seen),
			})),
		);
	}

	const variants = schema.oneOf || schema.anyOf;
	if (Array.isArray(variants)) {
		const normalizedVariants = variants.map((entry) => normalizeSchema(
			entry,
			currentDocument,
			documents,
			{ depth: depth + 1, seen: new Set(seen) },
		));
		const merged = mergeObjectSchemas(normalizedVariants);
		merged.variants = normalizedVariants;
		if (schema.description) merged.description = schema.description;
		return merged;
	}

	const inferredType = schema.type || (schema.properties ? 'object' : schema.items ? 'array' : 'string');
	const normalized = { type: inferredType };
	for (const key of [
		'title',
		'description',
		'format',
		'default',
		'example',
		'minimum',
		'maximum',
		'minLength',
		'maxLength',
		'nullable',
	]) {
		if (schema[key] !== undefined) normalized[key] = schema[key];
	}
	if (Array.isArray(schema.enum)) normalized.enum = schema.enum;

	if (inferredType === 'object') {
		normalized.required = Array.isArray(schema.required) ? schema.required : [];
		normalized.properties = {};
		for (const [propertyName, propertySchema] of Object.entries(schema.properties || {})) {
			if (propertySchema.readOnly) continue;
			normalized.properties[propertyName] = normalizeSchema(
				propertySchema,
				currentDocument,
				documents,
				{ depth: depth + 1, seen: new Set(seen) },
			);
		}
		if (schema.additionalProperties) normalized.additionalProperties = true;
	}

	if (inferredType === 'array') {
		normalized.items = normalizeSchema(schema.items || {}, currentDocument, documents, {
			depth: depth + 1,
			seen: new Set(seen),
		});
	}

	return normalized;
}

function parseExistingAssignments() {
	if (!fs.existsSync(generatedContractPath)) return new Map();
	const source = fs.readFileSync(generatedContractPath, 'utf8');
	const match = source.match(/export const ziflowEndpointsByDomain = (\{[\s\S]*\}) as const/);
	if (!match) return new Map();
	const existing = JSON.parse(match[1]);
	const assignments = new Map();
	for (const [domain, endpoints] of Object.entries(existing)) {
		for (const endpoint of endpoints) {
			assignments.set(`${endpoint.method} ${endpoint.path}`, {
				domain,
				value: endpoint.value,
			});
		}
	}
	return assignments;
}

function inferDomain(endpoint) {
	if (endpoint.path.includes('/comments') || endpoint.path.startsWith('/comment-labels')) return 'comments';
	if (endpoint.path.startsWith('/proofs')) return 'proofs';
	if (endpoint.path.startsWith('/folders')) return 'folders';
	if (/^\/(users|contacts|guests|scim\/)/.test(endpoint.path)) return 'people';
	if (/^\/(workflowtemplates|checklist-templates)/.test(endpoint.path)) return 'templates';
	if (endpoint.path.startsWith('/webhooks')) return 'webhooks';
	return 'admin';
}

function operationValue(operationId, method, endpointPath) {
	if (operationId) {
		return operationId.replace(/[^a-zA-Z0-9]+(.)/g, (_match, character) => character.toUpperCase());
	}
	return `${method.toLowerCase()}${endpointPath}`.replace(/[^a-zA-Z0-9]+(.)/g, (_match, character) => character.toUpperCase());
}

function operationName(operation, method, endpointPath) {
	return operation.summary || operation.operationId || `${method} ${endpointPath}`;
}

function resolveParameter(parameter, documents) {
	if (!parameter.$ref) return parameter;
	return resolveReference(parameter.$ref, 'openapi.json', documents).value;
}

function buildEndpointDefinitions(openApi, documents) {
	const existingAssignments = parseExistingAssignments();
	const domains = Object.fromEntries(DOMAIN_ORDER.map((domain) => [domain, []]));

	for (const [endpointPath, pathItem] of Object.entries(openApi.paths || {})) {
		for (const methodName of HTTP_METHODS) {
			const operation = pathItem[methodName];
			if (!operation) continue;
			const method = methodName.toUpperCase();
			const key = `${method} ${endpointPath}`;
			const existing = existingAssignments.get(key);
			const parameters = [...(pathItem.parameters || []), ...(operation.parameters || [])]
				.map((parameter) => resolveParameter(parameter, documents))
				.map((parameter) => ({
					name: parameter.name,
					in: parameter.in,
					required: Boolean(parameter.required),
					description: parameter.description || '',
					schema: normalizeSchema(parameter.schema || {}, 'openapi.json', documents),
				}));

			let bodySchema;
			let bodyRequired = false;
			if (operation.requestBody) {
				const requestBody = resolveParameter(operation.requestBody, documents);
				const content = requestBody.content || {};
				const media = content['application/json'] || content['application/x-www-form-urlencoded'] || Object.values(content)[0];
				if (media?.schema) bodySchema = normalizeSchema(media.schema, 'openapi.json', documents);
				bodyRequired = Boolean(requestBody.required);
			}

			const endpoint = {
				tag: operation.tags?.[0] || 'OTHER',
				method,
				path: endpointPath,
				value: existing?.value || operationValue(operation.operationId, method, endpointPath),
				name: operationName(operation, method, endpointPath),
				description: String(operation.description || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(),
				pathParameters: parameters.filter((parameter) => parameter.in === 'path').map((parameter) => parameter.name),
				queryParameters: parameters.filter((parameter) => parameter.in === 'query').map((parameter) => parameter.name),
				parameters,
				hasBody: Boolean(operation.requestBody),
				bodyRequired,
				operationId: operation.operationId || '',
			};
			if (bodySchema) endpoint.bodySchema = bodySchema;
			const domain = existing?.domain || inferDomain(endpoint);
			domains[domain].push(endpoint);
		}
	}

	return domains;
}

function generateTypeScript(domains, openApi, sourceHash) {
	return `export interface ZiFlowSchemaDefinition {
\ttype: string;
\ttitle?: string;
\tdescription?: string;
\tformat?: string;
\tdefault?: unknown;
\texample?: unknown;
\tenum?: unknown[];
\tminimum?: number;
\tmaximum?: number;
\tminLength?: number;
\tmaxLength?: number;
\tnullable?: boolean;
\trequired?: string[];
\tproperties?: Record<string, ZiFlowSchemaDefinition>;
\titems?: ZiFlowSchemaDefinition;
\tvariants?: ZiFlowSchemaDefinition[];
\tadditionalProperties?: boolean;
}

export interface ZiFlowParameterDefinition {
\tname: string;
\tin: string;
\trequired: boolean;
\tdescription: string;
\tschema: ZiFlowSchemaDefinition;
}

export interface ZiFlowEndpointDefinition {
\ttag: string;
\tmethod: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
\tpath: string;
\tvalue: string;
\tname: string;
\tdescription: string;
\tpathParameters: string[];
\tqueryParameters: string[];
\tparameters: ZiFlowParameterDefinition[];
\thasBody: boolean;
\tbodyRequired: boolean;
\tbodySchema?: ZiFlowSchemaDefinition;
\toperationId: string;
}

export const ZIFLOW_OPENAPI_SOURCE = 'https://api-docs.ziflow.com/data/openapi.json';
export const ZIFLOW_OPENAPI_VERSION = ${JSON.stringify(openApi.info?.version || '')};
export const ZIFLOW_OPENAPI_SHA256 = ${JSON.stringify(sourceHash)};

export const ziflowEndpointsByDomain = ${JSON.stringify(domains, null, '\t')} as const satisfies Record<string, readonly ZiFlowEndpointDefinition[]>;
`;
}

function generateMapping(domains, openApi, sourceHash) {
	const operationCount = Object.values(domains).reduce((total, endpoints) => total + endpoints.length, 0);
	const lines = [
		'# ZiFlow API Contract Mapping',
		'',
		`Generated from the official ZiFlow OpenAPI contract at https://api-docs.ziflow.com/data/openapi.json.`,
		'',
		`- Contract version: \`${openApi.info?.version || 'unknown'}\``,
		`- Contract SHA-256: \`${sourceHash}\``,
		`- Paths: ${Object.keys(openApi.paths || {}).length}`,
		`- Operations: ${operationCount}`,
		`- Native domain mapping: ${operationCount}/${operationCount}`,
		'',
		'Each domain operation exposes native path, query, and request-body fields generated from the contract. Advanced JSON mode remains available for complex or forward-compatible payloads. The legacy `ZiFlow` node and stable split-node operation values remain available for saved workflows.',
		'',
	];

	for (const domain of DOMAIN_ORDER) {
		lines.push(`## ${DOMAIN_NAMES[domain]}`, '');
		lines.push('| Method | Endpoint | Operation Value | Native Path Fields | Native Query Fields | Native Body |');
		lines.push('| --- | --- | --- | --- | --- | --- |');
		for (const endpoint of domains[domain]) {
			const bodyFields = Object.keys(endpoint.bodySchema?.properties || {});
			lines.push(`| ${endpoint.method} | \`/v1${endpoint.path}\` | \`${endpoint.value}\` | ${endpoint.pathParameters.join(', ') || '-'} | ${endpoint.queryParameters.join(', ') || '-'} | ${endpoint.hasBody ? (bodyFields.join(', ') || endpoint.bodySchema?.type || 'JSON') : '-'} |`);
		}
		lines.push('');
	}

	lines.push('## Compatibility', '');
	lines.push('- Credential type remains `ziFlowApi`.');
	lines.push('- Legacy node type remains `n8n-nodes-ziflow.ziFlow`.');
	lines.push('- Split node type names and operation values are preserved.');
	lines.push('- Saved `pathParametersJson`, `queryParametersJson`, and `bodyJson` values are detected and executed as Advanced JSON input.');
	lines.push('- `ZiFlow API Request` remains the authenticated escape hatch for undocumented or newly released endpoints.', '');
	return `${lines.join('\n').trimEnd()}\n`;
}

function main() {
	if (!fs.existsSync(openApiPath)) {
		throw new Error(`Missing ${openApiPath}; run npm run contract:update first`);
	}
	const documents = loadDocuments();
	const openApi = documents.get('openapi.json');
	const sourceText = fs.readFileSync(openApiPath);
	const sourceHash = crypto.createHash('sha256').update(sourceText).digest('hex');
	const domains = buildEndpointDefinitions(openApi, documents);
	const operationCount = Object.values(domains).reduce((total, endpoints) => total + endpoints.length, 0);
	fs.writeFileSync(generatedContractPath, generateTypeScript(domains, openApi, sourceHash));
	fs.writeFileSync(mappingPath, generateMapping(domains, openApi, sourceHash));
	fs.writeFileSync(path.join(contractsRoot, 'manifest.json'), `${JSON.stringify({
		source: 'https://api-docs.ziflow.com/data/openapi.json',
		version: openApi.info?.version || '',
		sha256: sourceHash,
		paths: Object.keys(openApi.paths || {}).length,
		operations: operationCount,
		domains: Object.fromEntries(Object.entries(domains).map(([domain, endpoints]) => [domain, endpoints.length])),
	}, null, 2)}\n`);
	console.log(`Generated ${operationCount} ZiFlow operations across ${DOMAIN_ORDER.length} domain nodes`);
}

main();
