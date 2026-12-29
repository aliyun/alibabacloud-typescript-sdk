// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TravelokaRoomListRequest extends $dara.Model {
  /**
   * @example
   * 123456
   */
  accountNo?: number;
  /**
   * @example
   * T1
   */
  availabilityToken?: string;
  /**
   * @example
   * false
   */
  cache?: boolean;
  /**
   * @example
   * 2026-08-16
   */
  checkInDate?: string;
  /**
   * @example
   * 2026-08-18
   */
  checkOutDate?: string;
  /**
   * @example
   * [8]
   */
  childrenAges?: number[];
  /**
   * @example
   * USD
   */
  currency?: string;
  /**
   * @example
   * en_US
   */
  locale?: string;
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
   * R001
   */
  providerHotelRoomId?: string;
  /**
   * @example
   * ["PAY_NOW"]
   */
  rateTypes?: string[];
  static names(): { [key: string]: string } {
    return {
      accountNo: 'AccountNo',
      availabilityToken: 'availabilityToken',
      cache: 'cache',
      checkInDate: 'checkInDate',
      checkOutDate: 'checkOutDate',
      childrenAges: 'childrenAges',
      currency: 'currency',
      locale: 'locale',
      numAdults: 'numAdults',
      numChildren: 'numChildren',
      numRooms: 'numRooms',
      providerHotelId: 'providerHotelId',
      providerHotelRoomId: 'providerHotelRoomId',
      rateTypes: 'rateTypes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountNo: 'number',
      availabilityToken: 'string',
      cache: 'boolean',
      checkInDate: 'string',
      checkOutDate: 'string',
      childrenAges: { 'type': 'array', 'itemType': 'number' },
      currency: 'string',
      locale: 'string',
      numAdults: 'number',
      numChildren: 'number',
      numRooms: 'number',
      providerHotelId: 'string',
      providerHotelRoomId: 'string',
      rateTypes: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.childrenAges)) {
      $dara.Model.validateArray(this.childrenAges);
    }
    if(Array.isArray(this.rateTypes)) {
      $dara.Model.validateArray(this.rateTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

