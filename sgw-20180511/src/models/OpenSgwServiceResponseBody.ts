// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OpenSgwServiceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The order ID.
   * 
   * @example
   * 2410000000****
   */
  orderId?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * ECCBBC17-0C21-5272-9754-9C1AAF83****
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

