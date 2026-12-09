// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TicketCreateOrderShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The distributor account.
   * 
   * This parameter is required.
   * 
   * @example
   * 123456
   */
  accountNo?: number;
  /**
   * @remarks
   * The contact person.
   * 
   * This parameter is required.
   */
  contactShrink?: string;
  /**
   * @remarks
   * The distributor order ID. This value must be unique.
   * 
   * This parameter is required.
   * 
   * @example
   * 123456
   */
  distributorOrderId?: string;
  /**
   * @remarks
   * The ticket product.
   * 
   * This parameter is required.
   */
  orderProductShrink?: string;
  /**
   * @remarks
   * The purchase quantity.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  quantity?: number;
  /**
   * @remarks
   * The total distribution price of the order.
   * 
   * This parameter is required.
   */
  totalDistributionPriceShrink?: string;
  /**
   * @remarks
   * The list of travelers.
   */
  travelersShrink?: string;
  static names(): { [key: string]: string } {
    return {
      accountNo: 'AccountNo',
      contactShrink: 'Contact',
      distributorOrderId: 'DistributorOrderId',
      orderProductShrink: 'OrderProduct',
      quantity: 'Quantity',
      totalDistributionPriceShrink: 'TotalDistributionPrice',
      travelersShrink: 'Travelers',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountNo: 'number',
      contactShrink: 'string',
      distributorOrderId: 'string',
      orderProductShrink: 'string',
      quantity: 'number',
      totalDistributionPriceShrink: 'string',
      travelersShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

