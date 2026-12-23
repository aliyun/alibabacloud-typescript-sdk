// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSessionScanTaskResponseBodyExecution extends $dara.Model {
  /**
   * @remarks
   * The scheduling and delivery status. This status changes asynchronously after the request is accepted.
   * 
   * @example
   * SUBMITTED
   */
  dispatchStatus?: string;
  /**
   * @remarks
   * The scan status. Valid values:
   * - QUEUED: The scan is queued.
   * - RUNNING: The scan is running.
   * - SUCCESS: The scan is successful.
   * - FAILED: The scan failed.
   * - CANCELLED: The scan is canceled.
   * 
   * @example
   * SUCCESS
   */
  status?: string;
  /**
   * @remarks
   * The execution ID of a scan. This ID is returned by the run operation or the execution record list.
   * 
   * @example
   * SCAN-20261214-0123456789ab
   */
  taskKey?: string;
  static names(): { [key: string]: string } {
    return {
      dispatchStatus: 'dispatchStatus',
      status: 'status',
      taskKey: 'taskKey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dispatchStatus: 'string',
      status: 'string',
      taskKey: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateSessionScanTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * The identifier of the reason why the current operation cannot be performed. This field is empty when the operation is allowed.
   * 
   * @example
   * ANALYSIS_RESULT_NOT_READY
   */
  blockedReason?: string;
  /**
   * @remarks
   * The business status code. A value of 200 indicates success. A failure returns a backend error code, such as ERR.* or InvalidParameter.*.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The task definition ID. This ID is returned by the create or list tasks operation and is a positive integer in string format.
   * 
   * @example
   * 1024
   */
  definitionId?: string;
  /**
   * @remarks
   * The initial execution information returned when the task is created and run immediately.
   * 
   * @example
   * {"taskKey":"SCAN-20261214-0123456789ab","status":"SUCCESS","dispatchStatus":"SUBMITTED"}
   */
  execution?: CreateSessionScanTaskResponseBodyExecution;
  /**
   * @remarks
   * The error description. This field is empty when the operation is successful.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The next scheduled execution time in UTC. This field is empty when the schedule is disabled.
   * 
   * @example
   * 2026-12-21T01:00:00Z
   */
  nextRunAt?: string;
  /**
   * @remarks
   * The request tracking ID.
   * 
   * @example
   * 019FF406-1B10-0065-A97D-2D1920C2A03D
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the schedule is enabled. Scheduled executions are not triggered when the schedule is disabled.
   * 
   * @example
   * false
   */
  scheduleEnabled?: boolean;
  /**
   * @remarks
   * The current task version. Pass the version number returned by the most recent query when you update the task.
   * 
   * @example
   * 1
   */
  version?: number;
  static names(): { [key: string]: string } {
    return {
      blockedReason: 'blockedReason',
      code: 'code',
      definitionId: 'definitionId',
      execution: 'execution',
      message: 'message',
      nextRunAt: 'nextRunAt',
      requestId: 'requestId',
      scheduleEnabled: 'scheduleEnabled',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      blockedReason: 'string',
      code: 'string',
      definitionId: 'string',
      execution: CreateSessionScanTaskResponseBodyExecution,
      message: 'string',
      nextRunAt: 'string',
      requestId: 'string',
      scheduleEnabled: 'boolean',
      version: 'number',
    };
  }

  validate() {
    if(this.execution && typeof (this.execution as any).validate === 'function') {
      (this.execution as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

