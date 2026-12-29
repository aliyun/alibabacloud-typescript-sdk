// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TravelokaHotelListResponseBodyDataResultsHotelInventoryProviderOriginalRate extends $dara.Model {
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
      fees: 'fees',
      taxes: 'taxes',
      totalFare: 'totalFare',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

export class TravelokaHotelListResponseBodyDataResultsHotelInventory extends $dara.Model {
  /**
   * @example
   * USD
   */
  currency?: string;
  /**
   * @example
   * Deluxe King Room
   */
  hotelRoomName?: string;
  /**
   * @example
   * 0
   */
  maxExtraBeds?: number;
  /**
   * @example
   * 1
   */
  numChargedRooms?: number;
  providerOriginalRate?: TravelokaHotelListResponseBodyDataResultsHotelInventoryProviderOriginalRate;
  static names(): { [key: string]: string } {
    return {
      currency: 'currency',
      hotelRoomName: 'hotelRoomName',
      maxExtraBeds: 'maxExtraBeds',
      numChargedRooms: 'numChargedRooms',
      providerOriginalRate: 'providerOriginalRate',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currency: 'string',
      hotelRoomName: 'string',
      maxExtraBeds: 'number',
      numChargedRooms: 'number',
      providerOriginalRate: TravelokaHotelListResponseBodyDataResultsHotelInventoryProviderOriginalRate,
    };
  }

  validate() {
    if(this.providerOriginalRate && typeof (this.providerOriginalRate as any).validate === 'function') {
      (this.providerOriginalRate as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelListResponseBodyDataResultsRoomsBeds extends $dara.Model {
  /**
   * @example
   * KING
   */
  bedType?: string;
  /**
   * @example
   * 1
   */
  numBeds?: number;
  static names(): { [key: string]: string } {
    return {
      bedType: 'bedType',
      numBeds: 'numBeds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bedType: 'string',
      numBeds: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelListResponseBodyDataResultsRoomsOccupancyPolicy extends $dara.Model {
  /**
   * @example
   * 1
   */
  maxChildOccupancy?: number;
  /**
   * @example
   * 3
   */
  maxOccupancy?: number;
  static names(): { [key: string]: string } {
    return {
      maxChildOccupancy: 'maxChildOccupancy',
      maxOccupancy: 'maxOccupancy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxChildOccupancy: 'number',
      maxOccupancy: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelListResponseBodyDataResultsRooms extends $dara.Model {
  beds?: TravelokaHotelListResponseBodyDataResultsRoomsBeds[];
  occupancyPolicy?: TravelokaHotelListResponseBodyDataResultsRoomsOccupancyPolicy;
  /**
   * @example
   * R001
   */
  providerHotelRoomId?: string;
  /**
   * @example
   * PAY_NOW
   */
  rateType?: string;
  static names(): { [key: string]: string } {
    return {
      beds: 'beds',
      occupancyPolicy: 'occupancyPolicy',
      providerHotelRoomId: 'providerHotelRoomId',
      rateType: 'rateType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      beds: { 'type': 'array', 'itemType': TravelokaHotelListResponseBodyDataResultsRoomsBeds },
      occupancyPolicy: TravelokaHotelListResponseBodyDataResultsRoomsOccupancyPolicy,
      providerHotelRoomId: 'string',
      rateType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.beds)) {
      $dara.Model.validateArray(this.beds);
    }
    if(this.occupancyPolicy && typeof (this.occupancyPolicy as any).validate === 'function') {
      (this.occupancyPolicy as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelListResponseBodyDataResults extends $dara.Model {
  tracerId?: string;
  hotelInventory?: TravelokaHotelListResponseBodyDataResultsHotelInventory;
  /**
   * @example
   * H001
   */
  providerHotelId?: string;
  rooms?: TravelokaHotelListResponseBodyDataResultsRooms[];
  static names(): { [key: string]: string } {
    return {
      tracerId: 'TracerId',
      hotelInventory: 'hotelInventory',
      providerHotelId: 'providerHotelId',
      rooms: 'rooms',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tracerId: 'string',
      hotelInventory: TravelokaHotelListResponseBodyDataResultsHotelInventory,
      providerHotelId: 'string',
      rooms: { 'type': 'array', 'itemType': TravelokaHotelListResponseBodyDataResultsRooms },
    };
  }

  validate() {
    if(this.hotelInventory && typeof (this.hotelInventory as any).validate === 'function') {
      (this.hotelInventory as any).validate();
    }
    if(Array.isArray(this.rooms)) {
      $dara.Model.validateArray(this.rooms);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelListResponseBodyData extends $dara.Model {
  results?: TravelokaHotelListResponseBodyDataResults[];
  static names(): { [key: string]: string } {
    return {
      results: 'results',
    };
  }

  static types(): { [key: string]: any } {
    return {
      results: { 'type': 'array', 'itemType': TravelokaHotelListResponseBodyDataResults },
    };
  }

  validate() {
    if(Array.isArray(this.results)) {
      $dara.Model.validateArray(this.results);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelListResponseBody extends $dara.Model {
  data?: TravelokaHotelListResponseBodyData;
  /**
   * @example
   * CityCodeRequired
   */
  errorCode?: string;
  /**
   * @example
   * 城市编码不能为空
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
      data: TravelokaHotelListResponseBodyData,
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

