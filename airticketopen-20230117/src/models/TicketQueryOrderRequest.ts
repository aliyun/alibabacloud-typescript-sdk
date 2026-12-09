// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TicketQueryOrderRequest extends $dara.Model {
  /**
   * @remarks
   * The distributor account number.
   * 
   * This parameter is required.
   * 
   * @example
   * 123456
   */
  accountNo?: number;
  /**
   * @remarks
   * The distributor order ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 123456
   */
  distributorOrderId?: string;
  static names(): { [key: string]: string } {
    return {
      accountNo: 'AccountNo',
      distributorOrderId: 'DistributorOrderId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountNo: 'number',
      distributorOrderId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

