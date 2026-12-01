// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ReversedEnableReplicationResponseBody extends $dara.Model {
  /**
   * @remarks
   * API return code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * Error message.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * Request ID.
   * 
   * @example
   * D5CF3A51-1F39-5B16-AC0C-AD9B632D100D
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the operation succeeded.
   * 
   * @example
   * True
   */
  success?: boolean;
  /**
   * @remarks
   * Job ID.
   * 
   * @example
   * t-0004ka624vrxwublmqw6
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      requestId: 'string',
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

