// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TestHttpEventConfigResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code. A value of 200 indicates success, and other values indicate failure. You can determine the cause of the failure based on this code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The raw response from the callback URL.
   * 
   * @example
   * true
   */
  data?: string;
  /**
   * @remarks
   * Returns error details when the request fails, and returns successful when the request succeeds.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 9987D326-83D9-4A42-B9A5-0B27F9B40539
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. A value of true indicates success, and a value of false or null indicates failure.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: 'string',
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

