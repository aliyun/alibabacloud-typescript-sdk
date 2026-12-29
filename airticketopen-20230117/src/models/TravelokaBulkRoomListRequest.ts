// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TravelokaBulkRoomListRequest extends $dara.Model {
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
  childrenAges?: number[];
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
  providerHotelIds?: string[];
  /**
   * @example
   * ["PAY_NOW"]
   */
  rateTypes?: string[];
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
      childrenAges: 'childrenAges',
      currency: 'currency',
      hotelRatePlanType: 'hotelRatePlanType',
      locale: 'locale',
      numAdults: 'numAdults',
      numChildren: 'numChildren',
      numRooms: 'numRooms',
      providerHotelIds: 'providerHotelIds',
      rateTypes: 'rateTypes',
      sourceMarket: 'sourceMarket',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cache: 'boolean',
      cheapestOnly: 'boolean',
      checkInDate: 'string',
      checkOutDate: 'string',
      childrenAges: { 'type': 'array', 'itemType': 'number' },
      currency: 'string',
      hotelRatePlanType: 'string',
      locale: 'string',
      numAdults: 'number',
      numChildren: 'number',
      numRooms: 'number',
      providerHotelIds: { 'type': 'array', 'itemType': 'string' },
      rateTypes: { 'type': 'array', 'itemType': 'string' },
      sourceMarket: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.childrenAges)) {
      $dara.Model.validateArray(this.childrenAges);
    }
    if(Array.isArray(this.providerHotelIds)) {
      $dara.Model.validateArray(this.providerHotelIds);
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

