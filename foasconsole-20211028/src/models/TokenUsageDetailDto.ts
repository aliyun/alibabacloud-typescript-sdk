// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class TokenUsageDetailDTOBizObjects extends $dara.Model {
  id?: string;
  kind?: string;
  name?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      kind: 'Kind',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      kind: 'string',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TokenUsageDetailDTOScopeConfig extends $dara.Model {
  deploymentIds?: string[];
  tags?: { [key: string]: string[] };
  static names(): { [key: string]: string } {
    return {
      deploymentIds: 'DeploymentIds',
      tags: 'Tags',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deploymentIds: { 'type': 'array', 'itemType': 'string' },
      tags: { 'type': 'map', 'keyType': 'string', 'valueType': { 'type': 'array', 'itemType': 'string' } },
    };
  }

  validate() {
    if(Array.isArray(this.deploymentIds)) {
      $dara.Model.validateArray(this.deploymentIds);
    }
    if(this.tags) {
      $dara.Model.validateMap(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TokenUsageDetailDTO extends $dara.Model {
  bizObjects?: TokenUsageDetailDTOBizObjects[];
  namespace?: string;
  occurredAt?: number;
  scopeConfig?: TokenUsageDetailDTOScopeConfig;
  scopeType?: string;
  sessionId?: string;
  status?: string;
  totalJobs?: number;
  totalTokens?: number;
  triggerSource?: string;
  usageType?: string;
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      bizObjects: 'BizObjects',
      namespace: 'Namespace',
      occurredAt: 'OccurredAt',
      scopeConfig: 'ScopeConfig',
      scopeType: 'ScopeType',
      sessionId: 'SessionId',
      status: 'Status',
      totalJobs: 'TotalJobs',
      totalTokens: 'TotalTokens',
      triggerSource: 'TriggerSource',
      usageType: 'UsageType',
      workspace: 'Workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizObjects: { 'type': 'array', 'itemType': TokenUsageDetailDTOBizObjects },
      namespace: 'string',
      occurredAt: 'number',
      scopeConfig: TokenUsageDetailDTOScopeConfig,
      scopeType: 'string',
      sessionId: 'string',
      status: 'string',
      totalJobs: 'number',
      totalTokens: 'number',
      triggerSource: 'string',
      usageType: 'string',
      workspace: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.bizObjects)) {
      $dara.Model.validateArray(this.bizObjects);
    }
    if(this.scopeConfig && typeof (this.scopeConfig as any).validate === 'function') {
      (this.scopeConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

