// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ValidatePriceResponseBodyDataCancellationPoliciesPenalties extends $dara.Model {
  /**
   * @remarks
   * The currency. This field has a value only when the penalty type is AMOUNT.
   * 
   * @example
   * USD
   */
  currency?: string;
  /**
   * @remarks
   * The effective end time, expressed as a UTC millisecond timestamp.
   * 
   * @example
   * 1672617600000
   */
  end?: number;
  /**
   * @remarks
   * The penalty type.
   * 
   * @example
   * PERCENTAGE
   */
  penaltyType?: string;
  /**
   * @remarks
   * The penalty value, expressed as a ratio, amount, or number of nights.
   * 
   * @example
   * 50
   */
  penaltyValue?: string;
  /**
   * @remarks
   * The effective start time, expressed as a UTC millisecond timestamp.
   * 
   * @example
   * 1672531200000
   */
  start?: number;
  /**
   * @remarks
   * traceId
   * 
   * @example
   * traceId
   */
  tracerId?: string;
  static names(): { [key: string]: string } {
    return {
      currency: 'Currency',
      end: 'End',
      penaltyType: 'PenaltyType',
      penaltyValue: 'PenaltyValue',
      start: 'Start',
      tracerId: 'TracerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currency: 'string',
      end: 'number',
      penaltyType: 'string',
      penaltyValue: 'string',
      start: 'number',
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

export class ValidatePriceResponseBodyDataCancellationPolicies extends $dara.Model {
  /**
   * @remarks
   * The list of cancellation penalty details.
   */
  penalties?: ValidatePriceResponseBodyDataCancellationPoliciesPenalties[];
  /**
   * @remarks
   * The cancellation policy type.
   * 
   * @example
   * FREE_CANCELLATION
   */
  policyType?: string;
  /**
   * @remarks
   * traceId
   * 
   * @example
   * traceId
   */
  tracerId?: string;
  static names(): { [key: string]: string } {
    return {
      penalties: 'Penalties',
      policyType: 'PolicyType',
      tracerId: 'TracerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      penalties: { 'type': 'array', 'itemType': ValidatePriceResponseBodyDataCancellationPoliciesPenalties },
      policyType: 'string',
      tracerId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.penalties)) {
      $dara.Model.validateArray(this.penalties);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ValidatePriceResponseBodyDataPricingNightlyPrices extends $dara.Model {
  /**
   * @remarks
   * The amount, expressed in the smallest currency unit.
   * 
   * @example
   * 5000
   */
  amount?: string;
  /**
   * @remarks
   * The date in yyyy-MM-dd format.
   * 
   * @example
   * 2026-07-01
   */
  date?: string;
  /**
   * @remarks
   * traceId
   * 
   * @example
   * traceId
   */
  tracerId?: string;
  static names(): { [key: string]: string } {
    return {
      amount: 'Amount',
      date: 'Date',
      tracerId: 'TracerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      amount: 'string',
      date: 'string',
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

export class ValidatePriceResponseBodyDataPricing extends $dara.Model {
  /**
   * @remarks
   * The currency.
   * 
   * @example
   * USD
   */
  currency?: string;
  /**
   * @remarks
   * The nightly price breakdown.
   */
  nightlyPrices?: ValidatePriceResponseBodyDataPricingNightlyPrices[];
  /**
   * @remarks
   * The total amount, expressed in the smallest currency unit.
   * 
   * @example
   * 10000
   */
  totalAmount?: string;
  /**
   * @remarks
   * traceId
   * 
   * @example
   * traceId
   */
  tracerId?: string;
  static names(): { [key: string]: string } {
    return {
      currency: 'Currency',
      nightlyPrices: 'NightlyPrices',
      totalAmount: 'TotalAmount',
      tracerId: 'TracerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currency: 'string',
      nightlyPrices: { 'type': 'array', 'itemType': ValidatePriceResponseBodyDataPricingNightlyPrices },
      totalAmount: 'string',
      tracerId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.nightlyPrices)) {
      $dara.Model.validateArray(this.nightlyPrices);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ValidatePriceResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The cancellation policies.
   */
  cancellationPolicies?: ValidatePriceResponseBodyDataCancellationPolicies[];
  /**
   * @remarks
   * The price validation result ID, used for subsequent order creation.
   * 
   * @example
   * itemOffer_123
   */
  itemOfferId?: string;
  /**
   * @remarks
   * The pricing information.
   */
  pricing?: ValidatePriceResponseBodyDataPricing;
  /**
   * @remarks
   * traceId
   * 
   * @example
   * traceId
   */
  tracerId?: string;
  static names(): { [key: string]: string } {
    return {
      cancellationPolicies: 'CancellationPolicies',
      itemOfferId: 'ItemOfferId',
      pricing: 'Pricing',
      tracerId: 'TracerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cancellationPolicies: { 'type': 'array', 'itemType': ValidatePriceResponseBodyDataCancellationPolicies },
      itemOfferId: 'string',
      pricing: ValidatePriceResponseBodyDataPricing,
      tracerId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.cancellationPolicies)) {
      $dara.Model.validateArray(this.cancellationPolicies);
    }
    if(this.pricing && typeof (this.pricing as any).validate === 'function') {
      (this.pricing as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ValidatePriceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business data.
   */
  data?: ValidatePriceResponseBodyData;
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
   * traceId
   * 
   * @example
   * traceId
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
      data: ValidatePriceResponseBodyData,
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

