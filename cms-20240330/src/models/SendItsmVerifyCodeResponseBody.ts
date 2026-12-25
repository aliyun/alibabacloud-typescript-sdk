// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SendItsmVerifyCodeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The processing result of the request to send the verification code. If the request is processed successfully, `success` is returned.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 01A2B345-678C-4DEF-8A90-BC1234567DEF
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      message: 'string',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

