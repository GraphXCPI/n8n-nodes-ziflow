#!/usr/bin/env node

const assert = require('assert');

const { ZiFlowAdmin } = require('../dist/nodes/ZiFlow/ZiFlowAdmin.node.js');
const { ZiFlowComments } = require('../dist/nodes/ZiFlow/ZiFlowComments.node.js');
const { ZiFlowFolders } = require('../dist/nodes/ZiFlow/ZiFlowFolders.node.js');
const { ZiFlowPeople } = require('../dist/nodes/ZiFlow/ZiFlowPeople.node.js');
const { ZiFlowProofs } = require('../dist/nodes/ZiFlow/ZiFlowProofs.node.js');
const { ZiFlowTemplates } = require('../dist/nodes/ZiFlow/ZiFlowTemplates.node.js');
const { ZiFlowWebhooks } = require('../dist/nodes/ZiFlow/ZiFlowWebhooks.node.js');
const { ziflowEndpointsByDomain } = require('../dist/nodes/ZiFlow/shared/ZiFlowOpenApiContract.js');

const domainNodes = {
	admin: ZiFlowAdmin,
	comments: ZiFlowComments,
	folders: ZiFlowFolders,
	people: ZiFlowPeople,
	proofs: ZiFlowProofs,
	templates: ZiFlowTemplates,
	webhooks: ZiFlowWebhooks,
};

function findProperty(description, name, operation) {
	return description.properties.find((property) => {
		if (property.name !== name) return false;
		const operations = property.displayOptions?.show?.operation;
		return !operation || !operations || operations.includes(operation);
	});
}

function testDescriptions() {
	let operationCount = 0;
	for (const [domain, NodeClass] of Object.entries(domainNodes)) {
		const description = new NodeClass().description;
		assert(findProperty(description, 'parameterInputMode'));
		assert(findProperty(description, 'pathParametersJson'));
		assert(findProperty(description, 'queryParametersJson'));
		assert(findProperty(description, 'bodyJson'));

		const operationOptions = findProperty(description, 'operation').options;
		const endpoints = ziflowEndpointsByDomain[domain];
		assert.strictEqual(operationOptions.length, endpoints.length, `${domain}: operation count mismatch`);
		operationCount += endpoints.length;
		for (const endpoint of endpoints) {
			for (const parameter of endpoint.parameters.filter((candidate) => candidate.in === 'path')) {
				assert(
					findProperty(description, `path_${parameter.name}`, endpoint.value),
					`${endpoint.value}: missing native path field ${parameter.name}`,
				);
			}
			if (endpoint.parameters.some((candidate) => candidate.in === 'query')) {
				assert(
					findProperty(description, 'queryParameters', endpoint.value),
					`${endpoint.value}: missing native query collection`,
				);
			}
			if (endpoint.hasBody) {
				const expectedBodyProperty = endpoint.bodySchema?.type === 'array' ? 'bodyItems' : 'bodyFields';
				assert(
					findProperty(description, expectedBodyProperty, endpoint.value),
					`${endpoint.value}: missing native ${expectedBodyProperty}`,
				);
			}
		}
	}
	assert.strictEqual(operationCount, 104);

	const proofs = new ZiFlowProofs().description;
	assert(findProperty(proofs, 'path_id', 'getProofsId'), 'Get Proof must expose a native ID field');
	assert(findProperty(proofs, 'queryParameters', 'getProofs'), 'Get Proofs must expose native query fields');
	const getProofsQuery = findProperty(proofs, 'queryParameters', 'getProofs');
	assert(getProofsQuery.options.length > 0, 'Get Proofs query collection must not be empty');
	assert(findProperty(proofs, 'bodyFields', 'postProofs'), 'Create Proof must expose native body fields');
	assert(
		findProperty(proofs, 'bodyItems', 'postProofsProofIdStagesStageIdReviewers'),
		'Add Reviewers must expose repeatable native body items',
	);
}

function createContext(nodeParameters, inputCount = 1) {
	const requests = [];
	return {
		requests,
		context: {
			getInputData: () => Array.from({ length: inputCount }, (_, index) => ({ json: { index } })),
			getCredentials: async () => ({ baseUrl: 'https://api.example.invalid' }),
			getNode: () => ({ name: 'ZiFlow Test', type: 'test', typeVersion: 1, parameters: nodeParameters }),
			getNodeParameter: (name, itemIndex, fallback) => {
				const value = nodeParameters[name];
				if (typeof value === 'function') return value(itemIndex);
				return value === undefined ? fallback : value;
			},
			continueOnFail: () => false,
			helpers: {
				httpRequestWithAuthentication: async (_credential, options) => {
					requests.push(options);
					return { ok: true, requestNumber: requests.length };
				},
				returnJsonArray: (items) => items.map((json) => ({ json })),
			},
		},
	};
}

async function testNativeExecution() {
	const proofNode = new ZiFlowProofs();
	const native = createContext({
		operation: 'getProofsId',
		parameterInputMode: 'fields',
		path_id: 'proof/123',
		queryParameters: {},
	});
	await proofNode.execute.call(native.context);
	assert.strictEqual(native.requests[0].url, 'https://api.example.invalid/v1/proofs/proof%2F123');

	const foldersNode = new ZiFlowFolders();
	const createFolder = createContext({
		operation: 'postFolders',
		parameterInputMode: 'fields',
		queryParameters: {},
		bodyInputMode: 'fields',
		bodyFields: { values: { name: 'Native folder' } },
	});
	await foldersNode.execute.call(createFolder.context);
	assert.deepStrictEqual(createFolder.requests[0].body, { name: 'Native folder' });

	const reviewers = createContext({
		operation: 'postProofsProofIdStagesStageIdReviewers',
		parameterInputMode: 'fields',
		path_proof_id: 'proof-id',
		path_stage_id: 'stage-id',
		queryParameters: {},
		bodyInputMode: 'fields',
		bodyItems: { items: [{ email: 'reviewer@example.invalid', decision: true }] },
	});
	await proofNode.execute.call(reviewers.context);
	assert.deepStrictEqual(reviewers.requests[0].body, [
		{ email: 'reviewer@example.invalid', decision: true },
	]);
}

async function testLegacyJsonExecution() {
	const legacy = createContext(
		{
			operation: 'getProofsId',
			pathParametersJson: (index) => JSON.stringify({ id: `legacy-${index}` }),
			queryParametersJson: '{"include":"stages"}',
			bodyJson: '{}',
		},
		2,
	);
	await new ZiFlowProofs().execute.call(legacy.context);
	assert.strictEqual(legacy.requests.length, 2, 'Each input item must execute separately');
	assert.strictEqual(legacy.requests[0].url, 'https://api.example.invalid/v1/proofs/legacy-0');
	assert.deepStrictEqual(legacy.requests[0].qs, { include: 'stages' });
	assert.strictEqual(legacy.requests[1].url, 'https://api.example.invalid/v1/proofs/legacy-1');

	const legacyGetBody = createContext({
		operation: 'getProofsId',
		pathParametersJson: '{"id":"legacy-body"}',
		queryParametersJson: '{}',
		bodyJson: '{"compatibility":true}',
	});
	await new ZiFlowProofs().execute.call(legacyGetBody.context);
	assert.deepStrictEqual(
		legacyGetBody.requests[0].body,
		{ compatibility: true },
		'Legacy JSON bodies must remain attached even when the documented operation has no body',
	);
}

async function main() {
	testDescriptions();
	await testNativeExecution();
	await testLegacyJsonExecution();
	console.log('ZiFlow native-field and saved-workflow compatibility tests passed');
}

main().catch((error) => {
	console.error(error);
	process.exitCode = 1;
});
