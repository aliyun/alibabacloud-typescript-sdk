// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PurchaseStaticIPInstanceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * esa-staticip-xxxxxxx
   */
  instanceId?: string;
  /**
   * @remarks
   * The order ID.
   * 
   * @example
   * 31223****11
   */
  orderId?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 019FDF25-4DA4-5C4D-9BAF-A702F066CD87
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      orderId: 'OrderId',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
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

