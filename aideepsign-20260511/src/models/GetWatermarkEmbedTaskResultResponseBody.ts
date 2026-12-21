// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetWatermarkEmbedTaskResultResponseBody extends $dara.Model {
  /**
   * @remarks
   * **The business error code.** A value of "OK" is returned if the request is successful.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * **The HTTP status code.** A value of 200 is returned if the request is successful.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The cause of the task failure. This parameter is returned only when Status is failed.
   * 
   * @example
   * poll timeout: no result within 10m0s
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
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
   * - succeeded: **desired state**, successful.
   * - failed: **desired state**, failed.
   * 
   * Normal lifecycle of a task:
   * queueing -> submitting -> running -> succeeded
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
   * The ID of the invisible watermark embedding task.
   * 
   * @example
   * f47ac10b-58cc-4372-a567-0e02b2c3d479
   */
  taskId?: string;
  /**
   * @remarks
   * The pre-signed URL used to access the watermarked file. This parameter is returned only when Status is succeeded.
   * 
   * @example
   * https://oss-bucket.example.com/aideepsign/...
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      requestId: 'RequestId',
      status: 'Status',
      success: 'Success',
      taskId: 'TaskId',
      url: 'Url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      status: 'string',
      success: 'boolean',
      taskId: 'string',
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

