// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TestCleanupResponseBody extends $dara.Model {
  /**
   * @remarks
   * Error code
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
   * Request ID
   * 
   * @example
   * 531E3DB9-3ED6-5F06-A09A-721F279CB64B
   */
  requestId?: string;
  /**
   * @remarks
   * Is the operation successful.
   * 
   * @example
   * True
   */
  success?: boolean;
  /**
   * @remarks
   * Task ID.
   * 
   * @example
   * t-000bzkmmlwh6tpzhitdz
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

