// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OpenOnsServiceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The order ID.
   * 
   * @example
   * 2068689****0272
   */
  orderId?: string;
  /**
   * @remarks
   * The common parameter. Each request has a unique ID, which is active for troubleshooting.
   * 
   * @example
   * 8C5B4603-8977-4513-AB60-9C3E2F88****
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

