// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateVideoTaskResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The error code when the task execution fails, which is used to locate the cause of the task failure. The top-level code indicates the result of the API call. For the task status, see data.taskStatus.
   * 
   * @example
   * InvalidParameter
   */
  code?: string;
  /**
   * @remarks
   * The task end time in ISO 8601 format with the time zone offset, such as `2026-11-20T20:01:00+08:00`. This parameter can be empty if the task has not ended.
   * 
   * @example
   * 2026-11-20T20:01:00+08:00
   */
  endTime?: string;
  /**
   * @remarks
   * The cause description when the task execution fails. You can use this parameter together with data.code for troubleshooting. The top-level message describes the result of the API call.
   * 
   * @example
   * Input material URL is unavailable or expired
   */
  message?: string;
  /**
   * @remarks
   * The task submission time in ISO 8601 format with the UTC+8 time zone offset, such as `2026-11-19T00:00:00+08:00`.
   * 
   * @example
   * 2026-11-19T00:00:00+08:00
   */
  submitTime?: string;
  /**
   * @remarks
   * The task ID. When calling GetGenerationTask, pass this value as taskId to query the task progress and generation results.
   * 
   * @example
   * tsk_8a7247f39b2c4d80a6e51c70fd93b142
   */
  taskId?: string;
  /**
   * @remarks
   * The task status. Valid values: `PENDING` for waiting to be processed, `RUNNING` for processing, `SUCCEEDED` for success, `FAILED` for failure, and `CANCELED` for canceled.
   * 
   * @example
   * FAILED
   */
  taskStatus?: string;
  /**
   * @remarks
   * The task type. For video generation tasks created by this operation, the value is `VIDEO_GENERATION`.
   * 
   * @example
   * VIDEO_GENERATION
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

export class CreateVideoTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code of the request processing. `OK` indicates that the call is successful, and the task progress is subject to data.taskStatus. If the call fails, the corresponding error code is returned.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The video generation task information, including the task ID, task type, current status, and submission time. The value is `null` if the call fails.
   */
  data?: CreateVideoTaskResponseBodyData;
  /**
   * @remarks
   * The result description of the API call. The value is `SUCCESS` if the call is successful, or the cause of failure if the call fails.
   * 
   * @example
   * SUCCESS
   */
  message?: string;
  /**
   * @remarks
   * The request ID of the API call. Provide this value when troubleshooting call issues. To query the task progress, use data.taskId.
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
      data: CreateVideoTaskResponseBodyData,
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

