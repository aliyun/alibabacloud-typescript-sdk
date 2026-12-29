// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TravelokaRoomListShrinkRequest extends $dara.Model {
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
  childrenAgesShrink?: string;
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
  rateTypesShrink?: string;
  static names(): { [key: string]: string } {
    return {
      accountNo: 'AccountNo',
      availabilityToken: 'availabilityToken',
      cache: 'cache',
      checkInDate: 'checkInDate',
      checkOutDate: 'checkOutDate',
      childrenAgesShrink: 'childrenAges',
      currency: 'currency',
      locale: 'locale',
      numAdults: 'numAdults',
      numChildren: 'numChildren',
      numRooms: 'numRooms',
      providerHotelId: 'providerHotelId',
      providerHotelRoomId: 'providerHotelRoomId',
      rateTypesShrink: 'rateTypes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountNo: 'number',
      availabilityToken: 'string',
      cache: 'boolean',
      checkInDate: 'string',
      checkOutDate: 'string',
      childrenAgesShrink: 'string',
      currency: 'string',
      locale: 'string',
      numAdults: 'number',
      numChildren: 'number',
      numRooms: 'number',
      providerHotelId: 'string',
      providerHotelRoomId: 'string',
      rateTypesShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

