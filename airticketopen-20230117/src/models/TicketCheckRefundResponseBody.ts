// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TicketCheckRefundResponseBodyDataRefundAmount extends $dara.Model {
  /**
   * @remarks
   * The amount in the smallest unit of the currency.
   * 
   * @example
   * 10000
   */
  amount?: number;
  /**
   * @remarks
   * The currency code, such as USD or CNY.
   * 
   * @example
   * USD
   */
  currencyCode?: string;
  static names(): { [key: string]: string } {
    return {
      amount: 'Amount',
      currencyCode: 'CurrencyCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      amount: 'number',
      currencyCode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketCheckRefundResponseBodyDataRefundRuleRefundStageRulesFrom extends $dara.Model {
  /**
   * @remarks
   * The anchor type. Valid values: 1: fixed time. 2: selected travel date. 3: ticket issuance time. 4: expiration date.
   * 
   * @example
   * 1
   */
  anchor?: number;
  /**
   * @remarks
   * The fixed time. Required when anchor is set to 1. Format: yyyy-MM-dd.
   * 
   * @example
   * 2026-01-01
   */
  fixedTime?: string;
  /**
   * @remarks
   * The time of day on the offset date, in HH:MM format.
   * 
   * @example
   * 18:00
   */
  offsetDayOfTime?: string;
  /**
   * @remarks
   * The offset unit. An empty value indicates no offset. Valid values: 1: days. 2: hours. 3: minutes.
   * 
   * @example
   * 1
   */
  offsetUnit?: number;
  /**
   * @remarks
   * The offset value.
   * 
   * @example
   * 1
   */
  offsetValue?: number;
  static names(): { [key: string]: string } {
    return {
      anchor: 'Anchor',
      fixedTime: 'FixedTime',
      offsetDayOfTime: 'OffsetDayOfTime',
      offsetUnit: 'OffsetUnit',
      offsetValue: 'OffsetValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      anchor: 'number',
      fixedTime: 'string',
      offsetDayOfTime: 'string',
      offsetUnit: 'number',
      offsetValue: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketCheckRefundResponseBodyDataRefundRuleRefundStageRulesTo extends $dara.Model {
  /**
   * @remarks
   * The anchor type. Valid values: 1: fixed time. 2: selected travel date. 3: ticket issuance time. 4: expiration date.
   * 
   * @example
   * 1
   */
  anchor?: number;
  /**
   * @remarks
   * The fixed time. Required when anchor is set to 1. Format: yyyy-MM-dd.
   * 
   * @example
   * 2026-01-01
   */
  fixedTime?: string;
  /**
   * @remarks
   * The time of day on the offset date, in HH:MM format.
   * 
   * @example
   * 18:00
   */
  offsetDayOfTime?: string;
  /**
   * @remarks
   * The offset unit. An empty value indicates no offset. Valid values: 1: days. 2: hours. 3: minutes.
   * 
   * @example
   * 1
   */
  offsetUnit?: number;
  /**
   * @remarks
   * The offset value.
   * 
   * @example
   * 1
   */
  offsetValue?: number;
  static names(): { [key: string]: string } {
    return {
      anchor: 'Anchor',
      fixedTime: 'FixedTime',
      offsetDayOfTime: 'OffsetDayOfTime',
      offsetUnit: 'OffsetUnit',
      offsetValue: 'OffsetValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      anchor: 'number',
      fixedTime: 'string',
      offsetDayOfTime: 'string',
      offsetUnit: 'number',
      offsetValue: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketCheckRefundResponseBodyDataRefundRuleRefundStageRules extends $dara.Model {
  /**
   * @remarks
   * The service fee value. The meaning of this field depends on the value of feeType.
   * 
   * @example
   * 10000
   */
  fee?: number;
  /**
   * @remarks
   * The billing basis. Valid values: 1: per ticket. 2: per order.
   * 
   * @example
   * 1
   */
  feeBase?: number;
  /**
   * @remarks
   * The type of refund service fee. Valid values: 1: percentage. 2: fixed amount.
   * 
   * @example
   * 1
   */
  feeType?: number;
  /**
   * @remarks
   * The start time of the tier. A null value indicates no restriction.
   */
  from?: TicketCheckRefundResponseBodyDataRefundRuleRefundStageRulesFrom;
  /**
   * @remarks
   * The end time of the tier. A null value indicates no restriction.
   */
  to?: TicketCheckRefundResponseBodyDataRefundRuleRefundStageRulesTo;
  static names(): { [key: string]: string } {
    return {
      fee: 'Fee',
      feeBase: 'FeeBase',
      feeType: 'FeeType',
      from: 'From',
      to: 'To',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fee: 'number',
      feeBase: 'number',
      feeType: 'number',
      from: TicketCheckRefundResponseBodyDataRefundRuleRefundStageRulesFrom,
      to: TicketCheckRefundResponseBodyDataRefundRuleRefundStageRulesTo,
    };
  }

  validate() {
    if(this.from && typeof (this.from as any).validate === 'function') {
      (this.from as any).validate();
    }
    if(this.to && typeof (this.to as any).validate === 'function') {
      (this.to as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketCheckRefundResponseBodyDataRefundRule extends $dara.Model {
  /**
   * @remarks
   * The tiered refund rules.
   */
  refundStageRules?: TicketCheckRefundResponseBodyDataRefundRuleRefundStageRules[];
  /**
   * @remarks
   * The refund type. Valid values: 1: refundable at any time. 2: conditionally refundable. 3: non-refundable.
   * 
   * @example
   * 2
   */
  refundType?: number;
  static names(): { [key: string]: string } {
    return {
      refundStageRules: 'RefundStageRules',
      refundType: 'RefundType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      refundStageRules: { 'type': 'array', 'itemType': TicketCheckRefundResponseBodyDataRefundRuleRefundStageRules },
      refundType: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.refundStageRules)) {
      $dara.Model.validateArray(this.refundStageRules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketCheckRefundResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the order is eligible for a refund.
   * 
   * @example
   * true
   */
  canRefund?: boolean;
  /**
   * @remarks
   * The amount eligible for refund.
   */
  refundAmount?: TicketCheckRefundResponseBodyDataRefundAmount;
  /**
   * @remarks
   * The refund rule.
   */
  refundRule?: TicketCheckRefundResponseBodyDataRefundRule;
  static names(): { [key: string]: string } {
    return {
      canRefund: 'CanRefund',
      refundAmount: 'RefundAmount',
      refundRule: 'RefundRule',
    };
  }

  static types(): { [key: string]: any } {
    return {
      canRefund: 'boolean',
      refundAmount: TicketCheckRefundResponseBodyDataRefundAmount,
      refundRule: TicketCheckRefundResponseBodyDataRefundRule,
    };
  }

  validate() {
    if(this.refundAmount && typeof (this.refundAmount as any).validate === 'function') {
      (this.refundAmount as any).validate();
    }
    if(this.refundRule && typeof (this.refundRule as any).validate === 'function') {
      (this.refundRule as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketCheckRefundResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response data.
   */
  data?: TicketCheckRefundResponseBodyData;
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
      data: TicketCheckRefundResponseBodyData,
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

