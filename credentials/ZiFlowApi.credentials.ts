import {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
	Icon,
} from 'n8n-workflow';

export class ZiFlowApi implements ICredentialType {
	name = 'ziFlowApi';
	displayName = 'ZiFlow API';
	icon: Icon = { light: 'file:ziflow.svg', dark: 'file:ziflow.dark.svg' };
	documentationUrl = 'https://api-docs.ziflow.com/';
	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: {
				password: true,
			},
			default: '',
			required: true,
			description: 'Your ZiFlow API key',
		},
		{
			displayName: 'Base URL',
			name: 'baseUrl',
			type: 'string',
			default: 'https://api.ziflow.io',
			required: true,
			description: 'ZiFlow API base URL (default: https://api.ziflow.io)',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'apikey': '={{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: '={{$credentials.baseUrl}}',
			url: '/v1/folders',
			method: 'GET',
		},
	};
}
