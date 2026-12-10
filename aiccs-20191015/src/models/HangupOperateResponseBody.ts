// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class HangupOperateResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code of the request. A value of OK indicates that the request is successful.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The description of the status code.
   * 
   * @example
   * OK
   */
  mesage?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * EFD543DD-E087-54A2-AC0B-54E0656511D7
   */
  requestId?: string;
  /**
   * @remarks
   * The return result. Valid values:
   * 
   * - **true**: The call is hung up successfully.
   * 
   * - **false**: The call fails to be hung up.
   * 
   * @example
   * true
   */
  result?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      mesage: 'Mesage',
      requestId: 'RequestId',
      result: 'Result',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      mesage: 'string',
      requestId: 'string',
      result: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

