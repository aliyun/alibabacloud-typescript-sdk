// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ExecuteDataCorrectResponseBody extends $dara.Model {
  /**
   * @remarks
   * Error code.
   * 
   * @example
   * UnknownError
   */
  errorCode?: string;
  /**
   * @remarks
   * Error message.
   * 
   * @example
   * Unknown server error
   */
  errorMessage?: string;
  /**
   * @remarks
   * Request ID.
   * 
   * @example
   * EADDA791-2809-58CE-A303-743A77FF****
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request succeeded. Returns:
   * 
   * - **true**: The request succeeded.
   * 
   * - **false**: The request failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorCode: 'string',
      errorMessage: 'string',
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

