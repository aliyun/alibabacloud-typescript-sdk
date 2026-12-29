// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TravelokaCancelRequestHotelBooking extends $dara.Model {
  hotelRoomBookingIds?: string[];
  /**
   * @example
   * ON123456
   */
  issuanceId?: string;
  /**
   * @example
   * U1
   */
  uniqueId?: string;
  static names(): { [key: string]: string } {
    return {
      hotelRoomBookingIds: 'hotelRoomBookingIds',
      issuanceId: 'issuanceId',
      uniqueId: 'uniqueId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hotelRoomBookingIds: { 'type': 'array', 'itemType': 'string' },
      issuanceId: 'string',
      uniqueId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.hotelRoomBookingIds)) {
      $dara.Model.validateArray(this.hotelRoomBookingIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaCancelRequest extends $dara.Model {
  hotelBooking?: TravelokaCancelRequestHotelBooking;
  static names(): { [key: string]: string } {
    return {
      hotelBooking: 'hotelBooking',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hotelBooking: TravelokaCancelRequestHotelBooking,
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

