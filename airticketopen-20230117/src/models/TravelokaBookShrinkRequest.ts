// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TravelokaBookShrinkRequest extends $dara.Model {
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
  childrenAgesShrink?: string;
  contactShrink?: string;
  guestsShrink?: string;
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
  roomSpecsShrink?: string;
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
      childrenAgesShrink: 'childrenAges',
      contactShrink: 'contact',
      guestsShrink: 'guests',
      numAdults: 'numAdults',
      numChildren: 'numChildren',
      numRooms: 'numRooms',
      providerHotelId: 'providerHotelId',
      roomSpecsShrink: 'roomSpecs',
      specialRequest: 'specialRequest',
      uniqueId: 'uniqueId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkInDate: 'string',
      checkOutDate: 'string',
      childrenAgesShrink: 'string',
      contactShrink: 'string',
      guestsShrink: 'string',
      numAdults: 'number',
      numChildren: 'number',
      numRooms: 'number',
      providerHotelId: 'string',
      roomSpecsShrink: 'string',
      specialRequest: 'string',
      uniqueId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

