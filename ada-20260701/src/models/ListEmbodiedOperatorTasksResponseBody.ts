// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListEmbodiedOperatorTasksResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * Indicates whether a cancellation request has been accepted. A value of `true` does not mean that the remote execution has stopped.
   * 
   * This parameter is required.
   * 
   * @example
   * false
   */
  cancelRequested?: boolean;
  /**
   * @remarks
   * The acceptance time of the task. The value is a UNIX timestamp in milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1797590000000
   */
  createdAt?: number;
  /**
   * @remarks
   * The public error code for the task failure reason. The value is `null` if no task error occurs.
   * 
   * @example
   * TaskTimeout
   * 
   * **if can be null:**
   * true
   */
  errorCode?: string;
  /**
   * @remarks
   * The display name of the task. If Name is not specified during creation, TaskId is returned.
   * 
   * @example
   * qc-demo-task
   */
  name?: string;
  /**
   * @remarks
   * The unique identifier of the operator used by the task.
   * 
   * This parameter is required.
   * 
   * @example
   * embodied_precheck_mc
   */
  operatorId?: string;
  /**
   * @remarks
   * The operator version fixed at the time of acceptance.
   * 
   * This parameter is required.
   * 
   * @example
   * v1.0.0
   */
  resolvedVersion?: string;
  /**
   * @remarks
   * The readiness status of the artifact, which is independent of the execution status. Valid values: `pending` (waiting for results), `available` (readable), `unavailable` (no available artifacts), and `failed` (archiving failed).
   * 
   * This parameter is required.
   * 
   * @example
   * available
   */
  resultStatus?: string;
  /**
   * @remarks
   * The execution status of the task. Valid values: `accepted`, `submitting`, `queued`, `running`, `cancelling`, `succeeded`, `failed`, `cancelled`, and `unknown`.
   * 
   * This parameter is required.
   * 
   * @example
   * succeeded
   */
  state?: string;
  /**
   * @remarks
   * The unique identifier of the task. The format is `opt_` followed by 32 lowercase hexadecimal characters.
   * 
   * This parameter is required.
   * 
   * @example
   * opt_0123456789abcdef0123456789abcdef
   */
  taskId?: string;
  /**
   * @remarks
   * The last update time of the task status. The value is a UNIX timestamp in milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1797590120000
   */
  updatedAt?: number;
  static names(): { [key: string]: string } {
    return {
      cancelRequested: 'CancelRequested',
      createdAt: 'CreatedAt',
      errorCode: 'ErrorCode',
      name: 'Name',
      operatorId: 'OperatorId',
      resolvedVersion: 'ResolvedVersion',
      resultStatus: 'ResultStatus',
      state: 'State',
      taskId: 'TaskId',
      updatedAt: 'UpdatedAt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cancelRequested: 'boolean',
      createdAt: 'number',
      errorCode: 'string',
      name: 'string',
      operatorId: 'string',
      resolvedVersion: 'string',
      resultStatus: 'string',
      state: 'string',
      taskId: 'string',
      updatedAt: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListEmbodiedOperatorTasksResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of task summaries that match the filter conditions for the current tenant. For specific fields, refer to the additional response parameter descriptions.
   * 
   * This parameter is required.
   * 
   * @example
   * [{"TaskId":"opt_0123456789abcdef0123456789abcdef","Name":"qc-demo-task","OperatorId":"embodied_precheck_mc","ResolvedVersion":"v1.0.0","State":"succeeded","CancelRequested":false,"CreatedAt":1797590000000,"UpdatedAt":1797590120000,"ResultStatus":"available","ErrorCode":null}]
   */
  items?: ListEmbodiedOperatorTasksResponseBodyItems[];
  /**
   * @remarks
   * The actual page size used for the current page. Valid values: `1` to `100`.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token for the next page. The value is `null` if the current page is the last page.
   * 
   * @example
   * eyJvZmZzZXQiOjIwfQ==
   * 
   * **if can be null:**
   * true
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID, which is used for Tracing Analysis and troubleshooting.
   * 
   * This parameter is required.
   * 
   * @example
   * 0A1B2C3D-4E5F-6789-ABCD-EF0123456789
   */
  requestId?: string;
  /**
   * @remarks
   * Specifies whether the operation is successful. A value of `true` indicates success. If the operation fails, an error response is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      items: 'Items',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      items: { 'type': 'array', 'itemType': ListEmbodiedOperatorTasksResponseBodyItems },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

