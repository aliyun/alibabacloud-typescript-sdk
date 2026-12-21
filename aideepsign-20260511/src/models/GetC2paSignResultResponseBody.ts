// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetC2paSignResultResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business error code of the API call. `OK` is returned when the call succeeds.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The error code for a failed task. This parameter is returned only when `Status` is `FAILED`.
   * 
   * @example
   * C2PA_FORMAT_UNSUPPORTED
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message for a failed task. This parameter is returned only when `Status` is `FAILED`.
   * 
   * @example
   * only valid JPEG and PNG source files are supported
   */
  errorMessage?: string;
  /**
   * @remarks
   * The number of objects that failed to be signed, were skipped, or were terminated in a bucket task. This parameter is returned only when the bucket task is in the `SUCCEEDED` or `CANCELED` state.
   * 
   * @example
   * 2
   */
  failedCount?: number;
  /**
   * @remarks
   * The HTTP status code. `200` is returned when the API call succeeds.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The additional information. `success` is returned when the API call succeeds.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The destination object key returned when the signing result is written to the user\"s bucket. This parameter is returned only when a single-file task succeeds.
   * 
   * @example
   * ai-deepsign-signed/example_signed.png
   */
  objectKey?: string;
  /**
   * @remarks
   * The temporary download URL returned when a bucket task enters the `CANCELED` state and the JSON report is successfully generated. The report covers only the objects discovered before the task was terminated.
   * 
   * @example
   * https://example-bucket.oss-cn-hangzhou.aliyuncs.com/c2pa_report.json?Expires=1788000000&Signature=***
   */
  reportFileUrl?: string;
  /**
   * @remarks
   * The object key of the final standard JSON report for a bucket task. This parameter is returned only when the bucket task succeeds.
   * 
   * @example
   * ai-deepsign-signed/047b8305-9572-4eed-b7fb-8588b989b6e5/c2pa_report.json
   */
  reportObjectKey?: string;
  /**
   * @remarks
   * The request ID of the OpenAPI call.
   * 
   * @example
   * A1B2C3D4-E5F6-7890-ABCD-EF1234567890
   */
  requestId?: string;
  /**
   * @remarks
   * The temporary download URL of the signature file. This parameter is returned only when `Status` is `SUCCEEDED`.
   * 
   * @example
   * https://example.oss-cn-hangzhou.aliyuncs.com/...
   */
  signedFileUrl?: string;
  /**
   * @remarks
   * The task status. Valid values: `PROCESSING`, `SUCCEEDED`, and `FAILED`.
   * 
   * @example
   * SUCCEEDED
   */
  status?: string;
  /**
   * @remarks
   * The number of successfully signed objects in a bucket task. This parameter is returned only when the bucket task is in the `SUCCEEDED` or `CANCELED` state.
   * 
   * @example
   * 1
   */
  succeededCount?: number;
  /**
   * @remarks
   * Indicates whether the query call was successful. This value may still be `true` even if the task itself failed.
   * 
   * @example
   * True
   */
  success?: boolean;
  /**
   * @remarks
   * The C2PA signing task ID.
   * 
   * @example
   * 7093c29e-f472-4e1e-91c6-a43df7c7382e
   */
  taskId?: string;
  /**
   * @remarks
   * The task type. Valid values: `FILE` and `BUCKET`.
   * 
   * @example
   * BUCKET
   */
  taskType?: string;
  /**
   * @remarks
   * The total number of objects scanned in a bucket task. This parameter is returned only when the bucket task is in the `SUCCEEDED` or `CANCELED` state.
   * 
   * @example
   * 3
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      failedCount: 'FailedCount',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      objectKey: 'ObjectKey',
      reportFileUrl: 'ReportFileUrl',
      reportObjectKey: 'ReportObjectKey',
      requestId: 'RequestId',
      signedFileUrl: 'SignedFileUrl',
      status: 'Status',
      succeededCount: 'SucceededCount',
      success: 'Success',
      taskId: 'TaskId',
      taskType: 'TaskType',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      errorCode: 'string',
      errorMessage: 'string',
      failedCount: 'number',
      httpStatusCode: 'number',
      message: 'string',
      objectKey: 'string',
      reportFileUrl: 'string',
      reportObjectKey: 'string',
      requestId: 'string',
      signedFileUrl: 'string',
      status: 'string',
      succeededCount: 'number',
      success: 'boolean',
      taskId: 'string',
      taskType: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

