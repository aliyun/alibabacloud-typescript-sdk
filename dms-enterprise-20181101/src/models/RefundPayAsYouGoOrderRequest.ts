// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RefundPayAsYouGoOrderRequest extends $dara.Model {
  /**
   * @remarks
   * The instance ID of the sales order.
   * 
   * This parameter is required.
   * 
   * @example
   * 27****
   */
  instanceId?: string;
  /**
   * @remarks
   * The ID of the order for the purchased pay-as-you-go service. You can call the ListEffectiveOrders operation to obtain the value of this parameter. Only pay-as-you-go order IDs are supported.
   * 
   * This parameter is required.
   * 
   * @example
   * 2190037****
   */
  orderId?: string;
  /**
   * @remarks
   * The tenant ID. You can obtain the tenant ID by moving the pointer over the profile picture in the upper-right corner of the console. For more information, see [View tenant information](https://help.aliyun.com/document_detail/181330.html).
   * 
   * @example
   * 3***
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      orderId: 'OrderId',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      orderId: 'string',
      tid: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

