// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetLastOnceTaskInfoResponseBodyTaskInfo extends $dara.Model {
  /**
   * @remarks
   * The progress percentage of the task.
   * 
   * @example
   * 69
   */
  progress?: number;
  /**
   * @remarks
   * The execution result of the scan task. Valid values:
   * 
   * - **SUCCESS**: The scan task is executed successfully.
   * - **TASK_NOT_SUPPORT_REGION**: The image is in a region that does not support scanning.
   * - **TASK_NOT_EXISTS**: The task does not exist.
   * 
   * @example
   * SUCCESS
   */
  result?: string;
  /**
   * @remarks
   * The status of the task. Valid values:
   * - **INIT**: Pending.
   * - **START**: Started.
   * - **SUCCESS**: Completed.
   * - **TIMEOUT**: Timed out.
   * 
   * @example
   * SUCCESS
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      progress: 'Progress',
      result: 'Result',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      progress: 'number',
      result: 'string',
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

export class GetLastOnceTaskInfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The execution time of the task. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1671184531000
   */
  collectTime?: number;
  /**
   * @remarks
   * The number of completed tasks.
   * 
   * @example
   * 67
   */
  finishCount?: number;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * BE120DAB-F4E7-4C53-ADC3-A97578AB****
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the latest scan task.
   * 
   * @example
   * 123456
   */
  taskId?: number;
  /**
   * @remarks
   * The information about the latest task.
   */
  taskInfo?: GetLastOnceTaskInfoResponseBodyTaskInfo;
  /**
   * @remarks
   * The total number of entries.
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
      taskId: 'number',
      taskInfo: GetLastOnceTaskInfoResponseBodyTaskInfo,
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

