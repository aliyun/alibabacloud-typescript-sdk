// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ApplyRefundResponseBodyDataTotalPenaltyAmount extends $dara.Model {
  /**
   * @remarks
   * The amount expressed in the smallest currency unit.
   * 
   * @example
   * 10000
   */
  amount?: string;
  /**
   * @remarks
   * The currency code in ISO 4217 format.
   * 
   * @example
   * USD
   */
  currency?: string;
  /**
   * @remarks
   * TraceId
   * 
   * @example
   * TraceId
   */
  tracerId?: string;
  static names(): { [key: string]: string } {
    return {
      amount: 'Amount',
      currency: 'Currency',
      tracerId: 'TracerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      amount: 'string',
      currency: 'string',
      tracerId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ApplyRefundResponseBodyDataTotalRefundAmount extends $dara.Model {
  /**
   * @remarks
   * The amount expressed in the smallest currency unit.
   * 
   * @example
   * 10000
   */
  amount?: string;
  /**
   * @remarks
   * The currency code in ISO 4217 format.
   * 
   * @example
   * USD
   */
  currency?: string;
  /**
   * @remarks
   * TraceId
   * 
   * @example
   * TraceId
   */
  tracerId?: string;
  static names(): { [key: string]: string } {
    return {
      amount: 'Amount',
      currency: 'Currency',
      tracerId: 'TracerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      amount: 'string',
      currency: 'string',
      tracerId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ApplyRefundResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ID of the after-sales refund order.
   * 
   * @example
   * 100001
   */
  sellRefundOrderId?: number;
  /**
   * @remarks
   * The total penalty amount.
   */
  totalPenaltyAmount?: ApplyRefundResponseBodyDataTotalPenaltyAmount;
  /**
   * @remarks
   * The total refund amount.
   */
  totalRefundAmount?: ApplyRefundResponseBodyDataTotalRefundAmount;
  /**
   * @remarks
   * TraceId
   * 
   * @example
   * TraceId
   */
  tracerId?: string;
  static names(): { [key: string]: string } {
    return {
      sellRefundOrderId: 'SellRefundOrderId',
      totalPenaltyAmount: 'TotalPenaltyAmount',
      totalRefundAmount: 'TotalRefundAmount',
      tracerId: 'TracerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      sellRefundOrderId: 'number',
      totalPenaltyAmount: ApplyRefundResponseBodyDataTotalPenaltyAmount,
      totalRefundAmount: ApplyRefundResponseBodyDataTotalRefundAmount,
      tracerId: 'string',
    };
  }

  validate() {
    if(this.totalPenaltyAmount && typeof (this.totalPenaltyAmount as any).validate === 'function') {
      (this.totalPenaltyAmount as any).validate();
    }
    if(this.totalRefundAmount && typeof (this.totalRefundAmount as any).validate === 'function') {
      (this.totalRefundAmount as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ApplyRefundResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business data.
   */
  data?: ApplyRefundResponseBodyData;
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * CreateOrderFailed
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * Failed to create the order
   */
  errorMsg?: string;
  /**
   * @remarks
   * The unique identifier of the request.
   * 
   * @example
   * 260E4F99-983D-1919-834C-5C42E98E5B2B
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
  /**
   * @remarks
   * TraceId
   * 
   * @example
   * TraceId
   */
  tracerId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      errorCode: 'ErrorCode',
      errorMsg: 'ErrorMsg',
      requestId: 'RequestId',
      success: 'Success',
      tracerId: 'TracerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ApplyRefundResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
      requestId: 'string',
      success: 'boolean',
      tracerId: 'string',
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

