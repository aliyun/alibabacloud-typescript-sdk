// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TravelokaBulkRoomListShrinkRequest extends $dara.Model {
  /**
   * @example
   * false
   */
  cache?: boolean;
  /**
   * @example
   * true
   */
  cheapestOnly?: boolean;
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
   * RETAIL
   */
  hotelRatePlanType?: string;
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
   * ["H001","H002"]
   */
  providerHotelIdsShrink?: string;
  /**
   * @example
   * ["PAY_NOW"]
   */
  rateTypesShrink?: string;
  /**
   * @example
   * ID
   */
  sourceMarket?: string;
  static names(): { [key: string]: string } {
    return {
      cache: 'cache',
      cheapestOnly: 'cheapestOnly',
      checkInDate: 'checkInDate',
      checkOutDate: 'checkOutDate',
      childrenAgesShrink: 'childrenAges',
      currency: 'currency',
      hotelRatePlanType: 'hotelRatePlanType',
      locale: 'locale',
      numAdults: 'numAdults',
      numChildren: 'numChildren',
      numRooms: 'numRooms',
      providerHotelIdsShrink: 'providerHotelIds',
      rateTypesShrink: 'rateTypes',
      sourceMarket: 'sourceMarket',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cache: 'boolean',
      cheapestOnly: 'boolean',
      checkInDate: 'string',
      checkOutDate: 'string',
      childrenAgesShrink: 'string',
      currency: 'string',
      hotelRatePlanType: 'string',
      locale: 'string',
      numAdults: 'number',
      numChildren: 'number',
      numRooms: 'number',
      providerHotelIdsShrink: 'string',
      rateTypesShrink: 'string',
      sourceMarket: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

