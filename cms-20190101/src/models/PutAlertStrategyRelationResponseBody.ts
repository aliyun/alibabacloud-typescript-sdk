// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PutAlertStrategyRelationResponseBody extends $dara.Model {
  /**
   * @example
   * 200
   */
  code?: string;
  /**
   * @example
   * 1234567890123456
   */
  data?: string;
  /**
   * @example
   * request_fail
   */
  message?: string;
  /**
   * @example
   * E41B6F7C-0A39-45C8-B2F4-118D90F3157C
   */
  requestId?: string;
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

