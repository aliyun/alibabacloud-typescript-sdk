// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TravelokaBookRequestContact extends $dara.Model {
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

export class TravelokaBookRequestGuests extends $dara.Model {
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

export class TravelokaBookRequestRoomSpecsSellingRate extends $dara.Model {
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

export class TravelokaBookRequestRoomSpecs extends $dara.Model {
  tracerId?: string;
  /**
   * @remarks
   * This parameter is required.
   * 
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
   * @remarks
   * This parameter is required.
   * 
   * @example
   * R001
   */
  providerHotelRoomId?: string;
  /**
   * @example
   * true
   */
  refundable?: boolean;
  sellingRate?: TravelokaBookRequestRoomSpecsSellingRate;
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
      sellingRate: TravelokaBookRequestRoomSpecsSellingRate,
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

export class TravelokaBookRequest extends $dara.Model {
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
  /**
   * @example
   * [8]
   */
  childrenAges?: number[];
  contact?: TravelokaBookRequestContact;
  guests?: TravelokaBookRequestGuests[];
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
   * @remarks
   * This parameter is required.
   * 
   * @example
   * H001
   */
  providerHotelId?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  roomSpecs?: TravelokaBookRequestRoomSpecs[];
  specialRequest?: string;
  /**
   * @example
   * U1
   */
  uniqueId?: string;
  static names(): { [key: string]: string } {
    return {
      checkInDate: 'checkInDate',
      checkOutDate: 'checkOutDate',
      childrenAges: 'childrenAges',
      contact: 'contact',
      guests: 'guests',
      numAdults: 'numAdults',
      numChildren: 'numChildren',
      numRooms: 'numRooms',
      providerHotelId: 'providerHotelId',
      roomSpecs: 'roomSpecs',
      specialRequest: 'specialRequest',
      uniqueId: 'uniqueId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkInDate: 'string',
      checkOutDate: 'string',
      childrenAges: { 'type': 'array', 'itemType': 'number' },
      contact: TravelokaBookRequestContact,
      guests: { 'type': 'array', 'itemType': TravelokaBookRequestGuests },
      numAdults: 'number',
      numChildren: 'number',
      numRooms: 'number',
      providerHotelId: 'string',
      roomSpecs: { 'type': 'array', 'itemType': TravelokaBookRequestRoomSpecs },
      specialRequest: 'string',
      uniqueId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.childrenAges)) {
      $dara.Model.validateArray(this.childrenAges);
    }
    if(this.contact && typeof (this.contact as any).validate === 'function') {
      (this.contact as any).validate();
    }
    if(Array.isArray(this.guests)) {
      $dara.Model.validateArray(this.guests);
    }
    if(Array.isArray(this.roomSpecs)) {
      $dara.Model.validateArray(this.roomSpecs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

