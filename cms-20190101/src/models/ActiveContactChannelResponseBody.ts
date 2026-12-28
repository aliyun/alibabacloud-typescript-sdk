// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ActiveContactChannelResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business result code of the activation request.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The description of the processing result for the activation request. This field may be omitted if the activation is successful. The example only illustrates the meaning of success, and the actual text is subject to the response. Use the Success field to determine whether the activation was successful.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID, which is used to track the processing status of the request.
   * 
   * @example
   * A1B2C3D4-5E6F-4789-8ABC-0123456789AB
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the activation was successful. A value of `true` indicates success.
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

