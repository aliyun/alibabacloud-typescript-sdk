// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetWatermarkExtractTaskResultResponseBody extends $dara.Model {
  /**
   * @remarks
   * The average extraction confidence level. Valid values: 0 to 1. This parameter is returned only when Status is succeeded.
   * 
   * @example
   * 0.99
   * 
   * @deprecated
   */
  avgAcc?: number;
  /**
   * @remarks
   * The business error code. OK is returned if the request is successful.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * Indicates whether a watermark is detected.
   * 
   * @example
   * true
   */
  detected?: boolean;
  /**
   * @remarks
   * The HTTP status code. A value of 200 is returned if the request is successful.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The cause of the failure when the task fails. This parameter is returned only when Status is failed.
   * 
   * @example
   * The request has failed due to a temporary failure of the server.
   */
  message?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * A1B2C3D4-E5F6-7890-ABCD-EF1234567890
   */
  requestId?: string;
  /**
   * @remarks
   * The task status. Valid values:
   * - queueing: The task is queued.
   * - submitting: The task is being submitted.
   * - running: The task is running.
   * - succeeded: The task is successful. This is a **final state**.
   * - failed: The task fails. This is a **final state**.
   * 
   * The normal lifecycle of a task: queueing -> submitting -> running -> succeeded.
   * 
   * @example
   * succeeded
   */
  status?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The ID of the invisible watermark extraction task.
   * 
   * @example
   * f47ac10b-58cc-4372-a567-0e02b2c3d479
   */
  taskId?: string;
  /**
   * @remarks
   * The extracted watermark content. This parameter is returned only when Status is succeeded and Detected is true.
   * 
   * @example
   * wm-e2e-85970647
   */
  watermarkContent?: string;
  static names(): { [key: string]: string } {
    return {
      avgAcc: 'AvgAcc',
      code: 'Code',
      detected: 'Detected',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      requestId: 'RequestId',
      status: 'Status',
      success: 'Success',
      taskId: 'TaskId',
      watermarkContent: 'WatermarkContent',
    };
  }

  static types(): { [key: string]: any } {
    return {
      avgAcc: 'number',
      code: 'string',
      detected: 'boolean',
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      status: 'string',
      success: 'boolean',
      taskId: 'string',
      watermarkContent: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

