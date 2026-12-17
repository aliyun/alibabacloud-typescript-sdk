// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetRdGlobalOnceTaskResultInfoResponseBodyTaskInfo extends $dara.Model {
  /**
   * @remarks
   * The status of the root task. Valid values:
   * - **INIT**: Pending.
   * - **START**: Started.
   * - **PUSH_SUCCESS**: Delivered.
   * - **SUCCESS**: Completed.
   * - **FAIL**: Failed.
   * - **TIMEOUT**: Timed out.
   * - **CANCEL**: Canceled.
   * 
   * @example
   * SUCCESS
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      status: 'Status',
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

export class GetRdGlobalOnceTaskResultInfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The start time of the task. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1671184531000
   */
  collectTime?: number;
  /**
   * @remarks
   * The number of completed subtasks for member accounts.
   * 
   * @example
   * 47
   */
  finishCount?: number;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * CE500770-42D3-442E-9DDD-156E0F9F****
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the global task (root task). The value is a 32-character hexadecimal string.
   * 
   * @example
   * 9dfa3a7eb9547781632785b49003****
   */
  taskId?: string;
  /**
   * @remarks
   * The task information object.
   */
  taskInfo?: GetRdGlobalOnceTaskResultInfoResponseBodyTaskInfo;
  /**
   * @remarks
   * The total number of subtasks for the global task, which is the number of managed member accounts covered by the task.
   * 
   * @example
   * 44
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      collectTime: 'CollectTime',
      finishCount: 'FinishCount',
      requestId: 'RequestId',
      taskId: 'TaskId',
      taskInfo: 'TaskInfo',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      collectTime: 'number',
      finishCount: 'number',
      requestId: 'string',
      taskId: 'string',
      taskInfo: GetRdGlobalOnceTaskResultInfoResponseBodyTaskInfo,
      totalCount: 'number',
    };
  }

  validate() {
    if(this.taskInfo && typeof (this.taskInfo as any).validate === 'function') {
      (this.taskInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

