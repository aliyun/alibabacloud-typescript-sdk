// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAgentFileUsageResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of operations allowed under the current capacity and availability state.
   */
  allowedActions?: string[];
  /**
   * @remarks
   * The number of available bytes for the current agent after deducting the total used and reserved bytes.
   * 
   * @example
   * 2000000000
   */
  availableBytes?: number;
  /**
   * @remarks
   * The time when the capacity was last successfully checked, in RFC 3339 format.
   * 
   * @example
   * 2026-11-30T01:00:00Z
   */
  lastCheckedAt?: string;
  /**
   * @remarks
   * The byte limit shared by the current agent.
   * 
   * @example
   * 10000000000
   */
  limitBytes?: number;
  /**
   * @remarks
   * The URL of the storage management page.
   * 
   * @example
   * https://console.example.invalid/storage
   */
  manageUrl?: string;
  /**
   * @remarks
   * The identifier of the capacity recheck, which can be used to match the recheck in subsequent usage queries.
   * 
   * @example
   * r1
   */
  refreshId?: string;
  /**
   * @remarks
   * The state of the latest capacity recheck.
   * 
   * @example
   * IDLE
   */
  refreshState?: string;
  /**
   * @remarks
   * The total number of reserved bytes across all file spaces of the current agent.
   * 
   * @example
   * 0
   */
  reservedBytes?: number;
  /**
   * @remarks
   * The number of bytes used in the currently selected space. This field is empty if the value is unknown.
   * 
   * @example
   * 256
   */
  scopeUsedBytes?: number;
  /**
   * @remarks
   * The capacity availability state of the current agent.
   * 
   * @example
   * NEAR
   */
  state?: string;
  /**
   * @remarks
   * The storage mode of the file space.
   * 
   * @example
   * PLATFORM
   */
  storageMode?: string;
  /**
   * @remarks
   * The total number of bytes used across all file spaces of the current agent.
   * 
   * @example
   * 8000000000
   */
  usedBytes?: number;
  static names(): { [key: string]: string } {
    return {
      allowedActions: 'allowedActions',
      availableBytes: 'availableBytes',
      lastCheckedAt: 'lastCheckedAt',
      limitBytes: 'limitBytes',
      manageUrl: 'manageUrl',
      refreshId: 'refreshId',
      refreshState: 'refreshState',
      reservedBytes: 'reservedBytes',
      scopeUsedBytes: 'scopeUsedBytes',
      state: 'state',
      storageMode: 'storageMode',
      usedBytes: 'usedBytes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allowedActions: { 'type': 'array', 'itemType': 'string' },
      availableBytes: 'number',
      lastCheckedAt: 'string',
      limitBytes: 'number',
      manageUrl: 'string',
      refreshId: 'string',
      refreshState: 'string',
      reservedBytes: 'number',
      scopeUsedBytes: 'number',
      state: 'string',
      storageMode: 'string',
      usedBytes: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.allowedActions)) {
      $dara.Model.validateArray(this.allowedActions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAgentFileUsageResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business result code.
   * 
   * @example
   * SUCCESS
   */
  code?: string;
  /**
   * @remarks
   * The business result of querying the file space usage of the agent.
   */
  data?: GetAgentFileUsageResponseBodyData;
  /**
   * @remarks
   * The HTTP status code returned by the operation.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The result description of the call.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The unique identifier of the request, which can be used to locate the call record.
   * 
   * @example
   * req-example
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call was successful.
   * 
   * @example
   * true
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
      data: GetAgentFileUsageResponseBodyData,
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

