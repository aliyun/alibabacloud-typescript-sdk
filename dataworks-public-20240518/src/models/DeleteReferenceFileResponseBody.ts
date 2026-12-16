// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteReferenceFileResponseBody extends $dara.Model {
  /**
   * @remarks
   * The BFF response code. The string `200` indicates success.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * Indicates whether the resource file is deleted.
   * 
   * @example
   * true
   */
  data?: boolean;
  /**
   * @remarks
   * The description of the BFF request result. This field may be empty if the request is successful.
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

