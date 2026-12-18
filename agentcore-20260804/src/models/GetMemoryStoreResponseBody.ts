// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMemoryStoreResponseBodyDataEncryption extends $dara.Model {
  /**
   * @remarks
   * The version of the verified coverage list.
   * 
   * @example
   * memory-common-pool-memories-ots-v1
   */
  coverageVersion?: string;
  /**
   * @remarks
   * The authorization and availability status of the customer key. Refer to the details for the real-time status.
   * 
   * @example
   * AVAILABLE
   */
  keyStatus?: string;
  /**
   * @remarks
   * The masked ID of the customer-managed key.
   * 
   * @example
   * ****abcdef
   */
  maskedKeyId?: string;
  /**
   * @remarks
   * The encryption mode. Valid values: NONE (resource-level KMS encryption is disabled), PLATFORM_MANAGED (platform-managed encryption), and CUSTOMER_MANAGED (customer-managed encryption).
   * 
   * @example
   * NONE
   */
  mode?: string;
  /**
   * @remarks
   * The verified coverage. This field is omitted in NONE mode. Valid values: OTS_BASE_TABLES (independent base tables are verified) and UNVERIFIED (coverage is pending verification).
   * 
   * @example
   * OTS_BASE_TABLES
   */
  scope?: string;
  static names(): { [key: string]: string } {
    return {
      coverageVersion: 'coverageVersion',
      keyStatus: 'keyStatus',
      maskedKeyId: 'maskedKeyId',
      mode: 'mode',
      scope: 'scope',
    };
  }

  static types(): { [key: string]: any } {
    return {
      coverageVersion: 'string',
      keyStatus: 'string',
      maskedKeyId: 'string',
      mode: 'string',
      scope: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMemoryStoreResponseBodyDataImportProgress extends $dara.Model {
  /**
   * @remarks
   * The import phase. Valid values: PENDING (waiting for initialization), BACKFILLING (backfilling in progress), FOLLOWING (historical data has transitioned to incremental consumption), and RETRYING (retrying due to dependency errors).
   * 
   * @example
   * FOLLOWING
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMemoryStoreResponseBodyDataSourceResource extends $dara.Model {
  /**
   * @remarks
   * Exact match for the primary agent name. If this parameter is omitted or an empty array is passed, all agents are imported.
   */
  agentIds?: string[];
  /**
   * @remarks
   * Matches any agent name in the trajectory. If this parameter is omitted or an empty array is passed, all agents are matched.
   */
  agentNames?: string[];
  /**
   * @remarks
   * Required when source is specified. Enter the name of the AgentLoop space to which the source belongs. It must be in the same region as the workspace to which the memory space belongs. The backend parses the trajectory storage location.
   * 
   * @example
   * support-demo
   */
  agentSpace?: string;
  /**
   * @remarks
   * Read by trajectory reception time in ISO 8601 format. If this parameter is omitted, the import starts from the creation time of the memory space.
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
   * Matches any service name. A single asterisk at the end of the name is supported. If this parameter is omitted or an empty array is passed, all services are matched.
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

export class GetMemoryStoreResponseBodyDataSource extends $dara.Model {
  /**
   * @remarks
   * Required when source is specified. Select the AgentLoop AgentSpace and trajectory filter conditions.
   */
  resource?: GetMemoryStoreResponseBodyDataSourceResource;
  /**
   * @remarks
   * Required when source is specified. Valid values: TRAJECTORY (imports AgentLoop trajectories).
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
      resource: GetMemoryStoreResponseBodyDataSourceResource,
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

export class GetMemoryStoreResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The creation time. The time is in RFC 3339 format. The Z at the end of the example indicates the UTC time zone.
   * 
   * @example
   * 2026-09-23T10:00:00Z
   */
  createdAt?: string;
  /**
   * @remarks
   * The MemoryStore description.
   * 
   * @example
   * Used to save long-term user preferences
   */
  description?: string;
  /**
   * @remarks
   * The encryption mode and verified coverage of the current memory store.
   */
  encryption?: GetMemoryStoreResponseBodyDataEncryption;
  /**
   * @remarks
   * The number of events. You can query this by calling GetMemoryStore.
   * 
   * @example
   * 20
   */
  eventCount?: number;
  /**
   * @remarks
   * The custom extraction instructions.
   * 
   * @example
   * Extract only long-term preferences explicitly expressed by the user
   */
  extractInstructions?: string;
  /**
   * @remarks
   * The historical backfill and incremental consumption progress returned when an SLS source is bound.
   */
  importProgress?: GetMemoryStoreResponseBodyDataImportProgress;
  /**
   * @remarks
   * The number of valid memories. You can query this by calling GetMemoryStore.
   * 
   * @example
   * 10
   */
  memoryCount?: number;
  /**
   * @remarks
   * The MemoryStore ID.
   * 
   * @example
   * ms-2f5f9c5a8d0e4c3b
   */
  memoryStoreId?: string;
  /**
   * @remarks
   * The MemoryStore name. It cannot be modified after creation.
   * 
   * @example
   * customer-memory
   */
  memoryStoreName?: string;
  /**
   * @remarks
   * The automatic import source bound during creation. This field is returned only for memory spaces configured with external imports.
   */
  source?: GetMemoryStoreResponseBodyDataSource;
  /**
   * @remarks
   * The lifecycle status of the MemoryStore.
   * 
   * @example
   * Ready
   */
  status?: string;
  /**
   * @remarks
   * The last update time. The time is in RFC 3339 format. The Z at the end of the example indicates the UTC time zone.
   * 
   * @example
   * 2026-09-23T10:05:00Z
   */
  updatedAt?: string;
  /**
   * @remarks
   * The ID of the AgentCore workspace.
   * 
   * @example
   * ws-2f5f9c5a8d0e4c3b
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      createdAt: 'createdAt',
      description: 'description',
      encryption: 'encryption',
      eventCount: 'eventCount',
      extractInstructions: 'extractInstructions',
      importProgress: 'importProgress',
      memoryCount: 'memoryCount',
      memoryStoreId: 'memoryStoreId',
      memoryStoreName: 'memoryStoreName',
      source: 'source',
      status: 'status',
      updatedAt: 'updatedAt',
      workspaceId: 'workspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdAt: 'string',
      description: 'string',
      encryption: GetMemoryStoreResponseBodyDataEncryption,
      eventCount: 'number',
      extractInstructions: 'string',
      importProgress: GetMemoryStoreResponseBodyDataImportProgress,
      memoryCount: 'number',
      memoryStoreId: 'string',
      memoryStoreName: 'string',
      source: GetMemoryStoreResponseBodyDataSource,
      status: 'string',
      updatedAt: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    if(this.encryption && typeof (this.encryption as any).validate === 'function') {
      (this.encryption as any).validate();
    }
    if(this.importProgress && typeof (this.importProgress as any).validate === 'function') {
      (this.importProgress as any).validate();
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

export class GetMemoryStoreResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business status code.
   * 
   * @example
   * SUCCESS
   */
  code?: string;
  /**
   * @remarks
   * The MemoryStore details.
   */
  data?: GetMemoryStoreResponseBodyData;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The response message.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 01A00000-0000-0000-0000-000000000001
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      httpStatusCode: 'httpStatusCode',
      message: 'message',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: GetMemoryStoreResponseBodyData,
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

