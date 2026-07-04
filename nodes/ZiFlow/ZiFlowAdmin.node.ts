import type { IExecuteFunctions, INodeExecutionData, INodeType, INodeTypeDescription } from 'n8n-workflow';

import { buildZiFlowDomainDescription, executeZiFlowDomainOperation } from './shared/ZiFlowDomainNode';
import { ziflowEndpointsByDomain } from './shared/ZiFlowOpenApiContract';

const endpoints = ziflowEndpointsByDomain.admin;

export class ZiFlowAdmin implements INodeType {
	description: INodeTypeDescription = buildZiFlowDomainDescription({
		displayName: "ZiFlow Admin",
		name: "ziFlowAdmin",
		description: "Work with ZiFlow custom properties, decision settings, integrations, and intake forms.",
		endpoints,
	});

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		return await executeZiFlowDomainOperation(this, endpoints);
	}
}
