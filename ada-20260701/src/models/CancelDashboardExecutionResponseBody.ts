// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CancelDashboardExecutionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The unique identity of the request. You can use this ID for Tracing Analysis and troubleshooting.
   * 
   * @example
   * 0A1B2C3D-4E5F-6789-ABCD-EF0123456789
   */
  requestId?: string;
  /**
   * @remarks
   * The acceptance status of the cancellation request. Valid values: `CANCELLED` (the job is still in the queue and has been directly marked as canceled locally), `CANCELLING` (the cancellation request has been accepted but termination is not yet confirmed, which includes cases where the cancellation command has been sent to the upstream data source, the job is in the result writing phase, or the queue status is undergoing concurrent transitions), and `ALREADY_FINISHED` (the job has already finished).
   * 
   * @example
   * CANCELLING
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

