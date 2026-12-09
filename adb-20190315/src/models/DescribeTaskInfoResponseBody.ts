// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeTaskInfoResponseBodyTaskInfo extends $dara.Model {
  /**
   * @remarks
   * The start time. Format: yyyy-MM-ddTHH:mm:ssZ.
   * 
   * @example
   * 2020-01-07T07:39:56Z
   */
  beginTime?: string;
  /**
   * @remarks
   * The end time. Format: yyyy-MM-ddTHH:mm:ssZ.
   * 
   * @example
   * 2020-01-07T08:08:50Z
   */
  finishTime?: string;
  /**
   * @remarks
   * The progress. Unit: percentage (%).
   * 
   * @example
   * 100
   */
  progress?: string;
  /**
   * @remarks
   * The status. Valid values:
   * 
   * - Waiting: waiting
   * - Running: running
   * - Finished: finished
   * - Failed: failed
   * - Closed: closed
   * - Cancel: canceled
   * - Retry: retry
   * - Pause: paused
   * - Stop: interrupted
   * 
   * @example
   * Finished
   */
  status?: string;
  /**
   * @remarks
   * The task ID.
   * 
   * @example
   * 225685759
   */
  taskId?: number;
  static names(): { [key: string]: string } {
    return {
      beginTime: 'BeginTime',
      finishTime: 'FinishTime',
      progress: 'Progress',
      status: 'Status',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      beginTime: 'string',
      finishTime: 'string',
      progress: 'string',
      status: 'string',
      taskId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeTaskInfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 1AD222E9-E606-4A42-BF6D-8A4442913CEF
   */
  requestId?: string;
  /**
   * @remarks
   * The task information.
   */
  taskInfo?: DescribeTaskInfoResponseBodyTaskInfo;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      taskInfo: 'TaskInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      taskInfo: DescribeTaskInfoResponseBodyTaskInfo,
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

