// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TravelokaRoomListResponseBodyDataResultsInventoriesCancellationPolicyProviderCancellationPolicyInfoList extends $dara.Model {
  /**
   * @example
   * 2023-01-01T00:00:00.000Z
   */
  cancelDateTime?: string;
  /**
   * @example
   * 50.00
   */
  cancellationFee?: number;
  /**
   * @example
   * USD
   */
  currency?: string;
  /**
   * @example
   * 1
   */
  nightCount?: number;
  static names(): { [key: string]: string } {
    return {
      cancelDateTime: 'cancelDateTime',
      cancellationFee: 'cancellationFee',
      currency: 'currency',
      nightCount: 'nightCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cancelDateTime: 'string',
      cancellationFee: 'number',
      currency: 'string',
      nightCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaRoomListResponseBodyDataResultsInventoriesCancellationPolicy extends $dara.Model {
  providerCancellationPolicyInfoList?: TravelokaRoomListResponseBodyDataResultsInventoriesCancellationPolicyProviderCancellationPolicyInfoList[];
  static names(): { [key: string]: string } {
    return {
      providerCancellationPolicyInfoList: 'providerCancellationPolicyInfoList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      providerCancellationPolicyInfoList: { 'type': 'array', 'itemType': TravelokaRoomListResponseBodyDataResultsInventoriesCancellationPolicyProviderCancellationPolicyInfoList },
    };
  }

  validate() {
    if(Array.isArray(this.providerCancellationPolicyInfoList)) {
      $dara.Model.validateArray(this.providerCancellationPolicyInfoList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaRoomListResponseBodyDataResultsInventoriesMealPlanPax extends $dara.Model {
  /**
   * @example
   * 1
   */
  adults?: number;
  static names(): { [key: string]: string } {
    return {
      adults: 'adults',
    };
  }

  static types(): { [key: string]: any } {
    return {
      adults: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaRoomListResponseBodyDataResultsInventoriesMealPlan extends $dara.Model {
  /**
   * @example
   * BF
   */
  code?: string;
  pax?: TravelokaRoomListResponseBodyDataResultsInventoriesMealPlanPax;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      pax: 'pax',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      pax: TravelokaRoomListResponseBodyDataResultsInventoriesMealPlanPax,
    };
  }

  validate() {
    if(this.pax && typeof (this.pax as any).validate === 'function') {
      (this.pax as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaRoomListResponseBodyDataResultsInventoriesProviderOriginalRate extends $dara.Model {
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
      currency: 'currency',
      fees: 'fees',
      taxes: 'taxes',
      totalFare: 'totalFare',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

export class TravelokaRoomListResponseBodyDataResultsInventories extends $dara.Model {
  /**
   * @example
   * T1
   */
  availabilityToken?: string;
  /**
   * @example
   * true
   */
  breakfastIncluded?: boolean;
  cancellationPolicy?: TravelokaRoomListResponseBodyDataResultsInventoriesCancellationPolicy;
  /**
   * @example
   * 0
   */
  commissionRate?: number;
  /**
   * @example
   * USD
   */
  currency?: string;
  mealPlan?: TravelokaRoomListResponseBodyDataResultsInventoriesMealPlan;
  /**
   * @example
   * 1
   */
  numChargedRooms?: number;
  providerOriginalRate?: TravelokaRoomListResponseBodyDataResultsInventoriesProviderOriginalRate;
  /**
   * @example
   * PAY_NOW
   */
  rateType?: string;
  /**
   * @example
   * true
   */
  refundable?: boolean;
  wifiIncluded?: boolean;
  static names(): { [key: string]: string } {
    return {
      availabilityToken: 'availabilityToken',
      breakfastIncluded: 'breakfastIncluded',
      cancellationPolicy: 'cancellationPolicy',
      commissionRate: 'commissionRate',
      currency: 'currency',
      mealPlan: 'mealPlan',
      numChargedRooms: 'numChargedRooms',
      providerOriginalRate: 'providerOriginalRate',
      rateType: 'rateType',
      refundable: 'refundable',
      wifiIncluded: 'wifiIncluded',
    };
  }

  static types(): { [key: string]: any } {
    return {
      availabilityToken: 'string',
      breakfastIncluded: 'boolean',
      cancellationPolicy: TravelokaRoomListResponseBodyDataResultsInventoriesCancellationPolicy,
      commissionRate: 'number',
      currency: 'string',
      mealPlan: TravelokaRoomListResponseBodyDataResultsInventoriesMealPlan,
      numChargedRooms: 'number',
      providerOriginalRate: TravelokaRoomListResponseBodyDataResultsInventoriesProviderOriginalRate,
      rateType: 'string',
      refundable: 'boolean',
      wifiIncluded: 'boolean',
    };
  }

  validate() {
    if(this.cancellationPolicy && typeof (this.cancellationPolicy as any).validate === 'function') {
      (this.cancellationPolicy as any).validate();
    }
    if(this.mealPlan && typeof (this.mealPlan as any).validate === 'function') {
      (this.mealPlan as any).validate();
    }
    if(this.providerOriginalRate && typeof (this.providerOriginalRate as any).validate === 'function') {
      (this.providerOriginalRate as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaRoomListResponseBodyDataResultsRoomBeds extends $dara.Model {
  /**
   * @example
   * KING
   */
  bedType?: string;
  description?: string;
  /**
   * @example
   * 1
   */
  numBeds?: number;
  static names(): { [key: string]: string } {
    return {
      bedType: 'bedType',
      description: 'description',
      numBeds: 'numBeds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bedType: 'string',
      description: 'string',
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

export class TravelokaRoomListResponseBodyDataResultsRoomEmbeddedAssets extends $dara.Model {
  /**
   * @example
   * 600
   */
  height?: number;
  url?: string;
  /**
   * @example
   * 800
   */
  width?: number;
  static names(): { [key: string]: string } {
    return {
      height: 'height',
      url: 'url',
      width: 'width',
    };
  }

  static types(): { [key: string]: any } {
    return {
      height: 'number',
      url: 'string',
      width: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaRoomListResponseBodyDataResultsRoomOccupancyPolicy extends $dara.Model {
  /**
   * @example
   * 1
   */
  maxChildOccupancy?: number;
  /**
   * @example
   * 2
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

export class TravelokaRoomListResponseBodyDataResultsRoomSize extends $dara.Model {
  /**
   * @example
   * 30
   */
  size?: number;
  /**
   * @example
   * SQUARE_METER
   */
  unit?: string;
  static names(): { [key: string]: string } {
    return {
      size: 'size',
      unit: 'unit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      size: 'number',
      unit: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaRoomListResponseBodyDataResultsRoom extends $dara.Model {
  beds?: TravelokaRoomListResponseBodyDataResultsRoomBeds[];
  /**
   * @example
   * Deluxe King Room
   */
  caption?: string;
  description?: string;
  embeddedAssets?: TravelokaRoomListResponseBodyDataResultsRoomEmbeddedAssets[];
  hasTerrace?: boolean;
  /**
   * @example
   * DOUBLE
   */
  hotelRoomType?: string;
  occupancyPolicy?: TravelokaRoomListResponseBodyDataResultsRoomOccupancyPolicy;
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
  size?: TravelokaRoomListResponseBodyDataResultsRoomSize;
  /**
   * @example
   * NS
   */
  smokingPreferences?: string;
  view?: string;
  static names(): { [key: string]: string } {
    return {
      beds: 'beds',
      caption: 'caption',
      description: 'description',
      embeddedAssets: 'embeddedAssets',
      hasTerrace: 'hasTerrace',
      hotelRoomType: 'hotelRoomType',
      occupancyPolicy: 'occupancyPolicy',
      providerHotelId: 'providerHotelId',
      providerHotelRoomId: 'providerHotelRoomId',
      size: 'size',
      smokingPreferences: 'smokingPreferences',
      view: 'view',
    };
  }

  static types(): { [key: string]: any } {
    return {
      beds: { 'type': 'array', 'itemType': TravelokaRoomListResponseBodyDataResultsRoomBeds },
      caption: 'string',
      description: 'string',
      embeddedAssets: { 'type': 'array', 'itemType': TravelokaRoomListResponseBodyDataResultsRoomEmbeddedAssets },
      hasTerrace: 'boolean',
      hotelRoomType: 'string',
      occupancyPolicy: TravelokaRoomListResponseBodyDataResultsRoomOccupancyPolicy,
      providerHotelId: 'string',
      providerHotelRoomId: 'string',
      size: TravelokaRoomListResponseBodyDataResultsRoomSize,
      smokingPreferences: 'string',
      view: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.beds)) {
      $dara.Model.validateArray(this.beds);
    }
    if(Array.isArray(this.embeddedAssets)) {
      $dara.Model.validateArray(this.embeddedAssets);
    }
    if(this.occupancyPolicy && typeof (this.occupancyPolicy as any).validate === 'function') {
      (this.occupancyPolicy as any).validate();
    }
    if(this.size && typeof (this.size as any).validate === 'function') {
      (this.size as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaRoomListResponseBodyDataResults extends $dara.Model {
  tracerId?: string;
  inventories?: TravelokaRoomListResponseBodyDataResultsInventories[];
  room?: TravelokaRoomListResponseBodyDataResultsRoom;
  static names(): { [key: string]: string } {
    return {
      tracerId: 'TracerId',
      inventories: 'inventories',
      room: 'room',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tracerId: 'string',
      inventories: { 'type': 'array', 'itemType': TravelokaRoomListResponseBodyDataResultsInventories },
      room: TravelokaRoomListResponseBodyDataResultsRoom,
    };
  }

  validate() {
    if(Array.isArray(this.inventories)) {
      $dara.Model.validateArray(this.inventories);
    }
    if(this.room && typeof (this.room as any).validate === 'function') {
      (this.room as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaRoomListResponseBodyData extends $dara.Model {
  results?: TravelokaRoomListResponseBodyDataResults[];
  static names(): { [key: string]: string } {
    return {
      results: 'results',
    };
  }

  static types(): { [key: string]: any } {
    return {
      results: { 'type': 'array', 'itemType': TravelokaRoomListResponseBodyDataResults },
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

export class TravelokaRoomListResponseBody extends $dara.Model {
  data?: TravelokaRoomListResponseBodyData;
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
      data: TravelokaRoomListResponseBodyData,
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

