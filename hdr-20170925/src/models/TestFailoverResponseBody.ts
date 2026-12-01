// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TestFailoverResponseBody extends $dara.Model {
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
   * Error message
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * Unique request ID.
   * 
   * @example
   * 6758891B-CF5A-5CA6-BF59-633573B91140
   */
  requestId?: string;
  /**
   * @remarks
   * Whether the call was successful.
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
   * t-000h3k00ckeknbukn5a5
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

