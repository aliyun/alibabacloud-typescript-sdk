// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RunSessionScanTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business status code. A value of 200 indicates success. A backend error code, such as ERR.* or InvalidParameter.*, indicates failure.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The task definition ID, which is returned by the create or list task operation. The value must be a positive integer in string format.
   * 
   * @example
   * 1024
   */
  definitionId?: string;
  /**
   * @remarks
   * The scheduling and delivery status. The status changes asynchronously after the request is accepted.
   * 
   * @example
   * SUBMITTED
   */
  dispatchStatus?: string;
  /**
   * @remarks
   * The error description. This field is empty if the request is successful.
   * 
   * @example
   * success
   */
  message?: string;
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
   * The scan status. Valid values:
   * - QUEUED: Queued.
   * - RUNNING: Running.
   * - SUCCESS: Successful.
   * - FAILED: Failed.
   * - CANCELLED: Canceled.
   * 
   * @example
   * SUCCESS
   */
  status?: string;
  /**
   * @remarks
   * The execution ID of the scan, which is returned by the run operation or the execution record list.
   * 
   * @example
   * SCAN-20261214-0123456789ab
   */
  taskKey?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      definitionId: 'definitionId',
      dispatchStatus: 'dispatchStatus',
      message: 'message',
      requestId: 'requestId',
      status: 'status',
      taskKey: 'taskKey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      definitionId: 'string',
      dispatchStatus: 'string',
      message: 'string',
      requestId: 'string',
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

