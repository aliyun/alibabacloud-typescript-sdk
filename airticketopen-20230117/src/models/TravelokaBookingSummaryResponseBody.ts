// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TravelokaBookingSummaryResponseBodyDataGuests extends $dara.Model {
  tracerId?: string;
  /**
   * @example
   * Jane
   */
  firstName?: string;
  /**
   * @example
   * Doe
   */
  lastName?: string;
  /**
   * @example
   * MR
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      tracerId: 'TracerId',
      firstName: 'firstName',
      lastName: 'lastName',
      title: 'title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tracerId: 'string',
      firstName: 'string',
      lastName: 'string',
      title: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaBookingSummaryResponseBodyDataProviderRoomBookingSummaryListCancellationPolicyProviderCancellationPolicyInfoList extends $dara.Model {
  tracerId?: string;
  /**
   * @example
   * 2026-10-28T00:00:00.000Z
   */
  cancelDateTime?: string;
  cancellationFee?: number;
  /**
   * @example
   * USD
   */
  currency?: string;
  /**
   * @example
   * 1
   */
  nightCount?: number;
  static names(): { [key: string]: string } {
    return {
      tracerId: 'TracerId',
      cancelDateTime: 'cancelDateTime',
      cancellationFee: 'cancellationFee',
      currency: 'currency',
      nightCount: 'nightCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tracerId: 'string',
      cancelDateTime: 'string',
      cancellationFee: 'number',
      currency: 'string',
      nightCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaBookingSummaryResponseBodyDataProviderRoomBookingSummaryListCancellationPolicy extends $dara.Model {
  tracerId?: string;
  providerCancellationPolicyInfoList?: TravelokaBookingSummaryResponseBodyDataProviderRoomBookingSummaryListCancellationPolicyProviderCancellationPolicyInfoList[];
  static names(): { [key: string]: string } {
    return {
      tracerId: 'TracerId',
      providerCancellationPolicyInfoList: 'providerCancellationPolicyInfoList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tracerId: 'string',
      providerCancellationPolicyInfoList: { 'type': 'array', 'itemType': TravelokaBookingSummaryResponseBodyDataProviderRoomBookingSummaryListCancellationPolicyProviderCancellationPolicyInfoList },
    };
  }

  validate() {
    if(Array.isArray(this.providerCancellationPolicyInfoList)) {
      $dara.Model.validateArray(this.providerCancellationPolicyInfoList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaBookingSummaryResponseBodyDataProviderRoomBookingSummaryListMealPlanPax extends $dara.Model {
  /**
   * @example
   * 2
   */
  adults?: number;
  static names(): { [key: string]: string } {
    return {
      adults: 'adults',
    };
  }

  static types(): { [key: string]: any } {
    return {
      adults: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaBookingSummaryResponseBodyDataProviderRoomBookingSummaryListMealPlan extends $dara.Model {
  /**
   * @example
   * BF
   */
  code?: string;
  pax?: TravelokaBookingSummaryResponseBodyDataProviderRoomBookingSummaryListMealPlanPax;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      pax: 'pax',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      pax: TravelokaBookingSummaryResponseBodyDataProviderRoomBookingSummaryListMealPlanPax,
    };
  }

  validate() {
    if(this.pax && typeof (this.pax as any).validate === 'function') {
      (this.pax as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaBookingSummaryResponseBodyDataProviderRoomBookingSummaryListSellingRate extends $dara.Model {
  tracerId?: string;
  /**
   * @example
   * USD
   */
  currency?: string;
  /**
   * @example
   * 0
   */
  fees?: number;
  taxes?: number;
  /**
   * @example
   * 574
   */
  totalFare?: number;
  static names(): { [key: string]: string } {
    return {
      tracerId: 'TracerId',
      currency: 'currency',
      fees: 'fees',
      taxes: 'taxes',
      totalFare: 'totalFare',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tracerId: 'string',
      currency: 'string',
      fees: 'number',
      taxes: 'number',
      totalFare: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaBookingSummaryResponseBodyDataProviderRoomBookingSummaryList extends $dara.Model {
  availabilityToken?: string;
  cancellationPolicy?: TravelokaBookingSummaryResponseBodyDataProviderRoomBookingSummaryListCancellationPolicy;
  mealPlan?: TravelokaBookingSummaryResponseBodyDataProviderRoomBookingSummaryListMealPlan;
  /**
   * @example
   * 2
   */
  numAdults?: number;
  /**
   * @example
   * 0
   */
  numChildren?: number;
  /**
   * @example
   * R001
   */
  providerHotelRoomId?: string;
  /**
   * @example
   * true
   */
  refundable?: boolean;
  roomBookingId?: string;
  sellingRate?: TravelokaBookingSummaryResponseBodyDataProviderRoomBookingSummaryListSellingRate;
  /**
   * @example
   * ISSUED
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      availabilityToken: 'availabilityToken',
      cancellationPolicy: 'cancellationPolicy',
      mealPlan: 'mealPlan',
      numAdults: 'numAdults',
      numChildren: 'numChildren',
      providerHotelRoomId: 'providerHotelRoomId',
      refundable: 'refundable',
      roomBookingId: 'roomBookingId',
      sellingRate: 'sellingRate',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      availabilityToken: 'string',
      cancellationPolicy: TravelokaBookingSummaryResponseBodyDataProviderRoomBookingSummaryListCancellationPolicy,
      mealPlan: TravelokaBookingSummaryResponseBodyDataProviderRoomBookingSummaryListMealPlan,
      numAdults: 'number',
      numChildren: 'number',
      providerHotelRoomId: 'string',
      refundable: 'boolean',
      roomBookingId: 'string',
      sellingRate: TravelokaBookingSummaryResponseBodyDataProviderRoomBookingSummaryListSellingRate,
      status: 'string',
    };
  }

  validate() {
    if(this.cancellationPolicy && typeof (this.cancellationPolicy as any).validate === 'function') {
      (this.cancellationPolicy as any).validate();
    }
    if(this.mealPlan && typeof (this.mealPlan as any).validate === 'function') {
      (this.mealPlan as any).validate();
    }
    if(this.sellingRate && typeof (this.sellingRate as any).validate === 'function') {
      (this.sellingRate as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaBookingSummaryResponseBodyDataTotalRate extends $dara.Model {
  tracerId?: string;
  /**
   * @example
   * USD
   */
  currency?: string;
  /**
   * @example
   * 0
   */
  fees?: number;
  taxes?: number;
  /**
   * @example
   * 574
   */
  totalFare?: number;
  static names(): { [key: string]: string } {
    return {
      tracerId: 'TracerId',
      currency: 'currency',
      fees: 'fees',
      taxes: 'taxes',
      totalFare: 'totalFare',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tracerId: 'string',
      currency: 'string',
      fees: 'number',
      taxes: 'number',
      totalFare: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaBookingSummaryResponseBodyData extends $dara.Model {
  tracerId?: string;
  /**
   * @example
   * BT1
   */
  bookingToken?: string;
  guests?: TravelokaBookingSummaryResponseBodyDataGuests[];
  /**
   * @example
   * ON123456
   */
  issuanceId?: string;
  /**
   * @example
   * H001
   */
  providerHotelId?: string;
  providerRoomBookingSummaryList?: TravelokaBookingSummaryResponseBodyDataProviderRoomBookingSummaryList[];
  /**
   * @example
   * ISSUED
   */
  status?: string;
  totalRate?: TravelokaBookingSummaryResponseBodyDataTotalRate;
  /**
   * @example
   * U1
   */
  uniqueId?: string;
  static names(): { [key: string]: string } {
    return {
      tracerId: 'TracerId',
      bookingToken: 'bookingToken',
      guests: 'guests',
      issuanceId: 'issuanceId',
      providerHotelId: 'providerHotelId',
      providerRoomBookingSummaryList: 'providerRoomBookingSummaryList',
      status: 'status',
      totalRate: 'totalRate',
      uniqueId: 'uniqueId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tracerId: 'string',
      bookingToken: 'string',
      guests: { 'type': 'array', 'itemType': TravelokaBookingSummaryResponseBodyDataGuests },
      issuanceId: 'string',
      providerHotelId: 'string',
      providerRoomBookingSummaryList: { 'type': 'array', 'itemType': TravelokaBookingSummaryResponseBodyDataProviderRoomBookingSummaryList },
      status: 'string',
      totalRate: TravelokaBookingSummaryResponseBodyDataTotalRate,
      uniqueId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.guests)) {
      $dara.Model.validateArray(this.guests);
    }
    if(Array.isArray(this.providerRoomBookingSummaryList)) {
      $dara.Model.validateArray(this.providerRoomBookingSummaryList);
    }
    if(this.totalRate && typeof (this.totalRate as any).validate === 'function') {
      (this.totalRate as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaBookingSummaryResponseBody extends $dara.Model {
  data?: TravelokaBookingSummaryResponseBodyData;
  /**
   * @example
   * CreateOrderFailed
   */
  errorCode?: string;
  /**
   * @example
   * 创建订单失败
   */
  errorMsg?: string;
  /**
   * @example
   * 260E4F99-983D-1919-834C-5C42E98E5B2B
   */
  requestId?: string;
  /**
   * @example
   * true
   */
  success?: boolean;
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
      data: TravelokaBookingSummaryResponseBodyData,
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

