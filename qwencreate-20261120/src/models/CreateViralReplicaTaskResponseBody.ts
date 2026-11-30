// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateViralReplicaTaskResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The task-level error code. This parameter is returned when an error occurs during task processing and an error code is available. You can use this parameter together with message in the same object for troubleshooting.
   * 
   * @example
   * InvalidParameter
   */
  code?: string;
  /**
   * @remarks
   * The task end time in ISO 8601 format with the UTC+8 time zone offset. This parameter is omitted if the task has not ended.
   * 
   * @example
   * 2026-11-20T20:01:00+08:00
   */
  endTime?: string;
  /**
   * @remarks
   * The task-level error description. This parameter is returned when error details are available to explain the cause of the replication task failure.
   * 
   * @example
   * Input material URL is unavailable or expired
   */
  message?: string;
  /**
   * @remarks
   * The task submission time in ISO 8601 format with the UTC+8 time zone offset, such as 2026-11-19T00:00:00+08:00.
   * 
   * @example
   * 2026-11-20T20:00:00+08:00
   */
  submitTime?: string;
  /**
   * @remarks
   * The task ID. When you call GetGenerationTask, pass this value as taskId to query the task progress and generation results.
   * 
   * @example
   * task_example_001
   */
  taskId?: string;
  /**
   * @remarks
   * The task status. PENDING indicates that the task is waiting to be processed. RUNNING indicates that the task is being processed. SUCCEEDED indicates that the task is successful. FAILED indicates that the task failed. CANCELED indicates that the task is canceled.
   * 
   * @example
   * FAILED
   */
  taskStatus?: string;
  /**
   * @remarks
   * The task type. For a viral video replication task created by this operation, the value is VIRAL_REPLICA.
   * 
   * @example
   * VIRAL_REPLICA
   */
  taskType?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      endTime: 'endTime',
      message: 'message',
      submitTime: 'submitTime',
      taskId: 'taskId',
      taskStatus: 'taskStatus',
      taskType: 'taskType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      endTime: 'string',
      message: 'string',
      submitTime: 'string',
      taskId: 'string',
      taskStatus: 'string',
      taskType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateViralReplicaTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code of the request processing. OK indicates that the call is successful, and the task progress is subject to data.taskStatus. If the call fails, the corresponding error code is returned.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The information about the viral video replication task created in this call, including the task ID and current status. If the task has failed, this object may also contain the task error details. The value is null if the call fails.
   */
  data?: CreateViralReplicaTaskResponseBodyData;
  /**
   * @remarks
   * The result description of the API call. The value is SUCCESS if the call is successful, or the cause of the failure if the call fails.
   * 
   * @example
   * SUCCESS
   */
  message?: string;
  /**
   * @remarks
   * The request ID of the API call. Provide this value when you troubleshoot call issues. To query the task progress, use data.taskId.
   * 
   * @example
   * demo-request-001
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: CreateViralReplicaTaskResponseBodyData,
      message: 'string',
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

