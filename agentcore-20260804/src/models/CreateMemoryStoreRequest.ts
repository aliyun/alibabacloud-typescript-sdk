// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateMemoryStoreRequestBodyEncryption extends $dara.Model {
  /**
   * @remarks
   * The customer key ID.
   * 
   * @example
   * key-example
   */
  keyId?: string;
  /**
   * @remarks
   * The encryption mode.
   * 
   * @example
   * NONE
   */
  mode?: string;
  static names(): { [key: string]: string } {
    return {
      keyId: 'keyId',
      mode: 'mode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      keyId: 'string',
      mode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateMemoryStoreRequestBodySourceResource extends $dara.Model {
  /**
   * @remarks
   * Specifies an exact match for the primary agent name. If this parameter is omitted or an empty array is passed, all agents are imported.
   */
  agentIds?: string[];
  /**
   * @remarks
   * Matches any agent name in the trajectory. If this parameter is omitted or an empty array is passed, all agents are matched.
   */
  agentNames?: string[];
  /**
   * @remarks
   * Required when source is specified. Enter the name of the AgentLoop space to which the source belongs. The space must be in the same region as the workspace to which the memory store belongs. The system resolves the trajectory storage location in the background.
   * 
   * @example
   * support-demo
   */
  agentSpace?: string;
  /**
   * @remarks
   * The start time for reading trajectories based on the trajectory reception time, in ISO 8601 format. If this parameter is omitted, the import starts from the creation time of the memory store.
   * 
   * @example
   * 2026-12-02T06:00:00Z
   */
  beginTime?: string;
  /**
   * @remarks
   * A non-negative integer. If this parameter is omitted, no limit is applied.
   * 
   * @example
   * 3
   */
  minStepCount?: number;
  /**
   * @remarks
   * Matches any service name. A trailing asterisk (*) is supported in the name. If this parameter is omitted or an empty array is passed, all services are matched.
   */
  serviceNames?: string[];
  static names(): { [key: string]: string } {
    return {
      agentIds: 'agentIds',
      agentNames: 'agentNames',
      agentSpace: 'agentSpace',
      beginTime: 'beginTime',
      minStepCount: 'minStepCount',
      serviceNames: 'serviceNames',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentIds: { 'type': 'array', 'itemType': 'string' },
      agentNames: { 'type': 'array', 'itemType': 'string' },
      agentSpace: 'string',
      beginTime: 'string',
      minStepCount: 'number',
      serviceNames: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.agentIds)) {
      $dara.Model.validateArray(this.agentIds);
    }
    if(Array.isArray(this.agentNames)) {
      $dara.Model.validateArray(this.agentNames);
    }
    if(Array.isArray(this.serviceNames)) {
      $dara.Model.validateArray(this.serviceNames);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateMemoryStoreRequestBodySource extends $dara.Model {
  /**
   * @remarks
   * Required when source is specified. Select an AgentLoop AgentSpace and trajectory filter conditions.
   */
  resource?: CreateMemoryStoreRequestBodySourceResource;
  /**
   * @remarks
   * Required when source is specified. Set the value to TRAJECTORY, which indicates that AgentLoop trajectories are imported.
   * 
   * @example
   * TRAJECTORY
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      resource: 'resource',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resource: CreateMemoryStoreRequestBodySourceResource,
      type: 'string',
    };
  }

  validate() {
    if(this.resource && typeof (this.resource as any).validate === 'function') {
      (this.resource as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateMemoryStoreRequestBody extends $dara.Model {
  /**
   * @remarks
   * The description of the memory store. The description can be up to 1,024 characters in length.
   * 
   * @example
   * Used to store long-term user preferences
   */
  description?: string;
  /**
   * @remarks
   * The data encryption settings.
   */
  encryption?: CreateMemoryStoreRequestBodyEncryption;
  /**
   * @remarks
   * The custom extraction instructions. The instructions can be up to 4,096 characters in length.
   * 
   * @example
   * Extract only long-term preferences explicitly expressed by the user
   */
  extractInstructions?: string;
  /**
   * @remarks
   * The name of the memory store. The name must be 1 to 64 characters in length and can contain only lowercase letters, digits, and hyphens (-). The name cannot be modified after creation.
   * 
   * This parameter is required.
   * 
   * @example
   * customer-memory
   */
  memoryStoreName?: string;
  /**
   * @remarks
   * Optional. Select an AgentLoop AgentSpace in the same region as the memory store. The system continuously imports trajectories in the background based on the configuration.
   */
  source?: CreateMemoryStoreRequestBodySource;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      encryption: 'encryption',
      extractInstructions: 'extractInstructions',
      memoryStoreName: 'memoryStoreName',
      source: 'source',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      encryption: CreateMemoryStoreRequestBodyEncryption,
      extractInstructions: 'string',
      memoryStoreName: 'string',
      source: CreateMemoryStoreRequestBodySource,
    };
  }

  validate() {
    if(this.encryption && typeof (this.encryption as any).validate === 'function') {
      (this.encryption as any).validate();
    }
    if(this.source && typeof (this.source as any).validate === 'function') {
      (this.source as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateMemoryStoreRequest extends $dara.Model {
  /**
   * @remarks
   * The request to create a memory store.
   * 
   * This parameter is required.
   */
  body?: CreateMemoryStoreRequestBody;
  /**
   * @remarks
   * The client token.
   * 
   * @example
   * memory-store-create-20260909-001
   */
  clientToken?: string;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
      clientToken: 'clientToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: CreateMemoryStoreRequestBody,
      clientToken: 'string',
    };
  }

  validate() {
    if(this.body && typeof (this.body as any).validate === 'function') {
      (this.body as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

