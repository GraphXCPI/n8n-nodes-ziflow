import type { IExecuteFunctions, INodeExecutionData, INodeType, INodeTypeDescription } from 'n8n-workflow';

import { buildZiFlowDomainDescription, executeZiFlowDomainOperation } from './shared/ZiFlowDomainNode';
import { ziflowEndpointsByDomain } from './shared/ZiFlowOpenApiContract';

const endpoints = ziflowEndpointsByDomain.comments;

export class ZiFlowComments implements INodeType {
	description: INodeTypeDescription = buildZiFlowDomainDescription({
		displayName: "ZiFlow Comments",
		name: "ziFlowComments",
		description: "Work with ZiFlow comments, reactions, labels, and comment resolution.",
		endpoints,
	});

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		return await executeZiFlowDomainOperation(this, endpoints);
	}
}
