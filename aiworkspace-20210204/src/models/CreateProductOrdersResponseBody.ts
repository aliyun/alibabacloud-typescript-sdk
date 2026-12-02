// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateProductOrdersResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the product purchase request.
   * 
   * @example
   * 3ed6a882-0d85-4dd8-ad36-cd8d74ab9fdb
   */
  buyProductRequestId?: string;
  /**
   * @remarks
   * The message returned for the purchase.
   * 
   * @example
   * Normal
   */
  message?: string;
  /**
   * @remarks
   * The ID of the purchase order.
   * 
   * @example
   * 210292536260646
   */
  orderId?: string;
  /**
   * @remarks
   * The list of IDs of the successfully purchased products.
   * 
   * @example
   * ["PAI_share"]
   */
  productIds?: string[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * ksdjf-jksd-*****slkdjf
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      buyProductRequestId: 'BuyProductRequestId',
      message: 'Message',
      orderId: 'OrderId',
      productIds: 'ProductIds',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      buyProductRequestId: 'string',
      message: 'string',
      orderId: 'string',
      productIds: { 'type': 'array', 'itemType': 'string' },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.productIds)) {
      $dara.Model.validateArray(this.productIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

