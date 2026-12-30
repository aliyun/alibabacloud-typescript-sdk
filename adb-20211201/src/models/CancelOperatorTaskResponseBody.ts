// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CancelOperatorTaskResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * {"Code":"INVALID_ARGUMENT","Message":"unknown item_ids for task \"op_4d5e6f708192a3b4c5d6e7f89f1c2b3a\""}
   */
  error?: any;
  /**
   * @remarks
   * The list of cancellation results.
   * 
   * @example
   * [
   *       {"Id":"item_0","CancelResult":"CANCELLED"},
   *       {"Id":"item_1","CancelResult":"TOO_LATE"},
   *       {"Id":"item_2","CancelResult":"ALREADY_TERMINAL"}
   *     ]
   */
  results?: any;
  /**
   * @remarks
   * The recalculated aggregated status of the task after cancellation. Valid values: PENDING, RUNNING, SUCCEEDED, PARTIAL, FAILED, and CANCELLED. If there are still pending or running items, the value is RUNNING. If all items are canceled, the value is CANCELLED. If there is a mix of terminal states, the value is PARTIAL. It is returned only when the operation is successful.
   * 
   * @example
   * PARTIAL
   */
  status?: string;
  /**
   * @remarks
   * Indicates whether the business operation is successful. If the value is true, the cancellation results for individual items are returned. If the value is false, a business error envelope is returned. In this case, Data contains only Success, TraceId, and Error, and the HTTP status code remains 200. The failure to cancel a single item does not count as a business failure and is indicated by Results[].CancelResult.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The ID of the task, in the format of op_ followed by a 32-character hexadecimal string, totaling 35 characters. It is returned only when the operation is successful.
   * 
   * @example
   * op_9f1c2b3a4d5e6f708192a3b4c5d6e7f8
   */
  taskId?: string;
  /**
   * @remarks
   * The backend Tracing Analysis ID, in the format of tr_ followed by a 12-character hexadecimal string. It is returned for both successful and failed business operations.
   * 
   * @example
   * tr_1a2b3c4d5e6f
   */
  traceId?: string;
  static names(): { [key: string]: string } {
    return {
      error: 'Error',
      results: 'Results',
      status: 'Status',
      success: 'Success',
      taskId: 'TaskId',
      traceId: 'TraceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      error: 'any',
      results: 'any',
      status: 'string',
      success: 'boolean',
      taskId: 'string',
      traceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CancelOperatorTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned data.
   * 
   * @example
   * {
   *     "Success": true,
   *     "TraceId": "tr_1f2e3d4c5b6a",
   *     "TaskId": "op_4d5e6f708192a3b4c5d6e7f89f1c2b3a",
   *     "Status": "RUNNING",
   *     "Results": [
   *       {"Id":"item_0","CancelResult":"CANCELLED"},
   *       {"Id":"item_1","CancelResult":"TOO_LATE"},
   *       {"Id":"item_2","CancelResult":"ALREADY_TERMINAL"}
   *     ]
   *   }
   */
  data?: CancelOperatorTaskResponseBodyData;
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
      data: CancelOperatorTaskResponseBodyData,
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

