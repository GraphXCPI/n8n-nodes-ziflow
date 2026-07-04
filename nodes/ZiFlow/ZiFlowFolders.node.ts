import type { IExecuteFunctions, INodeExecutionData, INodeType, INodeTypeDescription } from 'n8n-workflow';

import { buildZiFlowDomainDescription, executeZiFlowDomainOperation } from './shared/ZiFlowDomainNode';
import { ziflowEndpointsByDomain } from './shared/ZiFlowOpenApiContract';

const endpoints = ziflowEndpointsByDomain.folders;

export class ZiFlowFolders implements INodeType {
	description: INodeTypeDescription = buildZiFlowDomainDescription({
		displayName: "ZiFlow Folders",
		name: "ziFlowFolders",
		description: "Work with ZiFlow folders, sharing settings, and folder URLs.",
		endpoints,
	});

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		return await executeZiFlowDomainOperation(this, endpoints);
	}
}
