const { config } = await import(process.env.N8N_NODE_CLI_ESLINT_CONFIG ?? '@n8n/node-cli/eslint');

export default [
	...config,
	{
		ignores: ['scripts/**'],
		rules: {
			'n8n-nodes-base/node-param-options-type-unsorted-items': 'off',
			'@n8n/community-nodes/options-sorted-alphabetically': 'off',
		},
	},
	{
		files: ['nodes/ZiFlow/ZiFlow*.node.ts'],
		rules: {
			'@n8n/community-nodes/icon-validation': 'off',
			'@n8n/community-nodes/require-continue-on-fail': 'off',
		},
	},
	{
		files: ['nodes/ZiFlow/ZiFlowApiRequest.node.ts'],
		rules: {
			'n8n-nodes-base/node-execute-block-wrong-error-thrown': 'off',
		},
	},
	{
		files: ['nodes/ZiFlow/shared/ZiFlowDomainNode.ts'],
		rules: {
			'n8n-nodes-base/node-param-default-missing': 'off',
			'n8n-nodes-base/node-param-description-miscased-id': 'off',
		},
	},
];
