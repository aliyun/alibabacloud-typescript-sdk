// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TravelokaIssueResponseBodyDataBookingRoomsGuestInfoGuests extends $dara.Model {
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

export class TravelokaIssueResponseBodyDataBookingRoomsGuestInfo extends $dara.Model {
  guests?: TravelokaIssueResponseBodyDataBookingRoomsGuestInfoGuests[];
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
  static names(): { [key: string]: string } {
    return {
      guests: 'guests',
      numAdults: 'numAdults',
      numChildren: 'numChildren',
    };
  }

  static types(): { [key: string]: any } {
    return {
      guests: { 'type': 'array', 'itemType': TravelokaIssueResponseBodyDataBookingRoomsGuestInfoGuests },
      numAdults: 'number',
      numChildren: 'number',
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

export class TravelokaIssueResponseBodyDataBookingRoomsPerRoomBookedRate extends $dara.Model {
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

export class TravelokaIssueResponseBodyDataBookingRooms extends $dara.Model {
  /**
   * @example
   * T1
   */
  availabilityToken?: string;
  guestInfo?: TravelokaIssueResponseBodyDataBookingRoomsGuestInfo;
  /**
   * @example
   * ON123456-1
   */
  hotelRoomBookingId?: string;
  perRoomBookedRate?: TravelokaIssueResponseBodyDataBookingRoomsPerRoomBookedRate;
  /**
   * @example
   * R001
   */
  providerHotelRoomId?: string;
  static names(): { [key: string]: string } {
    return {
      availabilityToken: 'availabilityToken',
      guestInfo: 'guestInfo',
      hotelRoomBookingId: 'hotelRoomBookingId',
      perRoomBookedRate: 'perRoomBookedRate',
      providerHotelRoomId: 'providerHotelRoomId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      availabilityToken: 'string',
      guestInfo: TravelokaIssueResponseBodyDataBookingRoomsGuestInfo,
      hotelRoomBookingId: 'string',
      perRoomBookedRate: TravelokaIssueResponseBodyDataBookingRoomsPerRoomBookedRate,
      providerHotelRoomId: 'string',
    };
  }

  validate() {
    if(this.guestInfo && typeof (this.guestInfo as any).validate === 'function') {
      (this.guestInfo as any).validate();
    }
    if(this.perRoomBookedRate && typeof (this.perRoomBookedRate as any).validate === 'function') {
      (this.perRoomBookedRate as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaIssueResponseBodyDataBooking extends $dara.Model {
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
  rooms?: TravelokaIssueResponseBodyDataBookingRooms[];
  /**
   * @example
   * FLIGGY_GLOBAL_HOTEL
   */
  sourceProvider?: string;
  /**
   * @example
   * U1
   */
  uniqueId?: string;
  static names(): { [key: string]: string } {
    return {
      issuanceId: 'issuanceId',
      providerHotelId: 'providerHotelId',
      rooms: 'rooms',
      sourceProvider: 'sourceProvider',
      uniqueId: 'uniqueId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      issuanceId: 'string',
      providerHotelId: 'string',
      rooms: { 'type': 'array', 'itemType': TravelokaIssueResponseBodyDataBookingRooms },
      sourceProvider: 'string',
      uniqueId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.rooms)) {
      $dara.Model.validateArray(this.rooms);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaIssueResponseBodyData extends $dara.Model {
  tracerId?: string;
  booking?: TravelokaIssueResponseBodyDataBooking;
  /**
   * @example
   * SOLD_OUT
   */
  failureReason?: string;
  /**
   * @example
   * OK
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      tracerId: 'TracerId',
      booking: 'booking',
      failureReason: 'failureReason',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tracerId: 'string',
      booking: TravelokaIssueResponseBodyDataBooking,
      failureReason: 'string',
      status: 'string',
    };
  }

  validate() {
    if(this.booking && typeof (this.booking as any).validate === 'function') {
      (this.booking as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaIssueResponseBody extends $dara.Model {
  data?: TravelokaIssueResponseBodyData;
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
      data: TravelokaIssueResponseBodyData,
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

