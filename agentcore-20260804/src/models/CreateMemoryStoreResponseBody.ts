// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateMemoryStoreResponseBodyDataEncryption extends $dara.Model {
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
   * The authorization and availability status of the customer key. For the real-time status, refer to the details.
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
   * The encryption mode. NONE indicates that resource-level KMS encryption is not enabled. PLATFORM_MANAGED indicates platform-managed encryption. CUSTOMER_MANAGED indicates customer-managed encryption.
   * 
   * @example
   * NONE
   */
  mode?: string;
  /**
   * @remarks
   * This field is omitted in NONE mode. OTS_BASE_TABLES indicates that independent base tables have passed verification. UNVERIFIED indicates that the coverage is pending verification.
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

export class CreateMemoryStoreResponseBodyData extends $dara.Model {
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
   * The description of the memory store.
   * 
   * @example
   * Saves long-term user preferences
   */
  description?: string;
  /**
   * @remarks
   * The encryption mode and verified coverage of the current memory store.
   */
  encryption?: CreateMemoryStoreResponseBodyDataEncryption;
  /**
   * @remarks
   * The number of events. You can call GetMemoryStore to query this value.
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
   * The number of valid memories. You can call GetMemoryStore to query this value.
   * 
   * @example
   * 10
   */
  memoryCount?: number;
  /**
   * @remarks
   * The ID of the memory store.
   * 
   * @example
   * ms-2f5f9c5a8d0e4c3b
   */
  memoryStoreId?: string;
  /**
   * @remarks
   * The name of the memory store. The name cannot be modified after creation.
   * 
   * @example
   * customer-memory
   */
  memoryStoreName?: string;
  /**
   * @remarks
   * The lifecycle status of the memory store.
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
      memoryCount: 'memoryCount',
      memoryStoreId: 'memoryStoreId',
      memoryStoreName: 'memoryStoreName',
      status: 'status',
      updatedAt: 'updatedAt',
      workspaceId: 'workspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdAt: 'string',
      description: 'string',
      encryption: CreateMemoryStoreResponseBodyDataEncryption,
      eventCount: 'number',
      extractInstructions: 'string',
      memoryCount: 'number',
      memoryStoreId: 'string',
      memoryStoreName: 'string',
      status: 'string',
      updatedAt: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    if(this.encryption && typeof (this.encryption as any).validate === 'function') {
      (this.encryption as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateMemoryStoreResponseBody extends $dara.Model {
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
   * The memory store details.
   */
  data?: CreateMemoryStoreResponseBodyData;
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
      data: CreateMemoryStoreResponseBodyData,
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

