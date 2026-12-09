// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TicketCheckRefundRequest extends $dara.Model {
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
  /**
   * @remarks
   * The reason for the refund.
   * 
   * This parameter is required.
   * 
   * @example
   * Change of plans
   */
  refundReason?: string;
  /**
   * @remarks
   * The remarks for the refund.
   * 
   * @example
   * Schedule conflict
   */
  refundRemark?: string;
  static names(): { [key: string]: string } {
    return {
      accountNo: 'AccountNo',
      distributorOrderId: 'DistributorOrderId',
      refundReason: 'RefundReason',
      refundRemark: 'RefundRemark',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountNo: 'number',
      distributorOrderId: 'string',
      refundReason: 'string',
      refundRemark: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

