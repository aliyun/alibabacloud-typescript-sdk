// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateReferenceFileResponseBody extends $dara.Model {
  /**
   * @remarks
   * The BFF response code. The string value `200` indicates success.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * Indicates that the update task is accepted.
   * 
   * @example
   * true
   */
  data?: boolean;
  /**
   * @remarks
   * The BFF request result message. This field may be empty if the request is successful.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0000-ABCD-1234
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: 'boolean',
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

