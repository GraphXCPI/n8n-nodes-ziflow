import type { IExecuteFunctions, INodeExecutionData, INodeType, INodeTypeDescription } from 'n8n-workflow';

import { buildZiFlowDomainDescription, executeZiFlowDomainOperation } from './shared/ZiFlowDomainNode';
import { ziflowEndpointsByDomain } from './shared/ZiFlowOpenApiContract';

const endpoints = ziflowEndpointsByDomain.proofs;

export class ZiFlowProofs implements INodeType {
	description: INodeTypeDescription = buildZiFlowDomainDescription({
		displayName: "ZiFlow Proofs",
		name: "ziFlowProofs",
		description: "Work with ZiFlow proofs, proof stages, reviewers, decisions, and proof exports.",
		endpoints,
	});

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		return await executeZiFlowDomainOperation(this, endpoints);
	}
}
