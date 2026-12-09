// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TicketQueryOrderResponseBodyDataOrder extends $dara.Model {
  /**
   * @remarks
   * The fund status. Valid values:
   * - 1: Unpaid.
   * - 2: Payment in progress.
   * - 3: Completed.
   * - 4: Refunded.
   * 
   * @example
   * 1
   */
  fundStatus?: number;
  /**
   * @remarks
   * The Alibaba Travel order ID.
   * 
   * @example
   * 123456
   */
  orderId?: string;
  /**
   * @remarks
   * The order status. Valid values:
   * - 1: Pending payment.
   * - 2: Pending ticketing.
   * - 3: Completed.
   * - 4: Closed.
   * 
   * @example
   * 1
   */
  orderStatus?: number;
  static names(): { [key: string]: string } {
    return {
      fundStatus: 'FundStatus',
      orderId: 'OrderId',
      orderStatus: 'OrderStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fundStatus: 'number',
      orderId: 'string',
      orderStatus: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketQueryOrderResponseBodyDataVouchers extends $dara.Model {
  /**
   * @remarks
   * The voucher code.
   * 
   * @example
   * 1234567890
   */
  code?: string;
  /**
   * @remarks
   * The total number of times the voucher can be redeemed.
   * 
   * @example
   * 10
   */
  totalTimes?: number;
  /**
   * @remarks
   * The voucher type. Valid values:
   * - 1: Voucher code.
   * - 2: Image.
   * - 3: PDF.
   * 
   * @example
   * 1
   */
  type?: number;
  /**
   * @remarks
   * The URL of the QR code voucher image.
   * 
   * @example
   * https://www.alitrip.com/1234567890.png
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      totalTimes: 'TotalTimes',
      type: 'Type',
      url: 'Url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      totalTimes: 'number',
      type: 'number',
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketQueryOrderResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The order information.
   */
  order?: TicketQueryOrderResponseBodyDataOrder;
  /**
   * @remarks
   * The list of vouchers.
   */
  vouchers?: TicketQueryOrderResponseBodyDataVouchers[];
  static names(): { [key: string]: string } {
    return {
      order: 'Order',
      vouchers: 'Vouchers',
    };
  }

  static types(): { [key: string]: any } {
    return {
      order: TicketQueryOrderResponseBodyDataOrder,
      vouchers: { 'type': 'array', 'itemType': TicketQueryOrderResponseBodyDataVouchers },
    };
  }

  validate() {
    if(this.order && typeof (this.order as any).validate === 'function') {
      (this.order as any).validate();
    }
    if(Array.isArray(this.vouchers)) {
      $dara.Model.validateArray(this.vouchers);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketQueryOrderResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned data.
   */
  data?: TicketQueryOrderResponseBodyData;
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * DistributorOrderIdInvalid
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * Invalid distributor order ID
   */
  errorMsg?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 51593418-8C73-5E47-8BA8-3F1D4A00CC0B
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      errorCode: 'ErrorCode',
      errorMsg: 'ErrorMsg',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: TicketQueryOrderResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

