// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteVpnAttachmentResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code returned for the current task. A value of **200** indicates that the task is successful.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The message returned for the current task.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 29440C49-398F-3D06-BA8B-E3CD13F3246D
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the current task was successfully executed.
   * 
   * - **true**: The task was successfully executed.
   * - **false**: The task was not successfully executed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

