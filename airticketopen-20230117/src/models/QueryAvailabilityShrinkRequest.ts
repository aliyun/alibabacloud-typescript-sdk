// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryAvailabilityShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the distributor account.
   * 
   * This parameter is required.
   * 
   * @example
   * 123456
   */
  accountNo?: number;
  /**
   * @remarks
   * The number of adults.
   * 
   * @example
   * 2
   */
  adultCount?: number;
  /**
   * @remarks
   * The check-in date in the yyyy-MM-dd format.
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-07-01
   */
  checkInDate?: string;
  /**
   * @remarks
   * The check-out date in the yyyy-MM-dd format.
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-07-03
   */
  checkOutDate?: string;
  /**
   * @remarks
   * The number of children.
   * 
   * @example
   * 1
   */
  childCount?: number;
  /**
   * @remarks
   * The list of children\"s ages.
   * 
   * @example
   * [8]
   */
  childrenAgesShrink?: string;
  /**
   * @remarks
   * The number of rooms.
   * 
   * @example
   * 1
   */
  roomCount?: number;
  /**
   * @remarks
   * The list of standard hotel IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * ["H001"]
   */
  standardHotelIdsShrink?: string;
  /**
   * @remarks
   * TraceId
   * 
   * @example
   * string
   */
  tracerId?: string;
  static names(): { [key: string]: string } {
    return {
      accountNo: 'AccountNo',
      adultCount: 'AdultCount',
      checkInDate: 'CheckInDate',
      checkOutDate: 'CheckOutDate',
      childCount: 'ChildCount',
      childrenAgesShrink: 'ChildrenAges',
      roomCount: 'RoomCount',
      standardHotelIdsShrink: 'StandardHotelIds',
      tracerId: 'TracerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountNo: 'number',
      adultCount: 'number',
      checkInDate: 'string',
      checkOutDate: 'string',
      childCount: 'number',
      childrenAgesShrink: 'string',
      roomCount: 'number',
      standardHotelIdsShrink: 'string',
      tracerId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

