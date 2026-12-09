// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TicketQueryRefundOrderResponseBodyDataRefundOrders extends $dara.Model {
  /**
   * @remarks
   * The fund status. Valid values: 1: Not refunded. 2: Refunding. 3: Refunded. 4: Refund failed.
   * 
   * @example
   * 1
   */
  fundStatus?: number;
  /**
   * @remarks
   * The order status. Valid values: 1: Pending review. 2: Pending refund. 3: Completed. 4: Rejected. 5: Canceled.
   * 
   * @example
   * 1
   */
  orderStatus?: number;
  static names(): { [key: string]: string } {
    return {
      fundStatus: 'FundStatus',
      orderStatus: 'OrderStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fundStatus: 'number',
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

export class TicketQueryRefundOrderResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of refund orders.
   */
  refundOrders?: TicketQueryRefundOrderResponseBodyDataRefundOrders[];
  static names(): { [key: string]: string } {
    return {
      refundOrders: 'RefundOrders',
    };
  }

  static types(): { [key: string]: any } {
    return {
      refundOrders: { 'type': 'array', 'itemType': TicketQueryRefundOrderResponseBodyDataRefundOrders },
    };
  }

  validate() {
    if(Array.isArray(this.refundOrders)) {
      $dara.Model.validateArray(this.refundOrders);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketQueryRefundOrderResponseBody extends $dara.Model {
  /**
   * @remarks
   * The data.
   */
  data?: TicketQueryRefundOrderResponseBodyData;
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
   * The distributor order ID is invalid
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
   * Indicates whether the request is successful.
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
      data: TicketQueryRefundOrderResponseBodyData,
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

