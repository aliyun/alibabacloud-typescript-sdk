// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TravelokaIssueRequestHotelBookingRoomsGuestInfoGuests extends $dara.Model {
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

export class TravelokaIssueRequestHotelBookingRoomsGuestInfo extends $dara.Model {
  guests?: TravelokaIssueRequestHotelBookingRoomsGuestInfoGuests[];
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
      guests: { 'type': 'array', 'itemType': TravelokaIssueRequestHotelBookingRoomsGuestInfoGuests },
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

export class TravelokaIssueRequestHotelBookingRoomsPerRoomBookedRate extends $dara.Model {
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

export class TravelokaIssueRequestHotelBookingRooms extends $dara.Model {
  /**
   * @example
   * T1
   */
  availabilityToken?: string;
  guestInfo?: TravelokaIssueRequestHotelBookingRoomsGuestInfo;
  perRoomBookedRate?: TravelokaIssueRequestHotelBookingRoomsPerRoomBookedRate;
  /**
   * @example
   * R001
   */
  providerHotelRoomId?: string;
  static names(): { [key: string]: string } {
    return {
      availabilityToken: 'availabilityToken',
      guestInfo: 'guestInfo',
      perRoomBookedRate: 'perRoomBookedRate',
      providerHotelRoomId: 'providerHotelRoomId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      availabilityToken: 'string',
      guestInfo: TravelokaIssueRequestHotelBookingRoomsGuestInfo,
      perRoomBookedRate: TravelokaIssueRequestHotelBookingRoomsPerRoomBookedRate,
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

export class TravelokaIssueRequestHotelBooking extends $dara.Model {
  /**
   * @example
   * IO1
   */
  bookingToken?: string;
  /**
   * @example
   * H001
   */
  providerHotelId?: string;
  rooms?: TravelokaIssueRequestHotelBookingRooms[];
  /**
   * @example
   * U1
   */
  uniqueId?: string;
  static names(): { [key: string]: string } {
    return {
      bookingToken: 'bookingToken',
      providerHotelId: 'providerHotelId',
      rooms: 'rooms',
      uniqueId: 'uniqueId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bookingToken: 'string',
      providerHotelId: 'string',
      rooms: { 'type': 'array', 'itemType': TravelokaIssueRequestHotelBookingRooms },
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

export class TravelokaIssueRequest extends $dara.Model {
  hotelBooking?: TravelokaIssueRequestHotelBooking;
  static names(): { [key: string]: string } {
    return {
      hotelBooking: 'hotelBooking',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hotelBooking: TravelokaIssueRequestHotelBooking,
    };
  }

  validate() {
    if(this.hotelBooking && typeof (this.hotelBooking as any).validate === 'function') {
      (this.hotelBooking as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

