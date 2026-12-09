// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryOrderResponseBodyDataItemInfoCancelPolicyPenalties extends $dara.Model {
  /**
   * @remarks
   * The currency code. This parameter has a value only when the penalty type is AMOUNT.
   * 
   * @example
   * USD
   */
  currency?: string;
  /**
   * @remarks
   * The effective end time (UTC timestamp in milliseconds).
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
   * The penalty value, which can be a percentage, an amount, or a number of nights.
   * 
   * @example
   * 50
   */
  penaltyValue?: string;
  /**
   * @remarks
   * The effective start time (UTC timestamp in milliseconds).
   * 
   * @example
   * 1672531200000
   */
  start?: number;
  /**
   * @remarks
   * TracerId
   * 
   * @example
   * TracerId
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

export class QueryOrderResponseBodyDataItemInfoCancelPolicy extends $dara.Model {
  /**
   * @remarks
   * The details of the cancellation and modification penalties.
   */
  penalties?: QueryOrderResponseBodyDataItemInfoCancelPolicyPenalties[];
  /**
   * @remarks
   * The type of the cancellation and modification policy.
   * 
   * @example
   * FREE_CANCELLATION
   */
  policyType?: string;
  /**
   * @remarks
   * TracerId
   * 
   * @example
   * TracerId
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
      penalties: { 'type': 'array', 'itemType': QueryOrderResponseBodyDataItemInfoCancelPolicyPenalties },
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

export class QueryOrderResponseBodyDataItemInfoDailyPricesPriceCurrency extends $dara.Model {
  /**
   * @remarks
   * The currency code.
   * 
   * @example
   * USD
   */
  currencyCode?: string;
  /**
   * @remarks
   * DefaultFractionDigits
   * 
   * @example
   * 1
   */
  defaultFractionDigits?: number;
  /**
   * @remarks
   * NumericCode
   * 
   * @example
   * 1
   */
  numericCode?: number;
  static names(): { [key: string]: string } {
    return {
      currencyCode: 'CurrencyCode',
      defaultFractionDigits: 'DefaultFractionDigits',
      numericCode: 'NumericCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currencyCode: 'string',
      defaultFractionDigits: 'number',
      numericCode: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryOrderResponseBodyDataItemInfoDailyPricesPrice extends $dara.Model {
  /**
   * @remarks
   * cent
   * 
   * @example
   * 1
   */
  cent?: number;
  /**
   * @remarks
   * The currency.
   */
  currency?: QueryOrderResponseBodyDataItemInfoDailyPricesPriceCurrency;
  static names(): { [key: string]: string } {
    return {
      cent: 'Cent',
      currency: 'Currency',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cent: 'number',
      currency: QueryOrderResponseBodyDataItemInfoDailyPricesPriceCurrency,
    };
  }

  validate() {
    if(this.currency && typeof (this.currency as any).validate === 'function') {
      (this.currency as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryOrderResponseBodyDataItemInfoDailyPrices extends $dara.Model {
  /**
   * @remarks
   * The date.
   * 
   * @example
   * LocalDate
   */
  date?: string;
  /**
   * @remarks
   * The price.
   */
  price?: QueryOrderResponseBodyDataItemInfoDailyPricesPrice;
  static names(): { [key: string]: string } {
    return {
      date: 'Date',
      price: 'Price',
    };
  }

  static types(): { [key: string]: any } {
    return {
      date: 'string',
      price: QueryOrderResponseBodyDataItemInfoDailyPricesPrice,
    };
  }

  validate() {
    if(this.price && typeof (this.price as any).validate === 'function') {
      (this.price as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryOrderResponseBodyDataItemInfoMeal extends $dara.Model {
  /**
   * @remarks
   * The description.
   * 
   * @example
   * Breakfast included
   */
  description?: string;
  /**
   * @remarks
   * The meal type.
   * 
   * @example
   * BREAKFAST
   */
  mealType?: string;
  /**
   * @remarks
   * TracerId
   * 
   * @example
   * TracerId
   */
  tracerId?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      mealType: 'MealType',
      tracerId: 'TracerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      mealType: 'string',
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

export class QueryOrderResponseBodyDataItemInfoSellingTotalPrice extends $dara.Model {
  /**
   * @remarks
   * The amount in the smallest currency unit.
   * 
   * @example
   * 10000
   */
  amount?: string;
  /**
   * @remarks
   * The currency code based on ISO 4217.
   * 
   * @example
   * USD
   */
  currency?: string;
  /**
   * @remarks
   * TracerId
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

export class QueryOrderResponseBodyDataItemInfo extends $dara.Model {
  /**
   * @remarks
   * The cancellation and modification policy.
   */
  cancelPolicy?: QueryOrderResponseBodyDataItemInfoCancelPolicy;
  /**
   * @remarks
   * The check-in date in yyyy-MM-dd format.
   * 
   * @example
   * 2026-07-01
   */
  checkIn?: string;
  /**
   * @remarks
   * The number of guests.
   * 
   * @example
   * 2
   */
  checkInNumber?: number;
  /**
   * @remarks
   * The check-out date in yyyy-MM-dd format.
   * 
   * @example
   * 2026-07-03
   */
  checkOut?: string;
  /**
   * @remarks
   * The daily room rates.
   */
  dailyPrices?: QueryOrderResponseBodyDataItemInfoDailyPrices[];
  /**
   * @remarks
   * The meal information.
   */
  meal?: QueryOrderResponseBodyDataItemInfoMeal;
  /**
   * @remarks
   * The number of rooms.
   * 
   * @example
   * 1
   */
  roomCount?: number;
  /**
   * @remarks
   * The total selling price.
   */
  sellingTotalPrice?: QueryOrderResponseBodyDataItemInfoSellingTotalPrice;
  static names(): { [key: string]: string } {
    return {
      cancelPolicy: 'CancelPolicy',
      checkIn: 'CheckIn',
      checkInNumber: 'CheckInNumber',
      checkOut: 'CheckOut',
      dailyPrices: 'DailyPrices',
      meal: 'Meal',
      roomCount: 'RoomCount',
      sellingTotalPrice: 'SellingTotalPrice',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cancelPolicy: QueryOrderResponseBodyDataItemInfoCancelPolicy,
      checkIn: 'string',
      checkInNumber: 'number',
      checkOut: 'string',
      dailyPrices: { 'type': 'array', 'itemType': QueryOrderResponseBodyDataItemInfoDailyPrices },
      meal: QueryOrderResponseBodyDataItemInfoMeal,
      roomCount: 'number',
      sellingTotalPrice: QueryOrderResponseBodyDataItemInfoSellingTotalPrice,
    };
  }

  validate() {
    if(this.cancelPolicy && typeof (this.cancelPolicy as any).validate === 'function') {
      (this.cancelPolicy as any).validate();
    }
    if(Array.isArray(this.dailyPrices)) {
      $dara.Model.validateArray(this.dailyPrices);
    }
    if(this.meal && typeof (this.meal as any).validate === 'function') {
      (this.meal as any).validate();
    }
    if(this.sellingTotalPrice && typeof (this.sellingTotalPrice as any).validate === 'function') {
      (this.sellingTotalPrice as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryOrderResponseBodyDataPaymentAmount extends $dara.Model {
  /**
   * @remarks
   * The amount in the smallest currency unit.
   * 
   * @example
   * 10000
   */
  amount?: string;
  /**
   * @remarks
   * The currency code based on ISO 4217.
   * 
   * @example
   * USD
   */
  currency?: string;
  /**
   * @remarks
   * TracerId
   * 
   * @example
   * TracerId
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

export class QueryOrderResponseBodyDataPayment extends $dara.Model {
  /**
   * @remarks
   * The payment amount.
   */
  amount?: QueryOrderResponseBodyDataPaymentAmount;
  /**
   * @remarks
   * The payment completion time (UTC timestamp in milliseconds).
   * 
   * @example
   * 1672531200000
   */
  gmtPaid?: number;
  /**
   * @remarks
   * The payment method.
   * 
   * @example
   * BALANCE
   */
  paymentMethod?: string;
  /**
   * @remarks
   * The payment transaction ID.
   * 
   * @example
   * PAY202606290001
   */
  paymentTransactionId?: string;
  static names(): { [key: string]: string } {
    return {
      amount: 'Amount',
      gmtPaid: 'GmtPaid',
      paymentMethod: 'PaymentMethod',
      paymentTransactionId: 'PaymentTransactionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      amount: QueryOrderResponseBodyDataPaymentAmount,
      gmtPaid: 'number',
      paymentMethod: 'string',
      paymentTransactionId: 'string',
    };
  }

  validate() {
    if(this.amount && typeof (this.amount as any).validate === 'function') {
      (this.amount as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryOrderResponseBodyDataRefundOrdersTotalPenaltyAmount extends $dara.Model {
  /**
   * @remarks
   * The amount in the smallest currency unit.
   * 
   * @example
   * 10000
   */
  amount?: string;
  /**
   * @remarks
   * The currency code based on ISO 4217.
   * 
   * @example
   * USD
   */
  currency?: string;
  /**
   * @remarks
   * TracerId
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

export class QueryOrderResponseBodyDataRefundOrdersTotalRefundAmount extends $dara.Model {
  /**
   * @remarks
   * The amount in the smallest currency unit.
   * 
   * @example
   * 10000
   */
  amount?: string;
  /**
   * @remarks
   * The currency code based on ISO 4217.
   * 
   * @example
   * USD
   */
  currency?: string;
  /**
   * @remarks
   * TracerId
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

export class QueryOrderResponseBodyDataRefundOrders extends $dara.Model {
  /**
   * @remarks
   * The creation time of the refund order. The value is a UTC timestamp in milliseconds.
   * 
   * @example
   * 1672531200000
   */
  gmtCreate?: number;
  /**
   * @remarks
   * The refund transaction ID.
   * 
   * @example
   * TXN001
   */
  refundTransactionId?: string;
  /**
   * @remarks
   * The rejection reason.
   * 
   * @example
   * Does not meet the conditions
   */
  rejectReason?: string;
  /**
   * @remarks
   * The external refund order number.
   * 
   * @example
   * RF202606290001
   */
  sellRefundOrderNo?: string;
  /**
   * @remarks
   * The unified refund status.
   * 
   * @example
   * REFUNDED
   */
  status?: string;
  /**
   * @remarks
   * The total penalty amount on the sales side.
   */
  totalPenaltyAmount?: QueryOrderResponseBodyDataRefundOrdersTotalPenaltyAmount;
  /**
   * @remarks
   * The actual refund amount.
   */
  totalRefundAmount?: QueryOrderResponseBodyDataRefundOrdersTotalRefundAmount;
  static names(): { [key: string]: string } {
    return {
      gmtCreate: 'GmtCreate',
      refundTransactionId: 'RefundTransactionId',
      rejectReason: 'RejectReason',
      sellRefundOrderNo: 'SellRefundOrderNo',
      status: 'Status',
      totalPenaltyAmount: 'TotalPenaltyAmount',
      totalRefundAmount: 'TotalRefundAmount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gmtCreate: 'number',
      refundTransactionId: 'string',
      rejectReason: 'string',
      sellRefundOrderNo: 'string',
      status: 'string',
      totalPenaltyAmount: QueryOrderResponseBodyDataRefundOrdersTotalPenaltyAmount,
      totalRefundAmount: QueryOrderResponseBodyDataRefundOrdersTotalRefundAmount,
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

export class QueryOrderResponseBodyDataRoomStaysGuests extends $dara.Model {
  /**
   * @remarks
   * The first name.
   * 
   * @example
   * John
   */
  firstName?: string;
  /**
   * @remarks
   * The last name.
   * 
   * @example
   * Doe
   */
  lastName?: string;
  /**
   * @remarks
   * TraceId
   * 
   * @example
   * TracerId
   */
  tracerId?: string;
  static names(): { [key: string]: string } {
    return {
      firstName: 'FirstName',
      lastName: 'LastName',
      tracerId: 'TracerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      firstName: 'string',
      lastName: 'string',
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

export class QueryOrderResponseBodyDataRoomStays extends $dara.Model {
  /**
   * @remarks
   * The room confirmation ID.
   * 
   * @example
   * CONF001
   */
  confirmationId?: string;
  /**
   * @remarks
   * The list of guests.
   */
  guests?: QueryOrderResponseBodyDataRoomStaysGuests[];
  /**
   * @remarks
   * The room index, starting from 1.
   * 
   * @example
   * 1
   */
  roomIndex?: number;
  /**
   * @remarks
   * The room name.
   * 
   * @example
   * Deluxe king room
   */
  roomName?: string;
  static names(): { [key: string]: string } {
    return {
      confirmationId: 'ConfirmationId',
      guests: 'Guests',
      roomIndex: 'RoomIndex',
      roomName: 'RoomName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      confirmationId: 'string',
      guests: { 'type': 'array', 'itemType': QueryOrderResponseBodyDataRoomStaysGuests },
      roomIndex: 'number',
      roomName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.guests)) {
      $dara.Model.validateArray(this.guests);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryOrderResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The buyer ID.
   * 
   * @example
   * 123456
   */
  buyerId?: string;
  /**
   * @remarks
   * The external order number of the buyer.
   * 
   * @example
   * EXT_ORDER_001
   */
  externalOrderNo?: string;
  /**
   * @remarks
   * The creation time (UTC timestamp in milliseconds).
   * 
   * @example
   * 1672531200000
   */
  gmtCreate?: number;
  /**
   * @remarks
   * The item information.
   */
  itemInfo?: QueryOrderResponseBodyDataItemInfo;
  /**
   * @remarks
   * The order number.
   * 
   * @example
   * SO202606290001
   */
  orderNo?: string;
  /**
   * @remarks
   * The payment information.
   */
  payment?: QueryOrderResponseBodyDataPayment;
  /**
   * @remarks
   * The list of refund orders.
   */
  refundOrders?: QueryOrderResponseBodyDataRefundOrders[];
  /**
   * @remarks
   * The list of room stays.
   */
  roomStays?: QueryOrderResponseBodyDataRoomStays[];
  /**
   * @remarks
   * The sales channel.
   * 
   * @example
   * POP
   */
  salesChannel?: string;
  /**
   * @remarks
   * The unified order status.
   * 
   * @example
   * CONFIRMED
   */
  status?: string;
  /**
   * @remarks
   * TracerId
   * 
   * @example
   * TracerId
   */
  tracerId?: string;
  static names(): { [key: string]: string } {
    return {
      buyerId: 'BuyerId',
      externalOrderNo: 'ExternalOrderNo',
      gmtCreate: 'GmtCreate',
      itemInfo: 'ItemInfo',
      orderNo: 'OrderNo',
      payment: 'Payment',
      refundOrders: 'RefundOrders',
      roomStays: 'RoomStays',
      salesChannel: 'SalesChannel',
      status: 'Status',
      tracerId: 'TracerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      buyerId: 'string',
      externalOrderNo: 'string',
      gmtCreate: 'number',
      itemInfo: QueryOrderResponseBodyDataItemInfo,
      orderNo: 'string',
      payment: QueryOrderResponseBodyDataPayment,
      refundOrders: { 'type': 'array', 'itemType': QueryOrderResponseBodyDataRefundOrders },
      roomStays: { 'type': 'array', 'itemType': QueryOrderResponseBodyDataRoomStays },
      salesChannel: 'string',
      status: 'string',
      tracerId: 'string',
    };
  }

  validate() {
    if(this.itemInfo && typeof (this.itemInfo as any).validate === 'function') {
      (this.itemInfo as any).validate();
    }
    if(this.payment && typeof (this.payment as any).validate === 'function') {
      (this.payment as any).validate();
    }
    if(Array.isArray(this.refundOrders)) {
      $dara.Model.validateArray(this.refundOrders);
    }
    if(Array.isArray(this.roomStays)) {
      $dara.Model.validateArray(this.roomStays);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryOrderResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business data.
   */
  data?: QueryOrderResponseBodyData;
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
   * Failed to create order
   */
  errorMsg?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 260E4F99-983D-1919-834C-5C42E98E5B2B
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
  /**
   * @remarks
   * TracerId
   * 
   * @example
   * TracerId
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
      data: QueryOrderResponseBodyData,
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

