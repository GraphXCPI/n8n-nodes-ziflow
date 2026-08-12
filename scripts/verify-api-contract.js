#!/usr/bin/env node

const assert = require('assert');
const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..');
const openApi = JSON.parse(fs.readFileSync(path.join(repoRoot, 'contracts/openapi.json'), 'utf8'));
const contractSource = fs.readFileSync(
	path.join(repoRoot, 'nodes/ZiFlow/shared/ZiFlowOpenApiContract.ts'),
	'utf8',
);
const contractMatch = contractSource.match(/export const ziflowEndpointsByDomain = (\{[\s\S]*\}) as const/);
assert(contractMatch, 'Generated ZiFlow endpoint contract was not found');
const domains = JSON.parse(contractMatch[1]);
const endpoints = Object.values(domains).flat();

const documentedOperations = [];
for (const [endpointPath, pathItem] of Object.entries(openApi.paths || {})) {
	for (const method of ['get', 'post', 'put', 'patch', 'delete']) {
		if (pathItem[method]) documentedOperations.push(`${method.toUpperCase()} ${endpointPath}`);
	}
}
const mappedOperations = endpoints.map((endpoint) => `${endpoint.method} ${endpoint.path}`);

assert.strictEqual(endpoints.length, 104, 'Expected the current 104-operation ZiFlow API contract');
assert.deepStrictEqual(
	[...new Set(mappedOperations)].sort(),
	[...new Set(documentedOperations)].sort(),
	'Generated domain nodes must map every documented HTTP method and path exactly once',
);
assert.strictEqual(
	new Set(endpoints.map((endpoint) => endpoint.value)).size,
	endpoints.length,
	'Operation values must remain unique',
);

for (const endpoint of endpoints) {
	for (const parameter of endpoint.parameters || []) {
		assert(parameter.schema?.type, `${endpoint.value}: ${parameter.name} is missing its native schema`);
	}
	if (endpoint.hasBody) {
		assert(endpoint.bodySchema?.type, `${endpoint.value}: request body is missing its native schema`);
	}
}

const domainSource = fs.readFileSync(
	path.join(repoRoot, 'nodes/ZiFlow/shared/ZiFlowDomainNode.ts'),
	'utf8',
);
for (const stableParameter of [
	'pathParametersJson',
	'queryParametersJson',
	'bodyJson',
	'parameterInputMode',
	'bodyInputMode',
]) {
	assert(domainSource.includes(stableParameter), `Missing compatibility parameter ${stableParameter}`);
}

console.log(`ZiFlow API contract verified: ${endpoints.length}/${documentedOperations.length} operations`);

