// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BookResponseBodyDataOrderListOrderAttributeAbaPayLockRateInfo extends $dara.Model {
  /**
   * @remarks
   * The intended payment amount, which is the deduction price converted from the quotation price.
   * 
   * @example
   * 14.2854
   */
  payIntendedAmount?: string;
  /**
   * @remarks
   * The intended payment currency code, which is the deduction currency and the actual currency paid by the user.
   * 
   * @example
   * CNY
   */
  payIntendedCurrencyCode?: string;
  /**
   * @remarks
   * The quotation currency code.
   * 
   * @example
   * USD
   */
  quotationCurrencyCode?: string;
  /**
   * @remarks
   * The locked exchange rate, which is the exchange rate used to convert the quotation price to the actual payment price.
   * 
   * @example
   * 7.1427
   */
  toPayCurrencyRate?: string;
  static names(): { [key: string]: string } {
    return {
      payIntendedAmount: 'pay_intended_amount',
      payIntendedCurrencyCode: 'pay_intended_currency_code',
      quotationCurrencyCode: 'quotation_currency_code',
      toPayCurrencyRate: 'to_pay_currency_rate',
    };
  }

  static types(): { [key: string]: any } {
    return {
      payIntendedAmount: 'string',
      payIntendedCurrencyCode: 'string',
      quotationCurrencyCode: 'string',
      toPayCurrencyRate: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BookResponseBodyDataOrderListOrderAttribute extends $dara.Model {
  /**
   * @remarks
   * The ABA locked exchange rate information. This parameter has a value only when the payment method is ABA payment and the quotation currency is different from the deduction currency.
   */
  abaPayLockRateInfo?: BookResponseBodyDataOrderListOrderAttributeAbaPayLockRateInfo;
  static names(): { [key: string]: string } {
    return {
      abaPayLockRateInfo: 'aba_pay_lock_rate_info',
    };
  }

  static types(): { [key: string]: any } {
    return {
      abaPayLockRateInfo: BookResponseBodyDataOrderListOrderAttributeAbaPayLockRateInfo,
    };
  }

  validate() {
    if(this.abaPayLockRateInfo && typeof (this.abaPayLockRateInfo as any).validate === 'function') {
      (this.abaPayLockRateInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BookResponseBodyDataOrderList extends $dara.Model {
  /**
   * @remarks
   * The order attributes.
   */
  orderAttribute?: BookResponseBodyDataOrderListOrderAttribute;
  /**
   * @remarks
   * The order number.
   * 
   * @example
   * 4966***617111
   */
  orderNum?: number;
  static names(): { [key: string]: string } {
    return {
      orderAttribute: 'order_attribute',
      orderNum: 'order_num',
    };
  }

  static types(): { [key: string]: any } {
    return {
      orderAttribute: BookResponseBodyDataOrderListOrderAttribute,
      orderNum: 'number',
    };
  }

  validate() {
    if(this.orderAttribute && typeof (this.orderAttribute as any).validate === 'function') {
      (this.orderAttribute as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BookResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of order information.
   */
  orderList?: BookResponseBodyDataOrderList[];
  static names(): { [key: string]: string } {
    return {
      orderList: 'order_list',
    };
  }

  static types(): { [key: string]: any } {
    return {
      orderList: { 'type': 'array', 'itemType': BookResponseBodyDataOrderList },
    };
  }

  validate() {
    if(Array.isArray(this.orderList)) {
      $dara.Model.validateArray(this.orderList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BookResponseBodyErrorDataOrderListOrderAttributeAbaPayLockRateInfo extends $dara.Model {
  /**
   * @remarks
   * The intended payment amount, which is the deduction price converted from the quotation price.
   * 
   * @example
   * 14.2854
   */
  payIntendedAmount?: string;
  /**
   * @remarks
   * The intended payment currency code, which is the deduction currency and the actual currency paid by the user.
   * 
   * @example
   * CNY
   */
  payIntendedCurrencyCode?: string;
  /**
   * @remarks
   * The quotation currency code.
   * 
   * @example
   * USD
   */
  quotationCurrencyCode?: string;
  /**
   * @remarks
   * The locked exchange rate, which is the exchange rate used to convert the quotation price to the actual payment price.
   * 
   * @example
   * 7.1427
   */
  toPayCurrencyRate?: string;
  static names(): { [key: string]: string } {
    return {
      payIntendedAmount: 'pay_intended_amount',
      payIntendedCurrencyCode: 'pay_intended_currency_code',
      quotationCurrencyCode: 'quotation_currency_code',
      toPayCurrencyRate: 'to_pay_currency_rate',
    };
  }

  static types(): { [key: string]: any } {
    return {
      payIntendedAmount: 'string',
      payIntendedCurrencyCode: 'string',
      quotationCurrencyCode: 'string',
      toPayCurrencyRate: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BookResponseBodyErrorDataOrderListOrderAttribute extends $dara.Model {
  /**
   * @remarks
   * The ABA locked exchange rate information. This parameter has a value only when the payment method is ABA payment and the quotation currency is different from the deduction currency.
   */
  abaPayLockRateInfo?: BookResponseBodyErrorDataOrderListOrderAttributeAbaPayLockRateInfo;
  static names(): { [key: string]: string } {
    return {
      abaPayLockRateInfo: 'aba_pay_lock_rate_info',
    };
  }

  static types(): { [key: string]: any } {
    return {
      abaPayLockRateInfo: BookResponseBodyErrorDataOrderListOrderAttributeAbaPayLockRateInfo,
    };
  }

  validate() {
    if(this.abaPayLockRateInfo && typeof (this.abaPayLockRateInfo as any).validate === 'function') {
      (this.abaPayLockRateInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BookResponseBodyErrorDataOrderList extends $dara.Model {
  /**
   * @remarks
   * The order attributes.
   */
  orderAttribute?: BookResponseBodyErrorDataOrderListOrderAttribute;
  /**
   * @remarks
   * The order number.
   * 
   * @example
   * 4966***617111
   */
  orderNum?: number;
  static names(): { [key: string]: string } {
    return {
      orderAttribute: 'order_attribute',
      orderNum: 'order_num',
    };
  }

  static types(): { [key: string]: any } {
    return {
      orderAttribute: BookResponseBodyErrorDataOrderListOrderAttribute,
      orderNum: 'number',
    };
  }

  validate() {
    if(this.orderAttribute && typeof (this.orderAttribute as any).validate === 'function') {
      (this.orderAttribute as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BookResponseBodyErrorData extends $dara.Model {
  /**
   * @remarks
   * The list of order information. If a booking request is repeatedly submitted with the same input parameters and the previous booking was successful, the order number is returned.
   */
  orderList?: BookResponseBodyErrorDataOrderList[];
  static names(): { [key: string]: string } {
    return {
      orderList: 'order_list',
    };
  }

  static types(): { [key: string]: any } {
    return {
      orderList: { 'type': 'array', 'itemType': BookResponseBodyErrorDataOrderList },
    };
  }

  validate() {
    if(Array.isArray(this.orderList)) {
      $dara.Model.validateArray(this.orderList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BookResponseBody extends $dara.Model {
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
   * The data returned when the request is successfully processed.
   */
  data?: BookResponseBodyData;
  /**
   * @remarks
   * The business error code.
   * 
   * @example
   * null
   */
  errorCode?: string;
  /**
   * @remarks
   * The data carried in the error response.
   * 
   * @example
   * null
   */
  errorData?: BookResponseBodyErrorData;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * null
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP request status. The value is always 200.
   * 
   * @example
   * 200
   */
  status?: number;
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
      requestId: 'RequestId',
      data: 'data',
      errorCode: 'error_code',
      errorData: 'error_data',
      errorMsg: 'error_msg',
      status: 'status',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      data: BookResponseBodyData,
      errorCode: 'string',
      errorData: BookResponseBodyErrorData,
      errorMsg: 'string',
      status: 'number',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    if(this.errorData && typeof (this.errorData as any).validate === 'function') {
      (this.errorData as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

