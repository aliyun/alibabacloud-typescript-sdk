// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TravelokaBookResponseBodyDataBookSpecContact extends $dara.Model {
  tracerId?: string;
  /**
   * @example
   * john@example.com
   */
  email?: string;
  /**
   * @example
   * John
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
  personTitle?: string;
  /**
   * @example
   * ["+628123456789"]
   */
  phone?: string[];
  static names(): { [key: string]: string } {
    return {
      tracerId: 'TracerId',
      email: 'email',
      firstName: 'firstName',
      lastName: 'lastName',
      personTitle: 'personTitle',
      phone: 'phone',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tracerId: 'string',
      email: 'string',
      firstName: 'string',
      lastName: 'string',
      personTitle: 'string',
      phone: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.phone)) {
      $dara.Model.validateArray(this.phone);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaBookResponseBodyDataBookSpecRoomSpecsSellingRate extends $dara.Model {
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
  /**
   * @example
   * 0
   */
  taxes?: number;
  /**
   * @example
   * 100.00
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

export class TravelokaBookResponseBodyDataBookSpecRoomSpecs extends $dara.Model {
  tracerId?: string;
  /**
   * @example
   * 4b1c2b99-be21-4a08-882a-e8b01a944af8
   */
  availabilityToken?: string;
  /**
   * @example
   * false
   */
  breakfastIncluded?: boolean;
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
  sellingRate?: TravelokaBookResponseBodyDataBookSpecRoomSpecsSellingRate;
  /**
   * @example
   * true
   */
  wifiIncluded?: boolean;
  static names(): { [key: string]: string } {
    return {
      tracerId: 'TracerId',
      availabilityToken: 'availabilityToken',
      breakfastIncluded: 'breakfastIncluded',
      providerHotelRoomId: 'providerHotelRoomId',
      refundable: 'refundable',
      sellingRate: 'sellingRate',
      wifiIncluded: 'wifiIncluded',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tracerId: 'string',
      availabilityToken: 'string',
      breakfastIncluded: 'boolean',
      providerHotelRoomId: 'string',
      refundable: 'boolean',
      sellingRate: TravelokaBookResponseBodyDataBookSpecRoomSpecsSellingRate,
      wifiIncluded: 'boolean',
    };
  }

  validate() {
    if(this.sellingRate && typeof (this.sellingRate as any).validate === 'function') {
      (this.sellingRate as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaBookResponseBodyDataBookSpecSellingRate extends $dara.Model {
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
  /**
   * @example
   * 0
   */
  taxes?: number;
  /**
   * @example
   * 100.00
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

export class TravelokaBookResponseBodyDataBookSpecTotalSearchRate extends $dara.Model {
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
  /**
   * @example
   * 0
   */
  taxes?: number;
  /**
   * @example
   * 100.00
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

export class TravelokaBookResponseBodyDataBookSpec extends $dara.Model {
  tracerId?: string;
  /**
   * @example
   * 2026-11-01
   */
  checkInDate?: string;
  /**
   * @example
   * 2026-11-03
   */
  checkOutDate?: string;
  contact?: TravelokaBookResponseBodyDataBookSpecContact;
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
   * 1
   */
  numRooms?: number;
  /**
   * @example
   * H001
   */
  providerHotelId?: string;
  /**
   * @example
   * PAY_NOW
   */
  rateType?: string;
  roomSpecs?: TravelokaBookResponseBodyDataBookSpecRoomSpecs[];
  sellingRate?: TravelokaBookResponseBodyDataBookSpecSellingRate;
  totalSearchRate?: TravelokaBookResponseBodyDataBookSpecTotalSearchRate;
  /**
   * @example
   * U1
   */
  uniqueId?: string;
  /**
   * @example
   * true
   */
  wifiIncluded?: boolean;
  static names(): { [key: string]: string } {
    return {
      tracerId: 'TracerId',
      checkInDate: 'checkInDate',
      checkOutDate: 'checkOutDate',
      contact: 'contact',
      numAdults: 'numAdults',
      numChildren: 'numChildren',
      numRooms: 'numRooms',
      providerHotelId: 'providerHotelId',
      rateType: 'rateType',
      roomSpecs: 'roomSpecs',
      sellingRate: 'sellingRate',
      totalSearchRate: 'totalSearchRate',
      uniqueId: 'uniqueId',
      wifiIncluded: 'wifiIncluded',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tracerId: 'string',
      checkInDate: 'string',
      checkOutDate: 'string',
      contact: TravelokaBookResponseBodyDataBookSpecContact,
      numAdults: 'number',
      numChildren: 'number',
      numRooms: 'number',
      providerHotelId: 'string',
      rateType: 'string',
      roomSpecs: { 'type': 'array', 'itemType': TravelokaBookResponseBodyDataBookSpecRoomSpecs },
      sellingRate: TravelokaBookResponseBodyDataBookSpecSellingRate,
      totalSearchRate: TravelokaBookResponseBodyDataBookSpecTotalSearchRate,
      uniqueId: 'string',
      wifiIncluded: 'boolean',
    };
  }

  validate() {
    if(this.contact && typeof (this.contact as any).validate === 'function') {
      (this.contact as any).validate();
    }
    if(Array.isArray(this.roomSpecs)) {
      $dara.Model.validateArray(this.roomSpecs);
    }
    if(this.sellingRate && typeof (this.sellingRate as any).validate === 'function') {
      (this.sellingRate as any).validate();
    }
    if(this.totalSearchRate && typeof (this.totalSearchRate as any).validate === 'function') {
      (this.totalSearchRate as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaBookResponseBodyData extends $dara.Model {
  tracerId?: string;
  bookSpec?: TravelokaBookResponseBodyDataBookSpec;
  /**
   * @example
   * IO1
   */
  bookingToken?: string;
  failureReason?: string;
  /**
   * @example
   * OK
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      tracerId: 'TracerId',
      bookSpec: 'bookSpec',
      bookingToken: 'bookingToken',
      failureReason: 'failureReason',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tracerId: 'string',
      bookSpec: TravelokaBookResponseBodyDataBookSpec,
      bookingToken: 'string',
      failureReason: 'string',
      status: 'string',
    };
  }

  validate() {
    if(this.bookSpec && typeof (this.bookSpec as any).validate === 'function') {
      (this.bookSpec as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaBookResponseBody extends $dara.Model {
  data?: TravelokaBookResponseBodyData;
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
      data: TravelokaBookResponseBodyData,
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

