// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CancelEmbodiedOperatorTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the cancellation request is accepted. A value of `true` does not mean that the remote execution has stopped.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  cancelRequested?: boolean;
  /**
   * @remarks
   * The request ID, used for Tracing Analysis and troubleshooting.
   * 
   * This parameter is required.
   * 
   * @example
   * 0A1B2C3D-4E5F-6789-ABCD-EF0123456789
   */
  requestId?: string;
  /**
   * @remarks
   * The current execution status of the task. Valid values: `accepted`, `submitting`, `queued`, `running`, `cancelling`, `succeeded`, `failed`, `cancelled`, and `unknown`.
   * 
   * This parameter is required.
   * 
   * @example
   * cancelling
   */
  state?: string;
  /**
   * @remarks
   * Indicates whether the operation is successful. A successful response returns `true`, which only indicates that the cancellation request is accepted. If the operation fails, an error response is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The unique identifier of the task. The format is `opt_` followed by 32 lowercase hexadecimal characters.
   * 
   * This parameter is required.
   * 
   * @example
   * opt_0123456789abcdef0123456789abcdef
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      cancelRequested: 'CancelRequested',
      requestId: 'RequestId',
      state: 'State',
      success: 'Success',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cancelRequested: 'boolean',
      requestId: 'string',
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

