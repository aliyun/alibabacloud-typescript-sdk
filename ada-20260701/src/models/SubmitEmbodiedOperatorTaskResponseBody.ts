// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitEmbodiedOperatorTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * The acceptance time of the task. The value is a UNIX timestamp in milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1797590000000
   */
  createdAt?: number;
  /**
   * @remarks
   * The unique identifier of the operator used by the task.
   * 
   * This parameter is required.
   * 
   * @example
   * embodied_precheck_mc
   */
  operatorId?: string;
  /**
   * @remarks
   * The request ID, which is used for Tracing Analysis and troubleshooting.
   * 
   * This parameter is required.
   * 
   * @example
   * 0A1B2C3D-4E5F-6789-ABCD-EF0123456789
   */
  requestId?: string;
  /**
   * @remarks
   * The operator version fixed upon acceptance.
   * 
   * This parameter is required.
   * 
   * @example
   * v1.0.0
   */
  resolvedVersion?: string;
  /**
   * @remarks
   * The current execution status of the task. Valid values: `accepted`, `submitting`, `queued`, `running`, `cancelling`, `succeeded`, `failed`, `cancelled`, and `unknown`.
   * 
   * This parameter is required.
   * 
   * @example
   * accepted
   */
  state?: string;
  /**
   * @remarks
   * Indicates whether the operation is successful. A success response returns `true`, which only indicates successful acceptance and does not mean that remote execution is complete. An error response is returned upon failure.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The unique identifier of the created task. The format is `opt_` followed by 32 lowercase hexadecimal characters.
   * 
   * This parameter is required.
   * 
   * @example
   * opt_0123456789abcdef0123456789abcdef
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      createdAt: 'CreatedAt',
      operatorId: 'OperatorId',
      requestId: 'RequestId',
      resolvedVersion: 'ResolvedVersion',
      state: 'State',
      success: 'Success',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdAt: 'number',
      operatorId: 'string',
      requestId: 'string',
      resolvedVersion: 'string',
      state: 'string',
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

