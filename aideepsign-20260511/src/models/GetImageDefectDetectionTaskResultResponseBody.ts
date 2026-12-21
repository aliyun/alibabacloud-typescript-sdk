// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetImageDefectDetectionTaskResultResponseBody extends $dara.Model {
  /**
   * @remarks
   * **The image abnormality reason.** This parameter is returned only when Status is set to succeeded.
   * 
   * @example
   * Blurry main subject
   */
  abnormalityReason?: string;
  /**
   * @remarks
   * **The image abnormality score.** Valid values: 0 to 1. A higher value indicates a more severe image abnormality. This parameter is returned only when Status is set to succeeded.
   * 
   * @example
   * 0.9667
   */
  abnormalityScore?: number;
  /**
   * @remarks
   * **The business error code.** OK is returned if the request is successful.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * **The HTTP status code.** 200 is returned if the request is successful.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The failure cause of the task. This parameter is returned only when Status is set to failed.
   * 
   * @example
   * poll timeout: no result within 30m0s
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
   * The original downstream detection result in JSON string format. The AbnormalityScore and AbnormalityReason parameters are parsed from this original result. The original result is retained for troubleshooting and to pass through new upstream fields.
   * 
   * @example
   * {"image_abnormality_score": 0.75, "image_abnormality_reason": "Blurry main subject"}
   */
  result?: string;
  /**
   * @remarks
   * The risk code. **This field is deprecated and meaningless**. To determine whether an abnormality exists, check the AbnormalityScore, AbnormalityReason, and Result fields.
   * 
   * @example
   * "0"
   */
  riskCode?: string;
  /**
   * @remarks
   * **The task status.** Valid values:
   * - running: The task is running.
   * - succeeded: The task is completed.
   * - failed: The task failed.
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
   * **The task ID.**
   * 
   * @example
   * f47ac10b-58cc-4372-a567-0e02b2c3d479
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      abnormalityReason: 'AbnormalityReason',
      abnormalityScore: 'AbnormalityScore',
      code: 'Code',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      requestId: 'RequestId',
      result: 'Result',
      riskCode: 'RiskCode',
      status: 'Status',
      success: 'Success',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      abnormalityReason: 'string',
      abnormalityScore: 'number',
      code: 'string',
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      result: 'string',
      riskCode: 'string',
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

