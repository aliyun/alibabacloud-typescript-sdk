// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetWatermarkSignTaskResultResponseBody extends $dara.Model {
  /**
   * @remarks
   * The **business error code**. `"OK"` is returned when the request succeeds.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The error code of the task. This parameter is returned when Status is FAILED.
   * 
   * @example
   * C2PA_CERTIFICATE_SERVICE_UNAVAILABLE
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message of the task. This parameter is returned under the same conditions as ErrorCode.
   * 
   * @example
   * the certificate service is temporarily unavailable
   */
  errorMessage?: string;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The error message returned when the task fails.
   * 
   * @example
   * mediaFakeCheck error: code=4010 message=async poll timeout after 30 retries, uuid:D9390706E5EC263C09825D414601BDE7_33.63.90.51_1784254068.723000_937
   */
  message?: string;
  /**
   * @remarks
   * The destination object key returned when the signing result is written to the user\"s bucket. This parameter is returned only when the task succeeds.
   * 
   * @example
   * ai-deepsign-signed/example_signed.png
   */
  objectKey?: string;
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
   * The temporary download URL of the signed file. This parameter is returned when the task succeeds in internal bucket mode.
   * 
   * @example
   * https://example-bucket.oss-cn-hangzhou.aliyuncs.com/example_signed.png?Expires=1788000000&Signature=***
   */
  signedFileUrl?: string;
  /**
   * @remarks
   * The current processing stage. Valid values:
   * - WATERMARK: The invisible watermark embedding stage.
   * - SIGNING: The C2PA signing stage.
   * 
   * @example
   * SIGNING
   */
  stage?: string;
  /**
   * @remarks
   * The status of the task. Valid values:
   * - PROCESSING: The task is being processed.
   * - SUCCEEDED: The task succeeded. This is a terminal state.
   * - FAILED: The task failed. This is a terminal state.
   * - CANCELED: The task is canceled. This is a terminal state.
   * 
   * @example
   * SUCCEEDED
   */
  status?: string;
  /**
   * @remarks
   * Indicates whether the request succeeded.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The ID of the combined task.
   * 
   * @example
   * f47ac10b-58cc-4372-a567-0e02b2c3d479
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      objectKey: 'ObjectKey',
      requestId: 'RequestId',
      signedFileUrl: 'SignedFileUrl',
      stage: 'Stage',
      status: 'Status',
      success: 'Success',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      errorCode: 'string',
      errorMessage: 'string',
      httpStatusCode: 'number',
      message: 'string',
      objectKey: 'string',
      requestId: 'string',
      signedFileUrl: 'string',
      stage: 'string',
      status: 'string',
      success: 'boolean',
      taskId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

