import type { IExecuteFunctions, INodeExecutionData, INodeType, INodeTypeDescription } from 'n8n-workflow';

import { buildZiFlowDomainDescription, executeZiFlowDomainOperation } from './shared/ZiFlowDomainNode';
import { ziflowEndpointsByDomain } from './shared/ZiFlowOpenApiContract';

const endpoints = ziflowEndpointsByDomain.templates;

export class ZiFlowTemplates implements INodeType {
	description: INodeTypeDescription = buildZiFlowDomainDescription({
		displayName: "ZiFlow Templates",
		name: "ziFlowTemplates",
		description: "Work with ZiFlow workflow templates and checklist templates.",
		endpoints,
	});

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		return await executeZiFlowDomainOperation(this, endpoints);
	}
}
