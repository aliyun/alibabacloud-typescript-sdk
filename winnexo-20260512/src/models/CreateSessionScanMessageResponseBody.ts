// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSessionScanMessageResponseBody extends $dara.Model {
  /**
   * @remarks
   * The message ID of the assistant response for the current turn.
   * 
   * @example
   * msg-22
   */
  assistantMessageId?: string;
  /**
   * @remarks
   * The business status code. A value of 200 indicates success. A backend error code (ERR.* or InvalidParameter.*) indicates failure.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The turn ID of the custom analysis, which is used to locate the response within the same execution.
   * 
   * @example
   * gen-01
   */
  generationId?: string;
  /**
   * @remarks
   * The generation status. Valid values: QUEUED: Queued. RUNNING: Generating. SUCCESS: Successful. FAILED: Failed. CANCELLED: Canceled.
   * 
   * @example
   * SUCCESS
   */
  generationStatus?: string;
  /**
   * @remarks
   * The error description. This parameter is empty if the request is successful.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The processing phase of the generation for the current turn.
   * 
   * @example
   * PREPARING
   */
  phase?: string;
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
   * The acceptance status of the generation request. Valid values: PENDING: Pending. ACCEPTED: Accepted.
   * 
   * @example
   * ACCEPTED
   */
  submitStatus?: string;
  /**
   * @remarks
   * The execution ID of a scan, which is returned by the run operation or the execution record list.
   * 
   * @example
   * SCAN-20261214-0123456789ab
   */
  taskKey?: string;
  static names(): { [key: string]: string } {
    return {
      assistantMessageId: 'assistantMessageId',
      code: 'code',
      generationId: 'generationId',
      generationStatus: 'generationStatus',
      message: 'message',
      phase: 'phase',
      requestId: 'requestId',
      submitStatus: 'submitStatus',
      taskKey: 'taskKey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assistantMessageId: 'string',
      code: 'string',
      generationId: 'string',
      generationStatus: 'string',
      message: 'string',
      phase: 'string',
      requestId: 'string',
      submitStatus: 'string',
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

