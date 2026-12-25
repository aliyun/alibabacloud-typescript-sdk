// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OpenCmsServiceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The order ID for the service activation.
   * 
   * @example
   * 211206750270***
   */
  orderId?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * E5A72B5B-4F44-438C-B68A-147FD5DC53A8
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      orderId: 'OrderId',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      orderId: 'string',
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

