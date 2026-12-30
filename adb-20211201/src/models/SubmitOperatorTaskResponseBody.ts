// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitOperatorTaskResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The time when the task was created. The time is in ISO 8601 format with second precision and in the UTC+8 time zone. It is returned only when the operation is successful.
   * 
   * @example
   * 2026-12-22T11:15:00+08:00
   */
  createdAt?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * {
   *       "Code": "OPERATOR_DISABLED",
   *       "Message": "operator \"render_sensitive_image@v1\" is not enabled on the current cluster version",
   *       "Retryable": false
   *     }
   */
  error?: any;
  /**
   * @remarks
   * The list data.
   * 
   * @example
   * [{"Id":"item_0","Status":"PENDING"},{"Id":"item_b","Status":"PENDING"}]
   */
  items?: any;
  /**
   * @remarks
   * The name of the operator accepted for the task. It is returned only when the operation is successful.
   * 
   * @example
   * resize_image
   */
  operator?: string;
  /**
   * @remarks
   * The aggregated status of the task. PENDING indicates that all items are waiting to be processed. RUNNING indicates that there are still items waiting to be processed or running. SUCCEEDED, FAILED, and CANCELLED indicate that all items are successful, failed, and canceled, respectively. PARTIAL indicates other mixed terminal states. The terminal states are SUCCEEDED, PARTIAL, FAILED, and CANCELLED. The acceptance response is usually PENDING.
   * 
   * @example
   * PENDING
   */
  status?: string;
  /**
   * @remarks
   * Indicates whether the business operation is successful. If the value is true, the task snapshot is returned. If the value is false, a business error envelope is returned, and Data only contains Success, TraceId, and Error. The HTTP status code remains 200.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The summary.
   * 
   * @example
   * {"Total":2,"Pending":2,"Running":0,"Succeeded":0,"Failed":0,"Cancelled":0,"Held":0}
   */
  summary?: any;
  /**
   * @remarks
   * The task ID. The format is an opaque random value of op_ followed by 32 hexadecimal characters (35 characters in total). This ID is used for subsequent progress queries and cancellations. It is returned only when the operation is successful.
   * 
   * @example
   * op_9f1c2b3a4d5e6f708192a3b4c5d6e7f8
   */
  taskId?: string;
  /**
   * @remarks
   * The backend Tracing Analysis ID. The format is tr_ followed by 12 hexadecimal characters. It is returned for both successful and failed business operations.
   * 
   * @example
   * tr_1a2b3c4d5e6f
   */
  traceId?: string;
  /**
   * @remarks
   * The time when the task was last updated. The value is the maximum update time of the task and all items. The time is in ISO 8601 format with second precision and in the UTC+8 time zone. It is returned only when the operation is successful.
   * 
   * @example
   * 2026-12-22T11:15:00+08:00
   */
  updatedAt?: string;
  /**
   * @remarks
   * The usage statistics.
   * 
   * @example
   * {"ModelCalls":0,"PromptTokens":0,"CompletionTokens":0}
   */
  usage?: any;
  /**
   * @remarks
   * The version of the operator accepted for the task. It is returned only when the operation is successful.
   * 
   * @example
   * v1
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      createdAt: 'CreatedAt',
      error: 'Error',
      items: 'Items',
      operator: 'Operator',
      status: 'Status',
      success: 'Success',
      summary: 'Summary',
      taskId: 'TaskId',
      traceId: 'TraceId',
      updatedAt: 'UpdatedAt',
      usage: 'Usage',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdAt: 'string',
      error: 'any',
      items: 'any',
      operator: 'string',
      status: 'string',
      success: 'boolean',
      summary: 'any',
      taskId: 'string',
      traceId: 'string',
      updatedAt: 'string',
      usage: 'any',
      version: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubmitOperatorTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response data.
   * 
   * @example
   * {
   *     "Success": true,
   *     "TraceId": "tr_1a2b3c4d5e6f",
   *     "TaskId": "op_9f1c2b3a4d5e6f708192a3b4c5d6e7f8",
   *     "Operator": "resize_image",
   *     "Version": "v1",
   *     "Status": "PENDING",
   *     "Summary": {"Total":2,"Pending":2,"Running":0,"Succeeded":0,"Failed":0,"Cancelled":0,"Held":0},
   *     "Items": [{"Id":"item_0","Status":"PENDING"},{"Id":"item_b","Status":"PENDING"}],
   *     "Usage": {"ModelCalls":0,"PromptTokens":0,"CompletionTokens":0},
   *     "CreatedAt": "2026-12-24T11:15:00+08:00",
   *     "UpdatedAt": "2026-12-24T11:15:00+08:00"
   *   }
   */
  data?: SubmitOperatorTaskResponseBodyData;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 1AD222E9-E606-4A42-BF6D-8A4442913CEF
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: SubmitOperatorTaskResponseBodyData,
      requestId: 'string',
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

