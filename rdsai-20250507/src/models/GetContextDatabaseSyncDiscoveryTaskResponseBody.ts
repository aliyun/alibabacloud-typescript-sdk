// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetContextDatabaseSyncDiscoveryTaskResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The time when the cancellation was requested.
   * 
   * @example
   * 2026-09-23T10:00:00+08:00
   */
  cancelRequestedAt?: string;
  /**
   * @remarks
   * The connection ID, which is a system-generated UUID.
   * 
   * @example
   * 550e8400-e29b-41d4-a716-446655440000
   */
  connectionId?: string;
  /**
   * @remarks
   * The number of containers.
   * 
   * @example
   * 1000000000000000
   */
  containers?: number;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2026-09-23T10:00:00+08:00
   */
  createdAt?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * File size exceeds the limit
   */
  error?: string;
  /**
   * @remarks
   * The plugin reference.
   * 
   * @example
   * dingtalk@1.0.0
   */
  pluginRef?: string;
  /**
   * @remarks
   * The number of scanned items.
   * 
   * @example
   * 1000000000000000
   */
  scanned?: number;
  /**
   * @remarks
   * The datasource config. The structure varies depending on the plugin.
   * 
   * @example
   * {"folderIds":["https://alidocs.dingtalk.com/i/p/p2N9kLmQxYz****"],"pageSize":50,"maxDepth":5}
   */
  sourceConfig?: string;
  /**
   * @remarks
   * The data source ID, which is a system-generated UUID.
   * 
   * @example
   * 550e8400-e29b-41d4-a716-446655440000
   */
  sourceId?: string;
  /**
   * @remarks
   * The status of the discovery task. Valid values: queued, running, succeeded, cancelled, and failed. The queued status indicates that the task is enqueued for execution. This is a normal state when concurrent discovery tasks for the same data source reach the limit. Continue polling.
   * 
   * @example
   * running
   */
  state?: string;
  /**
   * @remarks
   * The discovery task ID, which is a system-generated UUID.
   * 
   * @example
   * 550e8400-e29b-41d4-a716-446655440000
   */
  taskId?: string;
  /**
   * @remarks
   * The update time.
   * 
   * @example
   * 2026-09-23T10:00:00+08:00
   */
  updatedAt?: string;
  static names(): { [key: string]: string } {
    return {
      cancelRequestedAt: 'CancelRequestedAt',
      connectionId: 'ConnectionId',
      containers: 'Containers',
      createdAt: 'CreatedAt',
      error: 'Error',
      pluginRef: 'PluginRef',
      scanned: 'Scanned',
      sourceConfig: 'SourceConfig',
      sourceId: 'SourceId',
      state: 'State',
      taskId: 'TaskId',
      updatedAt: 'UpdatedAt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cancelRequestedAt: 'string',
      connectionId: 'string',
      containers: 'number',
      createdAt: 'string',
      error: 'string',
      pluginRef: 'string',
      scanned: 'number',
      sourceConfig: 'string',
      sourceId: 'string',
      state: 'string',
      taskId: 'string',
      updatedAt: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetContextDatabaseSyncDiscoveryTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * Sample value
   */
  code?: string;
  /**
   * @remarks
   * The returned data.
   */
  data?: GetContextDatabaseSyncDiscoveryTaskResponseBodyData;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 1
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The message.
   * 
   * @example
   * Sample value
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * id-001
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: GetContextDatabaseSyncDiscoveryTaskResponseBodyData,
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

